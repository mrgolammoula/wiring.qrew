import type { Metadata } from "next";
import { QrewChatbot } from "@/components/chatbot/QrewChatbot";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { UiFeedbackProvider } from "@/components/providers/UiFeedbackProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qrew — Multi-Tenant Access Control Platform",
  description:
    "Enterprise multi-tenant management and hierarchical access-control platform.",
  icons: {
    icon: "/assets/logo.png",
  },
};

const ANTI_FOWC_STYLE = `
  html {
    background-color: #0D0D0D;
  }
  html:not([data-theme="dark"]) {
    background-color: #F8F9FA;
  }
  body {
    background-color: inherit;
    color: inherit;
  }
`;

const ANTI_FOWC_SCRIPT = `
  (function() {
    try {
      var sp = new URLSearchParams(window.location.search);
      var urlTheme = sp.get('theme');
      var theme = urlTheme || localStorage.getItem('qrew_ui_theme') || 'system';
      var isDark = theme === 'dark' || (theme === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
      var root = document.documentElement;
      if (isDark) {
        root.setAttribute('data-theme', 'dark');
        root.style.backgroundColor = '#0D0D0D';
        root.style.colorScheme = 'dark';
      } else {
        root.removeAttribute('data-theme');
        root.style.backgroundColor = '#F8F9FA';
        root.style.colorScheme = 'light';
      }

      var HOVER = {
        '#247C73': ['#1C645C', '#35968C'], '#4EC2B4': ['#247C73', '#6ED3C7'],
        '#4779B8': ['#396399', '#5C8EC9'], '#7DAAE0': ['#4779B8', '#9BBCF0'],
        '#8871AC': ['#705A93', '#9C86BF'], '#B8A5D6': ['#8871AC', '#CDBFE4'],
        '#438A9C': ['#356F7E', '#549EAF'], '#72B9CB': ['#438A9C', '#8DCADB'],
        '#47856C': ['#386B56', '#599C80'], '#79BFA4': ['#47856C', '#94CFB9'],
        '#B38A4C': ['#946F38', '#C79D5C'], '#E2B877': ['#B38A4C', '#ECC88F'],
        '#B66F79': ['#995962', '#C7818B'], '#E49FA8': ['#B66F79', '#EEB2BB'],
        '#0F766E': ['#115E59', '#14B8A6'], '#2DD4BF': ['#0F766E', '#5EEAD4'],
        '#059669': ['#047857', '#10B981']
      };
      function getHover(hex) {
        var u = String(hex || '').toUpperCase();
        if (HOVER[u]) return isDark ? HOVER[u][1] : HOVER[u][0];
        var c = hex.replace('#', '');
        if (c.length === 3) c = c[0]+c[0]+c[1]+c[1]+c[2]+c[2];
        var n = parseInt(c, 16);
        if (isNaN(n)) return isDark ? '#7DAAE0' : '#4779B8';
        var f = isDark ? 28 : -28;
        var r = Math.min(255, Math.max(0, ((n >> 16) & 255) + f));
        var g = Math.min(255, Math.max(0, ((n >> 8) & 255) + f));
        var b = Math.min(255, Math.max(0, (n & 255) + f));
        return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
      }
      function hexRgb(hex) {
        var c = String(hex || '').replace('#', '');
        if (c.length === 3) c = c[0]+c[0]+c[1]+c[1]+c[2]+c[2];
        var n = parseInt(c, 16);
        if (isNaN(n)) return '71, 121, 184';
        return ((n >> 16) & 255) + ', ' + ((n >> 8) & 255) + ', ' + (n & 255);
      }

      var secondary = localStorage.getItem('qrew_ui_secondary') || localStorage.getItem('qrew_ui_accent');
      if (secondary && secondary !== 'default') {
        var rgb = hexRgb(secondary);
        root.style.setProperty('--color-secondary', secondary);
        root.style.setProperty('--panel-accent', secondary);
        root.style.setProperty('--panel-accent-light', isDark ? 'rgba(' + rgb + ', 0.2)' : 'rgba(' + rgb + ', 0.12)');
        root.style.setProperty('--panel-accent-hover', isDark ? 'rgba(' + rgb + ', 0.32)' : 'rgba(' + rgb + ', 0.2)');
        root.style.setProperty('--color-accent', secondary);
        root.style.setProperty('--color-accent-hover', getHover(secondary));
      } else {
        root.style.removeProperty('--color-secondary');
        root.style.removeProperty('--panel-accent');
        root.style.removeProperty('--panel-accent-light');
        root.style.removeProperty('--panel-accent-hover');
        root.style.removeProperty('--color-accent');
        root.style.removeProperty('--color-accent-hover');
      }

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: ANTI_FOWC_STYLE }} />
        <script dangerouslySetInnerHTML={{ __html: ANTI_FOWC_SCRIPT }} />
      </head>
      <body suppressHydrationWarning>
        <StoreProvider>
          <ThemeProvider>
            <UiFeedbackProvider>
              {children}
              <QrewChatbot />
            </UiFeedbackProvider>
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
