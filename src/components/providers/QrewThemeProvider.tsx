"use client";

import React, {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useQrewStore } from "@/components/providers/StoreProvider";
import { QREW_ALL_BUILTIN_PRESETS, QREW_THEME_CONFIG } from "@/lib/theme-config";
import {
  ADMIN_THEME_CONFIG_STORAGE_KEY,
  PERSONAL_THEME_STORE_STORAGE_KEY,
  PLATFORM_SCOPE_ID,
  createDefaultThemePackage,
  getBundledPresetsForPackage,
  getDefaultAdminThemeConfig,
  getDefaultPersonalThemeOverride,
  getDefaultPersonalThemeStore,
  loadAdminThemeConfig,
  loadPersonalThemeStore,
  resolveActiveTenantIdFromRoute,
  resolveQrewThemeGovernance,
  saveAdminThemeConfig,
  savePersonalThemeStore,
  syncPrepaintThemeMirror,
  type AdminThemeConfig,
  type PersonalThemeOverride,
  type PersonalThemeStore,
  type QrewThemeGovernanceResolution,
  type TenantThemePackage,
} from "@/lib/theme-governance";
import type { Tenant } from "@/lib/types";
import { type ColorModePreference, type ThemePreset, type ThemeRule } from "@/theme";
import { NextThemeProvider, useTheme } from "@/theme/next";
import type { ThemeContextValue } from "@/theme/ThemeProvider";

const ADMIN_SYNC_LISTENERS = new Set<() => void>();
const PERSONAL_SYNC_LISTENERS = new Set<() => void>();

let adminSnapshotCache: { raw: string | null; value: AdminThemeConfig } | null = null;
let personalSnapshotCache: { raw: string | null; value: PersonalThemeStore } | null = null;
const SERVER_ADMIN_DEFAULT = getDefaultAdminThemeConfig();
const SERVER_PERSONAL_DEFAULT = getDefaultPersonalThemeStore();

function getAdminSnapshot(): AdminThemeConfig {
  if (typeof window === "undefined") return SERVER_ADMIN_DEFAULT;
  try {
    const raw = window.localStorage.getItem(ADMIN_THEME_CONFIG_STORAGE_KEY);
    if (!adminSnapshotCache || adminSnapshotCache.raw !== raw) {
      adminSnapshotCache = { raw, value: loadAdminThemeConfig() };
    }
    return adminSnapshotCache.value;
  } catch {
    return SERVER_ADMIN_DEFAULT;
  }
}

function getPersonalSnapshot(): PersonalThemeStore {
  if (typeof window === "undefined") return SERVER_PERSONAL_DEFAULT;
  try {
    const raw = window.localStorage.getItem(PERSONAL_THEME_STORE_STORAGE_KEY);
    if (!personalSnapshotCache || personalSnapshotCache.raw !== raw) {
      personalSnapshotCache = { raw, value: loadPersonalThemeStore() };
    }
    return personalSnapshotCache.value;
  } catch {
    return SERVER_PERSONAL_DEFAULT;
  }
}

function subscribeAdmin(listener: () => void): () => void {
  ADMIN_SYNC_LISTENERS.add(listener);
  if (typeof window !== "undefined") {
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === ADMIN_THEME_CONFIG_STORAGE_KEY) {
        adminSnapshotCache = null;
        listener();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      ADMIN_SYNC_LISTENERS.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }
  return () => {
    ADMIN_SYNC_LISTENERS.delete(listener);
  };
}

function subscribePersonal(listener: () => void): () => void {
  PERSONAL_SYNC_LISTENERS.add(listener);
  if (typeof window !== "undefined") {
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === PERSONAL_THEME_STORE_STORAGE_KEY) {
        personalSnapshotCache = null;
        listener();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      PERSONAL_SYNC_LISTENERS.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }
  return () => {
    PERSONAL_SYNC_LISTENERS.delete(listener);
  };
}

function subscribeSessionNoop() {
  return () => {};
}

