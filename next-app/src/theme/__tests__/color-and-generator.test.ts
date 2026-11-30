import { describe, expect, it } from 'vitest';
import { contrastRatio, formatOklch, oklchToRgb, parseCssColor } from '../color';
import { auditPresetContrast, generateModeTokens, generatePresetTokens } from '../generator';
import { BUILT_IN_PRESETS } from '../presets';
import type { ThemePreset } from '../types';

describe('OKLCH color math and WCAG contrast solver', () => {
  it('clamps extreme out-of-gamut OKLCH colors cleanly into sRGB', () => {
    const rgb = oklchToRgb({ l: 0.72, c: 0.35, h: 145 });
    expect(rgb.r).toBeGreaterThanOrEqual(0);
    expect(rgb.r).toBeLessThanOrEqual(255);
    expect(rgb.g).toBeGreaterThanOrEqual(0);
    expect(rgb.g).toBeLessThanOrEqual(255);
    expect(rgb.b).toBeGreaterThanOrEqual(0);
    expect(rgb.b).toBeLessThanOrEqual(255);
  });

  it('parses hex, rgb, and oklch strings accurately for contrast measurement', () => {
    expect(parseCssColor('#ffffff')).toEqual({ r: 255, g: 255, b: 255, alpha: 1 });
    expect(parseCssColor('rgb(0, 0, 0)')).toEqual({ r: 0, g: 0, b: 0, alpha: 1 });
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1);
    expect(contrastRatio(formatOklch(0.99, 0.002, 250), '#000000')).toBeGreaterThan(18);
  });

  it('passes all WCAG contrast checks across every built-in preset in light and dark modes', () => {
    for (const preset of BUILT_IN_PRESETS) {
      const pair = generatePresetTokens(preset);
      for (const mode of ['light', 'dark'] as const) {
        const audit = auditPresetContrast(pair[mode]);
        for (const item of audit) {
          expect(
            item.pass,
            `${preset.id} (${mode}) failed "${item.label}": ${item.ratio}:1 < ${item.target}:1`
          ).toBe(true);
        }
      }
    }
  });

  it('maintains accessible contrast across extreme accent hues (yellow, cyan, magenta, navy)', () => {
    const extremeHues = [95, 185, 325, 255];
    for (const hue of extremeHues) {
      const preset: ThemePreset = {
        id: `test-${hue}`,
        name: `Test ${hue}`,
        description: 'Test preset',
        isBuiltIn: false,
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
        seeds: {
          accent: { hue, chroma: 0.24 },
          neutral: { hue, chroma: 0.02, contrast: 'balanced' },
          surfaceStyle: { radius: 'rounded', shadow: 'subtle', borderEmphasis: 'normal' },
        },
      };

      for (const mode of ['light', 'dark'] as const) {
        const tokens = generateModeTokens(preset, mode);
        expect(contrastRatio(tokens['--text-on-accent'], tokens['--accent-default'])).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(tokens['--accent-default'], tokens['--bg-surface'])).toBeGreaterThanOrEqual(3.0);
        expect(contrastRatio(tokens['--text-link'], tokens['--bg-surface'])).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(tokens['--text-primary'], tokens['--bg-surface'])).toBeGreaterThanOrEqual(7.0);
      }
    }
  });

  it('applies sparse mode-specific token overrides cleanly', () => {
    const base = BUILT_IN_PRESETS[0];
    const custom: ThemePreset = {
      ...base,
      id: 'custom-override',
      isBuiltIn: false,
      overrides: {
        dark: {
          '--radius-md': '20px',
          '--accent-default': '#ff5500',
        },
      },
    };
    const darkTokens = generateModeTokens(custom, 'dark');
    const lightTokens = generateModeTokens(custom, 'light');
    expect(darkTokens['--radius-md']).toBe('20px');
    expect(darkTokens['--accent-default']).toBe('#ff5500');
    expect(lightTokens['--radius-md']).toBe('10px');
  });
});
