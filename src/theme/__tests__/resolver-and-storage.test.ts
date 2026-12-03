import { describe, expect, it } from 'vitest';
import { BUILT_IN_PRESETS, DEFAULT_THEME_STORE_STATE } from '../presets';
import { resolveThemeForPath } from '../resolver';
import {
  exportThemePresetJson,
  getUserTokensCacheKey,
  loadThemeStore,
  parseImportedPresetJson,
  saveThemeStore,
} from '../storage';
import type { ThemeStoreState, WorkspaceMatchingConfig } from '../types';

describe('Route & workspace rule resolver', () => {
  const baseState: ThemeStoreState = {
    ...DEFAULT_THEME_STORE_STATE,
    globalPresetId: 'studio-neutral',
    globalMode: 'auto',
    rules: [
      {
        id: 'prefix-ws',
        label: 'All Workspaces',
        matchType: 'prefix',
        pattern: '/workspace',
        presetId: 'emerald-canopy',
        mode: 'light',
        enabled: true,
      },
      {
        id: 'ws-eng',
        label: 'Engineering',
        matchType: 'workspace',
        pattern: 'engineering',
        presetId: 'nordic-slate',
        mode: 'dark',
        enabled: true,
      },
      {
        id: 'exact-eng-audit',
        label: 'Engineering Audit',
        matchType: 'exact',
        pattern: '/workspace/engineering/audit',
        presetId: 'high-contrast',
        mode: 'inherit',
        enabled: true,
      },
      {
        id: 'disabled-rule',
        label: 'Disabled',
        matchType: 'exact',
        pattern: '/rules',
        presetId: 'warm-paper',
        mode: 'dark',
        enabled: false,
      },
    ],
  };

  it('respects specificity: exact > workspace > prefix > global', () => {
    const exactMatch = resolveThemeForPath({
      pathname: '/workspace/engineering/audit',
      state: baseState,
      systemPrefersDark: false,
    });
    expect(exactMatch.preset.id).toBe('high-contrast');
    expect(exactMatch.resolvedMode).toBe('light'); // inherited global 'auto' with systemPrefersDark=false

    const wsMatch = resolveThemeForPath({
      pathname: '/workspace/engineering',
      state: baseState,
      systemPrefersDark: false,
    });
    expect(wsMatch.preset.id).toBe('nordic-slate');
    expect(wsMatch.resolvedMode).toBe('dark');

    const prefixMatch = resolveThemeForPath({
      pathname: '/workspace/marketing',
      state: baseState,
      systemPrefersDark: true,
    });
    expect(prefixMatch.preset.id).toBe('emerald-canopy');
    expect(prefixMatch.resolvedMode).toBe('light');

    const globalMatch = resolveThemeForPath({
      pathname: '/rules',
      state: baseState,
      systemPrefersDark: true,
    });
    expect(globalMatch.preset.id).toBe('studio-neutral');
    expect(globalMatch.resolvedMode).toBe('dark');
    expect(globalMatch.source).toBe('global');
  });

  it('prioritizes temporary studio preview over all rules', () => {
    const previewed = resolveThemeForPath({
      pathname: '/workspace/engineering',
      state: baseState,
      systemPrefersDark: false,
      studioPreview: {
        active: true,
        preset: BUILT_IN_PRESETS[2],
        modeOverride: 'light',
      },
    });
    expect(previewed.source).toBe('studio-preview');
    expect(previewed.preset.id).toBe('warm-paper');
    expect(previewed.resolvedMode).toBe('light');
  });

  it('supports first-segment and sharedPaths workspace matching with query/session fallback', () => {
    const wsCfg: WorkspaceMatchingConfig = {
      mode: 'first-segment',
      rootSlug: 'landing',
      sharedPaths: ['/profile'],
      queryParams: ['ws', 'workspace'],
      sessionStorageKey: 'qrew_active_workspace',
      sharedFallbackSlug: 'platform',
      aliases: { 'super-admin': 'platform' },
    };

    const state: ThemeStoreState = {
      ...DEFAULT_THEME_STORE_STATE,
      rules: [
        {
          id: 'ws-platform',
          label: 'Platform',
          matchType: 'workspace',
          pattern: 'platform',
          presetId: 'nordic-slate',
          mode: 'inherit',
          enabled: true,
        },
        {
          id: 'ws-tenant',
          label: 'Tenant',
          matchType: 'workspace',
          pattern: 'tenant',
          presetId: 'midnight-violet',
          mode: 'inherit',
          enabled: true,
        },
      ],
    };

    const aliased = resolveThemeForPath({
      pathname: '/super-admin/overview',
      state,
      systemPrefersDark: false,
      workspaceMatching: wsCfg,
    });
    expect(aliased.resolvedWorkspace).toBe('platform');
    expect(aliased.preset.id).toBe('nordic-slate');

    const profileFromQuery = resolveThemeForPath({
      pathname: '/profile',
      search: '?ws=tenant&tab=appearance',
      state,
      systemPrefersDark: false,
      workspaceMatching: wsCfg,
    });
    expect(profileFromQuery.resolvedWorkspace).toBe('tenant');
    expect(profileFromQuery.preset.id).toBe('midnight-violet');

    const profileFromSession = resolveThemeForPath({
      pathname: '/profile',
      search: '?tab=appearance',
      sessionWorkspace: 'tenant',
      state,
      systemPrefersDark: false,
      workspaceMatching: wsCfg,
    });
    expect(profileFromSession.resolvedWorkspace).toBe('tenant');
    expect(profileFromSession.preset.id).toBe('midnight-violet');
  });
});