function readSessionWorkspaceClient(): string | null {
  try {
    return window.sessionStorage.getItem("qrew_active_workspace") || null;
  } catch {
    return null;
  }
}

function readSessionContextClient(): string {
  try {
    return window.sessionStorage.getItem("qrew_active_context") || "{}";
  } catch {
    return "{}";
  }
}

let cachedClientReferenceDate: Date | null = null;
function getClientReferenceDate(): Date | null {
  if (!cachedClientReferenceDate) {
    cachedClientReferenceDate = new Date();
  }
  return cachedClientReferenceDate;
}
function getServerReferenceDate(): Date | null {
  return null;
}

export interface QrewThemeContextValue {
  theme: ThemeContextValue;
  governance: QrewThemeGovernanceResolution;
  adminConfig: AdminThemeConfig;
  personalGlobalMode: ColorModePreference | null;
  personalOverride: PersonalThemeOverride;
  tenants: Tenant[];

  // Personal override actions (scoped to active tenant/platform for this user only)
  setPersonalPreset: (presetId: string | null) => void;
  setPersonalMode: (mode: ColorModePreference | null) => void;
  togglePersonalMode: () => void;
  savePersonalPreset: (preset: ThemePreset) => void;
  deletePersonalPreset: (presetId: string) => void;
  upsertPersonalRule: (rule: ThemeRule) => void;
  deletePersonalRule: (ruleId: string) => void;
  togglePersonalRule: (ruleId: string) => void;
  setUsePersonalRules: (enabled: boolean) => void;
  resetPersonalOverrides: () => void;

  // Super Admin per-tenant Theme Package actions (/super-admin/theme-settings)
  getPackage: (scopeId: string) => TenantThemePackage;
  updatePackage: (
    scopeId: string,
    updater: (prev: TenantThemePackage) => TenantThemePackage
  ) => void;
  resetPackage: (scopeId: string) => void;
  togglePackageBuiltIn: (scopeId: string, presetId: string) => void;
  savePackagePreset: (scopeId: string, preset: ThemePreset) => void;
  deletePackagePreset: (scopeId: string, presetId: string) => void;
  duplicatePackagePreset: (
    scopeId: string,
    presetId: string,
    customName?: string
  ) => ThemePreset | null;
  upsertPackageRule: (scopeId: string, rule: ThemeRule) => void;
  deletePackageRule: (scopeId: string, ruleId: string) => void;
  togglePackageRule: (scopeId: string, ruleId: string) => void;
  resetPackageRules: (scopeId: string) => void;
  resetAllPackages: () => void;
}

const QrewThemeContext = createContext<QrewThemeContextValue | null>(null);

function SearchSync({ onSearch }: { onSearch: (qs: string) => void }) {
  const searchParams = useSearchParams();
  const qs = searchParams.toString();

  useEffect(() => {
    onSearch(qs ? `?${qs}` : "");
  }, [qs, onSearch]);

  return null;
}

