"use client";

import React, { useMemo, useState } from "react";
import { useQrewStore } from "@/components/providers/StoreProvider";
import { useUiFeedback } from "@/components/providers/UiFeedbackProvider";
import { QrewIcon } from "@/components/ui/Icons";
import type { PlanEntitlement, SubscriptionPlan } from "@/lib/types";

function getBaselineEntitlements(plans: SubscriptionPlan[]): PlanEntitlement[] {
  const starter = plans.find((p) => p.key === "Starter") || plans[0];
  if (starter && starter.entitlements.length > 0) {
    return starter.entitlements.map((e, idx) => ({
      name: e.name,
      included: idx < 6,
    }));
  }
  return [
    { name: "Advanced Dynamic Formula Invoicing", included: true },
    { name: "Multi-Currency & Real-Time FX Conversion", included: true },
    { name: "Custom RBAC Role Matrix Builder", included: true },
    { name: "REST API & Webhooks Access", included: false },
    { name: "Custom Domain & Tenant White-labeling", included: false },
    { name: "Dedicated Account Manager & 99.99% SLA", included: false },
  ];
}

export function PlanEditorModalContent({
  existingPlan,
  onCancel,
  onRequestDelete,
}: {
  existingPlan: SubscriptionPlan | null;
  onCancel: () => void;
  onRequestDelete?: (plan: SubscriptionPlan) => void;
}) {
  const { store, mutate } = useQrewStore();
  const { showToast, closeModal } = useUiFeedback();
  const isCreate = !existingPlan;
  const canEditName = isCreate || Boolean(existingPlan?.isCustom);
  const isCustomTier = isCreate || Boolean(existingPlan?.isCustom);

  const initialEntitlements = useMemo(() => {
    if (existingPlan) {
      return existingPlan.entitlements.map((e) => ({ name: e.name, included: Boolean(e.included) }));
    }
    return getBaselineEntitlements(store.getSubscriptionPlans());
  }, [existingPlan, store]);

  const [name, setName] = useState(existingPlan?.name || "");
  const [tagline, setTagline] = useState(existingPlan?.tagline || "");
  const [monthlyPrice, setMonthlyPrice] = useState(String(existingPlan?.monthlyPrice ?? 249));
  const [annualPrice, setAnnualPrice] = useState(String(existingPlan?.annualPrice ?? 199));
  const [badge, setBadge] = useState(existingPlan ? existingPlan.badge || "" : "Custom Tier");
  const [isPopular, setIsPopular] = useState(Boolean(existingPlan?.isPopular));
  const [offices, setOffices] = useState(String(existingPlan?.quotas.offices ?? 10));
  const [staff, setStaff] = useState(String(existingPlan?.quotas.staff ?? 50));
  const [storageGB, setStorageGB] = useState(String(existingPlan?.quotas.storageGB ?? 250));
  const [invoicesPerMonth, setInvoicesPerMonth] = useState(
    String(existingPlan?.quotas.invoicesPerMonth ?? 2500)
  );
  const [auditRetention, setAuditRetention] = useState(existingPlan?.auditRetention || "1 Year");
  const [supportSla, setSupportSla] = useState(existingPlan?.supportSla || "4h Priority");
  const [entitlements, setEntitlements] = useState<PlanEntitlement[]>(initialEntitlements);
  const [newFeatureName, setNewFeatureName] = useState("");

  const handleToggleEntitlement = (idx: number, checked: boolean) => {
    setEntitlements((prev) => prev.map((e, i) => (i === idx ? { ...e, included: checked } : e)));
  };

  const handleRemoveEntitlement = (idx: number) => {
    setEntitlements((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAddFeature = () => {
    const val = newFeatureName.trim();
    if (!val) return;
    if (entitlements.some((e) => e.name.toLowerCase() === val.toLowerCase())) {
      showToast("That feature is already in the list", "warning");
      return;
    }
    setEntitlements((prev) => [...prev, { name: val, included: true }]);
    setNewFeatureName("");
  };

  const handleSave = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmedName = name.trim();
    if (canEditName && !trimmedName) {
      showToast("Please enter a tier name", "danger");
      return;
    }

    const parsedMonthly = parseFloat(monthlyPrice);
    const parsedAnnual = parseFloat(annualPrice);
    const cleanMonthly = Number.isFinite(parsedMonthly) ? Math.max(0, parsedMonthly) : 0;
    const cleanAnnual = Number.isFinite(parsedAnnual) ? Math.max(0, parsedAnnual) : 0;

    const cleanQuotas = {
      offices: Math.max(1, parseInt(offices, 10) || 1),
      staff: Math.max(1, parseInt(staff, 10) || 1),
      storageGB: Math.max(1, parseInt(storageGB, 10) || 1),
      invoicesPerMonth: Math.max(1, parseInt(invoicesPerMonth, 10) || 100),
    };

    try {
      if (isCreate) {
        const created = mutate((s) =>
          s.createSubscriptionPlan({
            name: trimmedName,
            key: trimmedName,
            tagline: tagline.trim(),
            badge: badge.trim(),
            monthlyPrice: cleanMonthly,
            annualPrice: cleanAnnual,
            isPopular,
            auditRetention: auditRetention.trim() || "1 Year",
            supportSla: supportSla.trim() || "4h Priority",
            quotas: cleanQuotas,
            entitlements,
          })
        );
        closeModal();
        showToast(`Created custom tier "${created.name}" ($${created.monthlyPrice}/mo)`, "success");
      } else if (existingPlan) {
        mutate((s) =>
          s.updateSubscriptionPlan(existingPlan.id, {
            ...(canEditName ? { name: trimmedName, key: trimmedName } : {}),
            tagline: tagline.trim(),
            badge: badge.trim(),
            monthlyPrice: cleanMonthly,
            annualPrice: cleanAnnual,
            isPopular,
            ...(isCustomTier
              ? {
                  auditRetention: auditRetention.trim() || "1 Year",
                  supportSla: supportSla.trim() || "4h Priority",
                }
              : {}),
            quotas: cleanQuotas,
            entitlements,
          })
        );
        closeModal();
        showToast(
          `Updated pricing, quotas & features for ${canEditName ? trimmedName : existingPlan.name} ($${cleanMonthly}/mo)`,
          "success"
        );
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not save subscription tier", "danger");
    }
  };

  return (
    <>
      <div className="modal-body" id="modal-body">
        <form
          id="plan-editor-form"
          onSubmit={handleSave}
          style={{ display: "flex", flexDirection: "column", gap: "18px", width: "100%", boxSizing: "border-box" }}
        >
          {!isCreate && existingPlan ? (
            <div
              style={{
                background: "var(--color-surface-nested)",
                padding: "14px 18px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                boxSizing: "border-box",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    color: "var(--color-text-muted)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {existingPlan.isCustom ? "Custom Subscription Tier" : "Subscription Tier"}
                </div>
                <div style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-primary)" }}>
                  {existingPlan.name}
                </div>
              </div>
              <span
                className="badge"
                style={{
                  background: "var(--color-surface)",
                  color: "var(--color-text-muted)",
                  border: "1px solid var(--color-border)",
                  fontSize: "11.5px",
                  fontWeight: 600,
                }}
              >
                ID: {existingPlan.id}
              </span>
            </div>
          ) : (
            <div
              style={{
                background: "var(--color-surface-nested)",
                padding: "12px 16px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--color-border)",
                fontSize: "12.5px",
                color: "var(--color-text-muted)",
                lineHeight: 1.45,
              }}
            >
              Define a custom commercial tier with its own pricing, resource limits, SLA guarantees, and unlocked feature entitlements.
            </div>
          )}

          {/* Tier Name & Tagline */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: canEditName ? "1fr 1.5fr" : "1fr",
              gap: "14px",
            }}
          >
            {canEditName ? (
              <div>
                <label
                  className="form-label"
                  style={{
                    fontSize: "12.5px",
                    fontWeight: 600,
                    color: "var(--color-text-primary)",
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  Tier Name <span style={{ color: "var(--color-danger)" }}>*</span>
                </label>
                <input
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Maritime VIP, Custom Fleet"
                  style={{ width: "100%", boxSizing: "border-box", fontSize: "13.5px", fontWeight: 600 }}
                  required
                />
              </div>
            ) : null}
            <div>
              <label
                className="form-label"
                style={{
                  fontSize: "12.5px",
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Tier Description &amp; Target Audience
              </label>
              <input
                type="text"
                className="form-input"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="e.g. Tailored for high-volume port operators."
                style={{ width: "100%", boxSizing: "border-box", fontSize: "13px" }}
              />
            </div>
          </div>

          {/* Pricing Fields */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label
                className="form-label"
                style={{
                  fontSize: "12.5px",
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Monthly Price (USD) <span style={{ color: "var(--color-danger)" }}>*</span>
              </label>
              <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                <span
                  style={{
                    position: "absolute",
                    left: "12px",
                    color: "var(--color-text-muted)",
                    fontWeight: 600,
                    fontSize: "14px",
                  }}
                >
                  $
                </span>
                <input
                  type="number"
                  className="form-input"
                  value={monthlyPrice}
                  onChange={(e) => setMonthlyPrice(e.target.value)}
                  min={0}
                  max={99999}
                  step={1}
                  style={{
                    paddingLeft: "28px",
                    width: "100%",
                    boxSizing: "border-box",
                    fontSize: "15px",
                    fontWeight: 600,
                  }}
                  required
                />
              </div>
              <div className="form-hint" style={{ marginTop: "4px" }}>
                Billed every month
              </div>
            </div>

            <div>
              <label
                className="form-label"
                style={{
                  fontSize: "12.5px",
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Annual Rate (USD/mo) <span style={{ color: "var(--color-danger)" }}>*</span>
              </label>
              <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                <span
                  style={{
                    position: "absolute",
                    left: "12px",
                    color: "var(--color-text-muted)",
                    fontWeight: 600,
                    fontSize: "14px",
                  }}
                >
                  $
                </span>
                <input
                  type="number"
                  className="form-input"
                  value={annualPrice}
                  onChange={(e) => setAnnualPrice(e.target.value)}
                  min={0}
                  max={99999}
                  step={1}
                  style={{
                    paddingLeft: "28px",
                    width: "100%",
                    boxSizing: "border-box",
                    fontSize: "15px",
                    fontWeight: 600,
                  }}
                  required
                />
              </div>
              <div className="form-hint" style={{ marginTop: "4px" }}>
                Discounted annual rate (per month)
              </div>
            </div>
          </div>

          {/* Badge & Popular Check */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px", alignItems: "center" }}>
            <div>
              <label
                className="form-label"
                style={{
                  fontSize: "12.5px",
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Badge Label (optional)
              </label>
              <input
                type="text"
                className="form-input"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="e.g. Custom Tier, Most Popular, Best Value"
                style={{ width: "100%", boxSizing: "border-box", fontSize: "13px" }}
              />
            </div>
            <div style={{ paddingTop: "22px" }}>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "13px",
                  fontWeight: 500,
                  cursor: "pointer",
                  userSelect: "none",
                }}
              >
                <input
                  type="checkbox"
                  checked={isPopular}
                  onChange={(e) => setIsPopular(e.target.checked)}
                  style={{ width: "16px", height: "16px", cursor: "pointer" }}
                />
                <span>Mark Popular</span>
              </label>
            </div>
          </div>

          {/* Resource Quotas */}
          <div style={{ paddingTop: "14px", borderTop: "1px solid var(--color-border)" }}>
            <div
              style={{
                fontSize: "12px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
                color: "var(--color-text-muted)",
                marginBottom: "12px",
              }}
            >
              Resource Limits &amp; Quotas
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
              <div>
                <label
                  className="form-label"
                  style={{ fontSize: "12px", fontWeight: 500, color: "var(--color-text-muted)", display: "block", marginBottom: "4px" }}
                >
                  Max Offices
                </label>
                <input
                  type="number"
                  className="form-input"
                  value={offices}
                  onChange={(e) => setOffices(e.target.value)}
                  min={1}
                  max={999}
                  style={{ width: "100%", boxSizing: "border-box", fontSize: "13px" }}
                />
              </div>
              <div>
                <label
                  className="form-label"
                  style={{ fontSize: "12px", fontWeight: 500, color: "var(--color-text-muted)", display: "block", marginBottom: "4px" }}
                >
                  Max Staff Seats
                </label>
                <input
                  type="number"
                  className="form-input"
                  value={staff}
                  onChange={(e) => setStaff(e.target.value)}
                  min={1}
                  max={9999}
                  style={{ width: "100%", boxSizing: "border-box", fontSize: "13px" }}
                />
              </div>
              <div>
                <label
                  className="form-label"
                  style={{ fontSize: "12px", fontWeight: 500, color: "var(--color-text-muted)", display: "block", marginBottom: "4px" }}
                >
                  Storage (GB)
                </label>
                <input
                  type="number"
                  className="form-input"
                  value={storageGB}
                  onChange={(e) => setStorageGB(e.target.value)}
                  min={1}
                  max={10000}
                  style={{ width: "100%", boxSizing: "border-box", fontSize: "13px" }}
                />
              </div>
              <div>
                <label
                  className="form-label"
                  style={{ fontSize: "12px", fontWeight: 500, color: "var(--color-text-muted)", display: "block", marginBottom: "4px" }}
                >
                  Invoices / mo
                </label>
                <input
                  type="number"
                  className="form-input"
                  value={invoicesPerMonth}
                  onChange={(e) => setInvoicesPerMonth(e.target.value)}
                  min={1}
                  max={99999}
                  style={{ width: "100%", boxSizing: "border-box", fontSize: "13px" }}
                />
              </div>
            </div>

            {isCustomTier ? (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "12px" }}>
                <div>
                  <label
                    className="form-label"
                    style={{ fontSize: "12px", fontWeight: 500, color: "var(--color-text-muted)", display: "block", marginBottom: "4px" }}
                  >
                    Audit Trail Retention
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    value={auditRetention}
                    onChange={(e) => setAuditRetention(e.target.value)}
                    placeholder="e.g. 1 Year, Unlimited Vault"
                    style={{ width: "100%", boxSizing: "border-box", fontSize: "13px" }}
                  />
                </div>
                <div>
                  <label
                    className="form-label"
                    style={{ fontSize: "12px", fontWeight: 500, color: "var(--color-text-muted)", display: "block", marginBottom: "4px" }}
                  >
                    Support Response SLA
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    value={supportSla}
                    onChange={(e) => setSupportSla(e.target.value)}
                    placeholder="e.g. 2h Expedited, 15m Dedicated TAM"
                    style={{ width: "100%", boxSizing: "border-box", fontSize: "13px" }}
                  />
                </div>
              </div>
            ) : null}
          </div>

          {/* Feature Entitlements Checklist & Toggles */}
          <div style={{ paddingTop: "16px", borderTop: "1px solid var(--color-border)" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "10px",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    color: "var(--color-text-muted)",
                  }}
                >
                  Feature &amp; Capability Entitlements
                </div>
                <div style={{ fontSize: "11.5px", color: "var(--color-text-muted)", marginTop: "2px" }}>
                  Toggle capabilities or add custom feature lines for this tier.
                </div>
              </div>
              <div style={{ display: "flex", gap: "6px" }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ height: "26px", fontSize: "11px", padding: "0 8px" }}
                  onClick={() => setEntitlements((prev) => prev.map((e) => ({ ...e, included: true })))}
                >
                  Check All
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ height: "26px", fontSize: "11px", padding: "0 8px" }}
                  onClick={() => setEntitlements((prev) => prev.map((e) => ({ ...e, included: false })))}
                >
                  Uncheck All
                </button>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "8px 14px",
                background: "var(--color-surface-nested)",
                padding: "14px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--color-border)",
                maxHeight: "240px",
                overflowY: "auto",
              }}
            >
              {entitlements.map((ent, idx) => (
                <div
                  key={`${ent.name}-${idx}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "6px",
                    padding: "6px 8px",
                    borderRadius: "var(--radius-xs)",
                    background: "var(--color-surface-white)",
                    border: "1px solid var(--color-border-subtle)",
                  }}
                >
                  <label
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "9px",
                      fontSize: "12.5px",
                      color: "var(--color-text-primary)",
                      cursor: "pointer",
                      flex: 1,
                      userSelect: "none",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={ent.included}
                      onChange={(e) => handleToggleEntitlement(idx, e.target.checked)}
                      style={{
                        width: "16px",
                        height: "16px",
                        cursor: "pointer",
                        marginTop: "2px",
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ lineHeight: 1.35, fontWeight: ent.included ? 600 : 400 }}>
                      {ent.name}
                    </span>
                  </label>
                  {isCustomTier ? (
                    <button
                      type="button"
                      className="btn btn-ghost"
                      title="Remove feature line"
                      style={{ padding: "2px 4px", height: "auto", color: "var(--color-text-muted)", flexShrink: 0 }}
                      onClick={() => handleRemoveEntitlement(idx)}
                    >
                      <QrewIcon name="close" />
                    </button>
                  ) : null}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
              <input
                type="text"
                className="form-input"
                value={newFeatureName}
                onChange={(e) => setNewFeatureName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddFeature();
                  }
                }}
                placeholder="Add custom feature / entitlement (e.g. Dedicated VPN Tunnel)"
                style={{ flex: 1, fontSize: "12.5px", height: "34px" }}
              />
              <button
                type="button"
                className="btn btn-secondary"
                style={{ height: "34px", fontSize: "12px", whiteSpace: "nowrap" }}
                onClick={handleAddFeature}
              >
                <QrewIcon name="plus" />
                <span>Add Feature</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="modal-footer">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
            width: "100%",
          }}
        >
          <div>
            {!isCreate && existingPlan?.isCustom && onRequestDelete ? (
              <button
                type="button"
                className="btn btn-ghost"
                style={{
                  color: "var(--color-danger)",
                  border: "1px solid rgba(220,38,38,0.25)",
                  fontSize: "12.5px",
                }}
                onClick={() => onRequestDelete(existingPlan)}
              >
                <QrewIcon name="trash" />
                <span>Remove Tier</span>
              </button>
            ) : null}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              style={{
                background: "var(--color-secondary)",
                borderColor: "var(--color-secondary)",
                color: "#ffffff",
              }}
              onClick={() => handleSave()}
            >
              <QrewIcon name="check" />
              <span>{isCreate ? "Create Custom Tier" : "Save Changes"}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export function DeletePlanModalContent({
  plan,
  onCancel,
}: {
  plan: SubscriptionPlan;
  onCancel: () => void;
}) {
  const { store, mutate } = useQrewStore();
  const { showToast, closeModal } = useUiFeedback();

  const allPlans = store.getSubscriptionPlans();
  const remainingPlans = allPlans.filter((p) => p.id !== plan.id);
  const enrolledTenants = store
    .getTenants()
    .filter((t) => (t.plan || "Enterprise").toLowerCase() === plan.key.toLowerCase());
  const defaultFallback =
    (remainingPlans.find((p) => p.key === "Enterprise") || remainingPlans[0])?.key || "Enterprise";

  const [fallbackKey, setFallbackKey] = useState(defaultFallback);

  const handleConfirmDelete = () => {
    try {
      const res = mutate((s) => s.deleteSubscriptionPlan(plan.id, fallbackKey));
      closeModal();
      if (res && res.reassignedCount > 0) {
        showToast(
          `Removed "${plan.name}" and reassigned ${res.reassignedCount} tenant(s) to ${res.fallbackPlanKey}`,
          "success"
        );
      } else {
        showToast(`Removed custom tier "${plan.name}"`, "success");
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not remove tier", "danger");
    }
  };

  return (
    <>
      <div className="modal-body" id="modal-body">
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
            <div style={{ color: "var(--color-danger)", flexShrink: 0, marginTop: "2px" }}>
              <QrewIcon name="alert" />
            </div>
            <div style={{ fontSize: "13.5px", color: "var(--color-text-primary)", lineHeight: 1.5 }}>
              Are you sure you want to remove the custom tier <strong>{plan.name}</strong> ($
              {Number(plan.monthlyPrice).toLocaleString("en-US")}/mo)? This action removes the tier
              from the catalog.
            </div>
          </div>

          {enrolledTenants.length > 0 ? (
            <div
              style={{
                background: "var(--color-surface-nested)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-sm)",
                padding: "12px 14px",
              }}
            >
              <div
                style={{
                  fontSize: "12.5px",
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: "6px",
                }}
              >
                {enrolledTenants.length}{" "}
                {enrolledTenants.length === 1 ? "tenant is" : "tenants are"} currently assigned to
                this tier
              </div>
              <label
                className="form-label"
                style={{
                  fontSize: "12px",
                  color: "var(--color-text-muted)",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                Reassign affected tenant{enrolledTenants.length === 1 ? "" : "s"} to:
              </label>
              <select
                className="form-select"
                value={fallbackKey}
                onChange={(e) => setFallbackKey(e.target.value)}
                style={{ width: "100%" }}
              >
                {remainingPlans.map((p) => (
                  <option key={p.id} value={p.key}>
                    {p.name} (${Number(p.monthlyPrice).toLocaleString("en-US")}/mo)
                  </option>
                ))}
              </select>
            </div>
          ) : null}
        </div>
      </div>

      <div className="modal-footer">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "10px",
            width: "100%",
          }}
        >
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={handleConfirmDelete}>
            <QrewIcon name="trash" />
            <span>Remove Custom Tier</span>
          </button>
        </div>
      </div>
    </>
  );
}
