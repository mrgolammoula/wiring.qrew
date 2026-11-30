import { deriveCapabilities } from './entitlements.js';
import { generateModeTokens } from './generator.js';
import { BUILT_IN_PRESETS } from './presets.js';
import type {
  ColorModePreference,
  ResolvedMode,
  SemanticTokens,
  StudioPreviewState,
  ThemeCapabilities,
  ThemePreset,
  ThemeRule,
  ThemeStoreState,
  UserThemeEntitlement,
} from './types.js';

export interface ResolvedThemeResult {
  preset: ThemePreset;
  allPresets: ThemePreset[];
  capabilities: ThemeCapabilities;
  modePreference: ColorModePreference;
  resolvedMode: ResolvedMode;
  tokens: SemanticTokens;
  matchedRule: ThemeRule | null;
  source: 'studio-preview' | 'rule' | 'global' | 'fallback';
}

const DEFAULT_FULL_CAPABILITIES: ThemeCapabilities = {
  canSwitchPreset: true,
  canSwitchMode: true,
  canUseSeedBuilder: true,
  canEditRawTokens: true,
  canManageRules: true,
  maxCustomPresets: 50,
};

export function normalizePathname(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].trim();
  if (!clean || clean === '/') return '/';
  const withSlash = clean.startsWith('/') ? clean : `/${clean}`;
  return withSlash.length > 1 && withSlash.endsWith('/') ? withSlash.slice(0, -1) : withSlash;
}

export function extractWorkspaceSlug(pathname: string): string | null {
  const norm = normalizePathname(pathname);
  const match = norm.match(/^\/workspace\/([^/]+)(?:\/|$)/i);
  return match ? decodeURIComponent(match[1]) : null;
}

export function getRuleMatchScore(rule: ThemeRule, pathname: string): number {
  if (!rule.enabled) return -1;
  const normPath = normalizePathname(pathname);
  const rawPattern = rule.pattern.trim();
  if (!rawPattern) return -1;

  if (rule.matchType === 'exact') {
    const normPattern = normalizePathname(rawPattern);
    return normPath === normPattern ? 3000 + normPattern.length : -1;
  }

  if (rule.matchType === 'workspace') {
    const activeSlug = extractWorkspaceSlug(normPath);
    if (!activeSlug) return -1;
    const targetSlug = rawPattern.replace(/^\/?workspace\//i, '').replace(/^\/+|\/+$/g, '');
    if (!targetSlug) return -1;
    return activeSlug.toLowerCase() === targetSlug.toLowerCase()
      ? 2000 + targetSlug.length
      : -1;
  }

  if (rule.matchType === 'prefix') {
    const normPrefix = normalizePathname(rawPattern);
    if (normPrefix === '/') {
      return 1001;
    }
    if (normPath === normPrefix || normPath.startsWith(`${normPrefix}/`)) {
      return 1000 + normPrefix.length;
    }
    return -1;
  }

  return -1;
}

export function findMatchingRule(rules: ThemeRule[], pathname: string): ThemeRule | null {
  let bestRule: ThemeRule | null = null;
  let bestScore = -1;

  for (const rule of rules) {
    const score = getRuleMatchScore(rule, pathname);
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  return bestRule;
}

export function resolveColorMode(
  preference: ColorModePreference,
  systemPrefersDark: boolean
): ResolvedMode {
  if (preference === 'light' || preference === 'dark') {
    return preference;
  }
  return systemPrefersDark ? 'dark' : 'light';
}

export function resolveThemeForPath(params: {
  pathname: string;
  state: ThemeStoreState;
  systemPrefersDark: boolean;
  studioPreview?: StudioPreviewState | null;
  entitlement?: UserThemeEntitlement | null;
}): ResolvedThemeResult {
  const { pathname, state, systemPrefersDark, studioPreview, entitlement } = params;

  const capabilities = entitlement
    ? deriveCapabilities(entitlement)
    : DEFAULT_FULL_CAPABILITIES;

  const provisioned = entitlement ? entitlement.provisionedPresets : BUILT_IN_PRESETS;

  // Enforce tier-gated custom presets and strip raw token overrides if user lacks full-tokens tier
  const allowedCustomPresets = capabilities.canUseSeedBuilder
    ? state.customPresets.slice(0, capabilities.maxCustomPresets).map((p) =>
        capabilities.canEditRawTokens ? p : { ...p, overrides: undefined }
      )
    : [];

  const allPresets = [...provisioned, ...allowedCustomPresets];
  const fallbackPreset =
    allPresets.find((p) => p.id === entitlement?.defaultPresetId) ??
    allPresets[0] ??
    BUILT_IN_PRESETS[0];

  const findPreset = (id: string): { preset: ThemePreset; found: boolean } => {
    const found = allPresets.find((p) => p.id === id);
    return found ? { preset: found, found: true } : { preset: fallbackPreset, found: false };
  };

  const baseModePreference: ColorModePreference = capabilities.canSwitchMode
    ? state.globalMode
    : entitlement?.defaultMode ?? state.globalMode;

  if (capabilities.canUseSeedBuilder && studioPreview?.active && studioPreview.preset) {
    const previewPreset = capabilities.canEditRawTokens
      ? studioPreview.preset
      : { ...studioPreview.preset, overrides: undefined };
    const effectiveModePref = capabilities.canSwitchMode
      ? studioPreview.modeOverride ?? baseModePreference
      : baseModePreference;
    const resolvedMode = resolveColorMode(effectiveModePref, systemPrefersDark);
    return {
      preset: previewPreset,
      allPresets,
      capabilities,
      modePreference: effectiveModePref,
      resolvedMode,
      tokens: generateModeTokens(previewPreset, resolvedMode),
      matchedRule: null,
      source: 'studio-preview',
    };
  }

  const matchedRule = capabilities.canManageRules
    ? findMatchingRule(state.rules, pathname)
    : null;

  if (matchedRule) {
    const targetPresetId = capabilities.canSwitchPreset
      ? matchedRule.presetId
      : fallbackPreset.id;
    const { preset, found } = findPreset(targetPresetId);
    const modePreference: ColorModePreference =
      capabilities.canSwitchMode && matchedRule.mode !== 'inherit'
        ? matchedRule.mode
        : baseModePreference;
    const resolvedMode = resolveColorMode(modePreference, systemPrefersDark);
    return {
      preset,
      allPresets,
      capabilities,
      modePreference,
      resolvedMode,
      tokens: generateModeTokens(preset, resolvedMode),
      matchedRule,
      source: found ? 'rule' : 'fallback',
    };
  }

  const requestedGlobalPresetId = capabilities.canSwitchPreset
    ? state.globalPresetId
    : fallbackPreset.id;
  const { preset, found } = findPreset(requestedGlobalPresetId);
  const resolvedMode = resolveColorMode(baseModePreference, systemPrefersDark);

  return {
    preset,
    allPresets,
    capabilities,
    modePreference: baseModePreference,
    resolvedMode,
    tokens: generateModeTokens(preset, resolvedMode),
    matchedRule: null,
    source: found ? 'global' : 'fallback',
  };
}
