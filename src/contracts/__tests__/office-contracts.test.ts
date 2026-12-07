import { describe, expect, it } from "vitest";
import {
  AdvanceOfficeFileStageRequestSchema,
  ArchiveOfficeClientRequestSchema,
  ArchiveOfficeFileRequestSchema,
  CreateOfficeClientRequestSchema,
  CreateOfficeExpenseRequestSchema,
  CreateOfficeFileRequestSchema,
  CreateOfficeRequisitionRequestSchema,
  DisburseRequisitionResponseSchema,
  MAX_MINOR_AMOUNT,
  OFFICE_ERROR_CODES,
  OFFICE_PERMISSION_KEYS,
  OfficeClientDtoSchema,
  OfficeConfiguredFieldsSchema,
  OfficeExpenseDtoSchema,
  OfficeFileDtoSchema,
  OfficeRequisitionDtoSchema,
  OfficeRouteParamsSchema,
  OfficeStaffDtoSchema,
  OfficeWalletDtoSchema,
  OfficeWalletTransactionDtoSchema,
  TransitionOfficeRequisitionRequestSchema,
  UpdateOfficeClientRequestSchema,
  UpdateOfficeFileRequestSchema,
  UpdateOfficeRequisitionAmountRequestSchema,
  UpdateOfficeStaffRequestSchema,
  isValidRequisitionTransition,
  resolveRequisitionActionTarget,
} from "../index";

const UUID_V7_OFFICE = "0195a1b2-3c4d-7e8f-9a0b-1c2d3e4f5a60";
const UUID_V7_USER = "0195a1b2-3c4d-7e8f-9a0b-1c2d3e4f5a61";
const UUID_V7_FILE = "0195a1b2-3c4d-7e8f-9a0b-1c2d3e4f5a62";
const UUID_V7_CLIENT = "0195a1b2-3c4d-7e8f-9a0b-1c2d3e4f5a63";
const UUID_V7_WORKFLOW = "0195a1b2-3c4d-7e8f-9a0b-1c2d3e4f5a64";
const UUID_V7_REQ = "0195a1b2-3c4d-7e8f-9a0b-1c2d3e4f5a65";
const UUID_V7_EXP = "0195a1b2-3c4d-7e8f-9a0b-1c2d3e4f5a66";
const UUID_V7_WALLET = "0195a1b2-3c4d-7e8f-9a0b-1c2d3e4f5a67";
const UUID_V7_TXN = "0195a1b2-3c4d-7e8f-9a0b-1c2d3e4f5a68";
const UUID_V7_STAFF = "0195a1b2-3c4d-7e8f-9a0b-1c2d3e4f5a69";

