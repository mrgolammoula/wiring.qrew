// @upstream pending
// PROPOSED ADDITIONS TO qrew1 — shared Office workspace contract primitives, error codes,
// permission keys, route params, and dynamic config-driven field maps (driven by
// src/lib/office-sections-config.ts). Listed in src/contracts/AGENTS.md.
import { z } from "zod";
import { UuidV7Schema } from "../qrew1/common";
import { MAX_MINOR_AMOUNT } from "./currency";

/** Error codes returned by Office workspace endpoints (alongside qrew1's VALIDATION_ERROR, FORBIDDEN, ...). */
export const OFFICE_ERROR_CODES = {
  /** 404: office does not exist in caller scope. */
  officeNotFound: "OFFICE_NOT_FOUND",
  /** 404: file does not exist in this office. */
  fileNotFound: "OFFICE_FILE_NOT_FOUND",
  /** 404: client does not exist in this office. */
  clientNotFound: "OFFICE_CLIENT_NOT_FOUND",
  /** 404: staff assignment does not exist in this office. */
  staffNotFound: "OFFICE_STAFF_NOT_FOUND",
  /** 404: requisition does not exist in this office. */
  requisitionNotFound: "OFFICE_REQUISITION_NOT_FOUND",
  /** 404: expense does not exist in this office. */
  expenseNotFound: "OFFICE_EXPENSE_NOT_FOUND",
  /** 404: wallet does not exist for this staff member in this office. */
  walletNotFound: "OFFICE_WALLET_NOT_FOUND",
  /** 409: archived records are read-only until unarchived. */
  recordArchived: "OFFICE_RECORD_ARCHIVED",
  /** 409: invalid requisition lifecycle transition (e.g. disbursed -> approve). */
  requisitionInvalidTransition: "REQUISITION_INVALID_TRANSITION",
  /** 409/422: file workflow stage transition is invalid for the current workflow. */
  fileStageInvalid: "OFFICE_FILE_STAGE_INVALID",
  /** 422: request validation failed (one details[] entry per field). */
  validationError: "VALIDATION_ERROR",
} as const;

export type OfficeErrorCode = (typeof OFFICE_ERROR_CODES)[keyof typeof OFFICE_ERROR_CODES];

/** Permission keys enforced by Office workspace endpoints. */
export const OFFICE_PERMISSION_KEYS = {
  filesRead: "office:files:read",
  filesWrite: "office:files:write",
  filesArchive: "office:files:archive",
  filesStageAdvance: "office:files:stage:advance",
  expensesRead: "office:expenses:read",
  expensesWrite: "office:expenses:write",
  expensesArchive: "office:expenses:archive",
  requisitionsRead: "office:requisitions:read",
  requisitionsCreate: "office:requisitions:create",
  requisitionsUpdateAmount: "office:requisitions:update-amount",
  requisitionsApprove: "office:requisitions:approve",
  requisitionsReject: "office:requisitions:reject",
  requisitionsDisburse: "office:requisitions:disburse",
  walletsRead: "office:wallets:read",
  clientsRead: "office:clients:read",
  clientsWrite: "office:clients:write",
  clientsArchive: "office:clients:archive",
  staffsRead: "office:staffs:read",
  staffsWrite: "office:staffs:write",
} as const;

export type OfficePermissionKey = (typeof OFFICE_PERMISSION_KEYS)[keyof typeof OFFICE_PERMISSION_KEYS];

/** Route parameters for every `/api/v1/offices/{officeId}/...` endpoint. */
export const OfficeRouteParamsSchema = z
  .object({
    officeId: UuidV7Schema,
  })
  .strict();

export type OfficeRouteParams = z.infer<typeof OfficeRouteParamsSchema>;

/** Soft-archive lifecycle state shared across Office files, clients, expenses, and requisitions. */
export const OfficeRecordLifecycleStatusSchema = z.enum(["active", "archived"]);

export type OfficeRecordLifecycleStatus = z.infer<typeof OfficeRecordLifecycleStatusSchema>;

/** Allowed scalar values for dynamic fields configured in `office-sections-config.ts`. */
export const OfficeConfiguredFieldValueSchema = z.union([
  z.string(),
  z.number().finite(),
  z.boolean(),
  z.null(),
]);

export type OfficeConfiguredFieldValue = z.infer<typeof OfficeConfiguredFieldValueSchema>;

export const OfficeConfiguredFieldKeySchema = z
  .string()
  .trim()
  .min(1)
  .max(64)
  .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/, "Expected alphanumeric/underscore field key");

/**
 * Dynamic key-value map driven by `OfficePageConfig.fields` in `src/lib/office-sections-config.ts`.
 * No hard-coded office-specific columns (such as `category` or `contactPerson`) live here.
 */
export const OfficeConfiguredFieldsSchema = z.record(
  OfficeConfiguredFieldKeySchema,
  OfficeConfiguredFieldValueSchema
);

export type OfficeConfiguredFields = z.infer<typeof OfficeConfiguredFieldsSchema>;

/** Strictly positive monetary amount in integer minor units (e.g. cents, poisha); rejects 0, negatives, floats. */
export const PositiveMinorAmountSchema = z.int().min(1).max(MAX_MINOR_AMOUNT);

/** Signed monetary balance/delta in integer minor units (wallets can go negative when expenses exceed disbursements). */
export const SignedMinorAmountSchema = z.int().min(-MAX_MINOR_AMOUNT).max(MAX_MINOR_AMOUNT);

/** Non-empty ISO 8601 timestamp string. */
export const IsoDateTimeSchema = z.string().trim().min(1);