function QrewThemeInner({
  children,
  governance,
  adminConfig,
  personalGlobalMode,
  personalOverride,
  tenants,
  commitAdmin,
  commitPersonalGlobalMode,
  commitPersonalScope,
}: {
  children: React.ReactNode;
  governance: QrewThemeGovernanceResolution;
  adminConfig: AdminThemeConfig;
  personalGlobalMode: ColorModePreference | null;
  personalOverride: PersonalThemeOverride;
  tenants: Tenant[];
  commitAdmin: (updater: (prev: AdminThemeConfig) => AdminThemeConfig) => void;
  commitPersonalGlobalMode: (mode: ColorModePreference | null) => void;
  commitPersonalScope: (
    scopeId: string,
    updater: (prev: PersonalThemeOverride) => PersonalThemeOverride
  ) => void;
}) {
  const theme = useTheme();
  const activeScopeId = governance.scopeId;
  const { clearStudioPreview, pathname: activePathname } = theme;

  // Volatile whole-UI previews must always revert on route/page navigation
  useEffect(() => {
    clearStudioPreview();
  }, [activePathname, clearStudioPreview]);

  // Personal override actions (strictly isolated to activeScopeId)
  const setPersonalPreset = useCallback(
    (presetId: string | null) => {
      if (
        presetId !== null &&
        !governance.effectiveFeatures.allowPresetSwitch &&
        !governance.effectiveFeatures.allowSeedBuilder
      ) {
        return;
      }
      commitPersonalScope(activeScopeId, (prev) => ({
        ...prev,
        presetId,
        useCustomRules: presetId ? false : prev.useCustomRules,
      }));
    },
    [
      activeScopeId,
      governance.effectiveFeatures.allowPresetSwitch,
      governance.effectiveFeatures.allowSeedBuilder,
      commitPersonalScope,
    ]
  );

  const setPersonalMode = useCallback(
    (mode: ColorModePreference | null) => {
      if (mode !== null && !governance.effectiveFeatures.allowModeSwitch) return;
      commitPersonalGlobalMode(mode);
    },
    [governance.effectiveFeatures.allowModeSwitch, commitPersonalGlobalMode]
  );

  const togglePersonalMode = useCallback(() => {
    if (!governance.effectiveFeatures.allowModeSwitch) return;
    const nextMode: ColorModePreference = theme.resolvedMode === "dark" ? "light" : "dark";
    commitPersonalGlobalMode(nextMode);
  }, [
    governance.effectiveFeatures.allowModeSwitch,
    theme.resolvedMode,
    commitPersonalGlobalMode,
  ]);

  const savePersonalPreset = useCallback(
    (preset: ThemePreset) => {
      if (!governance.effectiveFeatures.allowSeedBuilder) return;
      const now = new Date().toISOString();
      const safe: ThemePreset = {
        ...preset,
        isBuiltIn: false,
        overrides: governance.effectiveFeatures.allowTokenOverrides ? preset.overrides : undefined,
        createdAt: preset.createdAt || now,
        updatedAt: now,
      };
      commitPersonalScope(activeScopeId, (prev) => {
        const exists = prev.customPresets.some((p) => p.id === safe.id);
        const customPresets = exists
          ? prev.customPresets.map((p) => (p.id === safe.id ? safe : p))
          : [...prev.customPresets, safe];
        return { ...prev, customPresets };
      });
    },
    [
      activeScopeId,
      governance.effectiveFeatures.allowSeedBuilder,
      governance.effectiveFeatures.allowTokenOverrides,
      commitPersonalScope,
    ]
  );

  const deletePersonalPreset = useCallback(
    (presetId: string) => {
      if (!governance.effectiveFeatures.allowSeedBuilder) return;
      commitPersonalScope(activeScopeId, (prev) => ({
        ...prev,
        presetId: prev.presetId === presetId ? null : prev.presetId,
        customPresets: prev.customPresets.filter((p) => p.id !== presetId),
        customRules: prev.customRules.map((r) =>
          r.presetId === presetId ? { ...r, presetId: governance.inheritedPresetId } : r
        ),
      }));
    },
    [
      activeScopeId,
      governance.effectiveFeatures.allowSeedBuilder,
      governance.inheritedPresetId,
      commitPersonalScope,
    ]
  );

  const upsertPersonalRule = useCallback(
    (rule: ThemeRule) => {
      if (!governance.effectiveFeatures.allowWorkspaceRules) return;
      commitPersonalScope(activeScopeId, (prev) => {
        const baseRules =
          prev.customRules.length > 0
            ? prev.customRules
            : governance.activePackage.workspaceRules.map((r) => ({ ...r }));
        const exists = baseRules.some((r) => r.id === rule.id);
        const customRules = exists
          ? baseRules.map((r) => (r.id === rule.id ? rule : r))
          : [...baseRules, rule];
        return { ...prev, customRules, useCustomRules: true };
      });
    },
    [
      activeScopeId,
      governance.effectiveFeatures.allowWorkspaceRules,
      governance.activePackage.workspaceRules,
      commitPersonalScope,
    ]
  );

  const deletePersonalRule = useCallback(
    (ruleId: string) => {
      if (!governance.effectiveFeatures.allowWorkspaceRules) return;
      commitPersonalScope(activeScopeId, (prev) => ({
        ...prev,
        customRules: prev.customRules.filter((r) => r.id !== ruleId),
      }));
    },
    [activeScopeId, governance.effectiveFeatures.allowWorkspaceRules, commitPersonalScope]
  );

  const togglePersonalRule = useCallback(
    (ruleId: string) => {
      if (!governance.effectiveFeatures.allowWorkspaceRules) return;
      commitPersonalScope(activeScopeId, (prev) => ({
        ...prev,
        customRules: prev.customRules.map((r) =>
          r.id === ruleId ? { ...r, enabled: !r.enabled } : r
        ),
        useCustomRules: true,
      }));
    },
    [activeScopeId, governance.effectiveFeatures.allowWorkspaceRules, commitPersonalScope]
  );

  const setUsePersonalRules = useCallback(
    (enabled: boolean) => {
      if (enabled && !governance.effectiveFeatures.allowWorkspaceRules) return;
      commitPersonalScope(activeScopeId, (prev) => ({
        ...prev,
        useCustomRules: enabled,
        customRules:
          enabled && prev.customRules.length === 0
            ? governance.activePackage.workspaceRules.map((r) => ({ ...r }))
            : prev.customRules,
      }));
    },
    [
      activeScopeId,
      governance.effectiveFeatures.allowWorkspaceRules,
      governance.activePackage.workspaceRules,
      commitPersonalScope,
    ]
  );

  const resetPersonalOverrides = useCallback(() => {
    theme.clearStudioPreview();
    commitPersonalGlobalMode(null);
    commitPersonalScope(activeScopeId, () => getDefaultPersonalThemeOverride());
  }, [activeScopeId, theme, commitPersonalGlobalMode, commitPersonalScope]);

  // Super Admin per-tenant Theme Package actions
  const getPackage = useCallback(
    (scopeId: string): TenantThemePackage => {
      const tenant = tenants.find((t) => t.id === scopeId);
      return adminConfig.packages[scopeId] ?? createDefaultThemePackage(scopeId, tenant?.plan);
    },
    [adminConfig.packages, tenants]
  );

  const updatePackage = useCallback(
    (scopeId: string, updater: (prev: TenantThemePackage) => TenantThemePackage) => {
      const tenant = tenants.find((t) => t.id === scopeId);
      commitAdmin((prev) => {
        const existing =
          prev.packages[scopeId] ?? createDefaultThemePackage(scopeId, tenant?.plan);
        return {
          ...prev,
          packages: {
            ...prev.packages,
            [scopeId]: updater(existing),
          },
        };
      });
    },
    [tenants, commitAdmin]
  );

  const resetPackage = useCallback(
    (scopeId: string) => {
      commitAdmin((prev) => {
        const nextPackages = { ...prev.packages };
        if (scopeId === PLATFORM_SCOPE_ID) {
          nextPackages[PLATFORM_SCOPE_ID] = createDefaultThemePackage(PLATFORM_SCOPE_ID);
        } else {
          delete nextPackages[scopeId];
        }
        return { ...prev, packages: nextPackages };
      });
    },
    [commitAdmin]
  );

  const togglePackageBuiltIn = useCallback(
    (scopeId: string, presetId: string) => {
      updatePackage(scopeId, (prev) => {
        const exists = prev.includedBuiltInIds.includes(presetId);
        // Ensure at least 1 preset remains bundled in the package
        if (exists && prev.includedBuiltInIds.length <= 1 && prev.packagePresets.length === 0) {
          return prev;
        }
        const includedBuiltInIds = exists
          ? prev.includedBuiltInIds.filter((id) => id !== presetId)
          : [...prev.includedBuiltInIds, presetId];

        const bundledAfter = [
          ...QREW_ALL_BUILTIN_PRESETS.filter((p) => includedBuiltInIds.includes(p.id)),
          ...prev.packagePresets,
        ];
        const fallbackId = bundledAfter[0]?.id ?? null;
        const defaultPresetId =
          prev.defaultPresetId && bundledAfter.some((p) => p.id === prev.defaultPresetId)
            ? prev.defaultPresetId
            : exists && prev.defaultPresetId === presetId
            ? fallbackId
            : prev.defaultPresetId;

        return {
          ...prev,
          includedBuiltInIds,
          defaultPresetId,
        };
      });
    },
    [updatePackage]
  );

  const savePackagePreset = useCallback(
    (scopeId: string, preset: ThemePreset) => {
      const now = new Date().toISOString();
      const safe: ThemePreset = {
        ...preset,
        isBuiltIn: false,
        createdAt: preset.createdAt || now,
        updatedAt: now,
      };
      updatePackage(scopeId, (prev) => {
        const exists = prev.packagePresets.some((p) => p.id === safe.id);
        const packagePresets = exists
          ? prev.packagePresets.map((p) => (p.id === safe.id ? safe : p))
          : [...prev.packagePresets, safe];
        return { ...prev, packagePresets };
      });
    },
    [updatePackage]
  );

  const deletePackagePreset = useCallback(
    (scopeId: string, presetId: string) => {
      updatePackage(scopeId, (prev) => {
        const packagePresets = prev.packagePresets.filter((p) => p.id !== presetId);
        const nextPkg = { ...prev, packagePresets };
        const bundled = getBundledPresetsForPackage(nextPkg);
        const fallbackId = bundled[0]?.id ?? "qrew-platform-blue";
        return {
          ...nextPkg,
          defaultPresetId: prev.defaultPresetId === presetId ? null : prev.defaultPresetId,
          workspaceRules: prev.workspaceRules.map((r) =>
            r.presetId === presetId ? { ...r, presetId: fallbackId } : r
          ),
        };
      });
    },
    [updatePackage]
  );

  const duplicatePackagePreset = useCallback(
    (scopeId: string, presetId: string, customName?: string): ThemePreset | null => {
      const pkg = getPackage(scopeId);
      const pool = [...QREW_ALL_BUILTIN_PRESETS, ...pkg.packagePresets];
      const source = pool.find((p) => p.id === presetId);
      if (!source) return null;
      const now = new Date().toISOString();
      const copy: ThemePreset = {
        ...structuredClone(source),
        id: `pkg-${scopeId.replace(/[^a-z0-9]/gi, "").slice(0, 10)}-${Date.now().toString(36)}`,
        name: customName?.trim() || `${source.name} Custom`,
        isBuiltIn: false,
        basedOnId: source.id,
        overrides: source.isBuiltIn ? undefined : source.overrides,
        createdAt: now,
        updatedAt: now,
      };
      savePackagePreset(scopeId, copy);
      return copy;
    },
    [getPackage, savePackagePreset]
  );

  const upsertPackageRule = useCallback(
    (scopeId: string, rule: ThemeRule) => {
      updatePackage(scopeId, (prev) => {
        const exists = prev.workspaceRules.some((r) => r.id === rule.id);
        const workspaceRules = exists
          ? prev.workspaceRules.map((r) => (r.id === rule.id ? rule : r))
          : [...prev.workspaceRules, rule];
        return { ...prev, useWorkspaceRules: true, workspaceRules };
      });
    },
    [updatePackage]
  );

  const deletePackageRule = useCallback(
    (scopeId: string, ruleId: string) => {
      updatePackage(scopeId, (prev) => ({
        ...prev,
        workspaceRules: prev.workspaceRules.filter((r) => r.id !== ruleId),
      }));
    },
    [updatePackage]
  );

  const togglePackageRule = useCallback(
    (scopeId: string, ruleId: string) => {
      updatePackage(scopeId, (prev) => ({
        ...prev,
        workspaceRules: prev.workspaceRules.map((r) =>
          r.id === ruleId ? { ...r, enabled: !r.enabled } : r
        ),
      }));
    },
    [updatePackage]
  );

  const resetPackageRules = useCallback(
    (scopeId: string) => {
      const tenant = tenants.find((t) => t.id === scopeId);
      const defaults = createDefaultThemePackage(scopeId, tenant?.plan);
      updatePackage(scopeId, (prev) => ({
        ...prev,
        useWorkspaceRules: defaults.useWorkspaceRules,
        workspaceRules: defaults.workspaceRules,
      }));
    },
    [tenants, updatePackage]
  );

  const resetAllPackages = useCallback(() => {
    theme.clearStudioPreview();
    commitAdmin(() => getDefaultAdminThemeConfig());
  }, [theme, commitAdmin]);

  const value = useMemo<QrewThemeContextValue>(
    () => ({
      theme,
      governance,
      adminConfig,
      personalGlobalMode,
      personalOverride,
      tenants,
      setPersonalPreset,
      setPersonalMode,
      togglePersonalMode,
      savePersonalPreset,
      deletePersonalPreset,
      upsertPersonalRule,
      deletePersonalRule,
      togglePersonalRule,
      setUsePersonalRules,
      resetPersonalOverrides,
      getPackage,
      updatePackage,
      resetPackage,
      togglePackageBuiltIn,
      savePackagePreset,
      deletePackagePreset,
      duplicatePackagePreset,
      upsertPackageRule,
      deletePackageRule,
      togglePackageRule,
      resetPackageRules,
      resetAllPackages,
    }),
    [
      theme,
      governance,
      adminConfig,
      personalGlobalMode,
      personalOverride,
      tenants,
      setPersonalPreset,
      setPersonalMode,
      togglePersonalMode,
      savePersonalPreset,
      deletePersonalPreset,
      upsertPersonalRule,
      deletePersonalRule,
      togglePersonalRule,
      setUsePersonalRules,
      resetPersonalOverrides,
      getPackage,
      updatePackage,
      resetPackage,
      togglePackageBuiltIn,
      savePackagePreset,
      deletePackagePreset,
      duplicatePackagePreset,
      upsertPackageRule,
      deletePackageRule,
      togglePackageRule,
      resetPackageRules,
      resetAllPackages,
    ]
  );

  return <QrewThemeContext.Provider value={value}>{children}</QrewThemeContext.Provider>;
}