describe("Office workspace proposed contracts", () => {
  describe("happy paths", () => {
    it("validates OfficeRouteParamsSchema with a UUIDv7 officeId", () => {
      const parsed = OfficeRouteParamsSchema.parse({ officeId: UUID_V7_OFFICE });
      expect(parsed.officeId).toBe(UUID_V7_OFFICE);
    });

    it("validates dynamic OfficeConfiguredFieldsSchema values without hard-coded columns", () => {
      const parsed = OfficeConfiguredFieldsSchema.parse({
        category: "Shipping Agency",
        contactPerson: "Golam Moula",
        creditLimit: 50000,
        vip: true,
        notes: null,
      });
      expect(parsed.category).toBe("Shipping Agency");
      expect(parsed.creditLimit).toBe(50000);
    });

    it("validates OfficeFileDto and file write/stage/archive requests", () => {
      const fileDto = OfficeFileDtoSchema.parse({
        id: UUID_V7_FILE,
        officeId: UUID_V7_OFFICE,
        fileCode: "FILE-122602",
        title: "f2",
        clientId: UUID_V7_CLIENT,
        clientName: "c1",
        workflowId: UUID_V7_WORKFLOW,
        stageKey: "completed",
        stageLabel: "Completed",
        isTerminalStage: true,
        stageEnteredAt: "2026-12-05T06:00:00.000Z",
        lifecycleStatus: "active",
        currency: "USD",
        totalExpensesMinor: 32455800,
        fields: { vesselName: "MV Meghna Harmony" },
        attachments: [],
        invoices: [],
        createdAt: "2026-12-03T00:00:00.000Z",
        updatedAt: "2026-12-05T06:00:00.000Z",
        archivedAt: null,
      });
      expect(fileDto.totalExpensesMinor).toBe(32455800);
      expect(fileDto.isTerminalStage).toBe(true);

      expect(
        CreateOfficeFileRequestSchema.parse({
          fileCode: "FILE-122603",
          title: "f3",
          clientId: UUID_V7_CLIENT,
          fields: { priority: "High" },
        }).fileCode
      ).toBe("FILE-122603");

      expect(
        UpdateOfficeFileRequestSchema.parse({
          title: "Updated f3",
        }).title
      ).toBe("Updated f3");

      expect(
        AdvanceOfficeFileStageRequestSchema.parse({
          targetStageKey: "completed",
        }).targetStageKey
      ).toBe("completed");

      expect(
        ArchiveOfficeFileRequestSchema.parse({
          archived: true,
        }).archived
      ).toBe(true);
    });

    it("validates allowed requisition state transitions and atomic disburse response", () => {
      expect(isValidRequisitionTransition("pending", resolveRequisitionActionTarget("approve"))).toBe(true);
      expect(isValidRequisitionTransition("pending", resolveRequisitionActionTarget("reject"))).toBe(true);
      expect(isValidRequisitionTransition("approved", resolveRequisitionActionTarget("disburse"))).toBe(true);
      expect(isValidRequisitionTransition("approved", resolveRequisitionActionTarget("reject"))).toBe(true);

      const requisition = OfficeRequisitionDtoSchema.parse({
        id: UUID_V7_REQ,
        officeId: UUID_V7_OFFICE,
        requisitionNo: "REQ-001",
        requestedByUserId: UUID_V7_USER,
        requestedByName: "Golam Moula",
        fileId: UUID_V7_FILE,
        fileLabel: "FILE-122602",
        purpose: "Port clearance fees",
        currency: "USD",
        amountMinor: 567700,
        status: "disbursed",
        lifecycleStatus: "active",
        fields: { category: "Port & Customs" },
        requestedAt: "2026-12-03T08:00:00.000Z",
        disbursedAt: "2026-12-03T10:00:00.000Z",
        updatedAt: "2026-12-03T10:00:00.000Z",
      });

      const ledgerEntry = OfficeWalletTransactionDtoSchema.parse({
        id: UUID_V7_TXN,
        officeId: UUID_V7_OFFICE,
        walletId: UUID_V7_WALLET,
        userId: UUID_V7_USER,
        type: "credit",
        currency: "USD",
        amountMinor: 567700,
        balanceAfterMinor: -31665900,
        description: "Disbursed funds for Req: Port clearance fees",
        referenceType: "requisition",
        referenceId: UUID_V7_REQ,
        occurredAt: "2026-12-03T10:00:00.000Z",
      });

      const wallet = OfficeWalletDtoSchema.parse({
        id: UUID_V7_WALLET,
        officeId: UUID_V7_OFFICE,
        userId: UUID_V7_USER,
        staffName: "Golam Moula",
        staffEmail: "golammoula927@gmail.com",
        officeRole: "Owner",
        staffStatus: "active",
        currency: "USD",
        balanceMinor: -31665900,
        updatedAt: "2026-12-03T10:00:00.000Z",
      });

      const disbursed = DisburseRequisitionResponseSchema.parse({
        requisition,
        ledgerEntry,
        wallet,
      });
      expect(disbursed.ledgerEntry.type).toBe("credit");
      expect(disbursed.wallet.balanceMinor).toBe(-31665900);
    });

    it("validates Expense, Client, and Staff DTOs and write payloads", () => {
      const exp = OfficeExpenseDtoSchema.parse({
        id: UUID_V7_EXP,
        officeId: UUID_V7_OFFICE,
        recordNo: "REC-001",
        spentByUserId: UUID_V7_USER,
        spentByName: "Golam Moula",
        fileId: UUID_V7_FILE,
        fileLabel: "FILE-122602",
        currency: "USD",
        amountMinor: 32432400,
        description: "Customs clearance",
        lifecycleStatus: "active",
        fields: { category: "Port & Customs" },
        spentAt: "2026-12-03T09:00:00.000Z",
        createdAt: "2026-12-03T09:00:00.000Z",
      });
      expect(exp.amountMinor).toBe(32432400);

      const client = OfficeClientDtoSchema.parse({
        id: UUID_V7_CLIENT,
        officeId: UUID_V7_OFFICE,
        code: "CLI-001",
        name: "Apex Shipping Lines Ltd.",
        lifecycleStatus: "active",
        fields: { category: "Shipping Agency", contactPerson: "Captain Rahim" },
        createdAt: "2026-12-03T00:00:00.000Z",
        updatedAt: "2026-12-03T00:00:00.000Z",
        archivedAt: null,
      });
      expect(client.lifecycleStatus).toBe("active");

      const staff = OfficeStaffDtoSchema.parse({
        id: UUID_V7_STAFF,
        officeId: UUID_V7_OFFICE,
        userId: UUID_V7_USER,
        staffCode: "STF-001",
        name: "Golam Moula",
        email: "golammoula927@gmail.com",
        officeRole: "Owner",
        staffStatus: "on_leave",
        currency: "BDT",
        walletBalanceMinor: 2500000,
        fields: { department: "Operations" },
        joinedAt: "2026-11-24T00:00:00.000Z",
        updatedAt: "2026-12-03T00:00:00.000Z",
      });
      expect(staff.staffStatus).toBe("on_leave");
      expect(staff.walletBalanceMinor).toBe(2500000);

      expect(
        CreateOfficeClientRequestSchema.parse({ name: "c1", fields: { phone: "+8801700000000" } }).name
      ).toBe("c1");
      expect(ArchiveOfficeClientRequestSchema.parse({ archived: true }).archived).toBe(true);
      expect(UpdateOfficeStaffRequestSchema.parse({ staffStatus: "active" }).staffStatus).toBe("active");
    });

    it("exports expected office error codes and permission keys", () => {
      expect(OFFICE_ERROR_CODES.recordArchived).toBe("OFFICE_RECORD_ARCHIVED");
      expect(OFFICE_ERROR_CODES.requisitionInvalidTransition).toBe("REQUISITION_INVALID_TRANSITION");
      expect(OFFICE_PERMISSION_KEYS.filesArchive).toBe("office:files:archive");
      expect(OFFICE_PERMISSION_KEYS.requisitionsApprove).toBe("office:requisitions:approve");
      expect(OFFICE_PERMISSION_KEYS.requisitionsDisburse).toBe("office:requisitions:disburse");
    });
  });

  describe("edge cases", () => {
    it("accepts empty configured fields object and boundary MAX_MINOR_AMOUNT integers", () => {
      expect(OfficeConfiguredFieldsSchema.parse({})).toEqual({});
      expect(
        CreateOfficeRequisitionRequestSchema.parse({
          purpose: "Max ceiling disbursement",
          currency: "JPY",
          amountMinor: MAX_MINOR_AMOUNT,
        }).amountMinor
      ).toBe(MAX_MINOR_AMOUNT);
      expect(
        UpdateOfficeRequisitionAmountRequestSchema.parse({ amountMinor: 1 }).amountMinor
      ).toBe(1);
    });

    it("allows signed negative wallet balances when expenses exceed disbursements", () => {
      const wallet = OfficeWalletDtoSchema.parse({
        id: UUID_V7_WALLET,
        officeId: UUID_V7_OFFICE,
        userId: UUID_V7_USER,
        staffName: "Golam Moula",
        staffEmail: "golammoula927@gmail.com",
        officeRole: "Owner",
        staffStatus: "active",
        currency: "USD",
        balanceMinor: -MAX_MINOR_AMOUNT,
        updatedAt: "2026-12-03T10:00:00.000Z",
      });
      expect(wallet.balanceMinor).toBe(-MAX_MINOR_AMOUNT);
    });
  });

  describe("error cases", () => {
    it("rejects zero, negative, float, and over-max amounts on requisitions and expenses", () => {
      for (const badAmount of [0, -100, 12.5, MAX_MINOR_AMOUNT + 1]) {
        expect(
          CreateOfficeRequisitionRequestSchema.safeParse({
            purpose: "Invalid amount",
            currency: "USD",
            amountMinor: badAmount,
          }).success
        ).toBe(false);

        expect(
          UpdateOfficeRequisitionAmountRequestSchema.safeParse({
            amountMinor: badAmount,
          }).success
        ).toBe(false);

        expect(
          CreateOfficeExpenseRequestSchema.safeParse({
            currency: "USD",
            amountMinor: badAmount,
            description: "Invalid expense",
          }).success
        ).toBe(false);
      }
    });

    it("flags invalid requisition lifecycle transitions", () => {
      expect(isValidRequisitionTransition("pending", "disbursed")).toBe(false);
      expect(isValidRequisitionTransition("approved", "approved")).toBe(false);
      expect(isValidRequisitionTransition("disbursed", "approved")).toBe(false);
      expect(isValidRequisitionTransition("disbursed", "rejected")).toBe(false);
      expect(isValidRequisitionTransition("rejected", "approved")).toBe(false);
      expect(isValidRequisitionTransition("rejected", "disbursed")).toBe(false);
    });

    it("rejects empty update payloads and unknown strict keys", () => {
      expect(UpdateOfficeFileRequestSchema.safeParse({}).success).toBe(false);
      expect(UpdateOfficeClientRequestSchema.safeParse({}).success).toBe(false);
      expect(UpdateOfficeStaffRequestSchema.safeParse({}).success).toBe(false);

      expect(
        UpdateOfficeFileRequestSchema.safeParse({
          title: "Ok",
          unknownProp: true,
        }).success
      ).toBe(false);

      expect(
        TransitionOfficeRequisitionRequestSchema.safeParse({
          action: "disburse",
          extraField: "nope",
        }).success
      ).toBe(false);
    });

    it("rejects non-UUIDv7 office ids and invalid configured field keys or nested objects", () => {
      expect(
        OfficeRouteParamsSchema.safeParse({
          officeId: "550e8400-e29b-41d4-a716-446655440000", // UUIDv4, not v7
        }).success
      ).toBe(false);

      expect(
        OfficeConfiguredFieldsSchema.safeParse({
          "123bad": "value",
        }).success
      ).toBe(false);

      expect(
        OfficeConfiguredFieldsSchema.safeParse({
          nested: { bad: true },
        }).success
      ).toBe(false);
    });
  });
});
