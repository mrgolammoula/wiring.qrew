'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { ThemeProvider, useTheme } from './ThemeProvider.js';
import type { ThemeSystemConfig } from './types.js';

export interface NextThemeProviderProps {
  children: React.ReactNode;
  config?: ThemeSystemConfig;
}

/** Next.js App Router wrapper that keeps route rules synced with `usePathname()`. */
export function NextThemeProvider({ children, config }: NextThemeProviderProps) {
  const pathname = usePathname() || '/';
  return (
    <ThemeProvider pathname={pathname} config={config}>
      {children}
    </ThemeProvider>
  );
}

export { useTheme };
