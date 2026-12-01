"use client";

import React, { useMemo, useState } from "react";
import { useShellLayout } from "@/components/providers/ShellLayoutProvider";
import { useUiFeedback } from "@/components/providers/UiFeedbackProvider";
import type { DensityMode } from "@/lib/types";
import {
  SEMANTIC_TOKEN_META,
  auditPresetContrast,
  colorToAccentSeed,
  exportThemePresetJson,
  generateModeTokens,
  oklchToHex,
  parseCssColor,
  parseImportedPresetJson,
  seedToHex,
  type BorderEmphasis,
  type ColorModePreference,
  type ContrastLevel,
  type RadiusStyle,
  type ResolvedMode,
  type RuleMatchType,
  type SemanticTokenKey,
  type SemanticTokenMeta,
  type ShadowStyle,
  type ThemePreset,
  type ThemeRule,
} from "@/theme";
import { useTheme } from "@/theme/next";

type StudioTab = "presets" | "builder" | "rules" | "tokens";

const BRAND_SWATCHES = [
  { label: "Platform Blue", hex: "#2563EB" },
  { label: "Tenant Violet", hex: "#7C3AED" },
  { label: "Office Teal", hex: "#0F766E" },
  { label: "Config Amber", hex: "#EA580C" },
  { label: "Emerald", hex: "#059669" },
  { label: "Crimson", hex: "#DC2626" },
  { label: "Indigo", hex: "#4F46E5" },
  { label: "Cyan", hex: "#0891B2" },
];

const TOKEN_GROUPS: Array<"All" | SemanticTokenMeta["group"]> = [
  "All",
  "Surfaces",
  "Text",
  "Borders & Focus",
  "Accent",
  "Status",
  "Geometry & Elevation",
];

function makeEditableClone(preset: ThemePreset): ThemePreset {
  const cloned = structuredClone(preset);
  if (!cloned.isBuiltIn) {
    return cloned;
  }
  const now = new Date().toISOString();
  return {
    ...cloned,
    id: `custom-${preset.id.replace(/^custom-/, "")}-${Date.now().toString(36)}`,
    name: `${preset.name} Custom`,
    description: `Customized from ${preset.name}`,
    isBuiltIn: false,
    basedOnId: preset.id,
    createdAt: now,
    updatedAt: now,
  };
}

function toHexForColorInput(cssValue: string, fallback = "#2563eb"): string {
  const rgb = parseCssColor(cssValue);
  if (!rgb) return fallback;
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
}

