import { describe, expect, it } from 'vitest';
import { createFullAccessEntitlement, deriveCapabilities, getUserProfileById } from '../entitlements.js';
import { BUILT_IN_PRESETS } from '../presets.js';
import { resolveThemeForPath } from '../resolver.js';
import {
  getDefaultStoreForUser,
  loadThemeStore,
  saveThemeStore,
} from '../storage.js';
import type { ThemeSystemConfig, UserThemeEntitlement } from '../types.js';

const TEST_PROFILES: UserThemeEntitlement[] = [
  createFullAccessEntitlement({ userId: 'admin', displayName: 'Admin', presets: BUILT_IN_PRESETS }),
  {
    userId: 'seed-creator',
    displayName: 'Seed User',
    planLabel: 'Seed Builder',
    defaultPresetId: 'nordic-slate',
    defaultMode: 'auto',
    provisionedPresets: [BUILT_IN_PRESETS[0], BUILT_IN_PRESETS[1]],
    customizationLevel: 'seed-builder',
    allowModeSwitch: true,
    allowRouteRules: true,
    maxCustomPresets: 5,
  },
  {
    userId: 'locked-user',
    displayName: 'Locked User',
    planLabel: 'Locked',
    defaultPresetId: 'high-contrast',
    defaultMode: 'light',
    provisionedPresets: [BUILT_IN_PRESETS[5]],
    customizationLevel: 'locked',
    allowModeSwitch: false,
    allowRouteRules: false,
    maxCustomPresets: 0,
  },
];

const TEST_CONFIG: ThemeSystemConfig = {
  presets: BUILT_IN_PRESETS,
  profiles: TEST_PROFILES,
  defaultProfileId: 'admin',
  defaultRules: [
    {
      id: 'rule-ws-eng',
      label: 'Engineering',
      matchType: 'workspace',
      pattern: 'engineering',
      presetId: 'nordic-slate',
      mode: 'dark',
      enabled: true,
    },
  ],
};

describe('Per-profile entitlements & config isolation', () => {
  it('defaults to single full-access profile when no custom profiles are supplied', () => {
    const profile = getUserProfileById('unknown');
    expect(deriveCapabilities(profile)).toEqual({
      canSwitchPreset: true,
      canSwitchMode: true,
      canUseSeedBuilder: true,
      canEditRawTokens: true,
      canManageRules: true,
      maxCustomPresets: 50,
    });
  });

  it('enforces locked and seed-builder capability tiers in resolver', () => {
    const locked = getUserProfileById('locked-user', TEST_PROFILES);
    expect(deriveCapabilities(locked)).toEqual({
      canSwitchPreset: false,
      canSwitchMode: false,
      canUseSeedBuilder: false,
      canEditRawTokens: false,
      canManageRules: false,
      maxCustomPresets: 0,
    });

    const baseState = {
      ...getDefaultStoreForUser('admin', TEST_CONFIG),
      globalPresetId: 'warm-paper',
      globalMode: 'dark' as const,
      customPresets: [
        {
          ...BUILT_IN_PRESETS[0],
          id: 'custom-sneaky',
          name: 'Sneaky Custom',
          isBuiltIn: false,
          overrides: { light: { '--bg-canvas': '#ff0000' } },
        },
      ],
    };

    const lockedResolved = resolveThemeForPath({
      pathname: '/workspace/engineering',
      state: baseState,
      systemPrefersDark: true,
      entitlement: locked,
    });
    expect(lockedResolved.preset.id).toBe('high-contrast');
    expect(lockedResolved.resolvedMode).toBe('light');
    expect(lockedResolved.allPresets.map((p) => p.id)).toEqual(['high-contrast']);
    expect(lockedResolved.matchedRule).toBeNull();

    const seedCreator = getUserProfileById('seed-creator', TEST_PROFILES);
    const seedResolved = resolveThemeForPath({
      pathname: '/',
      state: { ...baseState, globalPresetId: 'custom-sneaky' },
      systemPrefersDark: false,
      entitlement: seedCreator,
    });
    expect(seedResolved.preset.id).toBe('custom-sneaky');
    expect(seedResolved.preset.overrides).toBeUndefined();
  });

  it('isolates saved theme state per profile and storagePrefix', () => {
    const defaultAdmin = loadThemeStore('admin', TEST_CONFIG);
    expect(defaultAdmin.globalPresetId).toBe('studio-neutral');
    expect(defaultAdmin.globalMode).toBe('auto');

    saveThemeStore(
      { ...getDefaultStoreForUser('seed-creator', TEST_CONFIG), globalPresetId: 'nordic-slate' },
      'seed-creator',
      TEST_CONFIG
    );
    expect(loadThemeStore('seed-creator', TEST_CONFIG).globalPresetId).toBe('nordic-slate');
    expect(loadThemeStore('admin', TEST_CONFIG).globalPresetId).toBe('studio-neutral');
  });
});
