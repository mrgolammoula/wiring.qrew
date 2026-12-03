"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import { useQrewTheme } from "@/components/providers/QrewThemeProvider";
import { useUiFeedback } from "@/components/providers/UiFeedbackProvider";
import { ThemeCustomizer } from "@/components/theme/ThemeCustomizer";
import { QREW_ALL_BUILTIN_PRESETS, QREW_WORKSPACE_PRESETS } from "@/lib/theme-config";
import {
  THEME_FEATURE_OPTIONS,
  getBundledPresetsForPackage,
  getEffectiveTenantFeatures,
  getPlanDefaultThemeFeatures,
  type ThemeFeatureFlags,
} from "@/lib/theme-governance";
import { generateModeTokens, type ColorModePreference } from "@/theme";

const subscribeNoop = () => () => {};
let cachedClientRefDate: Date | null = null;
const getClientRefDate = (): Date | null => {
  if (!cachedClientRefDate) cachedClientRefDate = new Date();
  return cachedClientRefDate;
};
const getServerRefDate = (): Date | null => null;

const QREW_CORE_IDS = QREW_WORKSPACE_PRESETS.map((p) => p.id);

export function SuperAdminThemeSettingsView() {
  const {
    theme,
    tenants,
    getPackage,
    updatePackage,
    resetPackage,
    togglePackageBuiltIn,
  } = useQrewTheme();
  const { showToast } = useUiFeedback();

  const [selectedScopeId, setSelectedScopeId] = useState<string>("");
  const [libraryExpanded, setLibraryExpanded] = useState(false);
  const referenceDate = useSyncExternalStore(
    subscribeNoop,
    getClientRefDate,
    getServerRefDate
  );

  const activeTenant = useMemo(
    () => tenants.find((t) => t.id === selectedScopeId) ?? tenants[0] ?? null,
    [tenants, selectedScopeId]
  );

  const effectiveScopeId = activeTenant?.id ?? "";
  const pkg = getPackage(effectiveScopeId);
  const bundledPresets = useMemo(() => getBundledPresetsForPackage(pkg), [pkg]);
  const effectiveFeatureEval = useMemo(
    () => getEffectiveTenantFeatures(activeTenant, pkg, referenceDate),
    [activeTenant, pkg, referenceDate]
  );
  const planDefaults = useMemo(
    () => getPlanDefaultThemeFeatures(activeTenant?.plan),
    [activeTenant?.plan]
  );

  const targetDisplayName = activeTenant?.name ?? "Tenant";
  const resolvedDefaultName = pkg.defaultPresetId
    ? bundledPresets.find((p) => p.id === pkg.defaultPresetId)?.name || pkg.defaultPresetId
    : "Workspace Default";
  const defaultModeLabel =
    pkg.defaultMode === "light" ? "Light" : pkg.defaultMode === "dark" ? "Dark" : "System";

  if (!activeTenant) {
    return (
      <>
        <div className="page-header" style={{ marginBottom: "20px" }}>
          <div className="page-title-group">
            <h1 className="page-title">Theme Settings</h1>
            <p className="page-subtitle">
              Configure tenant theme presets, defaults, and customization permissions
            </p>
          </div>
        </div>
        <div className="card" style={{ padding: "24px", color: "var(--text-muted)", fontSize: "13px" }}>
          No customer tenants found. Create a tenant first to configure its theme package.
        </div>
      </>
    );
  }

  const applyBuiltInSelection = (nextIds: string[], label: string) => {
    updatePackage(effectiveScopeId, (prev) => {
      const safeIds = nextIds.length > 0 || prev.packagePresets.length > 0
        ? nextIds
        : [QREW_ALL_BUILTIN_PRESETS[0].id];
      const bundledAfter = [
        ...QREW_ALL_BUILTIN_PRESETS.filter((p) => safeIds.includes(p.id)),
        ...prev.packagePresets,
      ];
      const defaultPresetId =
        prev.defaultPresetId && bundledAfter.some((p) => p.id === prev.defaultPresetId)
          ? prev.defaultPresetId
          : null;
      return {
        ...prev,
        includedBuiltInIds: safeIds,
        defaultPresetId,
      };
    });
    showToast(`${targetDisplayName}: ${label}.`, "info");
  };

  return (
    <>
      <div className="page-header" style={{ marginBottom: "20px" }}>
        <div className="page-title-group">
          <h1 className="page-title">Theme Settings</h1>
          <p className="page-subtitle">
            Configure customer tenant deliverable packages, presets, and Profile Appearance
            permissions (live Qrew workspaces always keep their own colors)
          </p>
        </div>
      </div>

      {/* TOP ROW: Tenant & Default Controls (left) + Package Summary (right) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "16px",
          marginBottom: "18px",
          alignItems: "stretch",
        }}
      >
        {/* Left: Tenant Select + Default Theme & Color Mode */}
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div
            className="card-header"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "10px",
              padding: "12px 18px",
            }}
          >
            <h2 className="card-title">Tenant &amp; Defaults</h2>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                resetPackage(effectiveScopeId);
                showToast(`Reset ${targetDisplayName} to defaults.`, "info");
              }}
            >
              Reset {targetDisplayName}
            </button>
          </div>

          <div
            style={{
              padding: "14px 18px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "12px",
            }}
          >
            <div className="form-group">
              <label className="form-label" htmlFor="sa-select-tenant">
                Select Tenant
              </label>
              <select
                id="sa-select-tenant"
                className="form-select"
                value={effectiveScopeId}
                onChange={(e) => setSelectedScopeId(e.target.value)}
              >
                {tenants.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.plan})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="pkg-default-preset">
                Default Theme
              </label>
              <select
                id="pkg-default-preset"
                className="form-select"
                value={pkg.defaultPresetId ?? ""}
                onChange={(e) => {
                  const val = e.target.value || null;
                  updatePackage(effectiveScopeId, (prev) => ({
                    ...prev,
                    defaultPresetId: val,
                  }));
                  showToast(`Updated default theme for ${targetDisplayName}.`, "success");
                }}
              >
                <option value="">Workspace Default (Per-Workspace Colors)</option>
                {bundledPresets.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="pkg-default-mode">
                Default Color Mode
              </label>
              <select
                id="pkg-default-mode"
                className="form-select"
                value={pkg.defaultMode}
                onChange={(e) => {
                  const val = e.target.value as ColorModePreference;
                  updatePackage(effectiveScopeId, (prev) => ({
                    ...prev,
                    defaultMode: val,
                  }));
                  showToast(`Updated default color mode for ${targetDisplayName}.`, "success");
                }}
              >
                <option value="auto">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right: Package Summary */}
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div className="card-header" style={{ padding: "12px 18px" }}>
            <h2 className="card-title">Package Details</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            {[
              {
                label: "Tenant",
                value: `${activeTenant.name} (${activeTenant.plan})`,
              },
              {
                label: "Bundled Presets",
                value: `${bundledPresets.length} (${pkg.packagePresets.length} custom, ${pkg.includedBuiltInIds.length} library)`,
              },
              {
                label: "Default Theme",
                value: `${resolvedDefaultName} · ${defaultModeLabel}`,
              },
              {
                label: "Permissions",
                value:
                  effectiveFeatureEval.source === "plan-default"
                    ? `${activeTenant.plan} Tier`
                    : effectiveFeatureEval.source === "custom-temporary"
                    ? `Temporary Grant${pkg.grantExpiresAt ? ` (until ${pkg.grantExpiresAt})` : ""}`
                    : effectiveFeatureEval.source === "custom-permanent"
                    ? "Special Permanent Grant"
                    : `${activeTenant.plan} Tier (Grant Expired)`,
              },
            ].map((row, idx, arr) => (
              <div
                key={row.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  padding: "9px 18px",
                  fontSize: "13px",
                  borderBottom: idx < arr.length - 1 ? "1px solid var(--border-subtle)" : undefined,
                }}
              >
                <span style={{ color: "var(--text-muted)", fontWeight: 500 }}>{row.label}</span>
                <span style={{ color: "var(--text-primary)", fontWeight: 600, textAlign: "right" }}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION: PRESETS & THEME STUDIO */}
      <div className="card" style={{ marginBottom: "18px" }}>
        <div
          className="card-header"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            flexWrap: "wrap",
            padding: "12px 18px",
          }}
        >
          <div>
            <h2 className="card-title">Presets &amp; Studio ({targetDisplayName})</h2>
            <p style={{ fontSize: "12px", color: "var(--text-muted)", margin: "2px 0 0" }}>
              Choose included library presets and craft custom presets for this tenant
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
              Library: {pkg.includedBuiltInIds.length}/{QREW_ALL_BUILTIN_PRESETS.length}
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setLibraryExpanded((v) => !v)}
            >
              {libraryExpanded ? "Hide Library List" : "Manage Library Presets"}
            </button>
          </div>
        </div>

        {libraryExpanded ? (
          <div
            style={{
              padding: "14px 18px",
              borderBottom: "1px solid var(--border-subtle)",
              background: "var(--bg-subtle)",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <span style={{ fontSize: "12.5px", fontWeight: 600, color: "var(--text-primary)" }}>
                Included Library Presets ({pkg.includedBuiltInIds.length} selected)
              </span>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() =>
                    applyBuiltInSelection(
                      QREW_ALL_BUILTIN_PRESETS.map((p) => p.id),
                      "included all library presets"
                    )
                  }
                >
                  Select All
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() =>
                    applyBuiltInSelection(QREW_CORE_IDS, "selected Qrew Core presets")
                  }
                >
                  Qrew Core Only
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() =>
                    applyBuiltInSelection(
                      pkg.packagePresets.length > 0 ? [] : [QREW_ALL_BUILTIN_PRESETS[0].id],
                      pkg.packagePresets.length > 0
                        ? "cleared library presets"
                        : "kept 1 fallback preset"
                    )
                  }
                >
                  {pkg.packagePresets.length > 0 ? "Clear All" : "Clear (Keep 1)"}
                </button>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
                gap: "6px 14px",
              }}
            >
              {QREW_ALL_BUILTIN_PRESETS.map((bp) => {
                const included = pkg.includedBuiltInIds.includes(bp.id);
                const swatch = generateModeTokens(bp, theme.resolvedMode)["--accent-default"];
                return (
                  <label
                    key={bp.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "6px 8px",
                      borderRadius: "var(--radius-sm)",
                      background: included ? "var(--bg-surface)" : "transparent",
                      border: `1px solid ${included ? "var(--border-default)" : "transparent"}`,
                      fontSize: "12.5px",
                      fontWeight: included ? 600 : 400,
                      color: included ? "var(--text-primary)" : "var(--text-muted)",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={included}
                      onChange={() => togglePackageBuiltIn(effectiveScopeId, bp.id)}
                    />
                    <span
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "999px",
                        backgroundColor: swatch,
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {bp.name}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ) : null}

        <div style={{ padding: "16px 18px" }}>
          <ThemeCustomizer
            key={effectiveScopeId}
            variant="page"
            scope="super-admin"
            targetScopeId={effectiveScopeId}
          />
        </div>
      </div>

      {/* SECTION: CUSTOMIZATION PERMISSIONS (Flat Settings Rows) */}
      <div className="card">
        <div
          className="card-header"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            flexWrap: "wrap",
            padding: "12px 18px",
          }}
        >
          <div>
            <h2 className="card-title">Customization Permissions ({targetDisplayName})</h2>
            <p style={{ fontSize: "12px", color: "var(--text-muted)", margin: "2px 0 0" }}>
              Features bundled with {activeTenant.name}&apos;s {activeTenant.plan} tier, or granted
              specially by Super Admin
            </p>
          </div>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            <button
              type="button"
              className={`btn btn-sm ${
                pkg.featureAccessMode === "plan-default" ? "btn-primary" : "btn-secondary"
              }`}
              onClick={() => {
                updatePackage(effectiveScopeId, (prev) => ({
                  ...prev,
                  featureAccessMode: "plan-default",
                  customFeatures: { ...planDefaults },
                }));
                showToast(
                  `${activeTenant.name} set to ${activeTenant.plan} tier defaults.`,
                  "info"
                );
              }}
            >
              {activeTenant.plan} Tier Default
            </button>
            <button
              type="button"
              className={`btn btn-sm ${
                pkg.featureAccessMode === "custom" ? "btn-primary" : "btn-secondary"
              }`}
              onClick={() => {
                updatePackage(effectiveScopeId, (prev) => ({
                  ...prev,
                  featureAccessMode: "custom",
                  customFeatures:
                    prev.featureAccessMode === "custom"
                      ? prev.customFeatures
                      : { ...planDefaults },
                }));
                showToast(`Special permission override enabled for ${activeTenant.name}.`, "info");
              }}
            >
              Special Permission
            </button>
          </div>
        </div>

        {pkg.featureAccessMode === "custom" ? (
              <div
                style={{
                  padding: "12px 18px",
                  borderBottom: "1px solid var(--border-subtle)",
                  background: "var(--bg-subtle)",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "12px",
                }}
              >
                <div className="form-group">
                  <label className="form-label" htmlFor="pkg-grant-type">
                    Access Duration
                  </label>
                  <select
                    id="pkg-grant-type"
                    className="form-select"
                    value={pkg.grantType}
                    onChange={(e) => {
                      const grantType = e.target.value as "permanent" | "temporary";
                      updatePackage(effectiveScopeId, (prev) => ({
                        ...prev,
                        grantType,
                      }));
                    }}
                  >
                    <option value="permanent">Permanent</option>
                    <option value="temporary">Temporary</option>
                  </select>
                </div>

                {pkg.grantType === "temporary" ? (
                  <div className="form-group">
                    <label className="form-label" htmlFor="pkg-grant-expiry">
                      Expires After
                    </label>
                    <input
                      id="pkg-grant-expiry"
                      type="date"
                      className="form-input"
                      value={pkg.grantExpiresAt || ""}
                      onChange={(e) =>
                        updatePackage(effectiveScopeId, (prev) => ({
                          ...prev,
                          grantExpiresAt: e.target.value,
                        }))
                      }
                    />
                  </div>
                ) : null}

                <div className="form-group">
                  <label className="form-label" htmlFor="pkg-grant-note">
                    Note
                  </label>
                  <input
                    id="pkg-grant-note"
                    type="text"
                    className="form-input"
                    placeholder="e.g. Custom branding add-on"
                    value={pkg.grantNote || ""}
                    onChange={(e) =>
                      updatePackage(effectiveScopeId, (prev) => ({
                        ...prev,
                        grantNote: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
            ) : null}

            <div style={{ display: "flex", flexDirection: "column" }}>
              {THEME_FEATURE_OPTIONS.map((opt, idx) => {
                const checked =
                  pkg.featureAccessMode === "custom"
                    ? pkg.customFeatures[opt.key]
                    : planDefaults[opt.key];
                const disabled = pkg.featureAccessMode !== "custom";
                return (
                  <label
                    key={opt.key}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "16px",
                      padding: "12px 18px",
                      borderBottom:
                        idx < THEME_FEATURE_OPTIONS.length - 1
                          ? "1px solid var(--border-subtle)"
                          : undefined,
                      cursor: disabled ? "not-allowed" : "pointer",
                      opacity: disabled ? 0.78 : 1,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "13.5px", fontWeight: 600, color: "var(--text-primary)" }}>
                        {opt.label}
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
                        {opt.description}
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={(e) => {
                        const nextVal = e.target.checked;
                        updatePackage(effectiveScopeId, (prev) => {
                          const nextFeatures: ThemeFeatureFlags = {
                            ...prev.customFeatures,
                            [opt.key]: nextVal,
                          };
                          return {
                            ...prev,
                            featureAccessMode: "custom",
                            customFeatures: nextFeatures,
                          };
                        });
                      }}
                    />
                  </label>
                );
              })}
            </div>
      </div>
    </>
  );
}