export function QrewThemeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const [search, setSearch] = useState("");
  const { store, version } = useQrewStore();

  const adminConfig = useSyncExternalStore(
    subscribeAdmin,
    getAdminSnapshot,
    () => SERVER_ADMIN_DEFAULT
  );
  const personalStore = useSyncExternalStore(
    subscribePersonal,
    getPersonalSnapshot,
    () => SERVER_PERSONAL_DEFAULT
  );

  const sessionWorkspace = useSyncExternalStore(
    subscribeSessionNoop,
    readSessionWorkspaceClient,
    () => null
  );
  const sessionContextJson = useSyncExternalStore(
    subscribeSessionNoop,
    readSessionContextClient,
    () => "{}"
  );

  const sessionContext = useMemo(() => {
    try {
      return JSON.parse(sessionContextJson) as {
        tenantId?: string;
        officeId?: string;
        deptId?: string;
        userId?: string;
      };
    } catch {
      return {};
    }
  }, [sessionContextJson]);

  const tenants = useMemo(() => {
    void version;
    return store.getTenants();
  }, [store, version]);

  const activeTenant = useMemo(() => {
    void version;
    const tid = resolveActiveTenantIdFromRoute(
      pathname,
      search,
      sessionWorkspace,
      sessionContext,
      store
    );
    return tid ? store.getTenantById(tid) ?? null : null;
  }, [pathname, search, sessionWorkspace, sessionContext, store, version]);

  const referenceDate = useSyncExternalStore(
    subscribeSessionNoop,
    getClientReferenceDate,
    getServerReferenceDate
  );

  const governance = useMemo(
    () =>
      resolveQrewThemeGovernance({
        pathname,
        search,
        sessionWorkspace,
        activeTenant,
        adminConfig,
        personalStore,
        referenceDate,
      }),
    [pathname, search, sessionWorkspace, activeTenant, adminConfig, personalStore, referenceDate]
  );

  const activePersonalOverride = useMemo(
    () => personalStore.byScope[governance.scopeId] ?? getDefaultPersonalThemeOverride(),
    [personalStore.byScope, governance.scopeId]
  );

  const commitAdmin = useCallback(
    (updater: (prev: AdminThemeConfig) => AdminThemeConfig) => {
      const next = updater(getAdminSnapshot());
      saveAdminThemeConfig(next);
      adminSnapshotCache = {
        raw: JSON.stringify(next),
        value: next,
      };
      for (const listener of ADMIN_SYNC_LISTENERS) listener();
    },
    []
  );

  const commitPersonalGlobalMode = useCallback((mode: ColorModePreference | null) => {
    const prevStore = getPersonalSnapshot();
    const next: PersonalThemeStore = {
      ...prevStore,
      globalMode: mode,
    };
    savePersonalThemeStore(next);
    personalSnapshotCache = {
      raw: JSON.stringify(next),
      value: next,
    };
    for (const listener of PERSONAL_SYNC_LISTENERS) listener();
  }, []);

  const commitPersonalScope = useCallback(
    (scopeId: string, updater: (prev: PersonalThemeOverride) => PersonalThemeOverride) => {
      const prevStore = getPersonalSnapshot();
      const prevScope = prevStore.byScope[scopeId] ?? getDefaultPersonalThemeOverride();
      const nextScope = updater(prevScope);
      const next: PersonalThemeStore = {
        ...prevStore,
        byScope: {
          ...prevStore.byScope,
          [scopeId]: nextScope,
        },
      };
      savePersonalThemeStore(next);
      personalSnapshotCache = {
        raw: JSON.stringify(next),
        value: next,
      };
      for (const listener of PERSONAL_SYNC_LISTENERS) listener();
    },
    []
  );

  useEffect(() => {
    syncPrepaintThemeMirror({
      adminConfig,
      personalStore,
      tenants,
    });
  }, [adminConfig, personalStore, tenants]);

  const resolverCapabilities = useMemo(
    () =>
      governance.hasPersonalPresetOrRuleOverride
        ? governance.capabilitiesOverride
        : {
            ...governance.capabilitiesOverride,
            canSwitchPreset: true,
            canManageRules: true,
          },
    [governance.hasPersonalPresetOrRuleOverride, governance.capabilitiesOverride]
  );

  const resolverProvisionedPresets = useMemo(
    () =>
      governance.hasPersonalPresetOrRuleOverride
        ? governance.bundledPresets
        : QREW_ALL_BUILTIN_PRESETS,
    [governance.hasPersonalPresetOrRuleOverride, governance.bundledPresets]
  );

  return (
    <>
      <Suspense fallback={null}>
        <SearchSync onSearch={setSearch} />
      </Suspense>
      <NextThemeProvider
        config={QREW_THEME_CONFIG}
        controlledState={governance.controlledState}
        capabilitiesOverride={resolverCapabilities}
        provisionedPresetsOverride={resolverProvisionedPresets}
        defaultPresetIdOverride={governance.inheritedPresetId}
        defaultModeOverride={governance.inheritedMode}
      >
        <QrewThemeInner
          governance={governance}
          adminConfig={adminConfig}
          personalGlobalMode={personalStore.globalMode}
          personalOverride={activePersonalOverride}
          tenants={tenants}
          commitAdmin={commitAdmin}
          commitPersonalGlobalMode={commitPersonalGlobalMode}
          commitPersonalScope={commitPersonalScope}
        >
          {children}
        </QrewThemeInner>
      </NextThemeProvider>
    </>
  );
}

export function useQrewTheme(): QrewThemeContextValue {
  const ctx = useContext(QrewThemeContext);
  if (!ctx) {
    throw new Error("useQrewTheme must be used inside QrewThemeProvider.");
  }
  return ctx;
}
