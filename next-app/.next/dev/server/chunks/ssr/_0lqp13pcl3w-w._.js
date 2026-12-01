module.exports = [
"[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-rsc] (ecmascript)").vendored['react-rsc'].ReactJsxDevRuntime;
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RootLayout,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/StoreProvider.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$ThemeProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/ThemeProvider.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/UiFeedbackProvider.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
const metadata = {
    title: "Qrew — Multi-Tenant Access Control Platform",
    description: "Enterprise multi-tenant management and hierarchical access-control platform.",
    icons: {
        icon: "/assets/logo.png"
    }
};
const ANTI_FOWC_STYLE = `
  html {
    background-color: #0B1220;
  }
  html:not([data-theme="dark"]) {
    background-color: #F8FAFC;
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
        root.style.backgroundColor = '#0B1220';
        root.style.colorScheme = 'dark';
      } else {
        root.removeAttribute('data-theme');
        root.style.backgroundColor = '#F8FAFC';
        root.style.colorScheme = 'light';
      }

      var p = (window.location.pathname || '/').replace(/\\/+$/, '') || '/';
      var seg = p === '/' ? '' : decodeURIComponent(p.slice(1).split('/')[0] || '');
      var ws = 'platform';
      if (!seg) {
        ws = 'landing';
      } else if (seg === 'tenant-landing') {
        ws = 'tenant-landing';
      } else if (seg === 'profile') {
        ws = sp.get('ws') || sp.get('workspace') || sp.get('from') || (window.sessionStorage && sessionStorage.getItem('qrew_active_workspace')) || 'platform';
      } else if (
        seg === 'platform' || seg === 'super-admin' || seg === 'tenant' ||
        seg === 'tenant-super-admin' || seg === 'office-config' || seg === 'office-admin' ||
        seg === 'office' || seg === 'department' || seg === 'member'
      ) {
        ws = seg;
      }

      var THEMES = {
        platform: { p: '#2563EB', d: '#60A5FA', l: '#EFF6FF', h: '#DBEAFE', dl: 'rgba(96, 165, 250, 0.18)', dh: 'rgba(96, 165, 250, 0.30)' },
        'super-admin': { p: '#2563EB', d: '#60A5FA', l: '#EFF6FF', h: '#DBEAFE', dl: 'rgba(96, 165, 250, 0.18)', dh: 'rgba(96, 165, 250, 0.30)' },
        tenant: { p: '#7C3AED', d: '#A78BFA', l: '#F5F3FF', h: '#EDE9FE', dl: 'rgba(167, 139, 250, 0.18)', dh: 'rgba(167, 139, 250, 0.30)' },
        'tenant-landing': { p: '#7C3AED', d: '#A78BFA', l: '#F5F3FF', h: '#EDE9FE', dl: 'rgba(167, 139, 250, 0.18)', dh: 'rgba(167, 139, 250, 0.30)' },
        'tenant-super-admin': { p: '#7C3AED', d: '#A78BFA', l: '#F5F3FF', h: '#EDE9FE', dl: 'rgba(167, 139, 250, 0.18)', dh: 'rgba(167, 139, 250, 0.30)' },
        office: { p: '#0F766E', d: '#2DD4BF', l: '#F0FDFA', h: '#CCFBF1', dl: 'rgba(45, 212, 191, 0.18)', dh: 'rgba(45, 212, 191, 0.30)' },
        department: { p: '#0F766E', d: '#2DD4BF', l: '#F0FDFA', h: '#CCFBF1', dl: 'rgba(45, 212, 191, 0.18)', dh: 'rgba(45, 212, 191, 0.30)' },
        member: { p: '#0F766E', d: '#2DD4BF', l: '#F0FDFA', h: '#CCFBF1', dl: 'rgba(45, 212, 191, 0.18)', dh: 'rgba(45, 212, 191, 0.30)' },
        'office-admin': { p: '#EA580C', d: '#FB923C', l: '#FFF7ED', h: '#FFEDD5', dl: 'rgba(251, 146, 60, 0.18)', dh: 'rgba(251, 146, 60, 0.30)' },
        'office-config': { p: '#EA580C', d: '#FB923C', l: '#FFF7ED', h: '#FFEDD5', dl: 'rgba(251, 146, 60, 0.18)', dh: 'rgba(251, 146, 60, 0.30)' }
      };
      var HOVER = {
        '#2563EB': ['#1D4ED8', '#3B82F6'], '#60A5FA': ['#2563EB', '#93C5FD'],
        '#7C3AED': ['#6D28D9', '#8B5CF6'], '#A78BFA': ['#7C3AED', '#C4B5FD'],
        '#0F766E': ['#115E59', '#14B8A6'], '#0D9488': ['#0F766E', '#14B8A6'],
        '#2DD4BF': ['#0F766E', '#5EEAD4'], '#EA580C': ['#C2410C', '#FB923C'],
        '#F97316': ['#EA580C', '#FB923C'], '#FB923C': ['#EA580C', '#FDBA74'],
        '#059669': ['#047857', '#10B981']
      };
      function getHover(hex) {
        var u = String(hex || '').toUpperCase();
        if (HOVER[u]) return isDark ? HOVER[u][1] : HOVER[u][0];
        var c = hex.replace('#', '');
        if (c.length === 3) c = c[0]+c[0]+c[1]+c[1]+c[2]+c[2];
        var n = parseInt(c, 16);
        if (isNaN(n)) return isDark ? '#3B82F6' : '#1D4ED8';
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
        if (isNaN(n)) return '37, 99, 235';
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
        var t = THEMES[ws] || THEMES.platform;
        var acc = isDark ? (t.d || t.p) : t.p;
        root.style.removeProperty('--color-secondary');
        root.style.setProperty('--panel-accent', acc);
        root.style.setProperty('--panel-accent-light', isDark ? t.dl : t.l);
        root.style.setProperty('--panel-accent-hover', isDark ? t.dh : t.h);
        root.style.setProperty('--color-accent', acc);
        root.style.setProperty('--color-accent-hover', getHover(acc));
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
function RootLayout({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: "en",
        suppressHydrationWarning: true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("head", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                        dangerouslySetInnerHTML: {
                            __html: ANTI_FOWC_STYLE
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/app/layout.tsx",
                        lineNumber: 142,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
                        dangerouslySetInnerHTML: {
                            __html: ANTI_FOWC_SCRIPT
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/app/layout.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/layout.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
                suppressHydrationWarning: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["StoreProvider"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$ThemeProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ThemeProvider"], {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UiFeedbackProvider"], {
                            children: children
                        }, void 0, false, {
                            fileName: "[project]/src/app/layout.tsx",
                            lineNumber: 148,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/layout.tsx",
                        lineNumber: 147,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/layout.tsx",
                    lineNumber: 146,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/layout.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/layout.tsx",
        lineNumber: 140,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/components/providers/StoreProvider.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StoreProvider",
    ()=>StoreProvider,
    "useQrewStore",
    ()=>useQrewStore
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const StoreProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call StoreProvider() from the server but StoreProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/providers/StoreProvider.tsx", "StoreProvider");
const useQrewStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call useQrewStore() from the server but useQrewStore is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/providers/StoreProvider.tsx", "useQrewStore");
}),
"[project]/src/components/providers/StoreProvider.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/providers/StoreProvider.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/components/providers/ThemeProvider.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider,
    "useTheme",
    ()=>useTheme
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const ThemeProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ThemeProvider() from the server but ThemeProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/providers/ThemeProvider.tsx", "ThemeProvider");
const useTheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call useTheme() from the server but useTheme is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/providers/ThemeProvider.tsx", "useTheme");
}),
"[project]/src/components/providers/ThemeProvider.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$ThemeProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/providers/ThemeProvider.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$ThemeProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/components/providers/UiFeedbackProvider.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UiFeedbackProvider",
    ()=>UiFeedbackProvider,
    "useUiFeedback",
    ()=>useUiFeedback
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const UiFeedbackProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call UiFeedbackProvider() from the server but UiFeedbackProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/providers/UiFeedbackProvider.tsx", "UiFeedbackProvider");
const useUiFeedback = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call useUiFeedback() from the server but useUiFeedback is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/providers/UiFeedbackProvider.tsx", "useUiFeedback");
}),
"[project]/src/components/providers/UiFeedbackProvider.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/providers/UiFeedbackProvider.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
];

//# sourceMappingURL=_0lqp13pcl3w-w._.js.map