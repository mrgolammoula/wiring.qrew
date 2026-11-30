import { createFullAccessEntitlement, DEFAULT_PROFILE_ID } from './entitlements.js';
import { BUILT_IN_PRESETS } from './presets.js';
import type {
  ColorModePreference,
  ThemePreset,
  ThemeRule,
  ThemeSystemConfig,
  UserThemeEntitlement,
} from './types.js';

export interface ResolvedThemeSystemConfig {
  presets: ThemePreset[];
  defaultPresetId: string;
  defaultMode: ColorModePreference;
  defaultRules: ThemeRule[];
  profiles: UserThemeEntitlement[];
  defaultProfileId: string;
  storageKeyBase: string;
  tokensCacheKeyBase: string;
  activeProfileKey: string;
  cookieName: string;
}

export function resolveThemeConfig(config?: ThemeSystemConfig): ResolvedThemeSystemConfig {
  const presets = config?.presets?.length ? config.presets : BUILT_IN_PRESETS;
  const defaultPresetId = config?.defaultPresetId ?? presets[0]?.id ?? 'studio-neutral';
  const defaultMode = config?.defaultMode ?? 'auto';
  const defaultRules = config?.defaultRules ?? [];
  const profiles = config?.profiles?.length
    ? config.profiles
    : [createFullAccessEntitlement({ presets, defaultPresetId, defaultMode })];
  const defaultProfileId =
    config?.defaultProfileId && profiles.some((p) => p.userId === config.defaultProfileId)
      ? config.defaultProfileId
      : profiles[0]?.userId ?? DEFAULT_PROFILE_ID;
  const prefix = (config?.storagePrefix ?? 'tm').replace(/[^a-zA-Z0-9_-]/g, '') || 'tm';

  return {
    presets,
    defaultPresetId,
    defaultMode,
    defaultRules,
    profiles,
    defaultProfileId,
    storageKeyBase: `${prefix}_theme_store_v1`,
    tokensCacheKeyBase: `${prefix}_tokens_cache_v2`,
    activeProfileKey: `${prefix}_active_profile_v1`,
    cookieName: `${prefix}_state`,
  };
}
