import { describe, expect, it } from "vitest";
import { api } from "@/api";
import {
  ApiErrorSchema,
  OFFICE_ERROR_CODES,
  OfficeExpenseDtoSchema,
  OfficeRequisitionDtoSchema,
  PaginatedOfficeWalletTransactionsResponseSchema,
  PaginatedOfficeWalletsResponseSchema,
  TransitionRequisitionResponseSchema,
} from "@/contracts";
import { TEST_API_BASE_URL, rawRequest, setupMockApi } from "./helpers";

const getStore = setupMockApi();

function firstOfficeId(): string {
  const store = getStore();
  const office = store.getTenants().flatMap((t) => store.getOfficesByTenant(t.id))[0];
  if (!office) throw new Error("Expected at least one seeded office");
  return office.id;
}

describe("Office Financials MSW contract", () => {
  describe("happy paths", () => {
    it("supports pending -> approved -> disbursed with atomic credit ledger entry and wallet balance increase", async () => {
      const officeId = firstOfficeId();
      const walletsBefore = PaginatedOfficeWalletsResponseSchema.parse(
        await api.office.wallets.list(officeId)
      );
      const reqList = await api.office.requisitions.list(officeId);
      const pending = reqList.items[0];
      const requesterWalletBefore = walletsBefore.items.find(
        (w) => w.userId === pending.requestedByUserId
      )!;

      const updatedAmount = OfficeRequisitionDtoSchema.parse(
        await api.office.requisitions.updateAmount(officeId, pending.id, { amountMinor: 30000 })
      );
      expect(updatedAmount.amountMinor).toBe(30000);

      const approved = TransitionRequisitionResponseSchema.parse(
        await api.office.requisitions.transition(officeId, pending.id, { action: "approve" })
      );
      expect(approved.requisition.status).toBe("approved");
      expect(approved.requisition.decidedBy).not.toBeNull();
      expect(approved.requisition.decidedAt).not.toBeNull();
      expect(approved.ledgerTransaction).toBeNull();

      const disbursed = TransitionRequisitionResponseSchema.parse(
        await api.office.requisitions.transition(officeId, pending.id, { action: "disburse" })
      );
      expect(disbursed.requisition.status).toBe("disbursed");
      expect(disbursed.ledgerTransaction?.type).toBe("credit");
      expect(disbursed.ledgerTransaction?.referenceType).toBe("requisition");
      expect(disbursed.ledgerTransaction?.amountMinor).toBe(30000);
      expect(disbursed.ledgerTransaction?.balanceAfterMinor).toBe(
        requesterWalletBefore.balanceMinor + 30000
      );

      const txns = PaginatedOfficeWalletTransactionsResponseSchema.parse(
        await api.office.wallets.listTransactions(officeId, requesterWalletBefore.id)
      );
      expect(txns.items[0]?.id).toBe(disbursed.ledgerTransaction?.id);
    });

    it("allows wallets to go negative on expense creation and creates expense_reversal credit on archive", async () => {
      const officeId = firstOfficeId();
      const walletsBefore = await api.office.wallets.list(officeId);
      const actorWallet = walletsBefore.items[1] ?? walletsBefore.items[0];
      const hugeExpenseAmount = actorWallet.balanceMinor + 150000;

      const files = await api.office.files.list(officeId);
      const targetFile = files.items[0];

      const expense = OfficeExpenseDtoSchema.parse(
        await api.office.expenses.create(officeId, {
          fileId: targetFile.id,
          currency: targetFile.currency,
          amountMinor: hugeExpenseAmount,
          description: "Emergency port crane hire",
        })
      );
      expect(expense.amountMinor).toBe(hugeExpenseAmount);

      const walletsAfterDebit = await api.office.wallets.list(officeId);
      const debitedWallet = walletsAfterDebit.items.find((w) => w.id === actorWallet.id)!;
      expect(debitedWallet.balanceMinor).toBe(-150000);

      const fileAfterDebit = await api.office.files.get(officeId, targetFile.id);
      expect(fileAfterDebit.totalExpensesMinor).toBe(
        targetFile.totalExpensesMinor + hugeExpenseAmount
      );

      const archived = OfficeExpenseDtoSchema.parse(
        await api.office.expenses.archive(officeId, expense.id, { archived: true })
      );
      expect(archived.lifecycleStatus).toBe("archived");

      const txns = await api.office.wallets.listTransactions(officeId, actorWallet.id);
      expect(txns.items[0]?.referenceType).toBe("expense_reversal");
      expect(txns.items[0]?.type).toBe("credit");
      expect(txns.items[1]?.referenceType).toBe("expense");
      expect(txns.items[1]?.type).toBe("debit");

      const walletsAfterReversal = await api.office.wallets.list(officeId);
      const restoredWallet = walletsAfterReversal.items.find((w) => w.id === actorWallet.id)!;
      expect(restoredWallet.balanceMinor).toBe(actorWallet.balanceMinor);
    });

    it("populates decidedBy, decidedAt, and rejectionReason when rejecting", async () => {
      const officeId = firstOfficeId();
      const created = await api.office.requisitions.create(officeId, {
        purpose: "Unplanned travel",
        currency: (await api.office.wallets.list(officeId)).items[0].currency,
        amountMinor: 12000,
      });

      const rejected = TransitionRequisitionResponseSchema.parse(
        await api.office.requisitions.transition(officeId, created.id, {
          action: "reject",
          rejectionReason: "Out of quarterly budget",
        })
      );
      expect(rejected.requisition.status).toBe("rejected");
      expect(rejected.requisition.rejectionReason).toBe("Out of quarterly budget");
      expect(rejected.requisition.decidedBy).not.toBeNull();
      expect(rejected.ledgerTransaction).toBeNull();
    });
  });

  describe("error cases", () => {
    it("enforces 409 REQUISITION_INVALID_TRANSITION, 403 self-approval, and 422 currency/reason rules", async () => {
      const officeId = firstOfficeId();
      const pending = (await api.office.requisitions.list(officeId)).items[0];

      // pending -> disburse is invalid
      const badTransition = await rawRequest(
        `/offices/${officeId}/requisitions/${pending.id}/transition`,
        { method: "POST", body: { action: "disburse" } }
      );
      expect(badTransition.status).toBe(409);
      expect(ApiErrorSchema.parse(badTransition.body).error.code).toBe(
        OFFICE_ERROR_CODES.requisitionInvalidTransition
      );

      // reject without rejectionReason -> 422
      const missingReason = await rawRequest(
        `/offices/${officeId}/requisitions/${pending.id}/transition`,
        { method: "POST", body: { action: "reject", rejectionReason: "   " } }
      );
      expect(missingReason.status).toBe(422);

      // self-approval -> 403 FORBIDDEN
      const selfApproveRes = await fetch(
        `${TEST_API_BASE_URL}/offices/${officeId}/requisitions/${pending.id}/transition`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-mock-actor-user-id": pending.requestedByUserId,
          },
          body: JSON.stringify({ action: "approve" }),
        }
      );
      expect(selfApproveRes.status).toBe(403);
      expect(ApiErrorSchema.parse(await selfApproveRes.json()).error.code).toBe("FORBIDDEN");

      // expense currency mismatch against linked file -> 422
      const file = (await api.office.files.list(officeId)).items[0];
      const otherCurrency = file.currency === "USD" ? "EUR" : "USD";
      const mismatchRes = await rawRequest(`/offices/${officeId}/expenses`, {
        method: "POST",
        body: {
          fileId: file.id,
          currency: otherCurrency,
          amountMinor: 1000,
          description: "Wrong currency",
        },
      });
      expect(mismatchRes.status).toBe(422);
      const err422 = ApiErrorSchema.parse(mismatchRes.body);
      expect(err422.error.details?.[0]?.field).toBe("currency");
    });
  });
});
