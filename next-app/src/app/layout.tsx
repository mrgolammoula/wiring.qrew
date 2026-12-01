import type { Metadata } from "next";
import { ShellLayoutProvider } from "@/components/providers/ShellLayoutProvider";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { UiFeedbackProvider } from "@/components/providers/UiFeedbackProvider";
import { ThemeStudioDrawer } from "@/components/theme/ThemeStudioDrawer";
import { QREW_THEME_CONFIG } from "@/lib/theme-config";
import { getBlockingThemeInitScript } from "@/theme";
import { NextThemeProvider } from "@/theme/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qrew — Multi-Tenant Access Control Platform",
  description:
    "Enterprise multi-tenant management and hierarchical access-control platform.",
  icons: {
    icon: "/assets/logo.png",
  },
};

const SIDEBAR_PREPAINT_SCRIPT = `
  (function() {
    try {
      var root = document.documentElement;
      var sw = parseInt(localStorage.getItem('qrew_sidebar_width') || '', 10);
      if (sw >= 180 && sw <= 500) {
        root.style.setProperty('--sidebar-width', sw + 'px');
      }
      if (localStorage.getItem('qrew_sidebar_collapsed') === 'true') {
        root.setAttribute('data-sidebar-collapsed', 'true');
      } else {
        root.removeAttribute('data-sidebar-collapsed');
      }
    } catch (e) {}
  })();
`;

const BLOCKING_THEME_SCRIPT = getBlockingThemeInitScript(QREW_THEME_CONFIG);

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#F8FAFC" />
        <script dangerouslySetInnerHTML={{ __html: BLOCKING_THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: SIDEBAR_PREPAINT_SCRIPT }} />
      </head>
      <body suppressHydrationWarning>
        <StoreProvider>
          <NextThemeProvider config={QREW_THEME_CONFIG}>
            <ShellLayoutProvider>
              <UiFeedbackProvider>
                {children}
                <ThemeStudioDrawer />
              </UiFeedbackProvider>
            </ShellLayoutProvider>
          </NextThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