describe('Theme storage & JSON export/import', () => {
  it('round-trips exported preset JSON cleanly and rejects malformed JSON', () => {
    const json = exportThemePresetJson(BUILT_IN_PRESETS[1]);
    const imported = parseImportedPresetJson(json);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.preset.name).toBe('Nordic Slate');
      expect(imported.preset.isBuiltIn).toBe(false);
      expect(imported.preset.id).toMatch(/^custom-nordic-slate-/);
    }

    const badJson = parseImportedPresetJson('{ not valid');
    expect(badJson.ok).toBe(false);

    const badSchema = parseImportedPresetJson('{"name": "Missing seeds"}');
    expect(badSchema.ok).toBe(false);
  });

  it('persists and restores ThemeStoreState via localStorage', () => {
    const nextState: ThemeStoreState = {
      ...DEFAULT_THEME_STORE_STATE,
      globalPresetId: 'warm-paper',
      globalMode: 'dark',
    };
    saveThemeStore(nextState);
    const loaded = loadThemeStore();
    expect(loaded.globalPresetId).toBe('warm-paper');
    expect(loaded.globalMode).toBe('dark');
    expect(window.localStorage.getItem(getUserTokensCacheKey())).toBeNull();
  });

  it('caches only active custom preset tokens in tm_tokens_cache_v1', () => {
    const activeCustom = {
      ...BUILT_IN_PRESETS[0],
      id: 'custom-active',
      name: 'Active Custom',
      isBuiltIn: false,
    };
    const ruleCustom = {
      ...BUILT_IN_PRESETS[1],
      id: 'custom-ruled',
      name: 'Ruled Custom',
      isBuiltIn: false,
    };
    const unusedCustom = {
      ...BUILT_IN_PRESETS[2],
      id: 'custom-unused',
      name: 'Unused Custom',
      isBuiltIn: false,
    };

    saveThemeStore({
      ...DEFAULT_THEME_STORE_STATE,
      globalPresetId: 'custom-active',
      customPresets: [activeCustom, ruleCustom, unusedCustom],
      rules: [
        ...DEFAULT_THEME_STORE_STATE.rules,
        {
          id: 'r-custom',
          label: 'Custom Rule',
          matchType: 'exact',
          pattern: '/rules',
          presetId: 'custom-ruled',
          mode: 'dark',
          enabled: true,
        },
      ],
    });

    const cachedRaw = window.localStorage.getItem(getUserTokensCacheKey());
    expect(cachedRaw).not.toBeNull();
    const cached = JSON.parse(cachedRaw!) as Record<string, unknown>;
    expect(Object.keys(cached).sort()).toEqual(['custom-active', 'custom-ruled']);
  });

  it('cleans legacy v1 token cache and falls back cleanly when rules exceed cookie budget', () => {
    window.localStorage.setItem('tm_tokens_cache_v1', '{"stale":true}');
    const manyRules = Array.from({ length: 60 }, (_, idx) => ({
      id: `rule-${idx}`,
      label: `Long workspace rule description number ${idx} for cookie overflow test`,
      matchType: 'prefix' as const,
      pattern: `/very/long/workspace/segment/path/number-${idx}`,
      presetId: 'warm-paper',
      mode: 'dark' as const,
      enabled: true,
    }));

    saveThemeStore({
      ...DEFAULT_THEME_STORE_STATE,
      globalPresetId: 'emerald-canopy',
      globalMode: 'dark',
      rules: manyRules,
    });

    expect(window.localStorage.getItem('tm_tokens_cache_v1')).toBeNull();
    const cookieMatch = document.cookie
      .split(';')
      .map((s) => s.trim())
      .find((s) => s.startsWith('tm_state='));
    expect(cookieMatch).toBeDefined();
    const decoded = JSON.parse(decodeURIComponent(cookieMatch!.split('=')[1])) as {
      globalPresetId: string;
      globalMode: string;
      rules: unknown[];
    };
    expect(decoded.globalPresetId).toBe('emerald-canopy');
    expect(decoded.globalMode).toBe('dark');
    expect(decoded.rules).toEqual([]);
  });
});
