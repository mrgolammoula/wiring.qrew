import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { BUILT_IN_PRESETS } from '../presets.js';
import { ThemeProvider, useTheme } from '../ThemeProvider.js';
import type { ThemeSystemConfig } from '../types.js';

const TEST_CONFIG: ThemeSystemConfig = {
  presets: BUILT_IN_PRESETS,
  defaultPresetId: 'studio-neutral',
  defaultRules: [
    {
      id: 'ws-eng',
      label: 'Engineering',
      matchType: 'workspace',
      pattern: 'engineering',
      presetId: 'nordic-slate',
      mode: 'dark',
      enabled: true,
    },
  ],
};

function Probe() {
  const { activePreset, resolvedMode, modePreference, source, setGlobalPreset, setGlobalMode } =
    useTheme();
  return (
    <div>
      <span data-testid="preset">{activePreset.id}</span>
      <span data-testid="mode">{resolvedMode}</span>
      <span data-testid="pref">{modePreference}</span>
      <span data-testid="source">{source}</span>
      <button onClick={() => setGlobalPreset('warm-paper')}>Set Warm</button>
      <button onClick={() => setGlobalMode('dark')}>Set Dark</button>
    </div>
  );
}

describe('ThemeProvider (framework-agnostic)', () => {
  it('applies resolved attributes and CSS tokens to documentElement and updates on user changes', () => {
    render(
      <ThemeProvider pathname="/" config={TEST_CONFIG}>
        <Probe />
      </ThemeProvider>
    );

    expect(screen.getByTestId('preset').textContent).toBe('studio-neutral');
    expect(document.documentElement.getAttribute('data-preset')).toBe('studio-neutral');
    expect(document.documentElement.style.getPropertyValue('--bg-canvas')).toContain('oklch(');

    act(() => {
      screen.getByText('Set Warm').click();
      screen.getByText('Set Dark').click();
    });

    expect(screen.getByTestId('preset').textContent).toBe('warm-paper');
    expect(screen.getByTestId('mode').textContent).toBe('dark');
    expect(document.documentElement.getAttribute('data-mode')).toBe('dark');
    expect(document.documentElement.style.colorScheme).toBe('dark');
  });

  it('resolves configured route/workspace rule overrides from pathname prop', () => {
    render(
      <ThemeProvider pathname="/workspace/engineering" config={TEST_CONFIG}>
        <Probe />
      </ThemeProvider>
    );

    expect(screen.getByTestId('preset').textContent).toBe('nordic-slate');
    expect(screen.getByTestId('mode').textContent).toBe('dark');
    expect(screen.getByTestId('source').textContent).toBe('rule');
  });

  it('skips data-theme-switching when navigating between routes with identical resolved tokens', () => {
    const { rerender } = render(
      <ThemeProvider pathname="/" config={TEST_CONFIG}>
        <Probe />
      </ThemeProvider>
    );

    document.documentElement.removeAttribute('data-theme-switching');
    const spy = vi.spyOn(document.documentElement.style, 'setProperty');

    rerender(
      <ThemeProvider pathname="/ui/users" config={TEST_CONFIG}>
        <Probe />
      </ThemeProvider>
    );

    expect(document.documentElement.getAttribute('data-theme-switching')).toBeNull();
    expect(spy).not.toHaveBeenCalled();

    spy.mockRestore();
  });

  it('isolates snapshot caches cleanly across distinct storagePrefix configs', () => {
    const configA: ThemeSystemConfig = {
      storagePrefix: 'appA',
      defaultPresetId: 'studio-neutral',
      defaultMode: 'light',
    };
    const configB: ThemeSystemConfig = {
      storagePrefix: 'appB',
      defaultPresetId: 'nordic-slate',
      defaultMode: 'dark',
    };

    function TaggedProbe({ tag }: { tag: string }) {
      const { activePreset, resolvedMode, setGlobalPreset } = useTheme();
      return (
        <div>
          <span data-testid={`preset-${tag}`}>{activePreset.id}</span>
          <span data-testid={`mode-${tag}`}>{resolvedMode}</span>
          <button onClick={() => setGlobalPreset('emerald-canopy')}>Update-{tag}</button>
        </div>
      );
    }

    render(
      <>
        <ThemeProvider pathname="/" config={configA}>
          <TaggedProbe tag="a" />
        </ThemeProvider>
        <ThemeProvider pathname="/" config={configB}>
          <TaggedProbe tag="b" />
        </ThemeProvider>
      </>
    );

    expect(screen.getByTestId('preset-a').textContent).toBe('studio-neutral');
    expect(screen.getByTestId('mode-a').textContent).toBe('light');
    expect(screen.getByTestId('preset-b').textContent).toBe('nordic-slate');
    expect(screen.getByTestId('mode-b').textContent).toBe('dark');

    act(() => {
      screen.getByText('Update-a').click();
    });

    expect(screen.getByTestId('preset-a').textContent).toBe('emerald-canopy');
    expect(screen.getByTestId('preset-b').textContent).toBe('nordic-slate');
  });
});