export function ThemeCustomizer({ variant = "page" }: { variant?: "page" | "drawer" }) {
  const {
    mounted,
    pathname,
    resolvedWorkspace,
    entitlement,
    capabilities,
    availableProfiles,
    state,
    allPresets,
    activePreset,
    modePreference,
    resolvedMode,
    matchedRule,
    source,
    studioPreview,
    setActiveProfile,
    setGlobalPreset,
    setGlobalMode,
    saveCustomPreset,
    deleteCustomPreset,
    duplicatePreset,
    upsertRule,
    deleteRule,
    toggleRule,
    resetRulesToDefault,
    setStudioPreview,
    clearStudioPreview,
    resetAllThemeData,
  } = useTheme();

  const { density, setDensity } = useShellLayout();
  const { showToast, confirmDialog } = useUiFeedback();

  const [activeTab, setActiveTab] = useState<StudioTab>("presets");
  const [inspectMode, setInspectMode] = useState<ResolvedMode | null>(null);
  const [tokenGroup, setTokenGroup] = useState<"All" | SemanticTokenMeta["group"]>("All");
  const [tokenSearch, setTokenSearch] = useState("");
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState<string | null>(null);

  // Add-rule form state
  const [newRuleLabel, setNewRuleLabel] = useState("");
  const [newRuleType, setNewRuleType] = useState<RuleMatchType>("workspace");
  const [newRulePattern, setNewRulePattern] = useState("");
  const [newRulePresetId, setNewRulePresetId] = useState("");
  const [newRuleMode, setNewRuleMode] = useState<"inherit" | ColorModePreference>("inherit");

  const effectiveInspectMode: ResolvedMode = inspectMode ?? resolvedMode;
  const workingPreset: ThemePreset =
    studioPreview.active && studioPreview.preset ? studioPreview.preset : activePreset;

  const workingTokens = useMemo(
    () => generateModeTokens(workingPreset, effectiveInspectMode),
    [workingPreset, effectiveInspectMode]
  );

  const contrastAudit = useMemo(() => auditPresetContrast(workingTokens), [workingTokens]);

  const anyRuleEnabled = useMemo(() => state.rules.some((r) => r.enabled), [state.rules]);

  const startOrUpdateDraft = (
    mutator: (draft: ThemePreset) => ThemePreset,
    options?: { clearOverrides?: boolean }
  ) => {
    if (!capabilities.canUseSeedBuilder) return;
    const base =
      studioPreview.active && studioPreview.preset
        ? structuredClone(studioPreview.preset)
        : makeEditableClone(activePreset);
    const updated = mutator(base);
    if (options?.clearOverrides) {
      updated.overrides = undefined;
    }
    setStudioPreview({
      active: true,
      preset: updated,
      modeOverride: studioPreview.modeOverride,
    });
  };

  const applyPresetSelection = (presetId: string, target: "auto" | "rule" | "global") => {
    if (!capabilities.canSwitchPreset) return;
    if (studioPreview.active) {
      clearStudioPreview();
    }
    if (target === "rule" && matchedRule && capabilities.canManageRules) {
      upsertRule({ ...matchedRule, presetId });
      showToast(`Updated rule "${matchedRule.label}" preset.`, "success");
      return;
    }
    if (target === "global" && matchedRule && capabilities.canManageRules) {
      // Disable conflicting enabled rule so global choice takes effect immediately
      for (const r of state.rules) {
        if (r.enabled) {
          upsertRule({ ...r, enabled: false });
        }
      }
      setGlobalPreset(presetId);
      showToast("Applied global preset across workspaces.", "success");
      return;
    }
    if (matchedRule && target === "auto") {
      if (capabilities.canManageRules) {
        upsertRule({ ...matchedRule, presetId });
        showToast(`Applied to current workspace rule (${matchedRule.label}).`, "info");
      } else {
        setGlobalPreset(presetId);
      }
      return;
    }
    setGlobalPreset(presetId);
    showToast("Global preset updated.", "info");
  };

  const handleSaveDraft = (saveTarget: "update-or-create" | "as-copy") => {
    if (!capabilities.canUseSeedBuilder || !studioPreview.active || !studioPreview.preset) return;
    const now = new Date().toISOString();
    const baseDraft = studioPreview.preset;
    const targetPreset: ThemePreset =
      saveTarget === "as-copy"
        ? {
            ...structuredClone(baseDraft),
            id: `custom-${baseDraft.name
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "")
              .slice(0, 24) || "theme"}-${Date.now().toString(36)}`,
            name: `${baseDraft.name.trim() || "Custom"} Copy`,
            isBuiltIn: false,
            createdAt: now,
            updatedAt: now,
          }
        : {
            ...baseDraft,
            name: baseDraft.name.trim() || "Custom Theme",
            isBuiltIn: false,
            updatedAt: now,
          };

    saveCustomPreset(targetPreset);
    clearStudioPreview();

    if (matchedRule && capabilities.canManageRules) {
      upsertRule({ ...matchedRule, presetId: targetPreset.id });
    } else if (capabilities.canSwitchPreset) {
      setGlobalPreset(targetPreset.id);
    }
    showToast(`Saved "${targetPreset.name}" and applied it.`, "success");
  };

  const handleToggleAllWorkspaceRules = (enable: boolean) => {
    if (!capabilities.canManageRules) return;
    for (const r of state.rules) {
      if (r.enabled !== enable) {
        upsertRule({ ...r, enabled: enable });
      }
    }
    showToast(
      enable ? "Per-workspace theme rules enabled." : "Workspace rules paused; using global preset.",
      "info"
    );
  };

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!capabilities.canManageRules) return;
    const pattern = newRulePattern.trim();
    if (!pattern) {
      showToast("Enter a workspace slug or route pattern.", "danger");
      return;
    }
    const presetId = newRulePresetId || activePreset.id;
    const rule: ThemeRule = {
      id: `rule-${Date.now().toString(36)}`,
      label: newRuleLabel.trim() || pattern,
      matchType: newRuleType,
      pattern,
      presetId,
      mode: newRuleMode,
      enabled: true,
    };
    upsertRule(rule);
    setNewRuleLabel("");
    setNewRulePattern("");
    showToast(`Added rule "${rule.label}".`, "success");
  };

  const handleImportJson = () => {
    setImportError(null);
    const parsed = parseImportedPresetJson(importText);
    if (!parsed.ok) {
      setImportError(parsed.error);
      return;
    }
    saveCustomPreset(parsed.preset);
    if (matchedRule && capabilities.canManageRules) {
      upsertRule({ ...matchedRule, presetId: parsed.preset.id });
    } else {
      setGlobalPreset(parsed.preset.id);
    }
    setImportText("");
    showToast(`Imported preset "${parsed.preset.name}".`, "success");
  };

  const handleCopyExportJson = async () => {
    const json = exportThemePresetJson(workingPreset);
    try {
      await navigator.clipboard.writeText(json);
      showToast(`Copied "${workingPreset.name}" preset JSON to clipboard.`, "success");
    } catch {
      setImportText(json);
      showToast("Clipboard unavailable — JSON placed in the editor box below.", "info");
    }
  };

  const handleResetAll = () => {
    confirmDialog({
      title: "Reset Theme Settings",
      message:
        "Restore default Qrew workspace rules, built-in presets, and Auto color mode? Custom presets will be cleared for this profile.",
      confirmText: "Reset All",
      confirmClass: "btn-danger",
      onConfirm: () => {
        resetAllThemeData();
        setDensity("comfortable");
        showToast("Theme settings restored to Qrew defaults.", "info");
      },
    });
  };

  const filteredTokenMeta = useMemo(() => {
    const q = tokenSearch.trim().toLowerCase();
    return SEMANTIC_TOKEN_META.filter((m) => {
      if (tokenGroup !== "All" && m.group !== tokenGroup) return false;
      if (!q) return true;
      return m.key.toLowerCase().includes(q) || m.label.toLowerCase().includes(q);
    });
  }, [tokenGroup, tokenSearch]);

  const accentHex = seedToHex(workingPreset.seeds.accent.hue, workingPreset.seeds.accent.chroma);
  const currentOverrides = workingPreset.overrides?.[effectiveInspectMode] ?? {};

  return (
    <div className={`theme-customizer tc-variant-${variant}`}>
      {/* Active Resolution & Tier Status */}
      <div className="tc-header-banner">
        <div className="tc-status-cluster">
          <span className="tc-pill tc-pill-accent">
            <span className="tc-pill-dot" />
            {workingPreset.name}
          </span>
          <span className="tc-pill">
            Mode: {resolvedMode === "dark" ? "Dark" : "Light"}
            {modePreference === "auto" ? " (Auto)" : ""}
          </span>
          <span className="tc-pill">
            Source:{" "}
            {source === "studio-preview"
              ? "Live Preview"
              : source === "rule" && matchedRule
              ? `Rule · ${matchedRule.label}`
              : source === "global"
              ? "Global"
              : "Fallback"}
          </span>
          {resolvedWorkspace ? (
            <span className="tc-pill">Workspace: {resolvedWorkspace}</span>
          ) : null}
        </div>

        {availableProfiles.length > 1 ? (
          <label className="tc-tier-select-wrap">
            <span>Access Tier:</span>
            <select
              className="tc-tier-select"
              value={entitlement.userId}
              onChange={(e) => setActiveProfile(e.target.value)}
              aria-label="Theme customization tier"
            >
              {availableProfiles.map((p) => (
                <option key={p.userId} value={p.userId}>
                  {p.planLabel}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>

      {/* Live Preview Sticky Bar */}
      {studioPreview.active && studioPreview.preset ? (
        <div className="tc-preview-bar" role="status">
          <div>
            <div className="tc-preview-bar-title">
              Live Studio Preview: {studioPreview.preset.name}
            </div>
            <div className="tc-preview-bar-sub">
              Previewing changes live across the workspace without saving yet.
            </div>
          </div>
          <div className="tc-preview-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={clearStudioPreview}
            >
              Discard
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => handleSaveDraft("as-copy")}
            >
              Save Copy
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => handleSaveDraft("update-or-create")}
            >
              Save &amp; Apply
            </button>
          </div>
        </div>
      ) : null}

      {/* Studio Navigation Tabs */}
      <div className="tc-tabs" role="tablist" aria-label="Theme Studio Sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "presets"}
          className={`tc-tab-btn${activeTab === "presets" ? " active" : ""}`}
          onClick={() => setActiveTab("presets")}
        >
          Presets &amp; Mode
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "builder"}
          className={`tc-tab-btn${activeTab === "builder" ? " active" : ""}`}
          disabled={!capabilities.canUseSeedBuilder}
          title={
            capabilities.canUseSeedBuilder
              ? "Customize OKLCH color seeds and surface geometry"
              : "Locked by current customization tier"
          }
          onClick={() => setActiveTab("builder")}
        >
          Seed Builder
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "rules"}
          className={`tc-tab-btn${activeTab === "rules" ? " active" : ""}`}
          disabled={!capabilities.canManageRules}
          title={
            capabilities.canManageRules
              ? "Configure per-workspace and route theme rules"
              : "Locked by current customization tier"
          }
          onClick={() => setActiveTab("rules")}
        >
          Workspace Rules ({state.rules.filter((r) => r.enabled).length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "tokens"}
          className={`tc-tab-btn${activeTab === "tokens" ? " active" : ""}`}
          disabled={!capabilities.canEditRawTokens}
          title={
            capabilities.canEditRawTokens
              ? "Inspect & override all 46 semantic tokens, contrast audit, and JSON"
              : "Requires Level 4 Full Tokens tier"
          }
          onClick={() => setActiveTab("tokens")}
        >
          Tokens &amp; Audit
        </button>
      </div>

      {/* TAB 1: PRESETS & MODE */}
      {activeTab === "presets" ? (
        <div className="tc-section">
          <div className="tc-section-head">
            <div>
              <h3 className="tc-section-title">Color Mode &amp; Density</h3>
              <p className="tc-section-desc">
                System mode adapts automatically via OS preference and sets native browser controls.
              </p>
            </div>
          </div>

          <div className="tc-mode-row">
            {(
              [
                { value: "auto", label: "Auto (System)", sub: "Follows OS light/dark" },
                { value: "light", label: "Light", sub: "Crisp daylight surfaces" },
                { value: "dark", label: "Dark", sub: "Low-glare dark surfaces" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`tc-choice-card${state.globalMode === opt.value ? " active" : ""}`}
                disabled={!capabilities.canSwitchMode}
                onClick={() => {
                  setGlobalMode(opt.value);
                  showToast(`Color mode set to ${opt.label}.`, "info");
                }}
              >
                <span className="tc-choice-title">{opt.label}</span>
                <span className="tc-choice-sub">{opt.sub}</span>
              </button>
            ))}
          </div>

          <div className="tc-seg-group" role="group" aria-label="Interface density">
            {(["comfortable", "compact"] as DensityMode[]).map((d) => (
              <button
                key={d}
                type="button"
                className={`tc-seg-btn${density === d ? " active" : ""}`}
                onClick={() => {
                  setDensity(d);
                  showToast(`Layout density set to ${d}.`, "info");
                }}
              >
                {d} Density
              </button>
            ))}
          </div>

          <div className="tc-section-head" style={{ marginTop: "6px" }}>
            <div>
              <h3 className="tc-section-title">Theme Presets ({allPresets.length})</h3>
              <p className="tc-section-desc">
                {capabilities.canSwitchPreset
                  ? "Select a Qrew workspace preset, Studio built-in, or custom theme."
                  : "Preset switching is locked in the current access tier."}
              </p>
            </div>
            {capabilities.canUseSeedBuilder ? (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setStudioPreview({ active: true, preset: makeEditableClone(activePreset) });
                  setActiveTab("builder");
                }}
              >
                + Customize Current
              </button>
            ) : null}
          </div>

          {matchedRule && capabilities.canManageRules ? (
            <div className="tc-rule-notice">
              <span>
                Active route <code>{pathname}</code> matches workspace rule{" "}
                <strong>{matchedRule.label}</strong>. Selecting a preset below updates this
                workspace&apos;s rule.
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleToggleAllWorkspaceRules(false)}
              >
                Use Single Global Theme Instead
              </button>
            </div>
          ) : null}

          <div className="tc-preset-grid">
            {allPresets.map((preset) => {
              const previewTokens = generateModeTokens(preset, resolvedMode);
              const isCurrent = activePreset.id === preset.id;
              return (
                <div
                  key={preset.id}
                  className={`tc-preset-card${isCurrent ? " active" : ""}`}
                >
                  <div
                    role="button"
                    tabIndex={capabilities.canSwitchPreset ? 0 : -1}
                    className="tc-preset-preview"
                    style={{
                      backgroundColor: previewTokens["--bg-canvas"],
                      borderColor: previewTokens["--border-default"],
                    }}
                    onClick={() => applyPresetSelection(preset.id, "auto")}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        applyPresetSelection(preset.id, "auto");
                      }
                    }}
                  >
                    <div className="tc-preset-preview-top">
                      <span
                        className="tc-preset-preview-bar"
                        style={{ backgroundColor: previewTokens["--bg-surface"] }}
                      />
                      <span
                        className="tc-preset-preview-dot"
                        style={{ backgroundColor: previewTokens["--accent-default"] }}
                      />
                    </div>
                    <div className="tc-preset-preview-lines">
                      <div
                        className="tc-preset-preview-line"
                        style={{ width: "75%", backgroundColor: previewTokens["--text-primary"] }}
                      />
                      <div
                        className="tc-preset-preview-line"
                        style={{ width: "52%", backgroundColor: previewTokens["--text-muted"] }}
                      />
                    </div>
                  </div>

                  <div className="tc-preset-meta">
                    <div className="tc-preset-name-row">
                      <span className="tc-preset-name">{preset.name}</span>
                      <span className="tc-preset-badge">
                        {preset.isBuiltIn ? "Built-in" : "Custom"}
                      </span>
                    </div>
                    <div className="tc-preset-desc">{preset.description}</div>
                  </div>

                  <div className="tc-preset-actions">
                    <button
                      type="button"
                      className={`btn btn-sm ${isCurrent ? "btn-primary" : "btn-secondary"}`}
                      disabled={!capabilities.canSwitchPreset}
                      onClick={() => applyPresetSelection(preset.id, "auto")}
                    >
                      {isCurrent ? "Active" : matchedRule ? "Use Here" : "Apply"}
                    </button>
                    {matchedRule && capabilities.canManageRules ? (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        title="Apply globally and pause workspace rules"
                        onClick={() => applyPresetSelection(preset.id, "global")}
                      >
                        Global
                      </button>
                    ) : null}
                    {capabilities.canUseSeedBuilder ? (
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          const editable = makeEditableClone(preset);
                          setStudioPreview({ active: true, preset: editable });
                          setActiveTab("builder");
                        }}
                      >
                        Edit
                      </button>
                    ) : null}
                    {!preset.isBuiltIn && capabilities.canUseSeedBuilder ? (
                      <button
                        type="button"
                        className="btn btn-danger-light btn-sm"
                        onClick={() => {
                          deleteCustomPreset(preset.id);
                          showToast(`Deleted "${preset.name}".`, "info");
                        }}
                      >
                        Delete
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* TAB 2: SEED BUILDER */}
      {activeTab === "builder" ? (
        <div className="tc-section">
          <div className="tc-section-head">
            <div>
              <h3 className="tc-section-title">OKLCH Seed Studio</h3>
              <p className="tc-section-desc">
                Adjust perceptual color seeds and surface geometry; WCAG contrast is solved
                automatically for both Light and Dark modes.
              </p>
            </div>
            {!studioPreview.active ? (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  const dup = duplicatePreset(activePreset.id);
                  if (dup) showToast(`Created "${dup.name}".`, "success");
                }}
              >
                Duplicate Current
              </button>
            ) : null}
          </div>

          <div className="tc-builder-grid">
            <div className="tc-panel-card">
              <div className="tc-field">
                <label className="tc-field-label" htmlFor="tc-seed-name">
                  Preset Name
                </label>
                <input
                  id="tc-seed-name"
                  type="text"
                  className="form-input"
                  value={workingPreset.name}
                  onChange={(e) =>
                    startOrUpdateDraft((d) => ({ ...d, name: e.target.value }))
                  }
                />
              </div>

              <div className="tc-field">
                <label className="tc-field-label" htmlFor="tc-seed-desc">
                  Description
                </label>
                <input
                  id="tc-seed-desc"
                  type="text"
                  className="form-input"
                  value={workingPreset.description}
                  onChange={(e) =>
                    startOrUpdateDraft((d) => ({ ...d, description: e.target.value }))
                  }
                />
              </div>

              <div className="tc-field">
                <span className="tc-field-label">
                  <span>Brand Accent Color</span>
                  <code>{accentHex.toUpperCase()}</code>
                </span>
                <div className="tc-color-row">
                  <input
                    type="color"
                    className="tc-color-input"
                    aria-label="Pick brand accent color"
                    value={accentHex}
                    onChange={(e) => {
                      const seed = colorToAccentSeed(e.target.value);
                      if (!seed) return;
                      startOrUpdateDraft(
                        (d) => ({
                          ...d,
                          seeds: { ...d.seeds, accent: seed },
                        }),
                        { clearOverrides: true }
                      );
                    }}
                  />
                  <div className="tc-swatch-strip">
                    {BRAND_SWATCHES.map((sw) => (
                      <button
                        key={sw.hex}
                        type="button"
                        className="tc-swatch-dot"
                        title={sw.label}
                        aria-label={sw.label}
                        style={{ backgroundColor: sw.hex }}
                        onClick={() => {
                          const seed = colorToAccentSeed(sw.hex);
                          if (!seed) return;
                          startOrUpdateDraft(
                            (d) => ({
                              ...d,
                              seeds: { ...d.seeds, accent: seed },
                            }),
                            { clearOverrides: true }
                          );
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="tc-field">
                <label className="tc-field-label" htmlFor="tc-accent-hue">
                  <span>Accent Hue</span>
                  <code>{Math.round(workingPreset.seeds.accent.hue)}°</code>
                </label>
                <input
                  id="tc-accent-hue"
                  type="range"
                  className="tc-range"
                  min={0}
                  max={360}
                  step={1}
                  value={workingPreset.seeds.accent.hue}
                  onChange={(e) =>
                    startOrUpdateDraft(
                      (d) => ({
                        ...d,
                        seeds: {
                          ...d.seeds,
                          accent: { ...d.seeds.accent, hue: Number(e.target.value) },
                        },
                      }),
                      { clearOverrides: true }
                    )
                  }
                />
              </div>

              <div className="tc-field">
                <label className="tc-field-label" htmlFor="tc-accent-chroma">
                  <span>Accent Chroma</span>
                  <code>{workingPreset.seeds.accent.chroma.toFixed(3)}</code>
                </label>
                <input
                  id="tc-accent-chroma"
                  type="range"
                  className="tc-range"
                  min={0.02}
                  max={0.28}
                  step={0.005}
                  value={workingPreset.seeds.accent.chroma}
                  onChange={(e) =>
                    startOrUpdateDraft(
                      (d) => ({
                        ...d,
                        seeds: {
                          ...d.seeds,
                          accent: { ...d.seeds.accent, chroma: Number(e.target.value) },
                        },
                      }),
                      { clearOverrides: true }
                    )
                  }
                />
              </div>
            </div>

            <div className="tc-panel-card">
              <div className="tc-field">
                <label className="tc-field-label" htmlFor="tc-neutral-hue">
                  <span>Neutral Tint Hue</span>
                  <code>{Math.round(workingPreset.seeds.neutral.hue)}°</code>
                </label>
                <input
                  id="tc-neutral-hue"
                  type="range"
                  className="tc-range"
                  min={0}
                  max={360}
                  step={1}
                  value={workingPreset.seeds.neutral.hue}
                  onChange={(e) =>
                    startOrUpdateDraft(
                      (d) => ({
                        ...d,
                        seeds: {
                          ...d.seeds,
                          neutral: { ...d.seeds.neutral, hue: Number(e.target.value) },
                        },
                      }),
                      { clearOverrides: true }
                    )
                  }
                />
              </div>

              <div className="tc-field">
                <label className="tc-field-label" htmlFor="tc-neutral-chroma">
                  <span>Neutral Saturation</span>
                  <code>{workingPreset.seeds.neutral.chroma.toFixed(3)}</code>
                </label>
                <input
                  id="tc-neutral-chroma"
                  type="range"
                  className="tc-range"
                  min={0}
                  max={0.06}
                  step={0.002}
                  value={workingPreset.seeds.neutral.chroma}
                  onChange={(e) =>
                    startOrUpdateDraft(
                      (d) => ({
                        ...d,
                        seeds: {
                          ...d.seeds,
                          neutral: { ...d.seeds.neutral, chroma: Number(e.target.value) },
                        },
                      }),
                      { clearOverrides: true }
                    )
                  }
                />
              </div>

              <div className="tc-field">
                <span className="tc-field-label">Contrast Level</span>
                <div className="tc-seg-group">
                  {(["soft", "balanced", "crisp"] as ContrastLevel[]).map((level) => (
                    <button
                      key={level}
                      type="button"
                      className={`tc-seg-btn${
                        workingPreset.seeds.neutral.contrast === level ? " active" : ""
                      }`}
                      onClick={() =>
                        startOrUpdateDraft(
                          (d) => ({
                            ...d,
                            seeds: { ...d.seeds, neutral: { ...d.seeds.neutral, contrast: level } },
                          }),
                          { clearOverrides: true }
                        )
                      }
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="tc-field">
                <span className="tc-field-label">Corner Radius</span>
                <div className="tc-seg-group">
                  {(["sharp", "rounded", "pill"] as RadiusStyle[]).map((rad) => (
                    <button
                      key={rad}
                      type="button"
                      className={`tc-seg-btn${
                        workingPreset.seeds.surfaceStyle.radius === rad ? " active" : ""
                      }`}
                      onClick={() =>
                        startOrUpdateDraft(
                          (d) => ({
                            ...d,
                            seeds: {
                              ...d.seeds,
                              surfaceStyle: { ...d.seeds.surfaceStyle, radius: rad },
                            },
                          }),
                          { clearOverrides: true }
                        )
                      }
                    >
                      {rad}
                    </button>
                  ))}
                </div>
              </div>

              <div className="tc-field">
                <span className="tc-field-label">Elevation Shadows</span>
                <div className="tc-seg-group">
                  {(["flat", "subtle", "elevated"] as ShadowStyle[]).map((sh) => (
                    <button
                      key={sh}
                      type="button"
                      className={`tc-seg-btn${
                        workingPreset.seeds.surfaceStyle.shadow === sh ? " active" : ""
                      }`}
                      onClick={() =>
                        startOrUpdateDraft(
                          (d) => ({
                            ...d,
                            seeds: {
                              ...d.seeds,
                              surfaceStyle: { ...d.seeds.surfaceStyle, shadow: sh },
                            },
                          }),
                          { clearOverrides: true }
                        )
                      }
                    >
                      {sh}
                    </button>
                  ))}
                </div>
              </div>

              <div className="tc-field">
                <span className="tc-field-label">Border Emphasis</span>
                <div className="tc-seg-group">
                  {(["subtle", "normal", "strong"] as BorderEmphasis[]).map((be) => (
                    <button
                      key={be}
                      type="button"
                      className={`tc-seg-btn${
                        workingPreset.seeds.surfaceStyle.borderEmphasis === be ? " active" : ""
                      }`}
                      onClick={() =>
                        startOrUpdateDraft(
                          (d) => ({
                            ...d,
                            seeds: {
                              ...d.seeds,
                              surfaceStyle: { ...d.seeds.surfaceStyle, borderEmphasis: be },
                            },
                          }),
                          { clearOverrides: true }
                        )
                      }
                    >
                      {be}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {studioPreview.active ? (
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
              <button type="button" className="btn btn-secondary" onClick={clearStudioPreview}>
                Discard Preview
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => handleSaveDraft("as-copy")}
              >
                Save as New Preset
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleSaveDraft("update-or-create")}
              >
                Save &amp; Apply
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* TAB 3: WORKSPACE & ROUTE RULES */}
      {activeTab === "rules" ? (
        <div className="tc-section">
          <div className="tc-section-head">
            <div>
              <h3 className="tc-section-title">Workspace &amp; Route Rules</h3>
              <p className="tc-section-desc">
                Priority: Exact path &gt; Workspace slug &gt; Route prefix &gt; Global preset.
              </p>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleToggleAllWorkspaceRules(!anyRuleEnabled)}
              >
                {anyRuleEnabled ? "Pause All Rules" : "Enable All Rules"}
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  resetRulesToDefault();
                  showToast("Restored default Qrew workspace rules.", "info");
                }}
              >
                Reset Defaults
              </button>
            </div>
          </div>

          <div className="tc-rules-list">
            {state.rules.map((rule) => {
              const isMatched = matchedRule?.id === rule.id;
              return (
                <div key={rule.id} className={`tc-rule-row${isMatched ? " matched" : ""}`}>
                  <div className="tc-rule-info">
                    <div className="tc-rule-title">
                      <span>{rule.label}</span>
                      {isMatched ? <span className="tc-preset-badge">Active Here</span> : null}
                    </div>
                    <div className="tc-rule-pattern">
                      {rule.matchType}: {rule.pattern}
                    </div>
                  </div>

                  <select
                    className="form-select"
                    aria-label={`Preset for ${rule.label}`}
                    value={rule.presetId}
                    onChange={(e) => upsertRule({ ...rule, presetId: e.target.value })}
                  >
                    {allPresets.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>

                  <select
                    className="form-select"
                    aria-label={`Mode for ${rule.label}`}
                    value={rule.mode}
                    onChange={(e) =>
                      upsertRule({
                        ...rule,
                        mode: e.target.value as ThemeRule["mode"],
                      })
                    }
                  >
                    <option value="inherit">Inherit</option>
                    <option value="auto">Auto</option>
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                  </select>

                  <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${rule.enabled ? "btn-primary" : "btn-secondary"}`}
                      onClick={() => toggleRule(rule.id)}
                    >
                      {rule.enabled ? "On" : "Off"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger-light btn-sm"
                      onClick={() => deleteRule(rule.id)}
                      title="Delete rule"
                    >
                      ×
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <form className="tc-panel-card" onSubmit={handleAddRule}>
            <div className="tc-section-title">Add Custom Route or Workspace Rule</div>
            <div className="tc-rule-add-grid">
              <div className="tc-field">
                <label className="tc-field-label" htmlFor="tc-rule-label">
                  Label
                </label>
                <input
                  id="tc-rule-label"
                  className="form-input"
                  placeholder="e.g. Tenant Settings"
                  value={newRuleLabel}
                  onChange={(e) => setNewRuleLabel(e.target.value)}
                />
              </div>
              <div className="tc-field">
                <label className="tc-field-label" htmlFor="tc-rule-type">
                  Match Type
                </label>
                <select
                  id="tc-rule-type"
                  className="form-select"
                  value={newRuleType}
                  onChange={(e) => setNewRuleType(e.target.value as RuleMatchType)}
                >
                  <option value="workspace">workspace</option>
                  <option value="prefix">prefix</option>
                  <option value="exact">exact</option>
                </select>
              </div>
              <div className="tc-field">
                <label className="tc-field-label" htmlFor="tc-rule-pattern">
                  Pattern
                </label>
                <input
                  id="tc-rule-pattern"
                  className="form-input"
                  placeholder={newRuleType === "workspace" ? "office" : "/tenant/ten_sst"}
                  value={newRulePattern}
                  onChange={(e) => setNewRulePattern(e.target.value)}
                />
              </div>
              <div className="tc-field">
                <label className="tc-field-label" htmlFor="tc-rule-preset">
                  Preset
                </label>
                <select
                  id="tc-rule-preset"
                  className="form-select"
                  value={newRulePresetId || activePreset.id}
                  onChange={(e) => setNewRulePresetId(e.target.value)}
                >
                  {allPresets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="tc-field">
                <label className="tc-field-label" htmlFor="tc-rule-mode">
                  Mode
                </label>
                <select
                  id="tc-rule-mode"
                  className="form-select"
                  value={newRuleMode}
                  onChange={(e) => setNewRuleMode(e.target.value as ThemeRule["mode"])}
                >
                  <option value="inherit">Inherit</option>
                  <option value="auto">Auto</option>
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                Add Rule
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {/* TAB 4: FULL TOKENS, WCAG AUDIT & PORTABILITY */}
      {activeTab === "tokens" ? (
        <div className="tc-section">
          <div className="tc-section-head">
            <div>
              <h3 className="tc-section-title">
                Semantic Tokens &amp; WCAG Audit ({workingPreset.name})
              </h3>
              <p className="tc-section-desc">
                Inspect or override individual Tier 2 tokens per mode and verify WCAG contrast.
              </p>
            </div>
            <div className="tc-seg-group" style={{ width: "160px" }}>
              {(["light", "dark"] as ResolvedMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`tc-seg-btn${effectiveInspectMode === m ? " active" : ""}`}
                  onClick={() => setInspectMode(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="tc-audit-grid">
            {contrastAudit.map((item) => (
              <div key={item.id} className="tc-audit-card">
                <div>
                  <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>{item.label}</div>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                    {item.ratio}:1 (target ≥ {item.target}:1)
                  </div>
                </div>
                <span className={`tc-audit-grade ${item.pass ? "pass" : "fail"}`}>
                  {item.grade}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
            <input
              type="search"
              className="form-input"
              style={{ flex: "1 1 200px" }}
              placeholder="Search token (e.g. --bg-surface, --accent)"
              value={tokenSearch}
              onChange={(e) => setTokenSearch(e.target.value)}
            />
            <select
              className="form-select"
              style={{ width: "auto" }}
              aria-label="Filter token group"
              value={tokenGroup}
              onChange={(e) =>
                setTokenGroup(e.target.value as "All" | SemanticTokenMeta["group"])
              }
            >
              {TOKEN_GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="tc-token-list">
            {filteredTokenMeta.map((meta) => {
              const val = workingTokens[meta.key];
              const isOverridden = Boolean(currentOverrides[meta.key]);
              const hexPreview =
                meta.kind === "color"
                  ? toHexForColorInput(val, oklchToHex(0.55, 0.15, 255))
                  : "#000000";

              return (
                <div key={meta.key} className="tc-token-row">
                  <div>
                    <div className="tc-token-key">{meta.key}</div>
                    <div className="tc-token-label">
                      {meta.label} · {meta.group}
                    </div>
                  </div>

                  <div className="tc-color-row">
                    {meta.kind === "color" ? (
                      <input
                        type="color"
                        className="tc-color-input"
                        aria-label={`Color picker for ${meta.key}`}
                        value={hexPreview}
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          startOrUpdateDraft((d) => ({
                            ...d,
                            overrides: {
                              ...d.overrides,
                              [effectiveInspectMode]: {
                                ...(d.overrides?.[effectiveInspectMode] ?? {}),
                                [meta.key]: nextVal,
                              },
                            },
                          }));
                        }}
                      />
                    ) : null}
                    <input
                      type="text"
                      className="form-input"
                      style={{ fontFamily: "var(--font-mono)", fontSize: "12px" }}
                      value={val}
                      onChange={(e) => {
                        const nextVal = e.target.value;
                        startOrUpdateDraft((d) => ({
                          ...d,
                          overrides: {
                            ...d.overrides,
                            [effectiveInspectMode]: {
                              ...(d.overrides?.[effectiveInspectMode] ?? {}),
                              [meta.key]: nextVal,
                            },
                          },
                        }));
                      }}
                    />
                  </div>

                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={!isOverridden}
                    onClick={() =>
                      startOrUpdateDraft((d) => {
                        const modeMap = { ...(d.overrides?.[effectiveInspectMode] ?? {}) };
                        delete modeMap[meta.key as SemanticTokenKey];
                        return {
                          ...d,
                          overrides: {
                            ...d.overrides,
                            [effectiveInspectMode]:
                              Object.keys(modeMap).length > 0 ? modeMap : undefined,
                          },
                        };
                      })
                    }
                  >
                    Reset
                  </button>
                </div>
              );
            })}
          </div>

          {/* Portability JSON Import/Export & Reset */}
          <div className="tc-panel-card">
            <div className="tc-section-head">
              <div className="tc-section-title">JSON Preset Portability &amp; Reset</div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleCopyExportJson}
                >
                  Export Current JSON
                </button>
                <button
                  type="button"
                  className="btn btn-danger-light btn-sm"
                  onClick={handleResetAll}
                >
                  Reset All Theme Data
                </button>
              </div>
            </div>

            <textarea
              className="tc-json-box"
              placeholder='Paste exported preset JSON ("thememachine.preset.v1") here to import...'
              value={importText}
              onChange={(e) => {
                setImportText(e.target.value);
                if (importError) setImportError(null);
              }}
            />

            {importError ? <div className="tc-inline-error">{importError}</div> : null}

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={!importText.trim()}
                onClick={handleImportJson}
              >
                Import Preset JSON
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {!mounted ? null : null}
    </div>
  );
}
