'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { ThemeProvider, useTheme } from './ThemeProvider';
import type { ThemeSystemConfig } from './types';

export interface NextThemeProviderProps {
  children: React.ReactNode;
  config?: ThemeSystemConfig;
}

function SearchParamsSync({ onSearch }: { onSearch: (search: string) => void }) {
  const searchParams = useSearchParams();
  const qs = searchParams.toString();

  useEffect(() => {
    onSearch(qs ? `?${qs}` : '');
  }, [qs, onSearch]);

  return null;
}

/** Next.js App Router wrapper that keeps route & query rules synced with `usePathname()` and `useSearchParams()`. */
export function NextThemeProvider({ children, config }: NextThemeProviderProps) {
  const pathname = usePathname() || '/';
  const [search, setSearch] = useState('');

  return (
    <ThemeProvider pathname={pathname} search={search} config={config}>
      <Suspense fallback={null}>
        <SearchParamsSync onSearch={setSearch} />
      </Suspense>
      {children}
    </ThemeProvider>
  );
}

export { useTheme };
