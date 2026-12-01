(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/shell/AppShell.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppShell",
    ()=>AppShell,
    "useAppShell",
    ()=>useAppShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/StoreProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/ThemeProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/routes.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/workspace-config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shell$2f$Sidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shell/Sidebar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shell$2f$Topbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shell/Topbar.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
const ACTIVE_WORKSPACE_SESSION_KEY = "qrew_active_workspace";
const ACTIVE_CONTEXT_SESSION_KEY = "qrew_active_context";
const EMPTY_CONTEXT_JSON = "{}";
function subscribeNoop() {
    return ()=>{};
}
function getSessionWorkspaceClient() {
    try {
        return window.sessionStorage.getItem(ACTIVE_WORKSPACE_SESSION_KEY) || "platform";
    } catch  {
        return "platform";
    }
}
function getSessionWorkspaceServer() {
    return "platform";
}
function getSessionContextJsonClient() {
    try {
        return window.sessionStorage.getItem(ACTIVE_CONTEXT_SESSION_KEY) || EMPTY_CONTEXT_JSON;
    } catch  {
        return EMPTY_CONTEXT_JSON;
    }
}
function getSessionContextJsonServer() {
    return EMPTY_CONTEXT_JSON;
}
const ShellContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    studioMode: false,
    setStudioMode: ()=>{}
});
function useAppShell() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(1);
    if ($[0] !== "a3ad8df6fc4f6a3a6be0cef863caafe01450ec3fffbf618593c360adcb78e212") {
        for(let $i = 0; $i < 1; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "a3ad8df6fc4f6a3a6be0cef863caafe01450ec3fffbf618593c360adcb78e212";
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ShellContext);
}
_s(useAppShell, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
function ProfileQueryReader(t0) {
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(22);
    if ($[0] !== "a3ad8df6fc4f6a3a6be0cef863caafe01450ec3fffbf618593c360adcb78e212") {
        for(let $i = 0; $i < 22; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "a3ad8df6fc4f6a3a6be0cef863caafe01450ec3fffbf618593c360adcb78e212";
    }
    const { onQuery } = t0;
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    let t1;
    if ($[1] !== searchParams) {
        t1 = searchParams.get("ws") || searchParams.get("workspace") || searchParams.get("from");
        $[1] = searchParams;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const ws = t1;
    let t2;
    if ($[3] !== searchParams) {
        t2 = searchParams.get("tab");
        $[3] = searchParams;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    const tab = t2;
    let t3;
    if ($[5] !== searchParams) {
        t3 = searchParams.get("tenantId") || undefined;
        $[5] = searchParams;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    const tenantId = t3;
    let t4;
    if ($[7] !== searchParams) {
        t4 = searchParams.get("officeId") || undefined;
        $[7] = searchParams;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const officeId = t4;
    let t5;
    if ($[9] !== searchParams) {
        t5 = searchParams.get("deptId") || undefined;
        $[9] = searchParams;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    const deptId = t5;
    let t6;
    if ($[11] !== searchParams) {
        t6 = searchParams.get("userId") || searchParams.get("memberId") || undefined;
        $[11] = searchParams;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    const userId = t6;
    let t7;
    let t8;
    if ($[13] !== deptId || $[14] !== officeId || $[15] !== onQuery || $[16] !== tab || $[17] !== tenantId || $[18] !== userId || $[19] !== ws) {
        t7 = ({
            "ProfileQueryReader[useEffect()]": ()=>{
                onQuery({
                    ws,
                    tab,
                    tenantId,
                    officeId,
                    deptId,
                    userId
                });
            }
        })["ProfileQueryReader[useEffect()]"];
        t8 = [
            ws,
            tab,
            tenantId,
            officeId,
            deptId,
            userId,
            onQuery
        ];
        $[13] = deptId;
        $[14] = officeId;
        $[15] = onQuery;
        $[16] = tab;
        $[17] = tenantId;
        $[18] = userId;
        $[19] = ws;
        $[20] = t7;
        $[21] = t8;
    } else {
        t7 = $[20];
        t8 = $[21];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t7, t8);
    return null;
}
_s1(ProfileQueryReader, "wpYCjx3Iuh0YGg4csUQIo9F8Zhk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c = ProfileQueryReader;
function AppShell(t0) {
    _s2();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(67);
    if ($[0] !== "a3ad8df6fc4f6a3a6be0cef863caafe01450ec3fffbf618593c360adcb78e212") {
        for(let $i = 0; $i < 67; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "a3ad8df6fc4f6a3a6be0cef863caafe01450ec3fffbf618593c360adcb78e212";
    }
    const { children } = t0;
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])() || "/";
    const { store, version } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQrewStore"])();
    const { setShellFlags } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    const [mobileOpenedPath, setMobileOpenedPath] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [studioMode, setStudioMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            ws: null,
            tab: null
        };
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const [profileQuery, setProfileQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    const mobileOpen = mobileOpenedPath === pathname;
    const fallbackWs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeNoop, getSessionWorkspaceClient, getSessionWorkspaceServer);
    const fallbackContextJson = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeNoop, getSessionContextJsonClient, getSessionContextJsonServer);
    let t2;
    try {
        let t3;
        if ($[2] !== fallbackContextJson) {
            t3 = JSON.parse(fallbackContextJson);
            $[2] = fallbackContextJson;
            $[3] = t3;
        } else {
            t3 = $[3];
        }
        t2 = t3;
    } catch  {
        let t3;
        if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
            t3 = {};
            $[4] = t3;
        } else {
            t3 = $[4];
        }
        t2 = t3;
    }
    const fallbackContext = t2;
    let t3;
    bb0: {
        if (!profileQuery.ws && !profileQuery.tab && !profileQuery.tenantId && !profileQuery.officeId && !profileQuery.deptId && !profileQuery.userId) {
            t3 = null;
            break bb0;
        }
        let sp;
        if ($[5] !== profileQuery.deptId || $[6] !== profileQuery.officeId || $[7] !== profileQuery.tab || $[8] !== profileQuery.tenantId || $[9] !== profileQuery.userId || $[10] !== profileQuery.ws) {
            sp = new URLSearchParams();
            if (profileQuery.ws) {
                sp.set("ws", profileQuery.ws);
            }
            if (profileQuery.tab) {
                sp.set("tab", profileQuery.tab);
            }
            if (profileQuery.tenantId) {
                sp.set("tenantId", profileQuery.tenantId);
            }
            if (profileQuery.officeId) {
                sp.set("officeId", profileQuery.officeId);
            }
            if (profileQuery.deptId) {
                sp.set("deptId", profileQuery.deptId);
            }
            if (profileQuery.userId) {
                sp.set("userId", profileQuery.userId);
            }
            $[5] = profileQuery.deptId;
            $[6] = profileQuery.officeId;
            $[7] = profileQuery.tab;
            $[8] = profileQuery.tenantId;
            $[9] = profileQuery.userId;
            $[10] = profileQuery.ws;
            $[11] = sp;
        } else {
            sp = $[11];
        }
        t3 = sp;
    }
    const syntheticParams = t3;
    let t4;
    if ($[12] !== fallbackWs || $[13] !== pathname || $[14] !== syntheticParams) {
        t4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseRouteFromPathname"])(pathname, syntheticParams, fallbackWs);
        $[12] = fallbackWs;
        $[13] = pathname;
        $[14] = syntheticParams;
        $[15] = t4;
    } else {
        t4 = $[15];
    }
    const parsed = t4;
    const t5 = parsed.tenantId ?? (parsed.isProfile ? fallbackContext.tenantId : undefined);
    const t6 = parsed.officeId ?? (parsed.isProfile ? fallbackContext.officeId : undefined);
    const t7 = parsed.deptId ?? (parsed.isProfile ? fallbackContext.deptId : undefined);
    const t8 = parsed.userId ?? (parsed.isProfile ? fallbackContext.userId : undefined);
    let t9;
    if ($[16] !== parsed.view || $[17] !== parsed.workspace || $[18] !== store || $[19] !== t5 || $[20] !== t6 || $[21] !== t7 || $[22] !== t8) {
        t9 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildWorkspaceContext"])(store, parsed.workspace, parsed.view, {
            tenantId: t5,
            officeId: t6,
            deptId: t7,
            userId: t8
        });
        $[16] = parsed.view;
        $[17] = parsed.workspace;
        $[18] = store;
        $[19] = t5;
        $[20] = t6;
        $[21] = t7;
        $[22] = t8;
        $[23] = t9;
    } else {
        t9 = $[23];
    }
    const ctx = t9;
    let t10;
    if ($[24] !== ctx) {
        t10 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSidebarConfig"])(ctx);
        $[24] = ctx;
        $[25] = t10;
    } else {
        t10 = $[25];
    }
    const sidebarConfig = t10;
    let t11;
    let t12;
    if ($[26] !== ctx.deptId || $[27] !== ctx.officeId || $[28] !== ctx.tenantId || $[29] !== ctx.userId || $[30] !== parsed.isProfile || $[31] !== parsed.workspace || $[32] !== setShellFlags) {
        t11 = ({
            "AppShell[useEffect()]": ()=>{
                setShellFlags({
                    workspace: parsed.workspace,
                    isLandingMode: false,
                    isProfileMode: parsed.isProfile
                });
                if (parsed.workspace && parsed.workspace !== "landing" && parsed.workspace !== "tenant-landing" && !parsed.isProfile) {
                    try {
                        window.sessionStorage.setItem(ACTIVE_WORKSPACE_SESSION_KEY, parsed.workspace);
                        window.sessionStorage.setItem(ACTIVE_CONTEXT_SESSION_KEY, JSON.stringify({
                            tenantId: ctx.tenantId,
                            officeId: ctx.officeId,
                            deptId: ctx.deptId,
                            userId: ctx.userId
                        }));
                    } catch  {}
                }
            }
        })["AppShell[useEffect()]"];
        t12 = [
            parsed.workspace,
            parsed.isProfile,
            ctx.tenantId,
            ctx.officeId,
            ctx.deptId,
            ctx.userId,
            setShellFlags
        ];
        $[26] = ctx.deptId;
        $[27] = ctx.officeId;
        $[28] = ctx.tenantId;
        $[29] = ctx.userId;
        $[30] = parsed.isProfile;
        $[31] = parsed.workspace;
        $[32] = setShellFlags;
        $[33] = t11;
        $[34] = t12;
    } else {
        t11 = $[33];
        t12 = $[34];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t11, t12);
    let t13;
    if ($[35] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = ({
            "AppShell[handleProfileQuery]": (next)=>{
                setProfileQuery({
                    "AppShell[handleProfileQuery > setProfileQuery()]": (prev)=>prev.ws === next.ws && prev.tab === next.tab && prev.tenantId === next.tenantId && prev.officeId === next.officeId && prev.deptId === next.deptId && prev.userId === next.userId ? prev : next
                }["AppShell[handleProfileQuery > setProfileQuery()]"]);
            }
        })["AppShell[handleProfileQuery]"];
        $[35] = t13;
    } else {
        t13 = $[35];
    }
    const handleProfileQuery = t13;
    let t14;
    if ($[36] !== studioMode) {
        t14 = {
            studioMode,
            setStudioMode
        };
        $[36] = studioMode;
        $[37] = t14;
    } else {
        t14 = $[37];
    }
    const shellCtxValue = t14;
    let t15;
    if ($[38] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = ({
            "AppShell[closeMobile]": ()=>setMobileOpenedPath(null)
        })["AppShell[closeMobile]"];
        $[38] = t15;
    } else {
        t15 = $[38];
    }
    const closeMobile = t15;
    let t16;
    if ($[39] !== pathname) {
        t16 = ({
            "AppShell[toggleMobile]": ()=>setMobileOpenedPath({
                    "AppShell[toggleMobile > setMobileOpenedPath()]": (prev_0)=>prev_0 === pathname ? null : pathname
                }["AppShell[toggleMobile > setMobileOpenedPath()]"])
        })["AppShell[toggleMobile]"];
        $[39] = pathname;
        $[40] = t16;
    } else {
        t16 = $[40];
    }
    const toggleMobile = t16;
    let t17;
    if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
            fallback: null,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProfileQueryReader, {
                onQuery: handleProfileQuery
            }, void 0, false, {
                fileName: "[project]/src/components/shell/AppShell.tsx",
                lineNumber: 389,
                columnNumber: 37
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/shell/AppShell.tsx",
            lineNumber: 389,
            columnNumber: 11
        }, this);
        $[41] = t17;
    } else {
        t17 = $[41];
    }
    let t18;
    if ($[42] !== ctx || $[43] !== mobileOpen || $[44] !== sidebarConfig) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shell$2f$Sidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sidebar"], {
            config: sidebarConfig,
            ctx: ctx,
            mobileOpen: mobileOpen,
            onCloseMobile: closeMobile
        }, void 0, false, {
            fileName: "[project]/src/components/shell/AppShell.tsx",
            lineNumber: 396,
            columnNumber: 11
        }, this);
        $[42] = ctx;
        $[43] = mobileOpen;
        $[44] = sidebarConfig;
        $[45] = t18;
    } else {
        t18 = $[45];
    }
    const t19 = `sidebar-backdrop${mobileOpen ? " active" : ""}`;
    let t20;
    if ($[46] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t19,
            id: "sidebar-backdrop",
            "aria-hidden": "true",
            onClick: closeMobile
        }, void 0, false, {
            fileName: "[project]/src/components/shell/AppShell.tsx",
            lineNumber: 407,
            columnNumber: 11
        }, this);
        $[46] = t19;
        $[47] = t20;
    } else {
        t20 = $[47];
    }
    let t21;
    if ($[48] !== ctx || $[49] !== parsed.isProfile || $[50] !== parsed.profileTab || $[51] !== sidebarConfig || $[52] !== toggleMobile) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shell$2f$Topbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Topbar"], {
            sidebarConfig: sidebarConfig,
            ctx: ctx,
            isProfile: parsed.isProfile,
            profileTab: parsed.profileTab,
            onOpenMobileMenu: toggleMobile
        }, void 0, false, {
            fileName: "[project]/src/components/shell/AppShell.tsx",
            lineNumber: 415,
            columnNumber: 11
        }, this);
        $[48] = ctx;
        $[49] = parsed.isProfile;
        $[50] = parsed.profileTab;
        $[51] = sidebarConfig;
        $[52] = toggleMobile;
        $[53] = t21;
    } else {
        t21 = $[53];
    }
    const t22 = `content-area${studioMode ? " studio-mode" : ""}`;
    let t23;
    if ($[54] !== children || $[55] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: t22,
            id: "main-content",
            role: "main",
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/shell/AppShell.tsx",
            lineNumber: 428,
            columnNumber: 11
        }, this);
        $[54] = children;
        $[55] = t22;
        $[56] = t23;
    } else {
        t23 = $[56];
    }
    let t24;
    if ($[57] !== t21 || $[58] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "main-wrapper",
            children: [
                t21,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/AppShell.tsx",
            lineNumber: 437,
            columnNumber: 11
        }, this);
        $[57] = t21;
        $[58] = t23;
        $[59] = t24;
    } else {
        t24 = $[59];
    }
    let t25;
    if ($[60] !== t18 || $[61] !== t20 || $[62] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "app-shell",
            children: [
                t18,
                t20,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/AppShell.tsx",
            lineNumber: 446,
            columnNumber: 11
        }, this);
        $[60] = t18;
        $[61] = t20;
        $[62] = t24;
        $[63] = t25;
    } else {
        t25 = $[63];
    }
    let t26;
    if ($[64] !== shellCtxValue || $[65] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ShellContext.Provider, {
            value: shellCtxValue,
            children: [
                t17,
                t25
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/AppShell.tsx",
            lineNumber: 456,
            columnNumber: 11
        }, this);
        $[64] = shellCtxValue;
        $[65] = t25;
        $[66] = t26;
    } else {
        t26 = $[66];
    }
    return t26;
}
_s2(AppShell, "ne8dK7QYhE1HhPGGfH+x1OFLZTg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQrewStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c1 = AppShell;
var _c, _c1;
__turbopack_context__.k.register(_c, "ProfileQueryReader");
__turbopack_context__.k.register(_c1, "AppShell");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/shell/Sidebar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Sidebar",
    ()=>Sidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icons.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/UiFeedbackProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/StoreProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/routes.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
const SIDEBAR_COLLAPSED_KEY = "qrew_sidebar_collapsed";
const SIDEBAR_WIDTH_KEY = "qrew_sidebar_width";
class SidebarCollapsedController {
    listeners = new Set();
    collapsed = false;
    hydrated = false;
    subscribe = (listener)=>{
        this.listeners.add(listener);
        return ()=>{
            this.listeners.delete(listener);
        };
    };
    getServerSnapshot = ()=>false;
    getSnapshot = ()=>{
        if (("TURBOPACK compile-time value", "object") !== "undefined" && !this.hydrated) {
            this.hydrated = true;
            try {
                this.collapsed = window.localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === "true";
            } catch  {
                this.collapsed = false;
            }
        }
        return this.collapsed;
    };
    setCollapsed = (next)=>{
        const prev = this.getSnapshot();
        const resolved = typeof next === "function" ? next(prev) : next;
        if (resolved === prev) return;
        this.collapsed = resolved;
        if ("TURBOPACK compile-time truthy", 1) {
            try {
                window.localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(resolved));
            } catch  {}
            if (resolved) {
                document.documentElement.setAttribute("data-sidebar-collapsed", "true");
            } else {
                document.documentElement.removeAttribute("data-sidebar-collapsed");
            }
        }
        this.listeners.forEach((l)=>l());
    };
}
const sidebarCollapsedController = new SidebarCollapsedController();
function Sidebar({ config, ctx, mobileOpen, onCloseMobile }) {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { store } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQrewStore"])();
    const { confirmDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUiFeedback"])();
    const sidebarRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const resizerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const collapsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(sidebarCollapsedController.subscribe, sidebarCollapsedController.getSnapshot, sidebarCollapsedController.getServerSnapshot);
    const toggleSidebar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Sidebar.useCallback[toggleSidebar]": ()=>{
            sidebarCollapsedController.setCollapsed({
                "Sidebar.useCallback[toggleSidebar]": (prev)=>!prev
            }["Sidebar.useCallback[toggleSidebar]"]);
        }
    }["Sidebar.useCallback[toggleSidebar]"], []);
    // Restore saved sidebar width and handle Ctrl+B / Cmd+B shortcut
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Sidebar.useEffect": ()=>{
            try {
                const savedWidth = parseInt(window.localStorage.getItem(SIDEBAR_WIDTH_KEY) || "", 10);
                if (savedWidth >= 180 && savedWidth <= 500) {
                    document.documentElement.style.setProperty("--sidebar-width", `${savedWidth}px`);
                }
            } catch  {}
            const onKeyDown = {
                "Sidebar.useEffect.onKeyDown": (e)=>{
                    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
                        e.preventDefault();
                        toggleSidebar();
                    }
                }
            }["Sidebar.useEffect.onKeyDown"];
            document.addEventListener("keydown", onKeyDown);
            return ({
                "Sidebar.useEffect": ()=>document.removeEventListener("keydown", onKeyDown)
            })["Sidebar.useEffect"];
        }
    }["Sidebar.useEffect"], [
        toggleSidebar
    ]);
    // Sidebar drag resizer
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Sidebar.useEffect": ()=>{
            const resizer = resizerRef.current;
            if (!resizer) return;
            let isResizing = false;
            let startX = 0;
            let startWidth = 256;
            const onMouseDown = {
                "Sidebar.useEffect.onMouseDown": (e_0)=>{
                    if (sidebarCollapsedController.getSnapshot()) return;
                    isResizing = true;
                    startX = e_0.clientX;
                    startWidth = sidebarRef.current ? sidebarRef.current.getBoundingClientRect().width : 256;
                    document.body.classList.add("is-resizing");
                    resizer.classList.add("resizing");
                    e_0.preventDefault();
                }
            }["Sidebar.useEffect.onMouseDown"];
            const onMouseMove = {
                "Sidebar.useEffect.onMouseMove": (e_1)=>{
                    if (!isResizing) return;
                    let newWidth = startWidth + (e_1.clientX - startX);
                    if (newWidth < 180) newWidth = 180;
                    else if (newWidth > 500) newWidth = 500;
                    document.documentElement.style.setProperty("--sidebar-width", `${newWidth}px`);
                }
            }["Sidebar.useEffect.onMouseMove"];
            const onMouseUp = {
                "Sidebar.useEffect.onMouseUp": ()=>{
                    if (!isResizing) return;
                    isResizing = false;
                    document.body.classList.remove("is-resizing");
                    resizer.classList.remove("resizing");
                    const currentWidth = sidebarRef.current ? sidebarRef.current.getBoundingClientRect().width : 256;
                    if (currentWidth >= 180 && currentWidth <= 500) {
                        try {
                            window.localStorage.setItem(SIDEBAR_WIDTH_KEY, String(Math.round(currentWidth)));
                        } catch  {}
                    }
                }
            }["Sidebar.useEffect.onMouseUp"];
            const onDblClick = {
                "Sidebar.useEffect.onDblClick": ()=>{
                    document.documentElement.style.setProperty("--sidebar-width", "256px");
                    try {
                        window.localStorage.setItem(SIDEBAR_WIDTH_KEY, "256");
                    } catch  {}
                }
            }["Sidebar.useEffect.onDblClick"];
            resizer.addEventListener("mousedown", onMouseDown);
            document.addEventListener("mousemove", onMouseMove);
            document.addEventListener("mouseup", onMouseUp);
            resizer.addEventListener("dblclick", onDblClick);
            return ({
                "Sidebar.useEffect": ()=>{
                    resizer.removeEventListener("mousedown", onMouseDown);
                    document.removeEventListener("mousemove", onMouseMove);
                    document.removeEventListener("mouseup", onMouseUp);
                    resizer.removeEventListener("dblclick", onDblClick);
                    document.body.classList.remove("is-resizing");
                }
            })["Sidebar.useEffect"];
        }
    }["Sidebar.useEffect"], []);
    const handleBrandClick = (e_2)=>{
        e_2.stopPropagation();
        if (collapsed) {
            toggleSidebar();
            return;
        }
        onCloseMobile();
        router.push(config.brandHref);
    };
    const handlePickerChange = (e_3)=>{
        const val = e_3.target.value;
        if (!val) return;
        onCloseMobile();
        if (ctx.workspace === "office-config") {
            const targetOffice = store.getOfficeById(val);
            const nextTenantId = targetOffice ? targetOffice.tenantId : ctx.tenantId;
            router.push(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["routes"].officeConfig(nextTenantId, val, ctx.view || "overview"));
        } else if (ctx.workspace === "office") {
            router.push(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["routes"].office(ctx.tenantId, val, ctx.view || "dashboard"));
        } else if (ctx.workspace === "office-admin") {
            router.push(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["routes"].officeAdmin(ctx.tenantId, val, ctx.view || "overview"));
        } else if (ctx.workspace === "department") {
            router.push(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["routes"].department(val, ctx.view || "overview"));
        }
    };
    const handleFooterClick = (e_4)=>{
        const action = config.footerAction;
        if (!action) return;
        if (!action.confirmKind) {
            onCloseMobile();
            return;
        }
        e_4.preventDefault();
        e_4.stopPropagation();
        if (action.confirmKind === "super-admin") {
            confirmDialog({
                title: "Switch to Super Admin",
                message: "Are you sure you want to switch to Platform Super Admin?",
                confirmText: "Continue",
                confirmClass: "btn-blue",
                icon: "shield",
                iconColor: "var(--color-secondary, #2563EB)",
                showDoNotAskAgain: true,
                doNotAskAgainKey: "qrew_skip_confirm_switch_super_admin",
                onConfirm: ()=>{
                    onCloseMobile();
                    router.push(action.href);
                }
            });
        } else if (action.confirmKind === "tenant-super-admin") {
            confirmDialog({
                title: "Switch to Tenant Super Admin",
                message: "Are you sure you want to switch to Tenant Super Admin?",
                confirmText: "Continue",
                confirmClass: "btn-purple",
                confirmStyle: {
                    backgroundColor: "var(--color-supporting-purple, #7C3AED)",
                    borderColor: "var(--color-supporting-purple, #7C3AED)",
                    color: "#FFFFFF"
                },
                icon: "shield",
                iconColor: "var(--color-supporting-purple, #7C3AED)",
                showDoNotAskAgain: true,
                doNotAskAgainKey: "qrew_skip_confirm_switch_tenant_super_admin",
                onConfirm: ()=>{
                    onCloseMobile();
                    router.push(action.href);
                }
            });
        } else if (action.confirmKind === "office-admin") {
            confirmDialog({
                title: "Switch to Office Admin",
                message: "Are you sure you want to switch to Office Admin?",
                confirmText: "Continue",
                confirmClass: "btn-primary",
                icon: "settings",
                iconColor: "var(--color-primary, #0D9488)",
                showDoNotAskAgain: true,
                doNotAskAgainKey: "qrew_skip_confirm_switch_office_admin",
                onConfirm: ()=>{
                    onCloseMobile();
                    router.push(action.href);
                }
            });
        }
    };
    const toggleLabel = collapsed ? "Expand sidebar (Ctrl+B)" : "Collapse sidebar (Ctrl+B)";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        ref: sidebarRef,
        className: `sidebar${collapsed ? " collapsed" : ""}${mobileOpen ? " mobile-open" : ""}`,
        id: "sidebar",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sidebar-header",
                id: "sidebar-header",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "brand-wrapper",
                        id: "brand-wrapper",
                        title: collapsed ? "Expand sidebar (Ctrl+B)" : config.brandTitle,
                        "data-tooltip": collapsed ? "Expand sidebar (Ctrl+B)" : undefined,
                        onClick: handleBrandClick,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `brand-logo${config.logoImg ? " has-img" : ""}`,
                                id: "sidebar-brand-logo",
                                style: {
                                    backgroundColor: config.logoImg ? "transparent" : config.logoBg
                                },
                                children: config.logoImg ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: config.logoImg,
                                    alt: config.brandName,
                                    width: 32,
                                    height: 32,
                                    className: "brand-logo-img",
                                    priority: true
                                }, void 0, false, {
                                    fileName: "[project]/src/components/shell/Sidebar.tsx",
                                    lineNumber: 243,
                                    columnNumber: 31
                                }, this) : config.logoText
                            }, void 0, false, {
                                fileName: "[project]/src/components/shell/Sidebar.tsx",
                                lineNumber: 240,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "brand-info",
                                id: "sidebar-brand-info",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "brand-name",
                                        id: "sidebar-brand-name",
                                        children: config.brandName
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/shell/Sidebar.tsx",
                                        lineNumber: 246,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "brand-badge",
                                        id: "sidebar-brand-badge",
                                        children: config.brandBadge
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/shell/Sidebar.tsx",
                                        lineNumber: 249,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/shell/Sidebar.tsx",
                                lineNumber: 245,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/shell/Sidebar.tsx",
                        lineNumber: 239,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "sidebar-toggle-btn",
                        id: "sidebar-toggle-btn",
                        title: toggleLabel,
                        "aria-label": toggleLabel,
                        "data-tooltip": toggleLabel,
                        onClick: (e_5)=>{
                            e_5.stopPropagation();
                            toggleSidebar();
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "18",
                            height: "18",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            "aria-hidden": "true",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                    width: "18",
                                    height: "18",
                                    x: "3",
                                    y: "3",
                                    rx: "2",
                                    ry: "2"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/shell/Sidebar.tsx",
                                    lineNumber: 259,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                    x1: "9",
                                    x2: "9",
                                    y1: "3",
                                    y2: "21"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/shell/Sidebar.tsx",
                                    lineNumber: 260,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "m14 9-3 3 3 3"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/shell/Sidebar.tsx",
                                    lineNumber: 261,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/shell/Sidebar.tsx",
                            lineNumber: 258,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/shell/Sidebar.tsx",
                        lineNumber: 254,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/shell/Sidebar.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sidebar-context-picker",
                id: "sidebar-context-picker",
                style: {
                    display: config.picker ? "flex" : "none"
                },
                children: config.picker ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "sidebar-context-label",
                            id: "sidebar-context-label",
                            style: {
                                display: config.picker.label ? "block" : "none"
                            },
                            children: config.picker.label
                        }, void 0, false, {
                            fileName: "[project]/src/components/shell/Sidebar.tsx",
                            lineNumber: 271,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            className: "sidebar-context-select",
                            id: "sidebar-context-select",
                            "aria-label": "Switch organization or branch",
                            value: config.picker.value,
                            onChange: handlePickerChange,
                            children: config.picker.options.length > 0 ? config.picker.options.map((opt)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: opt.value,
                                    children: opt.label
                                }, opt.value, false, {
                                    fileName: "[project]/src/components/shell/Sidebar.tsx",
                                    lineNumber: 277,
                                    columnNumber: 84
                                }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                disabled: true,
                                value: "",
                                children: config.picker.emptyLabel || "No items available"
                            }, void 0, false, {
                                fileName: "[project]/src/components/shell/Sidebar.tsx",
                                lineNumber: 279,
                                columnNumber: 32
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/shell/Sidebar.tsx",
                            lineNumber: 276,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/shell/Sidebar.tsx",
                    lineNumber: 270,
                    columnNumber: 26
                }, this) : null
            }, void 0, false, {
                fileName: "[project]/src/components/shell/Sidebar.tsx",
                lineNumber: 267,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "sidebar-nav",
                id: "sidebar-nav",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "nav-section",
                    children: config.items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, {
                            children: [
                                item.dividerBefore ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "nav-divider"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/shell/Sidebar.tsx",
                                    lineNumber: 289,
                                    columnNumber: 37
                                }, this) : null,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    prefetch: true,
                                    className: `nav-item${item.active ? " active" : ""}`,
                                    title: item.label,
                                    "data-tooltip": item.label,
                                    "aria-label": item.label,
                                    onClick: onCloseMobile,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "nav-icon",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                                                name: item.icon
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/shell/Sidebar.tsx",
                                                lineNumber: 292,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/shell/Sidebar.tsx",
                                            lineNumber: 291,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "nav-label",
                                            children: item.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/shell/Sidebar.tsx",
                                            lineNumber: 294,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/shell/Sidebar.tsx",
                                    lineNumber: 290,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, item.href, true, {
                            fileName: "[project]/src/components/shell/Sidebar.tsx",
                            lineNumber: 288,
                            columnNumber: 37
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Sidebar.tsx",
                    lineNumber: 287,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/shell/Sidebar.tsx",
                lineNumber: 286,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sidebar-footer",
                id: "sidebar-footer",
                style: {
                    display: config.footerAction ? "flex" : "none"
                },
                children: config.footerAction ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: config.footerAction.href,
                    prefetch: true,
                    className: "footer-action-link",
                    title: config.footerAction.tooltip,
                    "data-tooltip": config.footerAction.tooltip,
                    onClick: handleFooterClick,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "footer-action-icon",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                                name: config.footerAction.icon
                            }, void 0, false, {
                                fileName: "[project]/src/components/shell/Sidebar.tsx",
                                lineNumber: 305,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/shell/Sidebar.tsx",
                            lineNumber: 304,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "footer-action-label",
                            children: config.footerAction.label
                        }, void 0, false, {
                            fileName: "[project]/src/components/shell/Sidebar.tsx",
                            lineNumber: 307,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/shell/Sidebar.tsx",
                    lineNumber: 303,
                    columnNumber: 32
                }, this) : null
            }, void 0, false, {
                fileName: "[project]/src/components/shell/Sidebar.tsx",
                lineNumber: 300,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: resizerRef,
                className: "sidebar-resizer",
                id: "sidebar-resizer",
                title: "Drag to resize sidebar (double-click to reset)"
            }, void 0, false, {
                fileName: "[project]/src/components/shell/Sidebar.tsx",
                lineNumber: 311,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/shell/Sidebar.tsx",
        lineNumber: 237,
        columnNumber: 10
    }, this);
}
_s(Sidebar, "Vo4Gke37LP+zP0YaDQzial08dvU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQrewStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUiFeedback"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = Sidebar;
var _c;
__turbopack_context__.k.register(_c, "Sidebar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/shell/Topbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Topbar",
    ()=>Topbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/StoreProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/ThemeProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/UiFeedbackProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icons.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/routes.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/workspace-config.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
function Topbar(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(238);
    if ($[0] !== "422243b4c71c7072b63c3c6f2b43150068c0aa7f11fff029ce910e653feeb744") {
        for(let $i = 0; $i < 238; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "422243b4c71c7072b63c3c6f2b43150068c0aa7f11fff029ce910e653feeb744";
    }
    const { sidebarConfig, ctx, isProfile, profileTab, onOpenMobileMenu } = t0;
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])() || "/";
    const { store, panelOverrides } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQrewStore"])();
    const { resolvedDark, toggleTheme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    const { confirmDialog, showToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUiFeedback"])();
    const [openMenu, setOpenMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const notificationsTriggerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const notificationsPopoverRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const profileMenuRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const notificationsOpen = openMenu?.kind === "notifications" && openMenu.path === pathname;
    const profileMenuOpen = openMenu?.kind === "profile" && openMenu.path === pathname;
    let t1;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "Topbar[useEffect()]": ()=>{
                const closeMenus = {
                    "Topbar[useEffect() > closeMenus]": ()=>setOpenMenu(null)
                }["Topbar[useEffect() > closeMenus]"];
                const handleDocumentClick = {
                    "Topbar[useEffect() > handleDocumentClick]": (e)=>{
                        const target = e.target;
                        if (!target) {
                            closeMenus();
                            return;
                        }
                        const insideNotifications = Boolean(notificationsTriggerRef.current?.contains(target)) || Boolean(notificationsPopoverRef.current?.contains(target));
                        const insideProfile = Boolean(profileMenuRef.current?.contains(target));
                        if (!insideNotifications && !insideProfile) {
                            closeMenus();
                        }
                    }
                }["Topbar[useEffect() > handleDocumentClick]"];
                const onKeyDown = {
                    "Topbar[useEffect() > onKeyDown]": (e_0)=>{
                        if (e_0.key === "Escape") {
                            closeMenus();
                        }
                    }
                }["Topbar[useEffect() > onKeyDown]"];
                document.addEventListener("click", handleDocumentClick);
                document.addEventListener("keydown", onKeyDown);
                return ()=>{
                    document.removeEventListener("click", handleDocumentClick);
                    document.removeEventListener("keydown", onKeyDown);
                };
            }
        })["Topbar[useEffect()]"];
        t2 = [];
        $[1] = t1;
        $[2] = t2;
    } else {
        t1 = $[1];
        t2 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let handleLogout;
    let t10;
    let t11;
    let t12;
    let t13;
    let t14;
    let t15;
    let t16;
    let t17;
    let t18;
    let t19;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    let user;
    if ($[3] !== confirmDialog || $[4] !== ctx || $[5] !== isProfile || $[6] !== notificationsOpen || $[7] !== onOpenMobileMenu || $[8] !== panelOverrides || $[9] !== pathname || $[10] !== profileMenuOpen || $[11] !== profileTab || $[12] !== resolvedDark || $[13] !== router || $[14] !== showToast || $[15] !== sidebarConfig.backHref || $[16] !== sidebarConfig.brandBadge || $[17] !== sidebarConfig.brandName || $[18] !== sidebarConfig.logoBg || $[19] !== sidebarConfig.logoImg || $[20] !== sidebarConfig.logoText || $[21] !== store || $[22] !== toggleTheme) {
        user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPanelUserInfo"])(ctx.workspace, ctx, panelOverrides);
        let t20;
        if ($[42] !== ctx || $[43] !== isProfile || $[44] !== profileTab) {
            t20 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDomainBadge"])(ctx, {
                isProfile,
                profileTab
            });
            $[42] = ctx;
            $[43] = isProfile;
            $[44] = profileTab;
            $[45] = t20;
        } else {
            t20 = $[45];
        }
        const domainBadge = t20;
        let t21;
        let t22;
        let t23;
        let t24;
        let t25;
        let t26;
        let t27;
        let t28;
        let t29;
        let t30;
        if ($[46] !== confirmDialog || $[47] !== ctx.tenantId || $[48] !== ctx.workspace || $[49] !== domainBadge.dotColor || $[50] !== domainBadge.text || $[51] !== isProfile || $[52] !== notificationsOpen || $[53] !== onOpenMobileMenu || $[54] !== pathname || $[55] !== resolvedDark || $[56] !== router || $[57] !== showToast || $[58] !== sidebarConfig.backHref || $[59] !== sidebarConfig.brandBadge || $[60] !== sidebarConfig.brandName || $[61] !== sidebarConfig.logoBg || $[62] !== sidebarConfig.logoImg || $[63] !== sidebarConfig.logoText || $[64] !== store || $[65] !== toggleTheme) {
            const recentLogs = notificationsOpen ? store.getAuditLogs().slice(0, 5) : [];
            const themeToggleLabel = resolvedDark ? "Switch to Light Mode" : "Switch to Dark Mode";
            let t31;
            if ($[81] !== confirmDialog || $[82] !== ctx.tenantId || $[83] !== ctx.workspace || $[84] !== router || $[85] !== showToast) {
                t31 = ({
                    "Topbar[handleLogout]": ()=>{
                        setOpenMenu(null);
                        confirmDialog({
                            title: "Log Out",
                            message: "Are you sure you want to log out of your session?",
                            confirmText: "Log Out",
                            confirmClass: "btn-danger",
                            onConfirm: ()=>{
                                showToast("You have been logged out successfully.", "info");
                                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isTenantContextWorkspace"])(ctx.workspace)) {
                                    router.push(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["routes"].tenantLanding(ctx.tenantId));
                                } else {
                                    router.push(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["routes"].landing());
                                }
                            }
                        });
                    }
                })["Topbar[handleLogout]"];
                $[81] = confirmDialog;
                $[82] = ctx.tenantId;
                $[83] = ctx.workspace;
                $[84] = router;
                $[85] = showToast;
                $[86] = t31;
            } else {
                t31 = $[86];
            }
            handleLogout = t31;
            t17 = "topbar";
            let t32;
            if ($[87] !== onOpenMobileMenu) {
                t32 = ({
                    "Topbar[<button>.onClick]": (e_1)=>{
                        e_1.stopPropagation();
                        onOpenMobileMenu();
                    }
                })["Topbar[<button>.onClick]"];
                $[87] = onOpenMobileMenu;
                $[88] = t32;
            } else {
                t32 = $[88];
            }
            let t33;
            if ($[89] === Symbol.for("react.memo_cache_sentinel")) {
                t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                    name: "menu"
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 189,
                    columnNumber: 15
                }, this);
                $[89] = t33;
            } else {
                t33 = $[89];
            }
            let t34;
            if ($[90] !== t32) {
                t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "mobile-menu-btn",
                    id: "mobile-menu-btn",
                    "aria-label": "Open sidebar menu",
                    onClick: t32,
                    children: t33
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 196,
                    columnNumber: 15
                }, this);
                $[90] = t32;
                $[91] = t34;
            } else {
                t34 = $[91];
            }
            let t35;
            if ($[92] === Symbol.for("react.memo_cache_sentinel")) {
                t35 = {
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    textDecoration: "none",
                    color: "inherit"
                };
                $[92] = t35;
            } else {
                t35 = $[92];
            }
            const t36 = `Return to ${sidebarConfig.brandName}`;
            let t37;
            if ($[93] !== sidebarConfig.brandName || $[94] !== sidebarConfig.logoBg || $[95] !== sidebarConfig.logoImg || $[96] !== sidebarConfig.logoText) {
                t37 = sidebarConfig.logoImg ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "brand-logo has-img",
                    style: {
                        width: "28px",
                        height: "28px",
                        borderRadius: "6px",
                        overflow: "hidden",
                        flexShrink: 0,
                        background: "transparent"
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: sidebarConfig.logoImg,
                        alt: sidebarConfig.brandName,
                        width: 28,
                        height: 28,
                        className: "brand-logo-img",
                        style: {
                            width: "100%",
                            height: "100%",
                            objectFit: "contain"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/shell/Topbar.tsx",
                        lineNumber: 225,
                        columnNumber: 12
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 218,
                    columnNumber: 39
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "brand-logo",
                    style: {
                        width: "28px",
                        height: "28px",
                        fontSize: "13px",
                        borderRadius: "6px",
                        background: sidebarConfig.logoBg || "var(--panel-accent, var(--color-accent))",
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        flexShrink: 0
                    },
                    children: sidebarConfig.logoText || "Q"
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 229,
                    columnNumber: 25
                }, this);
                $[93] = sidebarConfig.brandName;
                $[94] = sidebarConfig.logoBg;
                $[95] = sidebarConfig.logoImg;
                $[96] = sidebarConfig.logoText;
                $[97] = t37;
            } else {
                t37 = $[97];
            }
            let t38;
            let t39;
            if ($[98] === Symbol.for("react.memo_cache_sentinel")) {
                t38 = {
                    display: "flex",
                    flexDirection: "column",
                    lineHeight: 1.2
                };
                t39 = {
                    fontWeight: 700,
                    fontSize: "14px",
                    color: "var(--color-text-primary)"
                };
                $[98] = t38;
                $[99] = t39;
            } else {
                t38 = $[98];
                t39 = $[99];
            }
            let t40;
            if ($[100] !== sidebarConfig.brandName) {
                t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    style: t39,
                    children: sidebarConfig.brandName
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 271,
                    columnNumber: 15
                }, this);
                $[100] = sidebarConfig.brandName;
                $[101] = t40;
            } else {
                t40 = $[101];
            }
            let t41;
            if ($[102] !== sidebarConfig.brandBadge) {
                t41 = sidebarConfig.brandBadge ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    style: {
                        fontSize: "10px",
                        fontWeight: 600,
                        color: "var(--color-text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px"
                    },
                    children: sidebarConfig.brandBadge
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 279,
                    columnNumber: 42
                }, this) : null;
                $[102] = sidebarConfig.brandBadge;
                $[103] = t41;
            } else {
                t41 = $[103];
            }
            let t42;
            if ($[104] !== t40 || $[105] !== t41) {
                t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "brand-info",
                    style: t38,
                    children: [
                        t40,
                        t41
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 293,
                    columnNumber: 15
                }, this);
                $[104] = t40;
                $[105] = t41;
                $[106] = t42;
            } else {
                t42 = $[106];
            }
            let t43;
            if ($[107] !== sidebarConfig.backHref || $[108] !== t36 || $[109] !== t37 || $[110] !== t42) {
                t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "topbar-profile-brand",
                    id: "topbar-profile-brand",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: sidebarConfig.backHref,
                        style: t35,
                        title: t36,
                        children: [
                            t37,
                            t42
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/shell/Topbar.tsx",
                        lineNumber: 302,
                        columnNumber: 79
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 302,
                    columnNumber: 15
                }, this);
                $[107] = sidebarConfig.backHref;
                $[108] = t36;
                $[109] = t37;
                $[110] = t42;
                $[111] = t43;
            } else {
                t43 = $[111];
            }
            let t44;
            if ($[112] === Symbol.for("react.memo_cache_sentinel")) {
                t44 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["routes"].landing();
                $[112] = t44;
            } else {
                t44 = $[112];
            }
            const t45 = isProfile ? "none" : "inline-flex";
            let t46;
            if ($[113] !== t45) {
                t46 = {
                    display: t45
                };
                $[113] = t45;
                $[114] = t46;
            } else {
                t46 = $[114];
            }
            let t47;
            let t48;
            if ($[115] === Symbol.for("react.memo_cache_sentinel")) {
                t47 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m15 18-6-6 6-6"
                    }, void 0, false, {
                        fileName: "[project]/src/components/shell/Topbar.tsx",
                        lineNumber: 332,
                        columnNumber: 177
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 332,
                    columnNumber: 15
                }, this);
                t48 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "Qrew Landing"
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 333,
                    columnNumber: 15
                }, this);
                $[115] = t47;
                $[116] = t48;
            } else {
                t47 = $[115];
                t48 = $[116];
            }
            let t49;
            if ($[117] !== t46) {
                t49 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: t44,
                    className: "topbar-platform-btn topbar-landing-btn",
                    id: "topbar-landing-btn",
                    title: "Go to Qrew Landing Page",
                    style: t46,
                    children: [
                        t47,
                        t48
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 342,
                    columnNumber: 15
                }, this);
                $[117] = t46;
                $[118] = t49;
            } else {
                t49 = $[118];
            }
            if ($[119] !== t34 || $[120] !== t43 || $[121] !== t49) {
                t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "topbar-left",
                    children: [
                        t34,
                        t43,
                        t49
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 349,
                    columnNumber: 15
                }, this);
                $[119] = t34;
                $[120] = t43;
                $[121] = t49;
                $[122] = t18;
            } else {
                t18 = $[122];
            }
            let t50;
            if ($[123] !== domainBadge.dotColor) {
                t50 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "topbar-domain-dot",
                    style: {
                        backgroundColor: domainBadge.dotColor
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 359,
                    columnNumber: 15
                }, this);
                $[123] = domainBadge.dotColor;
                $[124] = t50;
            } else {
                t50 = $[124];
            }
            let t51;
            if ($[125] !== domainBadge.text) {
                t51 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    id: "topbar-domain-text",
                    children: domainBadge.text
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 369,
                    columnNumber: 15
                }, this);
                $[125] = domainBadge.text;
                $[126] = t51;
            } else {
                t51 = $[126];
            }
            if ($[127] !== t50 || $[128] !== t51) {
                t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "topbar-center",
                    id: "topbar-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "topbar-domain-badge",
                        children: [
                            t50,
                            t51
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/shell/Topbar.tsx",
                        lineNumber: 376,
                        columnNumber: 65
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 376,
                    columnNumber: 15
                }, this);
                $[127] = t50;
                $[128] = t51;
                $[129] = t19;
            } else {
                t19 = $[129];
            }
            t15 = "topbar-right";
            t28 = "topbar-actions";
            let t52;
            if ($[130] !== toggleTheme) {
                t52 = ({
                    "Topbar[<button>.onClick]": (e_2)=>{
                        e_2.stopPropagation();
                        toggleTheme();
                    }
                })["Topbar[<button>.onClick]"];
                $[130] = toggleTheme;
                $[131] = t52;
            } else {
                t52 = $[131];
            }
            let t53;
            if ($[132] === Symbol.for("react.memo_cache_sentinel")) {
                t53 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "theme-toggle-icon-sun",
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                        name: "sun"
                    }, void 0, false, {
                        fileName: "[project]/src/components/shell/Topbar.tsx",
                        lineNumber: 400,
                        columnNumber: 74
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 400,
                    columnNumber: 15
                }, this);
                $[132] = t53;
            } else {
                t53 = $[132];
            }
            let t54;
            if ($[133] === Symbol.for("react.memo_cache_sentinel")) {
                t54 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "theme-toggle-icon-moon",
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                        name: "moon"
                    }, void 0, false, {
                        fileName: "[project]/src/components/shell/Topbar.tsx",
                        lineNumber: 407,
                        columnNumber: 75
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 407,
                    columnNumber: 15
                }, this);
                $[133] = t54;
            } else {
                t54 = $[133];
            }
            if ($[134] !== t52 || $[135] !== themeToggleLabel) {
                t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "topbar-theme-toggle",
                    id: "topbar-theme-toggle",
                    title: themeToggleLabel,
                    "aria-label": themeToggleLabel,
                    onClick: t52,
                    children: [
                        t53,
                        t54
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 413,
                    columnNumber: 15
                }, this);
                $[134] = t52;
                $[135] = themeToggleLabel;
                $[136] = t29;
            } else {
                t29 = $[136];
            }
            let t55;
            if ($[137] !== pathname) {
                t55 = ({
                    "Topbar[<button>.onClick]": ()=>{
                        setOpenMenu({
                            "Topbar[<button>.onClick > setOpenMenu()]": (prev)=>prev?.kind === "notifications" && prev.path === pathname ? null : {
                                    kind: "notifications",
                                    path: pathname
                                }
                        }["Topbar[<button>.onClick > setOpenMenu()]"]);
                    }
                })["Topbar[<button>.onClick]"];
                $[137] = pathname;
                $[138] = t55;
            } else {
                t55 = $[138];
            }
            let t56;
            let t57;
            if ($[139] === Symbol.for("react.memo_cache_sentinel")) {
                t56 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                    name: "bell"
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 440,
                    columnNumber: 15
                }, this);
                t57 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "notification-badge"
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 441,
                    columnNumber: 15
                }, this);
                $[139] = t56;
                $[140] = t57;
            } else {
                t56 = $[139];
                t57 = $[140];
            }
            if ($[141] !== notificationsOpen || $[142] !== t55) {
                t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    ref: notificationsTriggerRef,
                    type: "button",
                    className: "icon-btn",
                    id: "notifications-trigger",
                    title: "Recent Activity Notifications",
                    "aria-label": "Notifications",
                    "aria-expanded": notificationsOpen,
                    onClick: t55,
                    children: [
                        t56,
                        t57
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 449,
                    columnNumber: 15
                }, this);
                $[141] = notificationsOpen;
                $[142] = t55;
                $[143] = t30;
            } else {
                t30 = $[143];
            }
            t24 = notificationsPopoverRef;
            t25 = `notifications-popover${notificationsOpen ? " show" : ""}`;
            t26 = "notifications-popover";
            if ($[144] === Symbol.for("react.memo_cache_sentinel")) {
                t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "notifications-header",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "notifications-title",
                            children: "System Activities"
                        }, void 0, false, {
                            fileName: "[project]/src/components/shell/Topbar.tsx",
                            lineNumber: 460,
                            columnNumber: 53
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: "11px",
                                color: "var(--color-text-muted)"
                            },
                            children: "Recent Events"
                        }, void 0, false, {
                            fileName: "[project]/src/components/shell/Topbar.tsx",
                            lineNumber: 460,
                            columnNumber: 115
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 460,
                    columnNumber: 15
                }, this);
                $[144] = t27;
            } else {
                t27 = $[144];
            }
            t21 = "notifications-list";
            t22 = "notifications-list";
            t23 = recentLogs.map(_TopbarRecentLogsMap);
            $[46] = confirmDialog;
            $[47] = ctx.tenantId;
            $[48] = ctx.workspace;
            $[49] = domainBadge.dotColor;
            $[50] = domainBadge.text;
            $[51] = isProfile;
            $[52] = notificationsOpen;
            $[53] = onOpenMobileMenu;
            $[54] = pathname;
            $[55] = resolvedDark;
            $[56] = router;
            $[57] = showToast;
            $[58] = sidebarConfig.backHref;
            $[59] = sidebarConfig.brandBadge;
            $[60] = sidebarConfig.brandName;
            $[61] = sidebarConfig.logoBg;
            $[62] = sidebarConfig.logoImg;
            $[63] = sidebarConfig.logoText;
            $[64] = store;
            $[65] = toggleTheme;
            $[66] = handleLogout;
            $[67] = t15;
            $[68] = t17;
            $[69] = t18;
            $[70] = t19;
            $[71] = t21;
            $[72] = t22;
            $[73] = t23;
            $[74] = t24;
            $[75] = t25;
            $[76] = t26;
            $[77] = t27;
            $[78] = t28;
            $[79] = t29;
            $[80] = t30;
        } else {
            handleLogout = $[66];
            t15 = $[67];
            t17 = $[68];
            t18 = $[69];
            t19 = $[70];
            t21 = $[71];
            t22 = $[72];
            t23 = $[73];
            t24 = $[74];
            t25 = $[75];
            t26 = $[76];
            t27 = $[77];
            t28 = $[78];
            t29 = $[79];
            t30 = $[80];
        }
        let t31;
        if ($[145] !== t21 || $[146] !== t22 || $[147] !== t23) {
            t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: t21,
                id: t22,
                children: t23
            }, void 0, false, {
                fileName: "[project]/src/components/shell/Topbar.tsx",
                lineNumber: 525,
                columnNumber: 13
            }, this);
            $[145] = t21;
            $[146] = t22;
            $[147] = t23;
            $[148] = t31;
        } else {
            t31 = $[148];
        }
        let t32;
        if ($[149] !== t24 || $[150] !== t25 || $[151] !== t26 || $[152] !== t27 || $[153] !== t31) {
            t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: t24,
                className: t25,
                id: t26,
                children: [
                    t27,
                    t31
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/shell/Topbar.tsx",
                lineNumber: 535,
                columnNumber: 13
            }, this);
            $[149] = t24;
            $[150] = t25;
            $[151] = t26;
            $[152] = t27;
            $[153] = t31;
            $[154] = t32;
        } else {
            t32 = $[154];
        }
        if ($[155] !== t28 || $[156] !== t29 || $[157] !== t30 || $[158] !== t32) {
            t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: t28,
                children: [
                    t29,
                    t30,
                    t32
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/shell/Topbar.tsx",
                lineNumber: 546,
                columnNumber: 13
            }, this);
            $[155] = t28;
            $[156] = t29;
            $[157] = t30;
            $[158] = t32;
            $[159] = t16;
        } else {
            t16 = $[159];
        }
        t13 = "user-profile-menu";
        t14 = profileMenuRef;
        t7 = "button";
        t8 = `user-profile-trigger${profileMenuOpen ? " active" : ""}`;
        t9 = "user-profile-trigger";
        t10 = "true";
        t11 = profileMenuOpen;
        if ($[160] !== pathname) {
            t12 = ({
                "Topbar[<button>.onClick]": ()=>{
                    setOpenMenu({
                        "Topbar[<button>.onClick > setOpenMenu()]": (prev_0)=>prev_0?.kind === "profile" && prev_0.path === pathname ? null : {
                                kind: "profile",
                                path: pathname
                            }
                    }["Topbar[<button>.onClick > setOpenMenu()]"]);
                }
            })["Topbar[<button>.onClick]"];
            $[160] = pathname;
            $[161] = t12;
        } else {
            t12 = $[161];
        }
        t3 = "user-avatar";
        t4 = "topbar-user-avatar";
        t5 = {
            backgroundColor: user.photo ? "transparent" : user.avatarBg || "var(--color-dark)"
        };
        t6 = user.photo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: user.photo,
            alt: user.name,
            style: {
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "inherit",
                display: "block"
            }
        }, void 0, false, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 583,
            columnNumber: 23
        }, this) : user.avatar || user.name.charAt(0).toUpperCase();
        $[3] = confirmDialog;
        $[4] = ctx;
        $[5] = isProfile;
        $[6] = notificationsOpen;
        $[7] = onOpenMobileMenu;
        $[8] = panelOverrides;
        $[9] = pathname;
        $[10] = profileMenuOpen;
        $[11] = profileTab;
        $[12] = resolvedDark;
        $[13] = router;
        $[14] = showToast;
        $[15] = sidebarConfig.backHref;
        $[16] = sidebarConfig.brandBadge;
        $[17] = sidebarConfig.brandName;
        $[18] = sidebarConfig.logoBg;
        $[19] = sidebarConfig.logoImg;
        $[20] = sidebarConfig.logoText;
        $[21] = store;
        $[22] = toggleTheme;
        $[23] = handleLogout;
        $[24] = t10;
        $[25] = t11;
        $[26] = t12;
        $[27] = t13;
        $[28] = t14;
        $[29] = t15;
        $[30] = t16;
        $[31] = t17;
        $[32] = t18;
        $[33] = t19;
        $[34] = t3;
        $[35] = t4;
        $[36] = t5;
        $[37] = t6;
        $[38] = t7;
        $[39] = t8;
        $[40] = t9;
        $[41] = user;
    } else {
        handleLogout = $[23];
        t10 = $[24];
        t11 = $[25];
        t12 = $[26];
        t13 = $[27];
        t14 = $[28];
        t15 = $[29];
        t16 = $[30];
        t17 = $[31];
        t18 = $[32];
        t19 = $[33];
        t3 = $[34];
        t4 = $[35];
        t5 = $[36];
        t6 = $[37];
        t7 = $[38];
        t8 = $[39];
        t9 = $[40];
        user = $[41];
    }
    let t20;
    if ($[162] !== t3 || $[163] !== t4 || $[164] !== t5 || $[165] !== t6) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            id: t4,
            style: t5,
            children: t6
        }, void 0, false, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 652,
            columnNumber: 11
        }, this);
        $[162] = t3;
        $[163] = t4;
        $[164] = t5;
        $[165] = t6;
        $[166] = t20;
    } else {
        t20 = $[166];
    }
    let t21;
    if ($[167] !== user.name) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "user-name",
            id: "topbar-user-name",
            children: user.name
        }, void 0, false, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 663,
            columnNumber: 11
        }, this);
        $[167] = user.name;
        $[168] = t21;
    } else {
        t21 = $[168];
    }
    let t22;
    if ($[169] !== user.role) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "user-role-tag",
            id: "topbar-user-role",
            children: user.role
        }, void 0, false, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 671,
            columnNumber: 11
        }, this);
        $[169] = user.role;
        $[170] = t22;
    } else {
        t22 = $[170];
    }
    let t23;
    if ($[171] !== t21 || $[172] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "user-meta",
            children: [
                t21,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 679,
            columnNumber: 11
        }, this);
        $[171] = t21;
        $[172] = t22;
        $[173] = t23;
    } else {
        t23 = $[173];
    }
    let t24;
    if ($[174] === Symbol.for("react.memo_cache_sentinel")) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
            name: "chevronDown"
        }, void 0, false, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 688,
            columnNumber: 11
        }, this);
        $[174] = t24;
    } else {
        t24 = $[174];
    }
    let t25;
    if ($[175] !== t10 || $[176] !== t11 || $[177] !== t12 || $[178] !== t20 || $[179] !== t23 || $[180] !== t7 || $[181] !== t8 || $[182] !== t9) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: t7,
            className: t8,
            id: t9,
            "aria-haspopup": t10,
            "aria-expanded": t11,
            onClick: t12,
            children: [
                t20,
                t23,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 695,
            columnNumber: 11
        }, this);
        $[175] = t10;
        $[176] = t11;
        $[177] = t12;
        $[178] = t20;
        $[179] = t23;
        $[180] = t7;
        $[181] = t8;
        $[182] = t9;
        $[183] = t25;
    } else {
        t25 = $[183];
    }
    const t26 = `dropdown-menu${profileMenuOpen ? " show" : ""}`;
    let t27;
    if ($[184] === Symbol.for("react.memo_cache_sentinel")) {
        t27 = {
            cursor: "pointer"
        };
        $[184] = t27;
    } else {
        t27 = $[184];
    }
    let t28;
    if ($[185] !== ctx.deptId || $[186] !== ctx.officeId || $[187] !== ctx.tenantId || $[188] !== ctx.userId || $[189] !== ctx.workspace || $[190] !== router) {
        t28 = ({
            "Topbar[<div>.onClick]": ()=>{
                setOpenMenu(null);
                router.push(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["routes"].profile(undefined, ctx.workspace, {
                    tenantId: ctx.tenantId,
                    officeId: ctx.officeId,
                    deptId: ctx.deptId,
                    userId: ctx.userId
                }));
            }
        })["Topbar[<div>.onClick]"];
        $[185] = ctx.deptId;
        $[186] = ctx.officeId;
        $[187] = ctx.tenantId;
        $[188] = ctx.userId;
        $[189] = ctx.workspace;
        $[190] = router;
        $[191] = t28;
    } else {
        t28 = $[191];
    }
    let t29;
    if ($[192] !== user.name) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "dropdown-user-title",
            id: "dropdown-user-title",
            children: user.name
        }, void 0, false, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 743,
            columnNumber: 11
        }, this);
        $[192] = user.name;
        $[193] = t29;
    } else {
        t29 = $[193];
    }
    let t30;
    if ($[194] !== user.email) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "dropdown-user-email",
            id: "dropdown-user-email",
            children: user.email
        }, void 0, false, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 751,
            columnNumber: 11
        }, this);
        $[194] = user.email;
        $[195] = t30;
    } else {
        t30 = $[195];
    }
    let t31;
    if ($[196] === Symbol.for("react.memo_cache_sentinel")) {
        t31 = {
            fontSize: "11px",
            color: "var(--panel-accent, var(--color-accent))",
            fontWeight: 600,
            marginTop: "2px"
        };
        $[196] = t31;
    } else {
        t31 = $[196];
    }
    let t32;
    if ($[197] !== user.role) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "dropdown-user-role",
            id: "dropdown-user-role",
            style: t31,
            children: user.role
        }, void 0, false, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 771,
            columnNumber: 11
        }, this);
        $[197] = user.role;
        $[198] = t32;
    } else {
        t32 = $[198];
    }
    let t33;
    if ($[199] !== t28 || $[200] !== t29 || $[201] !== t30 || $[202] !== t32) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "dropdown-header",
            id: "dropdown-header-btn",
            style: t27,
            title: "Click to edit profile",
            onClick: t28,
            children: [
                t29,
                t30,
                t32
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 779,
            columnNumber: 11
        }, this);
        $[199] = t28;
        $[200] = t29;
        $[201] = t30;
        $[202] = t32;
        $[203] = t33;
    } else {
        t33 = $[203];
    }
    let t34;
    if ($[204] === Symbol.for("react.memo_cache_sentinel")) {
        t34 = {
            width: "100%",
            background: "none",
            border: "none",
            textAlign: "left"
        };
        $[204] = t34;
    } else {
        t34 = $[204];
    }
    let t35;
    if ($[205] !== ctx.deptId || $[206] !== ctx.officeId || $[207] !== ctx.tenantId || $[208] !== ctx.userId || $[209] !== ctx.workspace || $[210] !== router) {
        t35 = ({
            "Topbar[<button>.onClick]": ()=>{
                setOpenMenu(null);
                router.push(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["routes"].profile(undefined, ctx.workspace, {
                    tenantId: ctx.tenantId,
                    officeId: ctx.officeId,
                    deptId: ctx.deptId,
                    userId: ctx.userId
                }));
            }
        })["Topbar[<button>.onClick]"];
        $[205] = ctx.deptId;
        $[206] = ctx.officeId;
        $[207] = ctx.tenantId;
        $[208] = ctx.userId;
        $[209] = ctx.workspace;
        $[210] = router;
        $[211] = t35;
    } else {
        t35 = $[211];
    }
    let t36;
    if ($[212] === Symbol.for("react.memo_cache_sentinel")) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 825,
                    columnNumber: 173
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "7",
                    r: "4"
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 825,
                    columnNumber: 227
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 825,
            columnNumber: 11
        }, this);
        $[212] = t36;
    } else {
        t36 = $[212];
    }
    let t37;
    if ($[213] !== t35) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "dropdown-item",
            id: "action-my-profile",
            style: t34,
            onClick: t35,
            children: [
                t36,
                "My Profile"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 832,
            columnNumber: 11
        }, this);
        $[213] = t35;
        $[214] = t37;
    } else {
        t37 = $[214];
    }
    let t38;
    if ($[215] === Symbol.for("react.memo_cache_sentinel")) {
        t38 = {
            width: "100%",
            background: "none",
            border: "none",
            textAlign: "left"
        };
        $[215] = t38;
    } else {
        t38 = $[215];
    }
    let t39;
    if ($[216] === Symbol.for("react.memo_cache_sentinel")) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "14",
            height: "14",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 852,
                    columnNumber: 173
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                    points: "16 17 21 12 16 7"
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 852,
                    columnNumber: 225
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: "21",
                    x2: "9",
                    y1: "12",
                    y2: "12"
                }, void 0, false, {
                    fileName: "[project]/src/components/shell/Topbar.tsx",
                    lineNumber: 852,
                    columnNumber: 263
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 852,
            columnNumber: 11
        }, this);
        $[216] = t39;
    } else {
        t39 = $[216];
    }
    let t40;
    if ($[217] !== handleLogout) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "dropdown-item danger",
            id: "action-logout",
            style: t38,
            onClick: handleLogout,
            children: [
                t39,
                "Logout"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 859,
            columnNumber: 11
        }, this);
        $[217] = handleLogout;
        $[218] = t40;
    } else {
        t40 = $[218];
    }
    let t41;
    if ($[219] !== t26 || $[220] !== t33 || $[221] !== t37 || $[222] !== t40) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t26,
            id: "user-dropdown-menu",
            children: [
                t33,
                t37,
                t40
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 867,
            columnNumber: 11
        }, this);
        $[219] = t26;
        $[220] = t33;
        $[221] = t37;
        $[222] = t40;
        $[223] = t41;
    } else {
        t41 = $[223];
    }
    let t42;
    if ($[224] !== t13 || $[225] !== t14 || $[226] !== t25 || $[227] !== t41) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t13,
            ref: t14,
            children: [
                t25,
                t41
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 878,
            columnNumber: 11
        }, this);
        $[224] = t13;
        $[225] = t14;
        $[226] = t25;
        $[227] = t41;
        $[228] = t42;
    } else {
        t42 = $[228];
    }
    let t43;
    if ($[229] !== t15 || $[230] !== t16 || $[231] !== t42) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t15,
            children: [
                t16,
                t42
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 889,
            columnNumber: 11
        }, this);
        $[229] = t15;
        $[230] = t16;
        $[231] = t42;
        $[232] = t43;
    } else {
        t43 = $[232];
    }
    let t44;
    if ($[233] !== t17 || $[234] !== t18 || $[235] !== t19 || $[236] !== t43) {
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
            className: t17,
            children: [
                t18,
                t19,
                t43
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/shell/Topbar.tsx",
            lineNumber: 899,
            columnNumber: 11
        }, this);
        $[233] = t17;
        $[234] = t18;
        $[235] = t19;
        $[236] = t43;
        $[237] = t44;
    } else {
        t44 = $[237];
    }
    return t44;
}
_s(Topbar, "Wqygkghk5uZBQ4PuaKTbLjiEwyY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQrewStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$ThemeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUiFeedback"]
    ];
});
_c = Topbar;
function _TopbarRecentLogsMap(l) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "notification-item",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "notification-desc",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: l.actor
                    }, void 0, false, {
                        fileName: "[project]/src/components/shell/Topbar.tsx",
                        lineNumber: 911,
                        columnNumber: 91
                    }, this),
                    ": ",
                    l.description
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/shell/Topbar.tsx",
                lineNumber: 911,
                columnNumber: 56
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "notification-time",
                children: l.timestamp
            }, void 0, false, {
                fileName: "[project]/src/components/shell/Topbar.tsx",
                lineNumber: 911,
                columnNumber: 140
            }, this)
        ]
    }, l.id, true, {
        fileName: "[project]/src/components/shell/Topbar.tsx",
        lineNumber: 911,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "Topbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_shell_1vf5a_yfj9f13._.js.map