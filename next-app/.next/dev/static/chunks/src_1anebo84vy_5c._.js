(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/shell/RouteSuspenseFallback.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RouteSuspenseFallback",
    ()=>RouteSuspenseFallback
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badges$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Badges.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/routes.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function RouteSuspenseFallback() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "a49f0ebdf7b5d0efe0d5dbd54f8d7ebfab24291b63ac43fcc041ff2121062a2c") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "a49f0ebdf7b5d0efe0d5dbd54f8d7ebfab24291b63ac43fcc041ff2121062a2c";
    }
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])() || "/";
    let t0;
    if ($[1] !== pathname) {
        const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseRouteFromPathname"])(pathname);
        t0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getWorkspacePageTitle"])(parsed.workspace, parsed.view);
        $[1] = pathname;
        $[2] = t0;
    } else {
        t0 = $[2];
    }
    const blankTitle = t0;
    if (blankTitle) {
        let t1;
        if ($[3] !== blankTitle) {
            t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Badges$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BlankTitledPage"], {
                title: blankTitle
            }, void 0, false, {
                fileName: "[project]/src/components/shell/RouteSuspenseFallback.tsx",
                lineNumber: 35,
                columnNumber: 12
            }, this);
            $[3] = blankTitle;
            $[4] = t1;
        } else {
            t1 = $[4];
        }
        return t1;
    }
    let t1;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                minHeight: "160px"
            },
            "aria-busy": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/shell/RouteSuspenseFallback.tsx",
            lineNumber: 45,
            columnNumber: 10
        }, this);
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    return t1;
}
_s(RouteSuspenseFallback, "wVXOWZKWdId76kQQO0KX6Oz3JDA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = RouteSuspenseFallback;
var _c;
__turbopack_context__.k.register(_c, "RouteSuspenseFallback");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/Badges.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ActionBadge",
    ()=>ActionBadge,
    "BlankTitledPage",
    ()=>BlankTitledPage,
    "EmptyState",
    ()=>EmptyState,
    "RoleBadge",
    ()=>RoleBadge,
    "StatusBadge",
    ()=>StatusBadge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icons.tsx [app-client] (ecmascript)");
;
;
;
function StatusBadge(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "4486082c7218c2ce508cb15db40f61ed6cd173ae994a058187dacb0abf7819d4") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "4486082c7218c2ce508cb15db40f61ed6cd173ae994a058187dacb0abf7819d4";
    }
    const { status } = t0;
    const s = (status || "Active").toLowerCase();
    let cls = "badge-suspended";
    if (s === "active") {
        cls = "badge-active";
    } else {
        if (s === "trial") {
            cls = "badge-trial";
        } else {
            if (s === "pending") {
                cls = "badge-pending";
            } else {
                if (s === "expired") {
                    cls = "badge-expired";
                } else {
                    if (s === "suspended") {
                        cls = "badge-suspended";
                    } else {
                        if (s === "cancelled") {
                            cls = "badge-cancelled";
                        }
                    }
                }
            }
        }
    }
    const t1 = `badge ${cls}`;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "badge-dot"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badges.tsx",
            lineNumber: 43,
            columnNumber: 10
        }, this);
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    const t3 = status || "Active";
    let t4;
    if ($[2] !== t1 || $[3] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t1,
            children: [
                t2,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/Badges.tsx",
            lineNumber: 51,
            columnNumber: 10
        }, this);
        $[2] = t1;
        $[3] = t3;
        $[4] = t4;
    } else {
        t4 = $[4];
    }
    return t4;
}
_c = StatusBadge;
function RoleBadge(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "4486082c7218c2ce508cb15db40f61ed6cd173ae994a058187dacb0abf7819d4") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "4486082c7218c2ce508cb15db40f61ed6cd173ae994a058187dacb0abf7819d4";
    }
    const { roleName, level: t1 } = t0;
    const level = t1 === undefined ? "tenant" : t1;
    const t2 = `badge-role ${level}`;
    let t3;
    if ($[1] !== roleName || $[2] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t2,
            children: roleName
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badges.tsx",
            lineNumber: 76,
            columnNumber: 10
        }, this);
        $[1] = roleName;
        $[2] = t2;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    return t3;
}
_c1 = RoleBadge;
function ActionBadge(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "4486082c7218c2ce508cb15db40f61ed6cd173ae994a058187dacb0abf7819d4") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "4486082c7218c2ce508cb15db40f61ed6cd173ae994a058187dacb0abf7819d4";
    }
    const { action } = t0;
    let cls = "action-update";
    if (action.includes("CREATE") || action.includes("ADD")) {
        cls = "action-create";
    }
    if (action.includes("DELETE") || action.includes("REMOVE")) {
        cls = "action-delete";
    }
    if (action.includes("STATUS")) {
        cls = "action-status";
    }
    const t1 = `badge-action ${cls}`;
    let t2;
    if ($[1] !== action || $[2] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t1,
            children: action
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badges.tsx",
            lineNumber: 109,
            columnNumber: 10
        }, this);
        $[1] = action;
        $[2] = t1;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    return t2;
}
_c2 = ActionBadge;
function EmptyState(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(12);
    if ($[0] !== "4486082c7218c2ce508cb15db40f61ed6cd173ae994a058187dacb0abf7819d4") {
        for(let $i = 0; $i < 12; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "4486082c7218c2ce508cb15db40f61ed6cd173ae994a058187dacb0abf7819d4";
    }
    const { title: t1, description: t2, action } = t0;
    const title = t1 === undefined ? "No records found" : t1;
    const description = t2 === undefined ? "There are no items matching this criteria." : t2;
    let t3;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "empty-icon",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                name: "info"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Badges.tsx",
                lineNumber: 135,
                columnNumber: 38
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badges.tsx",
            lineNumber: 135,
            columnNumber: 10
        }, this);
        $[1] = t3;
    } else {
        t3 = $[1];
    }
    let t4;
    if ($[2] !== title) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "empty-title",
            children: title
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badges.tsx",
            lineNumber: 142,
            columnNumber: 10
        }, this);
        $[2] = title;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    let t5;
    if ($[4] !== description) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "empty-desc",
            children: description
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badges.tsx",
            lineNumber: 150,
            columnNumber: 10
        }, this);
        $[4] = description;
        $[5] = t5;
    } else {
        t5 = $[5];
    }
    let t6;
    if ($[6] !== action) {
        t6 = action ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                marginTop: "6px"
            },
            children: action
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badges.tsx",
            lineNumber: 158,
            columnNumber: 19
        }, this) : null;
        $[6] = action;
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    let t7;
    if ($[8] !== t4 || $[9] !== t5 || $[10] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "empty-state",
            children: [
                t3,
                t4,
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/Badges.tsx",
            lineNumber: 168,
            columnNumber: 10
        }, this);
        $[8] = t4;
        $[9] = t5;
        $[10] = t6;
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    return t7;
}
_c3 = EmptyState;
function BlankTitledPage(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(5);
    if ($[0] !== "4486082c7218c2ce508cb15db40f61ed6cd173ae994a058187dacb0abf7819d4") {
        for(let $i = 0; $i < 5; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "4486082c7218c2ce508cb15db40f61ed6cd173ae994a058187dacb0abf7819d4";
    }
    const { title } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            marginBottom: "24px"
        };
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {
            fontSize: "24px",
            fontWeight: 700,
            color: "var(--color-text-primary)",
            margin: 0
        };
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== title) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "page-header",
            style: t1,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "page-title-group",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "page-title",
                    style: t2,
                    children: title
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Badges.tsx",
                    lineNumber: 212,
                    columnNumber: 84
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Badges.tsx",
                lineNumber: 212,
                columnNumber: 50
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/Badges.tsx",
            lineNumber: 212,
            columnNumber: 10
        }, this);
        $[3] = title;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    return t3;
}
_c4 = BlankTitledPage;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "StatusBadge");
__turbopack_context__.k.register(_c1, "RoleBadge");
__turbopack_context__.k.register(_c2, "ActionBadge");
__turbopack_context__.k.register(_c3, "EmptyState");
__turbopack_context__.k.register(_c4, "BlankTitledPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/SegmentedPills.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SegmentedPills",
    ()=>SegmentedPills
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
function SegmentedPills(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(24);
    if ($[0] !== "d627b2d1868b748fa0a82f34bb34d4879df52efc5b96bb9fdd822e763b835168") {
        for(let $i = 0; $i < 24; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d627b2d1868b748fa0a82f34bb34d4879df52efc5b96bb9fdd822e763b835168";
    }
    const { id, options, activeId, onChange, ariaLabel: t1, className: t2 } = t0;
    const ariaLabel = t1 === undefined ? "Filter options" : t1;
    const className = t2 === undefined ? "" : t2;
    const trackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const gliderRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t3;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = {};
        $[1] = t3;
    } else {
        t3 = $[1];
    }
    const btnRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(t3);
    const isInitialMountRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    let t4;
    if ($[2] !== activeId) {
        t4 = ({
            "SegmentedPills[syncGlider]": (t5)=>{
                const immediate = t5 === undefined ? false : t5;
                const trackEl = trackRef.current;
                const gliderEl = gliderRef.current;
                const activeBtn = btnRefs.current[activeId];
                if (!trackEl || !gliderEl || !activeBtn) {
                    return;
                }
                const left = activeBtn.offsetLeft;
                const width = activeBtn.offsetWidth;
                if (immediate) {
                    gliderEl.style.transition = "none";
                    gliderEl.style.transform = `translate3d(${left}px, 0, 0)`;
                    gliderEl.style.width = `${width}px`;
                    gliderEl.style.transition = "";
                    return;
                }
                gliderEl.style.transform = `translate3d(${left}px, 0, 0)`;
                gliderEl.style.width = `${width}px`;
            }
        })["SegmentedPills[syncGlider]"];
        $[2] = activeId;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    const syncGlider = t4;
    let t5;
    if ($[4] !== syncGlider) {
        t5 = ({
            "SegmentedPills[useIsomorphicLayoutEffect()]": ()=>{
                const shouldSnap = isInitialMountRef.current;
                if (shouldSnap) {
                    isInitialMountRef.current = false;
                }
                syncGlider(shouldSnap);
            }
        })["SegmentedPills[useIsomorphicLayoutEffect()]"];
        $[4] = syncGlider;
        $[5] = t5;
    } else {
        t5 = $[5];
    }
    let t6;
    if ($[6] !== options || $[7] !== syncGlider) {
        t6 = [
            syncGlider,
            options
        ];
        $[6] = options;
        $[7] = syncGlider;
        $[8] = t6;
    } else {
        t6 = $[8];
    }
    useIsomorphicLayoutEffect(t5, t6);
    let t7;
    let t8;
    if ($[9] !== syncGlider) {
        t7 = ({
            "SegmentedPills[useEffect()]": ()=>{
                const trackEl_0 = trackRef.current;
                if (!trackEl_0) {
                    return;
                }
                let ro = null;
                if (typeof ResizeObserver !== "undefined") {
                    ro = new ResizeObserver(()=>syncGlider());
                    ro.observe(trackEl_0);
                }
                const handleResize = {
                    "SegmentedPills[useEffect() > handleResize]": ()=>syncGlider()
                }["SegmentedPills[useEffect() > handleResize]"];
                window.addEventListener("resize", handleResize);
                return ()=>{
                    ro?.disconnect();
                    window.removeEventListener("resize", handleResize);
                };
            }
        })["SegmentedPills[useEffect()]"];
        t8 = [
            syncGlider
        ];
        $[9] = syncGlider;
        $[10] = t7;
        $[11] = t8;
    } else {
        t7 = $[10];
        t8 = $[11];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t7, t8);
    const t9 = `segmented-pills-track ${className}`;
    let t10;
    if ($[12] !== t9) {
        t10 = t9.trim();
        $[12] = t9;
        $[13] = t10;
    } else {
        t10 = $[13];
    }
    let t11;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "segmented-pills-glider",
            ref: gliderRef,
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/SegmentedPills.tsx",
            lineNumber: 147,
            columnNumber: 11
        }, this);
        $[14] = t11;
    } else {
        t11 = $[14];
    }
    let t12;
    if ($[15] !== activeId || $[16] !== onChange || $[17] !== options) {
        t12 = options.map({
            "SegmentedPills[options.map()]": (opt)=>{
                const isActive = opt.id === activeId;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": isActive,
                    "data-pill-id": opt.id,
                    ref: {
                        "SegmentedPills[options.map() > <button>.ref]": (el)=>{
                            btnRefs.current[opt.id] = el;
                        }
                    }["SegmentedPills[options.map() > <button>.ref]"],
                    className: `segmented-pill-btn ${isActive ? "active" : ""}`.trim(),
                    onClick: {
                        "SegmentedPills[options.map() > <button>.onClick]": ()=>onChange(opt.id)
                    }["SegmentedPills[options.map() > <button>.onClick]"],
                    children: opt.label
                }, opt.id, false, {
                    fileName: "[project]/src/components/ui/SegmentedPills.tsx",
                    lineNumber: 157,
                    columnNumber: 16
                }, this);
            }
        }["SegmentedPills[options.map()]"]);
        $[15] = activeId;
        $[16] = onChange;
        $[17] = options;
        $[18] = t12;
    } else {
        t12 = $[18];
    }
    let t13;
    if ($[19] !== ariaLabel || $[20] !== id || $[21] !== t10 || $[22] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            id: id,
            ref: trackRef,
            className: t10,
            role: "tablist",
            "aria-label": ariaLabel,
            children: [
                t11,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/SegmentedPills.tsx",
            lineNumber: 175,
            columnNumber: 11
        }, this);
        $[19] = ariaLabel;
        $[20] = id;
        $[21] = t10;
        $[22] = t12;
        $[23] = t13;
    } else {
        t13 = $[23];
    }
    return t13;
}
_s(SegmentedPills, "PFbA+o4wMlH1C5rE/Q1IEeJ46dg=", false, function() {
    return [
        useIsomorphicLayoutEffect
    ];
});
_c = SegmentedPills;
var _c;
__turbopack_context__.k.register(_c, "SegmentedPills");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/office-config/FileDetailsGrid.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FileDetailsGrid",
    ()=>FileDetailsGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/UiFeedbackProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dag-formula-engine.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/office-config/header-grid.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
function prefersReducedMotion() {
    return ("TURBOPACK compile-time value", "object") !== "undefined" && Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
function FileDetailsGrid({ template, onChangeTemplate, onOpenAddFieldModal }) {
    _s();
    const { showToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUiFeedback"])();
    const [gridMode, setGridMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("normal");
    const [selectedCells, setSelectedCells] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "FileDetailsGrid.useState": ()=>new Set()
    }["FileDetailsGrid.useState"]);
    const [anchorCell, setAnchorCell] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [dividerState, setDividerState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [contextMenu, setContextMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hoveredDelRow, setHoveredDelRow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hoveredDelCol, setHoveredDelCol] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [draggingCellId, setDraggingCellId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [recentlyInsertedRow, setRecentlyInsertedRow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [recentlyInsertedCol, setRecentlyInsertedCol] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const tableRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const menuRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isAnimatingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const pendingFlipRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const animTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isHoveringRowInsertRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const isHoveringColInsertRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const hLineActiveRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const vLineActiveRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const liveDragRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const grid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FileDetailsGrid.useMemo[grid]": ()=>{
            const copy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(template);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ensureHeaderGrid"])(copy);
        }
    }["FileDetailsGrid.useMemo[grid]"], [
        template
    ]);
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FileDetailsGrid.useMemo[rows]": ()=>{
            const grouped = Array.from({
                length: grid.rowsCount
            }, {
                "FileDetailsGrid.useMemo[rows].grouped": ()=>[]
            }["FileDetailsGrid.useMemo[rows].grouped"]);
            for (const cell of grid.cells){
                if (cell.row >= 0 && cell.row < grid.rowsCount) {
                    grouped[cell.row].push(cell);
                }
            }
            return grouped;
        }
    }["FileDetailsGrid.useMemo[rows]"], [
        grid
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FileDetailsGrid.useEffect": ()=>{
            hLineActiveRef.current = Boolean(dividerState?.hLine);
            vLineActiveRef.current = Boolean(dividerState?.vLine);
        }
    }["FileDetailsGrid.useEffect"], [
        dividerState
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FileDetailsGrid.useEffect": ()=>{
            if (!contextMenu) return;
            const handleOutside = {
                "FileDetailsGrid.useEffect.handleOutside": (e)=>{
                    if (menuRef.current && !menuRef.current.contains(e.target)) {
                        setContextMenu(null);
                    }
                }
            }["FileDetailsGrid.useEffect.handleOutside"];
            const handleEsc = {
                "FileDetailsGrid.useEffect.handleEsc": (e_0)=>{
                    if (e_0.key === "Escape") setContextMenu(null);
                }
            }["FileDetailsGrid.useEffect.handleEsc"];
            document.addEventListener("mousedown", handleOutside);
            document.addEventListener("keydown", handleEsc);
            return ({
                "FileDetailsGrid.useEffect": ()=>{
                    document.removeEventListener("mousedown", handleOutside);
                    document.removeEventListener("keydown", handleEsc);
                }
            })["FileDetailsGrid.useEffect"];
        }
    }["FileDetailsGrid.useEffect"], [
        contextMenu
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FileDetailsGrid.useEffect": ()=>{
            if (selectedCells.size === 0) return;
            const handleEsc_0 = {
                "FileDetailsGrid.useEffect.handleEsc_0": (e_1)=>{
                    if (e_1.key === "Escape") {
                        setSelectedCells(new Set());
                        setAnchorCell(null);
                    }
                }
            }["FileDetailsGrid.useEffect.handleEsc_0"];
            document.addEventListener("keydown", handleEsc_0);
            return ({
                "FileDetailsGrid.useEffect": ()=>document.removeEventListener("keydown", handleEsc_0)
            })["FileDetailsGrid.useEffect"];
        }
    }["FileDetailsGrid.useEffect"], [
        selectedCells.size
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FileDetailsGrid.useEffect": ()=>{
            if (recentlyInsertedRow === null) return;
            const t = window.setTimeout({
                "FileDetailsGrid.useEffect.t": ()=>setRecentlyInsertedRow(null)
            }["FileDetailsGrid.useEffect.t"], 280);
            return ({
                "FileDetailsGrid.useEffect": ()=>window.clearTimeout(t)
            })["FileDetailsGrid.useEffect"];
        }
    }["FileDetailsGrid.useEffect"], [
        recentlyInsertedRow
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FileDetailsGrid.useEffect": ()=>{
            if (recentlyInsertedCol === null) return;
            const t_0 = window.setTimeout({
                "FileDetailsGrid.useEffect.t_0": ()=>setRecentlyInsertedCol(null)
            }["FileDetailsGrid.useEffect.t_0"], 280);
            return ({
                "FileDetailsGrid.useEffect": ()=>window.clearTimeout(t_0)
            })["FileDetailsGrid.useEffect"];
        }
    }["FileDetailsGrid.useEffect"], [
        recentlyInsertedCol
    ]);
    const captureFirstRects = ()=>{
        const firstRects = new Map();
        const wrapEl = wrapRef.current;
        if (!wrapEl) return firstRects;
        wrapEl.querySelectorAll(".file-combo-cell[data-cellid]").forEach((el)=>{
            const id = el.getAttribute("data-cellid");
            if (id) {
                firstRects.set(id, el.getBoundingClientRect());
            }
        });
        return firstRects;
    };
    const commitWithFLIP = (buildNext)=>{
        if (isAnimatingRef.current) return;
        if (prefersReducedMotion()) {
            onChangeTemplate(buildNext());
            return;
        }
        const firstRects_0 = captureFirstRects();
        pendingFlipRef.current = {
            firstRects: firstRects_0,
            prevRows: grid.rowsCount,
            prevCols: grid.colsCount
        };
        isAnimatingRef.current = true;
        const next = buildNext();
        onChangeTemplate(next);
    };
    // FLIP orchestrator executed synchronously right after DOM updates commit
    useIsomorphicLayoutEffect({
        "FileDetailsGrid.useIsomorphicLayoutEffect": ()=>{
            const pending = pendingFlipRef.current;
            if (!pending) return;
            pendingFlipRef.current = null;
            const wrapEl_0 = wrapRef.current;
            const tableEl = tableRef.current;
            if (!wrapEl_0 || !tableEl) {
                isAnimatingRef.current = false;
                return;
            }
            if (animTimerRef.current) {
                window.clearTimeout(animTimerRef.current);
                animTimerRef.current = null;
            }
            const { firstRects: firstRects_1, prevRows } = pending;
            const animatedEls = [];
            wrapEl_0.querySelectorAll(".file-combo-cell[data-cellid]").forEach({
                "FileDetailsGrid.useIsomorphicLayoutEffect": (el_0)=>{
                    const cellId = el_0.getAttribute("data-cellid");
                    if (!cellId) return;
                    const first = firstRects_1.get(cellId);
                    if (!first) return;
                    const last = el_0.getBoundingClientRect();
                    const dx = (first.left || 0) - (last.left || 0);
                    const dy = (first.top || 0) - (last.top || 0);
                    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
                        el_0.style.transition = "none";
                        el_0.style.transform = `translate(${dx}px, ${dy}px)`;
                        animatedEls.push(el_0);
                    }
                }
            }["FileDetailsGrid.useIsomorphicLayoutEffect"]);
            const addedRows = [];
            if (grid.rowsCount > prevRows) {
                const tbody = tableEl.querySelector("tbody");
                if (tbody) {
                    for(let r = prevRows; r < grid.rowsCount; r++){
                        const tr = tbody.children[r];
                        if (tr) {
                            tr.classList.add("grid-row-entering");
                            addedRows.push(tr);
                        }
                    }
                }
            }
            // Force style recalculation before starting PLAY phase
            void wrapEl_0.offsetHeight;
            const rafId = window.requestAnimationFrame({
                "FileDetailsGrid.useIsomorphicLayoutEffect.rafId": ()=>{
                    animatedEls.forEach({
                        "FileDetailsGrid.useIsomorphicLayoutEffect.rafId": (el_1)=>{
                            el_1.style.transition = "transform 280ms cubic-bezier(0.16, 1, 0.3, 1)";
                            el_1.style.transform = "";
                        }
                    }["FileDetailsGrid.useIsomorphicLayoutEffect.rafId"]);
                }
            }["FileDetailsGrid.useIsomorphicLayoutEffect.rafId"]);
            animTimerRef.current = window.setTimeout({
                "FileDetailsGrid.useIsomorphicLayoutEffect": ()=>{
                    animatedEls.forEach({
                        "FileDetailsGrid.useIsomorphicLayoutEffect": (el_2)=>{
                            el_2.style.transition = "";
                            el_2.style.transform = "";
                        }
                    }["FileDetailsGrid.useIsomorphicLayoutEffect"]);
                    addedRows.forEach({
                        "FileDetailsGrid.useIsomorphicLayoutEffect": (tr_0)=>tr_0.classList.remove("grid-row-entering")
                    }["FileDetailsGrid.useIsomorphicLayoutEffect"]);
                    isAnimatingRef.current = false;
                    animTimerRef.current = null;
                }
            }["FileDetailsGrid.useIsomorphicLayoutEffect"], 300);
            return ({
                "FileDetailsGrid.useIsomorphicLayoutEffect": ()=>{
                    window.cancelAnimationFrame(rafId);
                }
            })["FileDetailsGrid.useIsomorphicLayoutEffect"];
        }
    }["FileDetailsGrid.useIsomorphicLayoutEffect"], [
        template,
        grid.rowsCount
    ]);
    // Drag visuals helpers
    const resetLiveDragVisuals = ()=>{
        const wrapEl_1 = wrapRef.current;
        const tableEl_0 = tableRef.current;
        if (!wrapEl_1 || !tableEl_0) return;
        tableEl_0.querySelectorAll(".td-cell, .file-combo-cell, .file-empty-slot").forEach((el_3)=>{
            el_3.style.transform = "";
            el_3.style.transition = "";
            el_3.style.zIndex = "";
        });
        wrapEl_1.querySelectorAll(".is-drag-placeholder").forEach((el_4)=>{
            el_4.classList.remove("is-drag-placeholder");
        });
        wrapEl_1.querySelectorAll(".is-dragging").forEach((el_5)=>{
            el_5.classList.remove("is-dragging");
        });
    };
    const measureGridBounds = ()=>{
        const tableEl_1 = tableRef.current;
        if (!tableEl_1) {
            return {
                rowBounds: [],
                colBounds: [],
                rowHeight: 38,
                colWidth: 200
            };
        }
        const tableRect = tableEl_1.getBoundingClientRect();
        const tbody_0 = tableEl_1.querySelector("tbody");
        const trs = tbody_0 ? Array.from(tbody_0.children).filter((tr_1)=>!tr_1.classList.contains("grid-row-collapsing")) : [];
        const rowBounds = trs.map((tr_2, idx)=>{
            const rect = tr_2.getBoundingClientRect();
            return {
                row: idx,
                top: rect.top,
                bottom: rect.bottom,
                height: rect.height || 38,
                mid: (rect.top + rect.bottom) / 2
            };
        });
        const colsCount = Math.max(grid.colsCount || 1, 1);
        const colWidth = tableRect.width > 0 ? tableRect.width / colsCount : 200;
        const colBounds = [];
        for(let c = 0; c < colsCount; c++){
            const left = tableRect.left + c * colWidth;
            const right = left + colWidth;
            colBounds.push({
                col: c,
                left,
                right,
                mid: (left + right) / 2
            });
        }
        const rowHeight = rowBounds[0]?.height || 38;
        return {
            rowBounds,
            colBounds,
            rowHeight,
            colWidth
        };
    };
    const updateLiveDragDisplacements = (sRow, sCol, curRow, curCol, bounds)=>{
        const wrapEl_2 = wrapRef.current;
        const tableEl_2 = tableRef.current;
        if (!wrapEl_2 || !tableEl_2) return;
        const rowH = bounds.rowHeight || 38;
        const colW = bounds.colWidth || 200;
        tableEl_2.querySelectorAll(".td-cell, .file-combo-cell, .file-empty-slot").forEach((el_6)=>{
            el_6.style.transform = "";
            el_6.style.transition = "transform 180ms cubic-bezier(0.16, 1, 0.3, 1)";
            el_6.style.zIndex = "";
        });
        wrapEl_2.querySelectorAll(".is-drag-placeholder").forEach((el_7)=>{
            el_7.classList.remove("is-drag-placeholder");
        });
        const getTd = (r_0, c_0)=>tableEl_2.querySelector(`td.td-cell[data-row="${r_0}"][data-col="${c_0}"]`);
        const getInner = (r_1, c_1)=>getTd(r_1, c_1)?.querySelector(".file-combo-cell, .file-empty-slot") || null;
        const targetTd = getTd(curRow, curCol);
        if (targetTd) {
            targetTd.classList.add("is-drag-placeholder");
        }
        const srcTd = getTd(sRow, sCol);
        const draggedInner = srcTd?.querySelector(".file-combo-cell") || null;
        if (curCol === sCol) {
            if (curRow > sRow) {
                for(let r_2 = sRow + 1; r_2 <= curRow; r_2++){
                    const inner = getInner(r_2, sCol);
                    const rTd = getTd(r_2, sCol);
                    if (inner && inner !== draggedInner) {
                        inner.style.transform = `translateY(-${rowH}px)`;
                        const z = 10 + (r_2 - sRow);
                        inner.style.zIndex = String(z);
                        if (rTd) rTd.style.zIndex = String(z);
                    }
                }
                if (draggedInner) {
                    draggedInner.style.transform = `translateY(${(curRow - sRow) * rowH}px)`;
                    draggedInner.style.zIndex = "35";
                }
                if (srcTd) srcTd.style.zIndex = "35";
            } else if (curRow < sRow) {
                const count = sRow - curRow;
                const baseZ = 20 + count;
                for(let r_3 = curRow; r_3 < sRow; r_3++){
                    const inner_0 = getInner(r_3, sCol);
                    const rTd_0 = getTd(r_3, sCol);
                    const z_0 = baseZ - (r_3 - curRow);
                    if (inner_0 && inner_0 !== draggedInner) {
                        inner_0.style.transform = `translateY(${rowH}px)`;
                        inner_0.style.zIndex = String(z_0);
                    }
                    if (rTd_0) rTd_0.style.zIndex = String(z_0);
                }
                if (draggedInner) {
                    draggedInner.style.transform = `translateY(-${(sRow - curRow) * rowH}px)`;
                    draggedInner.style.zIndex = String(baseZ + 15);
                }
                if (srcTd) srcTd.style.zIndex = String(baseZ + 15);
            } else if (draggedInner) {
                draggedInner.style.transform = "";
            }
        } else {
            for(let r_4 = sRow + 1; r_4 < grid.rowsCount; r_4++){
                const inner_1 = getInner(r_4, sCol);
                const rTd_1 = getTd(r_4, sCol);
                if (inner_1 && inner_1 !== draggedInner) {
                    inner_1.style.transform = `translateY(-${rowH}px)`;
                    const z_1 = 10 + (r_4 - sRow);
                    inner_1.style.zIndex = String(z_1);
                    if (rTd_1) rTd_1.style.zIndex = String(z_1);
                }
            }
            const targetCount = grid.rowsCount - curRow;
            const baseTargetZ = 20 + targetCount;
            for(let r_5 = curRow; r_5 < grid.rowsCount; r_5++){
                const inner_2 = getInner(r_5, curCol);
                const rTd_2 = getTd(r_5, curCol);
                const z_2 = baseTargetZ - (r_5 - curRow);
                if (inner_2 && inner_2 !== draggedInner) {
                    inner_2.style.transform = `translateY(${rowH}px)`;
                    inner_2.style.zIndex = String(z_2);
                }
                if (rTd_2) rTd_2.style.zIndex = String(z_2);
            }
            if (draggedInner) {
                const dx_0 = (curCol - sCol) * colW;
                const dy_0 = (curRow - sRow) * rowH;
                draggedInner.style.transform = `translate(${dx_0}px, ${dy_0}px)`;
                draggedInner.style.zIndex = String(baseTargetZ + 15);
            }
            if (srcTd) srcTd.style.zIndex = String(baseTargetZ + 15);
        }
    };
    const handleToggleMode = ()=>{
        setContextMenu(null);
        setGridMode((prev)=>{
            const next_0 = prev === "normal" ? "edit" : "normal";
            if (next_0 === "edit") {
                setSelectedCells(new Set());
                showToast("Edit Mode: Click fields to edit", "info");
            } else {
                showToast("Normal Mode: Select, multi-select, or drag cells", "info");
            }
            return next_0;
        });
    };
    const handleAutoBalance = ()=>{
        if (isAnimatingRef.current) return;
        setContextMenu(null);
        setSelectedCells(new Set());
        const balanced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["autoBalanceGrid"])(template);
        commitWithFLIP(()=>balanced);
        const g = balanced.headerGrid;
        showToast(`Sheet auto-balanced (${g?.colsCount || 2} columns, ${g?.rowsCount || 1} rows)`, "success");
    };
    const handleInsertRow = (insertRow)=>{
        if (isAnimatingRef.current) return;
        setDividerState(null);
        setContextMenu(null);
        const next_1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertGridRow"])(template, insertRow);
        setRecentlyInsertedRow(insertRow);
        onChangeTemplate(next_1);
        showToast(`Row added at position ${insertRow + 1}`, "info");
    };
    const handleInsertCol = (insertCol)=>{
        if (isAnimatingRef.current) return;
        setDividerState(null);
        setContextMenu(null);
        const res = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertGridCol"])(template, insertCol);
        if (res.error) {
            showToast(res.error, "warning");
            return;
        }
        setRecentlyInsertedCol(insertCol);
        onChangeTemplate(res.template);
        showToast(`Column added at position ${insertCol + 1}`, "info");
    };
    const handleDeleteRow = (targetRow)=>{
        if (isAnimatingRef.current) return;
        setContextMenu(null);
        setHoveredDelRow(null);
        setDividerState(null);
        const snapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(template);
        const res_0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteGridRow"])(template, targetRow);
        if (res_0.error) {
            showToast(res_0.error, "warning");
            return;
        }
        const msg = res_0.removedFieldsCount > 0 ? `Row ${targetRow + 1} deleted (${res_0.removedFieldsCount} field${res_0.removedFieldsCount > 1 ? "s" : ""} removed)` : "Empty row deleted";
        const restoreRow = ()=>{
            commitWithFLIP(()=>{
                setRecentlyInsertedRow(targetRow);
                return snapshot;
            });
            showToast(`Row ${targetRow + 1} restored`, "success");
        };
        const tableEl_3 = tableRef.current;
        const tbody_1 = tableEl_3?.querySelector("tbody");
        const tr_3 = tbody_1?.children[targetRow];
        if (!tr_3 || prefersReducedMotion()) {
            onChangeTemplate(res_0.template);
            showToast(msg, "info", res_0.removedFieldsCount > 0 ? 4500 : 3200, {
                label: "Undo",
                onClick: restoreRow
            });
            return;
        }
        isAnimatingRef.current = true;
        tr_3.classList.add("grid-row-collapsing");
        tr_3.style.transition = "height 220ms cubic-bezier(0.16, 1, 0.3, 1)";
        tr_3.style.height = "0px";
        tr_3.style.overflow = "hidden";
        const tdList = Array.from(tr_3.querySelectorAll("td.td-cell"));
        const innerList = Array.from(tr_3.querySelectorAll(".file-combo-cell, .file-empty-slot"));
        tdList.forEach((td)=>{
            td.style.transition = "border-color 180ms ease";
            td.style.borderBottomColor = "transparent";
            td.style.borderRightColor = "transparent";
        });
        innerList.forEach((el_8)=>{
            el_8.style.transition = "max-height 220ms cubic-bezier(0.16, 1, 0.3, 1), min-height 220ms, opacity 180ms ease";
            el_8.style.maxHeight = "0px";
            el_8.style.minHeight = "0px";
            el_8.style.height = "0px";
            el_8.style.opacity = "0";
            el_8.style.overflow = "hidden";
        });
        window.setTimeout(()=>{
            tr_3.classList.remove("grid-row-collapsing");
            tr_3.style.transition = "";
            tr_3.style.height = "";
            tr_3.style.overflow = "";
            tdList.forEach((td_0)=>{
                td_0.style.transition = "";
                td_0.style.borderBottomColor = "";
                td_0.style.borderRightColor = "";
            });
            innerList.forEach((el_9)=>{
                el_9.style.transition = "";
                el_9.style.maxHeight = "";
                el_9.style.minHeight = "";
                el_9.style.height = "";
                el_9.style.opacity = "";
                el_9.style.overflow = "";
            });
            isAnimatingRef.current = false;
            onChangeTemplate(res_0.template);
        }, 220);
        showToast(msg, "info", res_0.removedFieldsCount > 0 ? 4500 : 3200, {
            label: "Undo",
            onClick: restoreRow
        });
    };
    const handleDeleteCol = (targetCol)=>{
        if (isAnimatingRef.current) return;
        setContextMenu(null);
        setHoveredDelCol(null);
        setDividerState(null);
        const snapshot_0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(template);
        const res_1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteGridCol"])(template, targetCol);
        if (res_1.error) {
            showToast(res_1.error, "warning");
            return;
        }
        const msg_0 = res_1.removedFieldsCount > 0 ? `Column ${targetCol + 1} deleted (${res_1.removedFieldsCount} field${res_1.removedFieldsCount > 1 ? "s" : ""} removed)` : "Empty column deleted";
        const restoreCol = ()=>{
            commitWithFLIP(()=>{
                setRecentlyInsertedCol(targetCol);
                return snapshot_0;
            });
            showToast(`Column ${targetCol + 1} restored`, "success");
        };
        const tableEl_4 = tableRef.current;
        const colgroup = tableEl_4?.querySelector("colgroup");
        const tbody_2 = tableEl_4?.querySelector("tbody");
        const colEl = colgroup?.children[targetCol];
        const tdsToCollapse = tbody_2 ? Array.from(tableEl_4?.querySelectorAll(`td.td-cell[data-col="${targetCol}"]`) || []) : [];
        if (!tableEl_4 || tdsToCollapse.length === 0 || prefersReducedMotion()) {
            onChangeTemplate(res_1.template);
            showToast(msg_0, "info", res_1.removedFieldsCount > 0 ? 4500 : 3200, {
                label: "Undo",
                onClick: restoreCol
            });
            return;
        }
        isAnimatingRef.current = true;
        const newWidthPct = (100 / (grid.colsCount - 1)).toFixed(2);
        if (colgroup) {
            Array.from(colgroup.children).forEach((col, idx_0)=>{
                const cEl = col;
                cEl.style.transition = "width 220ms cubic-bezier(0.16, 1, 0.3, 1)";
                cEl.style.width = idx_0 === targetCol ? "0%" : `${newWidthPct}%`;
            });
        }
        const innersToCollapse = [];
        tdsToCollapse.forEach((td_1)=>{
            td_1.classList.add("td-col-collapsing");
            td_1.style.transition = "width 220ms cubic-bezier(0.16, 1, 0.3, 1), max-width 220ms, opacity 180ms ease, border-color 180ms ease";
            td_1.style.width = "0%";
            td_1.style.maxWidth = "0px";
            td_1.style.opacity = "0";
            td_1.style.overflow = "hidden";
            td_1.style.borderRightColor = "transparent";
            const inner_3 = td_1.querySelector(".file-combo-cell, .file-empty-slot");
            if (inner_3) {
                inner_3.style.transition = "width 220ms cubic-bezier(0.16, 1, 0.3, 1), max-width 220ms, opacity 180ms ease";
                inner_3.style.width = "0px";
                inner_3.style.maxWidth = "0px";
                inner_3.style.opacity = "0";
                inner_3.style.overflow = "hidden";
                innersToCollapse.push(inner_3);
            }
        });
        window.setTimeout(()=>{
            if (colEl) {
                colEl.style.transition = "";
            }
            if (colgroup) {
                Array.from(colgroup.children).forEach((col_0)=>{
                    col_0.style.transition = "";
                });
            }
            tdsToCollapse.forEach((td_2)=>{
                td_2.classList.remove("td-col-collapsing");
                td_2.style.transition = "";
                td_2.style.width = "";
                td_2.style.maxWidth = "";
                td_2.style.opacity = "";
                td_2.style.overflow = "";
                td_2.style.borderRightColor = "";
            });
            innersToCollapse.forEach((inner_4)=>{
                inner_4.style.transition = "";
                inner_4.style.width = "";
                inner_4.style.maxWidth = "";
                inner_4.style.opacity = "";
                inner_4.style.overflow = "";
            });
            isAnimatingRef.current = false;
            onChangeTemplate(res_1.template);
        }, 220);
        showToast(msg_0, "info", res_1.removedFieldsCount > 0 ? 4500 : 3200, {
            label: "Undo",
            onClick: restoreCol
        });
    };
    const updateCellContent = (cellRow, cellCol, patch, sanitizeKeyOnBlur = false)=>{
        const next_2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(template);
        const nextGrid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ensureHeaderGrid"])(next_2);
        const target = nextGrid.cells.find((c_2)=>c_2.row === cellRow && c_2.col === cellCol);
        if (!target) return;
        target.empty = false;
        if (patch.key !== undefined) {
            const normalized = sanitizeKeyOnBlur ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(patch.key, target.key || "FIELD") : patch.key.toUpperCase();
            target.key = normalized;
            target.label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatFieldLabel"])(normalized);
        }
        if (patch.label !== undefined && patch.key === undefined) {
            target.label = patch.label;
            if (patch.label.trim()) {
                target.key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(patch.label, target.key || "FIELD");
            }
        }
        if (patch.value !== undefined) {
            target.value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCleanFieldValue"])(patch.value);
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syncGridToHeaderFields"])(next_2);
        onChangeTemplate(next_2);
    };
    const handleCellClick = (e_2, cell_0)=>{
        if (gridMode !== "normal") return;
        if (e_2.target.closest("button")) return;
        const coord = `${cell_0.row},${cell_0.col}`;
        if (e_2.shiftKey && anchorCell) {
            const rMin = Math.min(anchorCell.row, cell_0.row);
            const rMax = Math.max(anchorCell.row, cell_0.row);
            const cMin = Math.min(anchorCell.col, cell_0.col);
            const cMax = Math.max(anchorCell.col, cell_0.col);
            const nextSel = new Set();
            for (const cItem of grid.cells){
                if (cItem.row >= rMin && cItem.row <= rMax && cItem.col >= cMin && cItem.col <= cMax) {
                    nextSel.add(`${cItem.row},${cItem.col}`);
                }
            }
            setSelectedCells(nextSel);
        } else if (e_2.ctrlKey || e_2.metaKey) {
            setSelectedCells((prev_0)=>{
                const next_3 = new Set(prev_0);
                if (next_3.has(coord)) next_3.delete(coord);
                else next_3.add(coord);
                return next_3;
            });
            setAnchorCell({
                row: cell_0.row,
                col: cell_0.col
            });
        } else {
            setSelectedCells(new Set([
                coord
            ]));
            setAnchorCell({
                row: cell_0.row,
                col: cell_0.col
            });
        }
    };
    const handleOpenCellMenuAtCoords = (clientRight, clientLeft, clientBottom, cell_1)=>{
        const wrapEl_3 = wrapRef.current;
        if (!wrapEl_3) return;
        const wrapRect = wrapEl_3.getBoundingClientRect();
        const menuWidth = 236;
        const rightSpaceMenuX = clientRight - wrapRect.left + 4;
        const rawX = rightSpaceMenuX + menuWidth > wrapRect.width ? clientLeft - wrapRect.left - menuWidth - 4 : rightSpaceMenuX;
        const rawY = clientBottom - wrapRect.top + 4;
        setContextMenu({
            cellRow: cell_1.row,
            cellCol: cell_1.col,
            x: Math.max(4, rawX),
            y: Math.max(4, rawY)
        });
    };
    const handleOpenCellMenu = (e_3, cell_2)=>{
        e_3.stopPropagation();
        const btnRect = e_3.currentTarget.getBoundingClientRect();
        handleOpenCellMenuAtCoords(btnRect.right, btnRect.left, btnRect.bottom, cell_2);
    };
    const handleMouseMoveWrap = (e_4)=>{
        const target_0 = e_4.target;
        if (draggingCellId || liveDragRef.current || !wrapRef.current || !tableRef.current || target_0?.closest(".grid-delete-row-btn, .grid-delete-col-btn")) {
            if (dividerState) setDividerState(null);
            return;
        }
        if (contextMenu) return;
        if (isHoveringRowInsertRef.current || target_0?.closest("#btn-insert-row")) {
            return;
        }
        if (isHoveringColInsertRef.current || target_0?.closest("#btn-insert-col")) {
            return;
        }
        const wrapRect_0 = wrapRef.current.getBoundingClientRect();
        const tableRect_0 = tableRef.current.getBoundingClientRect();
        const mX = e_4.clientX;
        const mY = e_4.clientY;
        if (mX < tableRect_0.left - 40 || mX > tableRect_0.right + 40 || mY < tableRect_0.top - 40 || mY > tableRect_0.bottom + 40) {
            if (dividerState) setDividerState(null);
            return;
        }
        // 1. Horizontal row divider candidates with latching hysteresis + left (+) button zone gating
        const trs_0 = Array.from(tableRef.current.querySelectorAll("tbody > tr"));
        let nearestRowBoundaryScreenY = null;
        let minRowDist = Infinity;
        let targetRowIdx = 0;
        if (trs_0.length > 0) {
            const top0 = trs_0[0].getBoundingClientRect().top;
            const d0 = Math.abs(mY - top0);
            if (d0 < minRowDist) {
                minRowDist = d0;
                nearestRowBoundaryScreenY = top0;
                targetRowIdx = 0;
            }
            trs_0.forEach((tr_4, idx_1)=>{
                const btm = tr_4.getBoundingClientRect().bottom;
                const dist = Math.abs(mY - btm);
                if (dist < minRowDist) {
                    minRowDist = dist;
                    nearestRowBoundaryScreenY = btm;
                    targetRowIdx = idx_1 + 1;
                }
            });
        }
        const closeThreshold = 10;
        const latchThreshold = 18;
        const isHActive = hLineActiveRef.current;
        const effectiveRowThreshold = isHActive ? latchThreshold : closeThreshold;
        const dxFromLeft = mX - tableRect_0.left;
        const effectiveRowZoneMax = isHActive ? 64 : 56;
        const isNearRowButtonZone = dxFromLeft >= -32 && dxFromLeft <= effectiveRowZoneMax;
        const canShowH = nearestRowBoundaryScreenY !== null && minRowDist <= effectiveRowThreshold && isNearRowButtonZone;
        // 2. Vertical column divider candidates with latching hysteresis + top (+) button zone gating
        let canShowV = false;
        let nearestColBoundaryScreenX = null;
        let targetColIdx = 0;
        if (grid.colsCount < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_GRID_COLS"]) {
            const colW_0 = tableRect_0.width / grid.colsCount;
            let minColDist = Infinity;
            for(let c_3 = 0; c_3 <= grid.colsCount; c_3++){
                const colX = tableRect_0.left + colW_0 * c_3;
                const dist_0 = Math.abs(mX - colX);
                if (dist_0 < minColDist) {
                    minColDist = dist_0;
                    nearestColBoundaryScreenX = colX;
                    targetColIdx = c_3;
                }
            }
            const isVActive = vLineActiveRef.current;
            const effectiveColThreshold = isVActive ? latchThreshold : closeThreshold;
            const dyFromTop = mY - tableRect_0.top;
            const effectiveColZoneMax = isVActive ? 52 : 44;
            const isNearColButtonZone = dyFromTop >= -32 && dyFromTop <= effectiveColZoneMax;
            canShowV = nearestColBoundaryScreenX !== null && minColDist <= effectiveColThreshold && isNearColButtonZone;
        }
        // 3. Top-left corner mutual exclusion: pick only the line closer to its (+) button
        let showH = canShowH;
        let showV = canShowV;
        if (showH && showV && nearestRowBoundaryScreenY !== null && nearestColBoundaryScreenX !== null) {
            const distToRowBtn = Math.hypot(mX - tableRect_0.left, mY - nearestRowBoundaryScreenY);
            const distToColBtn = Math.hypot(mX - nearestColBoundaryScreenX, mY - tableRect_0.top);
            if (distToRowBtn <= distToColBtn) {
                showV = false;
            } else {
                showH = false;
            }
        }
        const hLine = showH && nearestRowBoundaryScreenY !== null ? {
            top: nearestRowBoundaryScreenY - wrapRect_0.top,
            insertRow: targetRowIdx
        } : undefined;
        const vLine = showV && nearestColBoundaryScreenX !== null ? {
            left: nearestColBoundaryScreenX - wrapRect_0.left,
            insertCol: targetColIdx
        } : undefined;
        setDividerState((prev_1)=>{
            const prevH = prev_1?.hLine;
            const prevV = prev_1?.vLine;
            if (prevH?.insertRow === hLine?.insertRow && prevH?.top === hLine?.top && prevV?.insertCol === vLine?.insertCol && prevV?.left === vLine?.left) {
                return prev_1;
            }
            if (!hLine && !vLine) return null;
            return {
                hLine,
                vLine
            };
        });
    };
    const handleMouseLeaveWrap = (e_5)=>{
        const related = e_5.relatedTarget;
        if (related?.closest("#grid-divider-hline, #grid-divider-vline")) {
            return;
        }
        if (!isHoveringRowInsertRef.current && !isHoveringColInsertRef.current) {
            setDividerState(null);
        }
    };
    const handleWrapDragOver = (e_6)=>{
        const live = liveDragRef.current;
        if (!live) return;
        e_6.preventDefault();
        if (e_6.dataTransfer) e_6.dataTransfer.dropEffect = "move";
        const deltaX = e_6.clientX - live.startCursorX;
        const deltaY = e_6.clientY - live.startCursorY;
        const draggingCenterY = live.initialRowCenter + deltaY;
        const draggingCenterX = live.initialColCenter + deltaX;
        const newRow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["evaluateCenterCrossingRow"])(draggingCenterY, live.bounds.rowBounds, live.currentRow);
        const newCol = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["evaluateCenterCrossingCol"])(draggingCenterX, live.bounds.colBounds, live.currentCol);
        if (newRow !== live.currentRow || newCol !== live.currentCol) {
            live.currentRow = newRow;
            live.currentCol = newCol;
            updateLiveDragDisplacements(live.sourceRow, live.sourceCol, newRow, newCol, live.bounds);
        }
    };
    const handleWrapDragLeave = (e_7)=>{
        const live_0 = liveDragRef.current;
        if (!live_0 || !wrapRef.current) return;
        const related_0 = e_7.relatedTarget;
        if (!related_0 || !wrapRef.current.contains(related_0)) {
            live_0.currentRow = live_0.sourceRow;
            live_0.currentCol = live_0.sourceCol;
            updateLiveDragDisplacements(live_0.sourceRow, live_0.sourceCol, live_0.sourceRow, live_0.sourceCol, live_0.bounds);
        }
    };
    const handleWrapDrop = (e_8)=>{
        e_8.preventDefault();
        const live_1 = liveDragRef.current;
        resetLiveDragVisuals();
        liveDragRef.current = null;
        setDraggingCellId(null);
        if (!live_1) return;
        const { sourceRow, sourceCol, currentRow, currentCol } = live_1;
        if (sourceRow !== currentRow || sourceCol !== currentCol) {
            commitWithFLIP(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shiftInsertGridCell"])(template, sourceRow, sourceCol, currentRow, currentCol));
        }
    };
    // Focus & caret handling for inline inputs in Edit Mode
    const handleInputMouseDown = (e_9)=>{
        if (gridMode !== "edit") return;
        if (document.activeElement !== e_9.currentTarget) {
            e_9.currentTarget.dataset.justFocused = "true";
        }
    };
    const handleInputFocus = (e_10, cell_3, isValueInput)=>{
        if (gridMode !== "edit") return;
        const inp = e_10.currentTarget;
        const trimmed = inp.value.trim();
        if (trimmed === "—" || trimmed === "-" || trimmed === "–") {
            if (isValueInput) {
                updateCellContent(cell_3.row, cell_3.col, {
                    value: ""
                });
            }
            return;
        }
        const len = inp.value.length;
        if (len > 0) {
            window.requestAnimationFrame(()=>{
                try {
                    inp.setSelectionRange(len, len);
                } catch  {}
            });
        }
    };
    const handleInputMouseUp = (e_11)=>{
        if (gridMode !== "edit") return;
        const inp_0 = e_11.currentTarget;
        if (inp_0.dataset.justFocused === "true") {
            inp_0.dataset.justFocused = "false";
            const len_0 = inp_0.value.length;
            if (len_0 > 0) {
                try {
                    inp_0.setSelectionRange(len_0, len_0);
                } catch  {}
            }
        }
    };
    const menuCaps = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FileDetailsGrid.useMemo[menuCaps]": ()=>{
            if (!contextMenu) return null;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCellCapabilities"])(grid, contextMenu.cellRow, contextMenu.cellCol);
        }
    }["FileDetailsGrid.useMemo[menuCaps]"], [
        grid,
        contextMenu
    ]);
    const menuCell = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FileDetailsGrid.useMemo[menuCell]": ()=>{
            if (!contextMenu) return null;
            return grid.cells.find({
                "FileDetailsGrid.useMemo[menuCell]": (c_4)=>c_4.row === contextMenu.cellRow && c_4.col === contextMenu.cellCol
            }["FileDetailsGrid.useMemo[menuCell]"]) || null;
        }
    }["FileDetailsGrid.useMemo[menuCell]"], [
        grid,
        contextMenu
    ]);
    const runContextAction = (act)=>{
        if (!contextMenu) return;
        const { cellRow: r_6, cellCol: c_5 } = contextMenu;
        const cell_4 = grid.cells.find((item)=>item.row === r_6 && item.col === c_5);
        const rSpan = cell_4?.rowspan || 1;
        const cSpan = cell_4?.colspan || 1;
        setContextMenu(null);
        switch(act){
            case "merge-left":
                commitWithFLIP(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeGridCell"])(template, r_6, c_5, "left"));
                break;
            case "merge-right":
                commitWithFLIP(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeGridCell"])(template, r_6, c_5, "right"));
                break;
            case "merge-up":
                commitWithFLIP(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeGridCell"])(template, r_6, c_5, "up"));
                break;
            case "merge-down":
                commitWithFLIP(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeGridCell"])(template, r_6, c_5, "down"));
                break;
            case "split":
                commitWithFLIP(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["splitGridCell"])(template, r_6, c_5));
                break;
            case "ins-row-above":
                handleInsertRow(r_6);
                break;
            case "ins-row-below":
                handleInsertRow(r_6 + rSpan);
                break;
            case "ins-col-left":
                handleInsertCol(c_5);
                break;
            case "ins-col-right":
                handleInsertCol(c_5 + cSpan);
                break;
            case "switch-row-left":
                commitWithFLIP(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["switchGridCellDirection"])(template, r_6, c_5, "left"));
                break;
            case "switch-row-right":
                commitWithFLIP(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["switchGridCellDirection"])(template, r_6, c_5, "right"));
                break;
            case "switch-col-above":
                commitWithFLIP(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["switchGridCellDirection"])(template, r_6, c_5, "above"));
                break;
            case "switch-col-below":
                commitWithFLIP(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["switchGridCellDirection"])(template, r_6, c_5, "below"));
                break;
            case "del-row":
                handleDeleteRow(r_6);
                break;
            case "del-col":
                handleDeleteCol(c_5);
                break;
            case "clear-cell":
                onChangeTemplate((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearGridCell"])(template, r_6, c_5));
                break;
            default:
                break;
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "file-details-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "file-details-header",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "file-details-heading",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "FILE DETAILS"
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                            lineNumber: 966,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                        lineNumber: 965,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "file-details-actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn-file-auto-balance",
                                id: "btn-auto-balance-grid",
                                title: "Auto-balance grid layout",
                                onClick: handleAutoBalance,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "13",
                                        height: "13",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                            lineNumber: 971,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 970,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Auto"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 973,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 969,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `btn-file-toggle-mode ${gridMode === "edit" ? "active is-edit-mode" : ""}`,
                                id: "btn-toggle-grid-mode",
                                title: gridMode === "edit" ? "Save & Exit Edit Mode" : "Edit Names and Values",
                                onClick: handleToggleMode,
                                children: gridMode === "edit" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "13",
                                            height: "13",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                                points: "20 6 9 17 4 12"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 979,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                            lineNumber: 978,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Done"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                            lineNumber: 981,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                    lineNumber: 977,
                                    columnNumber: 36
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "13",
                                            height: "13",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M12 20h9"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                    lineNumber: 984,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                    lineNumber: 985,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                            lineNumber: 983,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "Edit"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                            lineNumber: 987,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                    lineNumber: 982,
                                    columnNumber: 21
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 976,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn-file-add-field",
                                id: "btn-add-header-field",
                                title: "Add Field",
                                onClick: ()=>onOpenAddFieldModal(),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "14",
                                        height: "14",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                x1: "12",
                                                y1: "5",
                                                x2: "12",
                                                y2: "19"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 993,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                x1: "5",
                                                y1: "12",
                                                x2: "19",
                                                y2: "12"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 994,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 992,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Add Field"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 996,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 991,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                        lineNumber: 968,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                lineNumber: 964,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `file-table-wrap${draggingCellId ? " is-dragging-active" : ""}`,
                id: "file-table-wrap",
                ref: wrapRef,
                onMouseMove: handleMouseMoveWrap,
                onMouseLeave: handleMouseLeaveWrap,
                onDragOver: handleWrapDragOver,
                onDragLeave: handleWrapDragLeave,
                onDrop: handleWrapDrop,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid-proximity-overlay",
                        id: "grid-proximity-overlay",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid-divider-line h-line",
                                id: "grid-divider-hline",
                                style: dividerState?.hLine ? {
                                    display: "block",
                                    top: `${dividerState.hLine.top}px`,
                                    left: 0,
                                    right: 0
                                } : {
                                    display: "none"
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "grid-insert-btn h-badge",
                                    id: "btn-insert-row",
                                    title: "Insert Row",
                                    onMouseEnter: ()=>{
                                        isHoveringRowInsertRef.current = true;
                                    },
                                    onMouseLeave: ()=>{
                                        isHoveringRowInsertRef.current = false;
                                    },
                                    onClick: (e_12)=>{
                                        e_12.stopPropagation();
                                        isHoveringRowInsertRef.current = false;
                                        if (dividerState?.hLine) handleInsertRow(dividerState.hLine.insertRow);
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "11",
                                        height: "11",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "3",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                x1: "12",
                                                y1: "5",
                                                x2: "12",
                                                y2: "19"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1022,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                x1: "5",
                                                y1: "12",
                                                x2: "19",
                                                y2: "12"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1023,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1021,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                    lineNumber: 1012,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1004,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid-divider-line v-line",
                                id: "grid-divider-vline",
                                style: dividerState?.vLine ? {
                                    display: "block",
                                    left: `${dividerState.vLine.left}px`,
                                    top: 0,
                                    bottom: 0
                                } : {
                                    display: "none"
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "grid-insert-btn v-badge",
                                    id: "btn-insert-col",
                                    title: "Insert Column",
                                    onMouseEnter: ()=>{
                                        isHoveringColInsertRef.current = true;
                                    },
                                    onMouseLeave: ()=>{
                                        isHoveringColInsertRef.current = false;
                                    },
                                    onClick: (e_13)=>{
                                        e_13.stopPropagation();
                                        isHoveringColInsertRef.current = false;
                                        if (dividerState?.vLine) handleInsertCol(dividerState.vLine.insertCol);
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "11",
                                        height: "11",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "3",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                x1: "12",
                                                y1: "5",
                                                x2: "12",
                                                y2: "19"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1046,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                x1: "5",
                                                y1: "12",
                                                x2: "19",
                                                y2: "12"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1047,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1045,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                    lineNumber: 1036,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1028,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                        lineNumber: 1003,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                        ref: tableRef,
                        className: `file-details-table ${gridMode === "edit" ? "mode-edit" : "mode-normal"}`,
                        id: "file-details-table",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("colgroup", {
                                children: Array.from({
                                    length: grid.colsCount
                                }).map((_, idx_2)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("col", {
                                        style: {
                                            width: `${(100 / grid.colsCount).toFixed(2)}%`,
                                            transition: "width 240ms cubic-bezier(0.16, 1, 0.3, 1)"
                                        }
                                    }, idx_2, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1057,
                                        columnNumber: 32
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1054,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                children: rows.map((rowCells, rIdx)=>{
                                    const isRowDelHover = hoveredDelRow === rIdx;
                                    const isRowEntering = recentlyInsertedRow === rIdx;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        "data-row": rIdx,
                                        className: `${isRowDelHover ? "is-row-delete-hover is-delete-hover" : ""} ${isRowEntering ? "grid-row-entering" : ""}`.trim(),
                                        children: rowCells.map((cell_5)=>{
                                            const rSpan_0 = cell_5.rowspan || 1;
                                            const cSpan_0 = cell_5.colspan || 1;
                                            const isLastInRow = cell_5.col + cSpan_0 >= grid.colsCount;
                                            const isBottomInCol = cell_5.row + rSpan_0 >= grid.rowsCount;
                                            const showDelRowBadge = gridMode !== "edit" && grid.rowsCount > 1 && isLastInRow;
                                            const showDelColBadge = gridMode !== "edit" && grid.colsCount > 1 && isBottomInCol;
                                            const isSelected = selectedCells.has(`${cell_5.row},${cell_5.col}`);
                                            const isRowSpanHover = hoveredDelRow !== null && hoveredDelRow >= cell_5.row && hoveredDelRow < cell_5.row + rSpan_0;
                                            const isColDelHover = hoveredDelCol !== null && hoveredDelCol >= cell_5.col && hoveredDelCol < cell_5.col + cSpan_0;
                                            const isColEntering = recentlyInsertedCol === cell_5.col;
                                            const isDragging = draggingCellId === cell_5.id;
                                            const keyDisplay = (cell_5.key || "").toUpperCase();
                                            const labelDisplay = (cell_5.label || "").trim() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatFieldLabel"])(cell_5.key || "");
                                            const valDisplay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCleanFieldValue"])(cell_5.value);
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                "data-cellid": cell_5.id,
                                                "data-row": cell_5.row,
                                                "data-col": cell_5.col,
                                                rowSpan: rSpan_0 > 1 ? rSpan_0 : undefined,
                                                colSpan: cSpan_0 > 1 ? cSpan_0 : undefined,
                                                className: [
                                                    "td-cell",
                                                    cell_5.empty ? "td-empty-slot" : "",
                                                    isSelected ? "is-selected" : "",
                                                    isRowSpanHover ? "is-row-delete-hover is-delete-hover" : "",
                                                    isColDelHover ? "is-col-delete-hover is-delete-hover" : "",
                                                    isColEntering ? "td-col-entering" : "",
                                                    isDragging ? "is-drag-placeholder" : ""
                                                ].filter(Boolean).join(" "),
                                                style: {
                                                    position: "relative"
                                                },
                                                onClick: (e_14)=>handleCellClick(e_14, cell_5),
                                                onContextMenu: (e_15)=>{
                                                    e_15.preventDefault();
                                                    e_15.stopPropagation();
                                                    handleOpenCellMenuAtCoords(e_15.clientX, e_15.clientX, e_15.clientY, cell_5);
                                                },
                                                children: [
                                                    cell_5.empty ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "file-empty-slot",
                                                        "data-row": cell_5.row,
                                                        "data-col": cell_5.col,
                                                        "data-cellid": `cell_empty_${cell_5.id}`,
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            className: "btn-slot-add-field",
                                                            "data-row": cell_5.row,
                                                            "data-col": cell_5.col,
                                                            title: "Add Field to Cell",
                                                            onClick: (e_16)=>{
                                                                e_16.stopPropagation();
                                                                onOpenAddFieldModal(cell_5.row, cell_5.col);
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                    width: "13",
                                                                    height: "13",
                                                                    viewBox: "0 0 24 24",
                                                                    fill: "none",
                                                                    stroke: "currentColor",
                                                                    strokeWidth: "2.5",
                                                                    strokeLinecap: "round",
                                                                    strokeLinejoin: "round",
                                                                    "aria-hidden": "true",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                                            x1: "12",
                                                                            y1: "5",
                                                                            x2: "12",
                                                                            y2: "19"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                            lineNumber: 1095,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                                            x1: "5",
                                                                            y1: "12",
                                                                            x2: "19",
                                                                            y2: "12"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                            lineNumber: 1096,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                    lineNumber: 1094,
                                                                    columnNumber: 31
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "Add Field"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                    lineNumber: 1098,
                                                                    columnNumber: 31
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                            lineNumber: 1090,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                        lineNumber: 1089,
                                                        columnNumber: 41
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: `file-combo-cell${isDragging ? " is-dragging" : ""}`,
                                                        "data-cellid": cell_5.id,
                                                        "data-row": cell_5.row,
                                                        "data-col": cell_5.col,
                                                        draggable: gridMode === "normal",
                                                        onDragStart: (e_17)=>{
                                                            const bounds_0 = measureGridBounds();
                                                            const elRect = e_17.currentTarget.getBoundingClientRect();
                                                            const initialRowCenter = bounds_0.rowBounds[cell_5.row]?.mid ?? (elRect.top + elRect.bottom) / 2;
                                                            const initialColCenter = bounds_0.colBounds[cell_5.col]?.mid ?? (elRect.left + elRect.right) / 2;
                                                            liveDragRef.current = {
                                                                sourceRow: cell_5.row,
                                                                sourceCol: cell_5.col,
                                                                currentRow: cell_5.row,
                                                                currentCol: cell_5.col,
                                                                cellId: cell_5.id,
                                                                startCursorX: e_17.clientX || initialColCenter,
                                                                startCursorY: e_17.clientY || initialRowCenter,
                                                                initialRowCenter,
                                                                initialColCenter,
                                                                bounds: bounds_0
                                                            };
                                                            setDraggingCellId(cell_5.id);
                                                            setDividerState(null);
                                                            if (e_17.dataTransfer) {
                                                                e_17.dataTransfer.effectAllowed = "move";
                                                                e_17.dataTransfer.setData("text/plain", cell_5.id);
                                                            }
                                                        },
                                                        onDragEnd: ()=>{
                                                            resetLiveDragVisuals();
                                                            liveDragRef.current = null;
                                                            setDraggingCellId(null);
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "combo-key-box",
                                                                title: `Field Token Key: ${cell_5.key || ""}`,
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    type: "text",
                                                                    className: "combo-key-input",
                                                                    "data-row": cell_5.row,
                                                                    "data-col": cell_5.col,
                                                                    value: keyDisplay,
                                                                    placeholder: "KEY",
                                                                    spellCheck: false,
                                                                    readOnly: gridMode === "normal",
                                                                    draggable: false,
                                                                    "aria-label": `Token key for ${labelDisplay}`,
                                                                    onMouseDown: handleInputMouseDown,
                                                                    onFocus: (e_18)=>handleInputFocus(e_18, cell_5, false),
                                                                    onMouseUp: handleInputMouseUp,
                                                                    onChange: (e_19)=>updateCellContent(cell_5.row, cell_5.col, {
                                                                            key: e_19.target.value
                                                                        }),
                                                                    onBlur: (e_20)=>updateCellContent(cell_5.row, cell_5.col, {
                                                                            key: e_20.target.value
                                                                        }, true)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                    lineNumber: 1129,
                                                                    columnNumber: 31
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                lineNumber: 1128,
                                                                columnNumber: 29
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "combo-val-box",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    type: "text",
                                                                    className: "combo-val-input",
                                                                    "data-row": cell_5.row,
                                                                    "data-col": cell_5.col,
                                                                    value: valDisplay,
                                                                    readOnly: gridMode === "normal",
                                                                    draggable: false,
                                                                    placeholder: "—",
                                                                    "aria-label": `Value for ${labelDisplay}`,
                                                                    onMouseDown: handleInputMouseDown,
                                                                    onFocus: (e_21)=>handleInputFocus(e_21, cell_5, true),
                                                                    onMouseUp: handleInputMouseUp,
                                                                    onChange: (e_22)=>updateCellContent(cell_5.row, cell_5.col, {
                                                                            value: e_22.target.value
                                                                        })
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                    lineNumber: 1137,
                                                                    columnNumber: 31
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                lineNumber: 1136,
                                                                columnNumber: 29
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "combo-actions",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    className: "btn-cell-options",
                                                                    title: "Cell options",
                                                                    "aria-label": "Cell options",
                                                                    onClick: (e_23)=>handleOpenCellMenu(e_23, cell_5),
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                        width: "13",
                                                                        height: "13",
                                                                        viewBox: "0 0 24 24",
                                                                        fill: "currentColor",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                                cx: "12",
                                                                                cy: "5",
                                                                                r: "2"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                                lineNumber: 1145,
                                                                                columnNumber: 35
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                                cx: "12",
                                                                                cy: "12",
                                                                                r: "2"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                                lineNumber: 1146,
                                                                                columnNumber: 35
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                                cx: "12",
                                                                                cy: "19",
                                                                                r: "2"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                                lineNumber: 1147,
                                                                                columnNumber: 35
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                        lineNumber: 1144,
                                                                        columnNumber: 33
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                    lineNumber: 1143,
                                                                    columnNumber: 31
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                lineNumber: 1142,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                        lineNumber: 1100,
                                                        columnNumber: 36
                                                    }, this),
                                                    showDelRowBadge ? Array.from({
                                                        length: rSpan_0
                                                    }).map((__0, sr)=>{
                                                        const actualRow = cell_5.row + sr;
                                                        const isBtnHover = hoveredDelRow === actualRow;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            className: `grid-delete-row-btn${isBtnHover ? " is-hovered" : ""}`,
                                                            "data-row": actualRow,
                                                            style: rSpan_0 > 1 ? {
                                                                top: `${(sr / rSpan_0 * 100).toFixed(1)}%`,
                                                                height: `${(100 / rSpan_0).toFixed(1)}%`
                                                            } : undefined,
                                                            title: `Delete Row ${actualRow + 1}`,
                                                            "aria-label": `Delete Row ${actualRow + 1}`,
                                                            onMouseEnter: ()=>{
                                                                setDividerState(null);
                                                                setHoveredDelRow(actualRow);
                                                            },
                                                            onMouseLeave: ()=>setHoveredDelRow(null),
                                                            onClick: (e_24)=>{
                                                                e_24.stopPropagation();
                                                                handleDeleteRow(actualRow);
                                                            },
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                width: "12",
                                                                height: "12",
                                                                viewBox: "0 0 24 24",
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                strokeWidth: "2.5",
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                                        x1: "18",
                                                                        y1: "6",
                                                                        x2: "6",
                                                                        y2: "18"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                        lineNumber: 1169,
                                                                        columnNumber: 37
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                                        x1: "6",
                                                                        y1: "6",
                                                                        x2: "18",
                                                                        y2: "18"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                        lineNumber: 1170,
                                                                        columnNumber: 37
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                lineNumber: 1168,
                                                                columnNumber: 35
                                                            }, this)
                                                        }, `del_r_${actualRow}`, false, {
                                                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                            lineNumber: 1158,
                                                            columnNumber: 28
                                                        }, this);
                                                    }) : null,
                                                    showDelColBadge ? Array.from({
                                                        length: cSpan_0
                                                    }).map((__1, sc)=>{
                                                        const actualCol = cell_5.col + sc;
                                                        const isBtnHover_0 = hoveredDelCol === actualCol;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            className: `grid-delete-col-btn${isBtnHover_0 ? " is-hovered" : ""}`,
                                                            "data-col": actualCol,
                                                            style: cSpan_0 > 1 ? {
                                                                left: `${(sc / cSpan_0 * 100).toFixed(1)}%`,
                                                                width: `${(100 / cSpan_0).toFixed(1)}%`
                                                            } : undefined,
                                                            title: `Delete Column ${actualCol + 1}`,
                                                            "aria-label": `Delete Column ${actualCol + 1}`,
                                                            onMouseEnter: ()=>{
                                                                setDividerState(null);
                                                                setHoveredDelCol(actualCol);
                                                            },
                                                            onMouseLeave: ()=>setHoveredDelCol(null),
                                                            onClick: (e_25)=>{
                                                                e_25.stopPropagation();
                                                                handleDeleteCol(actualCol);
                                                            },
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                width: "12",
                                                                height: "12",
                                                                viewBox: "0 0 24 24",
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                strokeWidth: "2.5",
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                                        x1: "18",
                                                                        y1: "6",
                                                                        x2: "6",
                                                                        y2: "18"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                        lineNumber: 1191,
                                                                        columnNumber: 37
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                                        x1: "6",
                                                                        y1: "6",
                                                                        x2: "18",
                                                                        y2: "18"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                        lineNumber: 1192,
                                                                        columnNumber: 37
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                                lineNumber: 1190,
                                                                columnNumber: 35
                                                            }, this)
                                                        }, `del_c_${actualCol}`, false, {
                                                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                            lineNumber: 1180,
                                                            columnNumber: 28
                                                        }, this);
                                                    }) : null
                                                ]
                                            }, cell_5.id, true, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1082,
                                                columnNumber: 24
                                            }, this);
                                        })
                                    }, `row_${rIdx}`, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1066,
                                        columnNumber: 20
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1062,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                        lineNumber: 1053,
                        columnNumber: 9
                    }, this),
                    contextMenu && menuCaps ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: menuRef,
                        className: "cell-context-menu",
                        id: "cell-context-menu",
                        style: {
                            display: "flex",
                            left: `${contextMenu.x}px`,
                            top: `${contextMenu.y}px`
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cell-menu-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "cell-menu-label",
                                        children: "Merge"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1209,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cell-menu-actions",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `cell-menu-action ${!menuCaps.canMergeLeft ? "disabled" : ""}`,
                                                disabled: !menuCaps.canMergeLeft,
                                                onClick: ()=>runContextAction("merge-left"),
                                                children: "Left"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1211,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `cell-menu-action ${!menuCaps.canMergeRight ? "disabled" : ""}`,
                                                disabled: !menuCaps.canMergeRight,
                                                onClick: ()=>runContextAction("merge-right"),
                                                children: "Right"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1214,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `cell-menu-action ${!menuCaps.canMergeUp ? "disabled" : ""}`,
                                                disabled: !menuCaps.canMergeUp,
                                                onClick: ()=>runContextAction("merge-up"),
                                                children: "Up"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1217,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `cell-menu-action ${!menuCaps.canMergeDown ? "disabled" : ""}`,
                                                disabled: !menuCaps.canMergeDown,
                                                onClick: ()=>runContextAction("merge-down"),
                                                children: "Down"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1220,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1210,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1208,
                                columnNumber: 13
                            }, this),
                            menuCaps.canSplit ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cell-menu-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "cell-menu-label",
                                        children: "Split Cell"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1227,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cell-menu-actions",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "cell-menu-action",
                                            onClick: ()=>runContextAction("split"),
                                            children: "Unmerge"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                            lineNumber: 1229,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1228,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1226,
                                columnNumber: 34
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cell-menu-divider"
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1235,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cell-menu-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "cell-menu-label",
                                        children: "Insert Row"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1238,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cell-menu-actions",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "cell-menu-action",
                                                onClick: ()=>runContextAction("ins-row-above"),
                                                children: "Above"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1240,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "cell-menu-action",
                                                onClick: ()=>runContextAction("ins-row-below"),
                                                children: "Below"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1243,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1239,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1237,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cell-menu-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "cell-menu-label",
                                        children: "Insert Column"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1250,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cell-menu-actions",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `cell-menu-action ${!menuCaps.canInsertCol ? "disabled" : ""}`,
                                                disabled: !menuCaps.canInsertCol,
                                                onClick: ()=>runContextAction("ins-col-left"),
                                                children: "Left"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1252,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `cell-menu-action ${!menuCaps.canInsertCol ? "disabled" : ""}`,
                                                disabled: !menuCaps.canInsertCol,
                                                onClick: ()=>runContextAction("ins-col-right"),
                                                children: "Right"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1255,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1251,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1249,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cell-menu-divider"
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1261,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cell-menu-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "cell-menu-label",
                                        children: "Switch in Row"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1264,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cell-menu-actions",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `cell-menu-action ${!menuCaps.canSwitchRowLeft ? "disabled" : ""}`,
                                                disabled: !menuCaps.canSwitchRowLeft,
                                                onClick: ()=>runContextAction("switch-row-left"),
                                                children: "Left"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1266,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `cell-menu-action ${!menuCaps.canSwitchRowRight ? "disabled" : ""}`,
                                                disabled: !menuCaps.canSwitchRowRight,
                                                onClick: ()=>runContextAction("switch-row-right"),
                                                children: "Right"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1269,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1265,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1263,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cell-menu-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "cell-menu-label",
                                        children: "Switch in Col"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1276,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cell-menu-actions",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `cell-menu-action ${!menuCaps.canSwitchColAbove ? "disabled" : ""}`,
                                                disabled: !menuCaps.canSwitchColAbove,
                                                onClick: ()=>runContextAction("switch-col-above"),
                                                children: "Above"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1278,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `cell-menu-action ${!menuCaps.canSwitchColBelow ? "disabled" : ""}`,
                                                disabled: !menuCaps.canSwitchColBelow,
                                                onClick: ()=>runContextAction("switch-col-below"),
                                                children: "Below"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1281,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1277,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1275,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cell-menu-divider"
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1287,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cell-menu-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "cell-menu-label",
                                        children: "Delete"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1290,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cell-menu-actions",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `cell-menu-action danger ${!menuCaps.canDeleteRow ? "disabled" : ""}`,
                                                disabled: !menuCaps.canDeleteRow,
                                                onClick: ()=>runContextAction("del-row"),
                                                children: "Row"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1292,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: `cell-menu-action danger ${!menuCaps.canDeleteCol ? "disabled" : ""}`,
                                                disabled: !menuCaps.canDeleteCol,
                                                onClick: ()=>runContextAction("del-col"),
                                                children: "Column"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                                lineNumber: 1295,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1291,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1289,
                                columnNumber: 13
                            }, this),
                            menuCell && !menuCell.empty ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cell-menu-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "cell-menu-label",
                                        children: "Clear Field"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1302,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cell-menu-actions",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "cell-menu-action danger",
                                            onClick: ()=>runContextAction("clear-cell"),
                                            children: "Clear"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                            lineNumber: 1304,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                        lineNumber: 1303,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                                lineNumber: 1301,
                                columnNumber: 44
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                        lineNumber: 1203,
                        columnNumber: 36
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
                lineNumber: 1001,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/office-config/FileDetailsGrid.tsx",
        lineNumber: 963,
        columnNumber: 10
    }, this);
}
_s(FileDetailsGrid, "6VD6Ffrx5NRDSINSK8GOREyv8KQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUiFeedback"],
        useIsomorphicLayoutEffect
    ];
});
_c = FileDetailsGrid;
var _c;
__turbopack_context__.k.register(_c, "FileDetailsGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/office-config/InvoiceTemplatesView.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InvoiceTemplatesView",
    ()=>InvoiceTemplatesView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/StoreProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/UiFeedbackProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shell$2f$AppShell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/shell/AppShell.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icons.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dag-formula-engine.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$FileDetailsGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/office-config/FileDetailsGrid.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/office-config/header-grid.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$StudioModals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/office-config/StudioModals.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$TemplateDirectory$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/office-config/TemplateDirectory.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$TokenPoolSidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/office-config/TokenPoolSidebar.tsx [app-client] (ecmascript)");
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
function InvoiceTemplatesView({ officeId, tenantId }) {
    _s();
    const { store, mutate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQrewStore"])();
    const { showToast, openModal, closeModal, confirmDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUiFeedback"])();
    const { setStudioMode } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shell$2f$AppShell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppShell"])();
    const [activeTemplate, setActiveTemplate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [sidebarOpen, setSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [selectedCell, setSelectedCell] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [formulaDraft, setFormulaDraft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [draggedRow, setDraggedRow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [draggedPremade, setDraggedPremade] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [dropTargetRowId, setDropTargetRowId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [dropTargetSecId, setDropTargetSecId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const formulaInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isStudio = activeTemplate !== null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InvoiceTemplatesView.useEffect": ()=>{
            setStudioMode(isStudio);
            return ({
                "InvoiceTemplatesView.useEffect": ()=>{
                    setStudioMode(false);
                }
            })["InvoiceTemplatesView.useEffect"];
        }
    }["InvoiceTemplatesView.useEffect"], [
        isStudio,
        setStudioMode
    ]);
    const evaluatedTokens = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "InvoiceTemplatesView.useMemo[evaluatedTokens]": ()=>{
            if (!activeTemplate) return new Map();
            const engine = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAGFormulaEngine"](activeTemplate);
            return engine.evaluateAll();
        }
    }["InvoiceTemplatesView.useMemo[evaluatedTokens]"], [
        activeTemplate
    ]);
    const selectedCellMeta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "InvoiceTemplatesView.useMemo[selectedCellMeta]": ()=>{
            if (!activeTemplate || !selectedCell) {
                return {
                    tokenLabel: "no cell selected",
                    equation: ""
                };
            }
            const sec = (activeTemplate.sections || []).find({
                "InvoiceTemplatesView.useMemo[selectedCellMeta].sec": (s)=>s.id === selectedCell.sectionId
            }["InvoiceTemplatesView.useMemo[selectedCellMeta].sec"]);
            if (selectedCell.type === "row" && sec) {
                const row = (sec.rows || []).find({
                    "InvoiceTemplatesView.useMemo[selectedCellMeta].row": (r)=>r.id === selectedCell.rowId
                }["InvoiceTemplatesView.useMemo[selectedCellMeta].row"]);
                if (row) return {
                    tokenLabel: row.token || "ROW_TOKEN",
                    equation: row.equation || ""
                };
            } else if (selectedCell.type === "charge" && sec) {
                const charge = (sec.charges || []).find({
                    "InvoiceTemplatesView.useMemo[selectedCellMeta].charge": (c)=>c.id === selectedCell.chargeId
                }["InvoiceTemplatesView.useMemo[selectedCellMeta].charge"]);
                if (charge) {
                    return {
                        tokenLabel: charge.token || "CHARGE_TOKEN",
                        equation: charge.equation || ""
                    };
                }
            } else if (selectedCell.type === "subtotal" && sec?.subtotal) {
                return {
                    tokenLabel: sec.subtotal.token || "SECTION_TOTAL",
                    equation: sec.subtotal.equation || ""
                };
            } else if (selectedCell.type === "grandTotal" && activeTemplate.grandTotal) {
                return {
                    tokenLabel: activeTemplate.grandTotal.token || "TOTAL",
                    equation: activeTemplate.grandTotal.equation || ""
                };
            }
            return {
                tokenLabel: "no cell selected",
                equation: ""
            };
        }
    }["InvoiceTemplatesView.useMemo[selectedCellMeta]"], [
        activeTemplate,
        selectedCell
    ]);
    const handleOpenStudio = (tpl)=>{
        const cloned = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(tpl);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ensureHeaderGrid"])(cloned);
        setActiveTemplate(cloned);
        setSelectedCell(null);
        setFormulaDraft("");
    };
    const handleSelectCell = (nextSelected)=>{
        if (!activeTemplate) return;
        setSelectedCell(nextSelected);
        const sec_0 = (activeTemplate.sections || []).find((s_0)=>s_0.id === nextSelected.sectionId);
        let eq = "";
        if (nextSelected.type === "row" && sec_0) {
            eq = (sec_0.rows || []).find((r_0)=>r_0.id === nextSelected.rowId)?.equation || "";
        } else if (nextSelected.type === "charge" && sec_0) {
            eq = (sec_0.charges || []).find((c_0)=>c_0.id === nextSelected.chargeId)?.equation || "";
        } else if (nextSelected.type === "subtotal" && sec_0?.subtotal) {
            eq = sec_0.subtotal.equation || "";
        } else if (nextSelected.type === "grandTotal" && activeTemplate.grandTotal) {
            eq = activeTemplate.grandTotal.equation || "";
        }
        setFormulaDraft(eq);
        window.setTimeout(()=>{
            formulaInputRef.current?.focus();
            formulaInputRef.current?.select();
        }, 0);
    };
    const commitFormula = (newEq)=>{
        if (!activeTemplate || !selectedCell) return null;
        const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
        const sec_1 = (next.sections || []).find((s_1)=>s_1.id === selectedCell.sectionId);
        const engine_0 = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAGFormulaEngine"](next);
        engine_0.buildGraph();
        let targetToken = "";
        if (selectedCell.type === "row" && sec_1) {
            const row_0 = (sec_1.rows || []).find((r_1)=>r_1.id === selectedCell.rowId);
            if (row_0) {
                targetToken = row_0.token;
                const cycle = engine_0.detectCycle(targetToken, newEq);
                if (cycle) return cycle;
                row_0.equation = newEq;
            }
        } else if (selectedCell.type === "charge" && sec_1) {
            const charge_0 = (sec_1.charges || []).find((c_1)=>c_1.id === selectedCell.chargeId);
            if (charge_0) {
                targetToken = charge_0.token;
                const cycle_0 = engine_0.detectCycle(targetToken, newEq);
                if (cycle_0) return cycle_0;
                charge_0.equation = newEq;
            }
        } else if (selectedCell.type === "subtotal" && sec_1?.subtotal) {
            targetToken = sec_1.subtotal.token;
            const cycle_1 = engine_0.detectCycle(targetToken, newEq);
            if (cycle_1) return cycle_1;
            sec_1.subtotal.equation = newEq;
        } else if (selectedCell.type === "grandTotal" && next.grandTotal) {
            targetToken = next.grandTotal.token;
            const cycle_2 = engine_0.detectCycle(targetToken, newEq);
            if (cycle_2) return cycle_2;
            next.grandTotal.equation = newEq;
        }
        setActiveTemplate(next);
        setFormulaDraft(newEq);
        return null;
    };
    const handleSaveTemplate = ()=>{
        if (!activeTemplate) return;
        const toSave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
        if (toSave.id && store.getInvoiceTemplateById(toSave.id)) {
            mutate((s_2)=>s_2.updateInvoiceTemplate(toSave.id, toSave));
            showToast(`Template "${toSave.name}" saved successfully!`, "success");
        } else {
            const created = mutate((s_3)=>s_3.createInvoiceTemplate(officeId, toSave));
            setActiveTemplate((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(created));
            showToast(`Template "${created.name}" created!`, "success");
        }
    };
    const handleOpenAddFieldModal = (targetRow, targetCol)=>{
        if (!activeTemplate) return;
        openModal({
            title: "Add File Details Field",
            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$StudioModals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AddHeaderFieldModalContent"], {
                template: activeTemplate,
                targetRow: targetRow,
                targetCol: targetCol,
                onCancel: closeModal,
                onAdd: (nextTpl, label)=>{
                    setActiveTemplate(nextTpl);
                    closeModal();
                    showToast(`Header field "${label}" added.`, "success");
                }
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                lineNumber: 185,
                columnNumber: 16
            }, this)
        });
    };
    const handleOpenAddSectionModal = (insertBeforeId = null)=>{
        if (!activeTemplate) return;
        openModal({
            title: "Add New Calculation Section",
            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$StudioModals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AddSectionModalContent"], {
                template: activeTemplate,
                insertBeforeId: insertBeforeId,
                onCancel: closeModal,
                onAdd: (nextTpl_0, title)=>{
                    setActiveTemplate(nextTpl_0);
                    closeModal();
                    showToast(`Section "${title}" added.`, "success");
                }
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                lineNumber: 196,
                columnNumber: 16
            }, this)
        });
    };
    const handleOpenAddRowModal = (sectionId, sectionTitle)=>{
        if (!activeTemplate) return;
        openModal({
            title: `Add Deliverable Row to ${sectionTitle}`,
            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$StudioModals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AddRowModalContent"], {
                template: activeTemplate,
                sectionId: sectionId,
                sectionTitle: sectionTitle,
                onCancel: closeModal,
                onAdd: (nextTpl_1, newRow)=>{
                    setActiveTemplate(nextTpl_1);
                    setSelectedCell({
                        type: "row",
                        sectionId,
                        rowId: newRow.id
                    });
                    setFormulaDraft(newRow.equation);
                    closeModal();
                    showToast(`Row "${newRow.name}" [${newRow.token}] added.`, "success");
                }
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                lineNumber: 207,
                columnNumber: 16
            }, this)
        });
    };
    const handleOpenAddChargeModal = (sectionId_0, sectionTitle_0)=>{
        if (!activeTemplate) return;
        openModal({
            title: `Add Section Charge to ${sectionTitle_0}`,
            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$StudioModals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AddChargeModalContent"], {
                template: activeTemplate,
                sectionId: sectionId_0,
                onCancel: closeModal,
                onAdd: (nextTpl_2, chargeName)=>{
                    setActiveTemplate(nextTpl_2);
                    closeModal();
                    showToast(`Charge "${chargeName}" added.`, "success");
                }
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                lineNumber: 224,
                columnNumber: 16
            }, this)
        });
    };
    const handleRenameToken = (sectionId_1, rowId, currentToken)=>{
        if (!activeTemplate) return;
        openModal({
            title: `Rename Token: ${currentToken}`,
            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$StudioModals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RenameTokenModalContent"], {
                currentToken: currentToken,
                onCancel: closeModal,
                onRename: (newToken)=>{
                    if (newToken === currentToken) {
                        closeModal();
                        return null;
                    }
                    const engine_1 = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAGFormulaEngine"](activeTemplate);
                    engine_1.buildGraph();
                    if (engine_1.tokens.has(newToken)) {
                        return `Token "${newToken}" is already defined in this template.`;
                    }
                    const next_0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
                    const escaped = currentToken.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                    const tokenReg = new RegExp(`\\b${escaped}\\b`, "g");
                    const replaceToken = (eq_0)=>eq_0 ? eq_0.replace(tokenReg, newToken) : eq_0;
                    for (const s_4 of next_0.sections || []){
                        for (const r_2 of s_4.rows || []){
                            if (s_4.id === sectionId_1 && r_2.id === rowId) {
                                r_2.token = newToken;
                            } else if (r_2.equation) {
                                r_2.equation = replaceToken(r_2.equation) || r_2.equation;
                            }
                        }
                        for (const c_2 of s_4.charges || []){
                            if (c_2.equation) {
                                c_2.equation = replaceToken(c_2.equation) || c_2.equation;
                            }
                        }
                        if (s_4.subtotal?.equation) {
                            s_4.subtotal.equation = replaceToken(s_4.subtotal.equation) || s_4.subtotal.equation;
                        }
                    }
                    if (next_0.grandTotal?.equation) {
                        next_0.grandTotal.equation = replaceToken(next_0.grandTotal.equation) || next_0.grandTotal.equation;
                    }
                    setActiveTemplate(next_0);
                    closeModal();
                    showToast(`Renamed token ${currentToken} -> ${newToken}.`, "info");
                    return null;
                }
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                lineNumber: 235,
                columnNumber: 16
            }, this)
        });
    };
    const handleOpenFormulaModal = (target, tokenLabel, currentEquation)=>{
        setSelectedCell(target);
        setFormulaDraft(currentEquation);
        openModal({
            title: `Edit Value / Formula`,
            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$StudioModals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditFormulaModalContent"], {
                tokenLabel: tokenLabel,
                initialEquation: currentEquation,
                onCancel: closeModal,
                onSave: (eq_1)=>{
                    if (!activeTemplate) return null;
                    const next_1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
                    const sec_2 = (next_1.sections || []).find((s_5)=>s_5.id === target.sectionId);
                    const engine_2 = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAGFormulaEngine"](next_1);
                    engine_2.buildGraph();
                    let checkToken = tokenLabel;
                    if (target.type === "row" && sec_2) {
                        const row_1 = (sec_2.rows || []).find((r_3)=>r_3.id === target.rowId);
                        if (row_1) {
                            checkToken = row_1.token;
                            const cycle_3 = engine_2.detectCycle(checkToken, eq_1);
                            if (cycle_3) return cycle_3;
                            row_1.equation = eq_1;
                        }
                    } else if (target.type === "charge" && sec_2) {
                        const charge_1 = (sec_2.charges || []).find((c_3)=>c_3.id === target.chargeId);
                        if (charge_1) {
                            checkToken = charge_1.token;
                            const cycle_4 = engine_2.detectCycle(checkToken, eq_1);
                            if (cycle_4) return cycle_4;
                            charge_1.equation = eq_1;
                        }
                    } else if (target.type === "subtotal" && sec_2?.subtotal) {
                        checkToken = sec_2.subtotal.token;
                        const cycle_5 = engine_2.detectCycle(checkToken, eq_1);
                        if (cycle_5) return cycle_5;
                        sec_2.subtotal.equation = eq_1;
                    } else if (target.type === "grandTotal" && next_1.grandTotal) {
                        checkToken = next_1.grandTotal.token;
                        const cycle_6 = engine_2.detectCycle(checkToken, eq_1);
                        if (cycle_6) return cycle_6;
                        next_1.grandTotal.equation = eq_1;
                    }
                    setActiveTemplate(next_1);
                    setFormulaDraft(eq_1);
                    closeModal();
                    return null;
                }
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                lineNumber: 281,
                columnNumber: 16
            }, this)
        });
    };
    const insertPremadeItemIntoSection = (item, targetSectionId)=>{
        if (!activeTemplate) return;
        const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertPremadeDeliverableIntoSection"])(activeTemplate, item, targetSectionId);
        if (!result) return;
        setActiveTemplate(result.template);
        showToast(`Added premade row "${item.name}" to ${result.sectionTitle}!`, "success");
    };
    const moveRowAcrossSections = (targetSectionId_0, targetRowId)=>{
        if (!activeTemplate || !draggedRow || draggedRow.rowId === targetRowId) return;
        const next_2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
        const srcSec = (next_2.sections || []).find((s_6)=>s_6.id === draggedRow.sectionId);
        const tgtSec = (next_2.sections || []).find((s_7)=>s_7.id === targetSectionId_0);
        if (!srcSec || !tgtSec) return;
        const srcIdx = (srcSec.rows || []).findIndex((r_4)=>r_4.id === draggedRow.rowId);
        if (srcIdx === -1) return;
        const [moved] = srcSec.rows.splice(srcIdx, 1);
        const tgtIdx = (tgtSec.rows || []).findIndex((r_5)=>r_5.id === targetRowId);
        if (tgtIdx === -1) tgtSec.rows.push(moved);
        else tgtSec.rows.splice(tgtIdx, 0, moved);
        if (srcSec.subtotal?.equation?.startsWith("=")) {
            srcSec.subtotal.equation = srcSec.rows.length > 0 ? `= ${srcSec.rows.map((r_6)=>r_6.token).join(" + ")}` : "= 0";
        }
        if (tgtSec !== srcSec && tgtSec.subtotal?.equation?.startsWith("=")) {
            tgtSec.subtotal.equation = tgtSec.rows.length > 0 ? `= ${tgtSec.rows.map((r_7)=>r_7.token).join(" + ")}` : "= 0";
        }
        setActiveTemplate(next_2);
    };
    const handleInsertPoolToken = (token)=>{
        if (!selectedCell) {
            showToast(`Select a cell to apply token "${token}" to its formula.`, "info");
            return;
        }
        const nextEq = formulaDraft.trim() ? `${formulaDraft.trim()} + ${token}` : `= ${token}`;
        const cycleErr = commitFormula(nextEq);
        if (cycleErr) {
            showToast(cycleErr, "danger");
            return;
        }
        showToast(`Inserted token "${token}" into formula.`, "info");
    };
    if (!activeTemplate) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$TemplateDirectory$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TemplateDirectory"], {
            officeId: officeId,
            tenantId: tenantId,
            onOpenStudio: handleOpenStudio
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
            lineNumber: 362,
            columnNumber: 12
        }, this);
    }
    const grandTotalToken = activeTemplate.grandTotal?.token || "GRAND_TOTAL";
    const grandTotalVal = evaluatedTokens.get(grandTotalToken.toUpperCase())?.value || 0;
    let globalRowIndex = 1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "studio-shell designer-shell",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "studio-header",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "studio-header-left",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "designer-back-arrow",
                                id: "btn-studio-back",
                                title: "Back to Invoice Templates",
                                "aria-label": "Back to Invoice Templates",
                                onClick: ()=>{
                                    setActiveTemplate(null);
                                    setSelectedCell(null);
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
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            x1: "19",
                                            y1: "12",
                                            x2: "5",
                                            y2: "12"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                            lineNumber: 376,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                            points: "12 19 5 12 12 5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                            lineNumber: 377,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                    lineNumber: 375,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                lineNumber: 371,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                className: "designer-title-input",
                                id: "designer-title-input",
                                value: activeTemplate.name,
                                placeholder: "Template Name",
                                title: "Click to edit template name",
                                onChange: (e)=>{
                                    const val = e.target.value;
                                    setActiveTemplate((prev)=>prev ? {
                                            ...prev,
                                            name: val
                                        } : prev);
                                },
                                onBlur: (e_0)=>{
                                    const trimmed = e_0.target.value.trim() || "Untitled Template";
                                    setActiveTemplate((prev_0)=>prev_0 ? {
                                            ...prev_0,
                                            name: trimmed
                                        } : prev_0);
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                lineNumber: 381,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                        lineNumber: 370,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "studio-header-right",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `btn btn-secondary btn-sm ${sidebarOpen ? "active" : ""}`,
                                id: "btn-toggle-sidebar",
                                title: sidebarOpen ? "Hide Token Pool Sidebar" : "Show Token Pool Sidebar",
                                "aria-label": "Toggle Token Pool Sidebar",
                                onClick: ()=>setSidebarOpen((prev_1)=>!prev_1),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sidebar-toggle-icon",
                                        children: "#"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                        lineNumber: 398,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sidebar-toggle-label",
                                        children: sidebarOpen ? "Hide Tokens" : "Show Tokens"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                        lineNumber: 399,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                lineNumber: 397,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn btn-secondary btn-sm",
                                id: "btn-preview-template",
                                onClick: ()=>openModal({
                                        title: `Generated Invoice: ${activeTemplate.name} (${activeTemplate.code})`,
                                        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$StudioModals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PreviewTemplateModalContent"], {
                                            template: activeTemplate,
                                            onClose: closeModal
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                            lineNumber: 406,
                                            columnNumber: 20
                                        }, this)
                                    }),
                                children: "Preview"
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                lineNumber: 404,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn btn-primary btn-sm",
                                id: "btn-save-template",
                                onClick: handleSaveTemplate,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                                        name: "check",
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                        lineNumber: 412,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Save"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                        lineNumber: 413,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                lineNumber: 411,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                        lineNumber: 396,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                lineNumber: 369,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "studio-body",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "studio-main-section designer-main-canvas",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$FileDetailsGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FileDetailsGrid"], {
                                template: activeTemplate,
                                onChangeTemplate: setActiveTemplate,
                                onOpenAddFieldModal: handleOpenAddFieldModal
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                lineNumber: 421,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "formula-bar-container",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "formula-bar",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "formula-prefix",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "formula-fx-symbol",
                                                    children: "fx"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                    lineNumber: 427,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: `formula-target-token ${selectedCellMeta.tokenLabel !== "no cell selected" ? "active-token" : ""}`,
                                                    id: "designer-active-token-badge",
                                                    children: selectedCellMeta.tokenLabel
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                    lineNumber: 428,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                            lineNumber: 426,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            ref: formulaInputRef,
                                            type: "text",
                                            className: "formula-input",
                                            id: "designer-formula-input",
                                            value: formulaDraft,
                                            onChange: (e_1)=>setFormulaDraft(e_1.target.value),
                                            onKeyDown: (e_2)=>{
                                                if (e_2.key === "Enter") {
                                                    e_2.preventDefault();
                                                    const err = commitFormula(formulaDraft.trim() || "0");
                                                    if (err) showToast(err, "danger");
                                                } else if (e_2.key === "Escape") {
                                                    setSelectedCell(null);
                                                    setFormulaDraft("");
                                                }
                                            },
                                            onBlur: ()=>{
                                                if (!selectedCell) return;
                                                const clean = formulaDraft.trim();
                                                if (clean !== (selectedCellMeta.equation || "")) {
                                                    const err_0 = commitFormula(clean || "0");
                                                    if (err_0) showToast(err_0, "danger");
                                                }
                                            },
                                            placeholder: selectedCell ? "Enter number or = FORMULA..." : "",
                                            spellCheck: false,
                                            autoComplete: "off"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                            lineNumber: 432,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                    lineNumber: 425,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                lineNumber: 424,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "designer-table-wrap",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                    className: "sheet-table-integrated",
                                    id: "designer-main-table",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "col-token"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                        lineNumber: 457,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "col-sl",
                                                        style: {
                                                            width: 44
                                                        },
                                                        children: "SL"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                        lineNumber: 458,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "col-item",
                                                        style: {
                                                            width: "58%"
                                                        },
                                                        children: "Item Name / Deliverable (text displayed in PDF)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                        lineNumber: 463,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "col-type",
                                                        style: {
                                                            width: 110
                                                        },
                                                        children: "Type"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                        lineNumber: 468,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "col-value",
                                                        style: {
                                                            width: 140
                                                        },
                                                        children: activeTemplate.currency || "USD"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                        lineNumber: 473,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                        className: "col-actions",
                                                        style: {
                                                            width: 44
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                        lineNumber: 478,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                lineNumber: 456,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                            lineNumber: 455,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                            children: [
                                                (activeTemplate.sections || []).map((sec_3, secIdx)=>{
                                                    const color = sec_3.color || (secIdx === 0 ? "green" : secIdx === 1 ? "blue" : "orange");
                                                    const subTotalToken = sec_3.subtotal?.token || `SEC${secIdx + 1}_TOTAL`;
                                                    const subTotalVal = evaluatedTokens.get(subTotalToken.toUpperCase())?.value || 0;
                                                    const isSubtotalSelected = selectedCell?.type === "subtotal" && selectedCell.sectionId === sec_3.id;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                className: "section-divider-row",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "col-token"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                        lineNumber: 492,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "col-divider-cell",
                                                                        colSpan: 5,
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            className: "btn-add-section-here",
                                                                            onClick: ()=>handleOpenAddSectionModal(sec_3.id),
                                                                            children: "+ Add section here"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 494,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                        lineNumber: 493,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                lineNumber: 491,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                className: "section-row-header",
                                                                "data-sectionid": sec_3.id,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "col-token"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                        lineNumber: 502,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "col-section-title",
                                                                        colSpan: 5,
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "section-rail-bar",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "section-rail-left",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: `section-color-strip strip-${color}`
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                            lineNumber: 506,
                                                                                            columnNumber: 31
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                            type: "text",
                                                                                            className: `section-title-input title-${color}`,
                                                                                            value: sec_3.title,
                                                                                            title: "Click to rename section",
                                                                                            onChange: (e_3)=>{
                                                                                                const nextTitle = e_3.target.value;
                                                                                                const next_3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
                                                                                                const found = next_3.sections.find((s_8)=>s_8.id === sec_3.id);
                                                                                                if (found) found.title = nextTitle;
                                                                                                setActiveTemplate(next_3);
                                                                                            },
                                                                                            onBlur: (e_4)=>{
                                                                                                const nextTitle_0 = e_4.target.value.trim().toUpperCase() || "SECTION";
                                                                                                const next_4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
                                                                                                const found_0 = next_4.sections.find((s_9)=>s_9.id === sec_3.id);
                                                                                                if (found_0) found_0.title = nextTitle_0;
                                                                                                setActiveTemplate(next_4);
                                                                                            }
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                            lineNumber: 507,
                                                                                            columnNumber: 31
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                    lineNumber: 505,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "section-rail-actions",
                                                                                    children: activeTemplate.sections.length > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                        type: "button",
                                                                                        className: "icon-btn btn-delete-section",
                                                                                        title: "Delete Section",
                                                                                        "aria-label": `Delete ${sec_3.title}`,
                                                                                        style: {
                                                                                            color: "var(--color-danger)",
                                                                                            padding: 2,
                                                                                            opacity: 0.7
                                                                                        },
                                                                                        onClick: ()=>{
                                                                                            confirmDialog({
                                                                                                title: "Delete Section",
                                                                                                message: `Delete "${sec_3.title}" and its deliverables?`,
                                                                                                confirmText: "Delete Section",
                                                                                                confirmClass: "btn-danger",
                                                                                                onConfirm: ()=>{
                                                                                                    const next_5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
                                                                                                    const deletedSubToken = sec_3.subtotal?.token;
                                                                                                    next_5.sections = next_5.sections.filter((s_10)=>s_10.id !== sec_3.id);
                                                                                                    if (deletedSubToken && next_5.grandTotal?.equation) {
                                                                                                        const eq_2 = next_5.grandTotal.equation.trim();
                                                                                                        if (eq_2.startsWith("=")) {
                                                                                                            const terms = eq_2.slice(1).split("+").map((p)=>p.trim()).filter(Boolean);
                                                                                                            if (terms.length > 0 && terms.every((t_0)=>/^[A-Z0-9_]+$/i.test(t_0))) {
                                                                                                                const remaining = terms.filter((t)=>t.toUpperCase() !== deletedSubToken.toUpperCase());
                                                                                                                next_5.grandTotal.equation = remaining.length > 0 ? `= ${remaining.join(" + ")}` : "= 0";
                                                                                                            }
                                                                                                        }
                                                                                                    }
                                                                                                    setActiveTemplate(next_5);
                                                                                                }
                                                                                            });
                                                                                        },
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                                                                                            name: "trash",
                                                                                            size: 14
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                            lineNumber: 551,
                                                                                            columnNumber: 35
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                        lineNumber: 523,
                                                                                        columnNumber: 69
                                                                                    }, this) : null
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                    lineNumber: 522,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 504,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                        lineNumber: 503,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                lineNumber: 501,
                                                                columnNumber: 23
                                                            }, this),
                                                            (sec_3.rows || []).map((row_2)=>{
                                                                const val_0 = evaluatedTokens.get(row_2.token.toUpperCase())?.value || 0;
                                                                const isSelected = selectedCell?.type === "row" && selectedCell.rowId === row_2.id;
                                                                const sl = row_2.sl || globalRowIndex++;
                                                                const isEditable = row_2.editable === "EDITABLE" || row_2.editable === "editable";
                                                                const isBeingDragged = draggedRow?.rowId === row_2.id;
                                                                const isRowDragOver = dropTargetRowId === row_2.id;
                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                    className: `designer-row sheet-row ${isSelected ? "row-selected" : ""} ${isRowDragOver ? "row-drag-over" : ""}`.trim(),
                                                                    style: isBeingDragged ? {
                                                                        opacity: 0.5
                                                                    } : undefined,
                                                                    onDragOver: (e_5)=>{
                                                                        e_5.preventDefault();
                                                                        if (dropTargetRowId !== row_2.id) setDropTargetRowId(row_2.id);
                                                                    },
                                                                    onDragLeave: ()=>{
                                                                        if (dropTargetRowId === row_2.id) setDropTargetRowId(null);
                                                                    },
                                                                    onDrop: (e_6)=>{
                                                                        e_6.preventDefault();
                                                                        setDropTargetRowId(null);
                                                                        if (draggedPremade) {
                                                                            insertPremadeItemIntoSection(draggedPremade, sec_3.id);
                                                                            setDraggedPremade(null);
                                                                            return;
                                                                        }
                                                                        moveRowAcrossSections(sec_3.id, row_2.id);
                                                                        setDraggedRow(null);
                                                                    },
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "col-token",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                type: "button",
                                                                                className: "badge-token badge-row btn-rename-token",
                                                                                title: "Click to rename token variable",
                                                                                style: {
                                                                                    border: "none",
                                                                                    cursor: "pointer"
                                                                                },
                                                                                onClick: ()=>handleRenameToken(sec_3.id, row_2.id, row_2.token),
                                                                                children: row_2.token
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                lineNumber: 585,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 584,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "col-sl",
                                                                            children: sl
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 593,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "col-item",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "item-name-wrap",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "row-drag-handle",
                                                                                        draggable: true,
                                                                                        title: "Drag to reorder row",
                                                                                        onDragStart: (e_7)=>{
                                                                                            setDraggedRow({
                                                                                                rowId: row_2.id,
                                                                                                sectionId: sec_3.id
                                                                                            });
                                                                                            e_7.dataTransfer.setData("text/plain", row_2.id);
                                                                                        },
                                                                                        onDragEnd: ()=>{
                                                                                            setDraggedRow(null);
                                                                                            setDropTargetRowId(null);
                                                                                        },
                                                                                        children: "⋮⋮"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                        lineNumber: 597,
                                                                                        columnNumber: 33
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                        type: "text",
                                                                                        className: "row-name-input",
                                                                                        value: row_2.name,
                                                                                        placeholder: "Item / deliverable description",
                                                                                        onFocus: (e_8)=>{
                                                                                            const v = e_8.target.value.trim();
                                                                                            if (v === "—" || v === "-" || v === "–") {
                                                                                                const next_6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
                                                                                                const targetSec = next_6.sections.find((s_11)=>s_11.id === sec_3.id);
                                                                                                const targetRow_0 = targetSec?.rows.find((r_8)=>r_8.id === row_2.id);
                                                                                                if (targetRow_0) targetRow_0.name = "";
                                                                                                setActiveTemplate(next_6);
                                                                                            }
                                                                                        },
                                                                                        onChange: (e_9)=>{
                                                                                            const next_7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
                                                                                            const targetSec_0 = next_7.sections.find((s_12)=>s_12.id === sec_3.id);
                                                                                            const targetRow_1 = targetSec_0?.rows.find((r_9)=>r_9.id === row_2.id);
                                                                                            if (targetRow_1) targetRow_1.name = e_9.target.value;
                                                                                            setActiveTemplate(next_7);
                                                                                        },
                                                                                        onBlur: (e_10)=>{
                                                                                            const clean_0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCleanFieldValue"])(e_10.target.value.trim());
                                                                                            const next_8 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
                                                                                            const targetSec_1 = next_8.sections.find((s_13)=>s_13.id === sec_3.id);
                                                                                            const targetRow_2 = targetSec_1?.rows.find((r_10)=>r_10.id === row_2.id);
                                                                                            if (targetRow_2) targetRow_2.name = clean_0;
                                                                                            setActiveTemplate(next_8);
                                                                                        }
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                        lineNumber: 609,
                                                                                        columnNumber: 33
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                lineNumber: 596,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 595,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "col-type",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                type: "button",
                                                                                className: `btn-type-toggle ${isEditable ? "type-editable" : "type-fixed"}`,
                                                                                title: "Click to toggle: Editable by billing clerk vs Fixed formula",
                                                                                onClick: (e_11)=>{
                                                                                    e_11.stopPropagation();
                                                                                    const next_9 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
                                                                                    const targetSec_2 = next_9.sections.find((s_14)=>s_14.id === sec_3.id);
                                                                                    const targetRow_3 = targetSec_2?.rows.find((r_11)=>r_11.id === row_2.id);
                                                                                    if (!targetRow_3) return;
                                                                                    const nextEditable = !isEditable;
                                                                                    targetRow_3.editable = nextEditable ? "EDITABLE" : "FIXED";
                                                                                    setActiveTemplate(next_9);
                                                                                    showToast(`Row "${targetRow_3.name}" set to ${nextEditable ? "Editable" : "Not Editable"}.`, "info");
                                                                                },
                                                                                children: isEditable ? "EDITABLE" : "NOT EDITABLE"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                lineNumber: 636,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 635,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: `col-value cell-selectable ${isSelected ? "cell-selected" : ""}`,
                                                                            onClick: ()=>handleSelectCell({
                                                                                    type: "row",
                                                                                    sectionId: sec_3.id,
                                                                                    rowId: row_2.id
                                                                                }),
                                                                            onDoubleClick: ()=>handleOpenFormulaModal({
                                                                                    type: "row",
                                                                                    sectionId: sec_3.id,
                                                                                    rowId: row_2.id
                                                                                }, row_2.token, row_2.equation || "0"),
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "val-cell-content",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "cell-val-text",
                                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(val_0)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                    lineNumber: 661,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                lineNumber: 660,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 651,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "col-actions",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                type: "button",
                                                                                className: "row-delete-btn",
                                                                                title: "Delete row",
                                                                                "aria-label": `Delete row ${row_2.name}`,
                                                                                onClick: (e_12)=>{
                                                                                    e_12.stopPropagation();
                                                                                    const next_10 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
                                                                                    const targetSec_3 = next_10.sections.find((s_15)=>s_15.id === sec_3.id);
                                                                                    if (targetSec_3) {
                                                                                        targetSec_3.rows = (targetSec_3.rows || []).filter((r_12)=>r_12.id !== row_2.id);
                                                                                        if (targetSec_3.subtotal) {
                                                                                            targetSec_3.subtotal.equation = targetSec_3.rows.length > 0 ? `= ${targetSec_3.rows.map((r_13)=>r_13.token).join(" + ")}` : "= 0";
                                                                                        }
                                                                                    }
                                                                                    setActiveTemplate(next_10);
                                                                                },
                                                                                children: "×"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                lineNumber: 666,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 665,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, row_2.id, true, {
                                                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                    lineNumber: 566,
                                                                    columnNumber: 28
                                                                }, this);
                                                            }),
                                                            (sec_3.charges || []).map((charge_2)=>{
                                                                const val_1 = evaluatedTokens.get(charge_2.token.toUpperCase())?.value || 0;
                                                                const isSelected_0 = selectedCell?.type === "charge" && selectedCell.chargeId === charge_2.id;
                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                    className: `section-charge-row ${isSelected_0 ? "row-selected" : ""}`,
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "col-token",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "badge-token badge-local",
                                                                                children: charge_2.token
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                lineNumber: 690,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 689,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "col-sl"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 692,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "col-item",
                                                                            style: {
                                                                                textAlign: "right",
                                                                                paddingRight: 24,
                                                                                fontStyle: "italic",
                                                                                color: "var(--color-text-muted)"
                                                                            },
                                                                            children: charge_2.name
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 693,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "col-type",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "btn-type-toggle type-fixed",
                                                                                style: {
                                                                                    cursor: "default"
                                                                                },
                                                                                children: "NOT EDITABLE"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                lineNumber: 702,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 701,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: `col-value cell-selectable ${isSelected_0 ? "cell-selected" : ""}`,
                                                                            onClick: ()=>handleSelectCell({
                                                                                    type: "charge",
                                                                                    sectionId: sec_3.id,
                                                                                    chargeId: charge_2.id
                                                                                }),
                                                                            onDoubleClick: ()=>handleOpenFormulaModal({
                                                                                    type: "charge",
                                                                                    sectionId: sec_3.id,
                                                                                    chargeId: charge_2.id
                                                                                }, charge_2.token, charge_2.equation || "0"),
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "val-cell-content",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    children: val_1 > 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(val_1) : "—"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                    lineNumber: 718,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                lineNumber: 717,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 708,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "col-actions",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                type: "button",
                                                                                className: "charge-delete-btn",
                                                                                title: "Delete charge",
                                                                                "aria-label": `Delete charge ${charge_2.name}`,
                                                                                onClick: (e_13)=>{
                                                                                    e_13.stopPropagation();
                                                                                    const next_11 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(activeTemplate);
                                                                                    const targetSec_4 = next_11.sections.find((s_16)=>s_16.id === sec_3.id);
                                                                                    if (targetSec_4) {
                                                                                        targetSec_4.charges = (targetSec_4.charges || []).filter((c_4)=>c_4.id !== charge_2.id);
                                                                                    }
                                                                                    setActiveTemplate(next_11);
                                                                                },
                                                                                children: "×"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                lineNumber: 722,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 721,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, charge_2.id, true, {
                                                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                    lineNumber: 688,
                                                                    columnNumber: 28
                                                                }, this);
                                                            }),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                className: `section-actions-row section-drop-target ${dropTargetSecId === sec_3.id ? "drop-target-active" : ""}`.trim(),
                                                                onDragOver: (e_14)=>{
                                                                    if (!draggedPremade) return;
                                                                    e_14.preventDefault();
                                                                    if (dropTargetSecId !== sec_3.id) setDropTargetSecId(sec_3.id);
                                                                },
                                                                onDragLeave: ()=>{
                                                                    if (dropTargetSecId === sec_3.id) setDropTargetSecId(null);
                                                                },
                                                                onDrop: (e_15)=>{
                                                                    e_15.preventDefault();
                                                                    setDropTargetSecId(null);
                                                                    if (draggedPremade) {
                                                                        insertPremadeItemIntoSection(draggedPremade, sec_3.id);
                                                                        setDraggedPremade(null);
                                                                    }
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "col-token"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                        lineNumber: 752,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "col-add-row-cell",
                                                                        colSpan: 2,
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            className: "btn-action-add btn-add-row-trigger",
                                                                            onClick: ()=>handleOpenAddRowModal(sec_3.id, sec_3.title),
                                                                            children: "+ Add row"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 754,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                        lineNumber: 753,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "col-add-charge-cell",
                                                                        colSpan: 3,
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            className: "btn-action-add btn-add-charge-trigger",
                                                                            onClick: ()=>handleOpenAddChargeModal(sec_3.id, sec_3.title),
                                                                            children: "+ Add section charge"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 759,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                        lineNumber: 758,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                lineNumber: 738,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                className: `subtotal-row ${isSubtotalSelected ? "row-selected" : ""}`,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "col-token",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "badge-token badge-local",
                                                                            children: subTotalToken
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 768,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                        lineNumber: 767,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "col-subtotal-label",
                                                                        colSpan: 3,
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                            children: "∗ Section Total"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 771,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                        lineNumber: 770,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: `col-value cell-selectable ${isSubtotalSelected ? "cell-selected" : ""}`,
                                                                        onClick: ()=>handleSelectCell({
                                                                                type: "subtotal",
                                                                                sectionId: sec_3.id
                                                                            }),
                                                                        onDoubleClick: ()=>handleOpenFormulaModal({
                                                                                type: "subtotal",
                                                                                sectionId: sec_3.id
                                                                            }, subTotalToken, sec_3.subtotal?.equation || "0"),
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "val-cell-content",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(subTotalVal)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                                lineNumber: 781,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                            lineNumber: 780,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                        lineNumber: 773,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "col-actions"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                        lineNumber: 784,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                lineNumber: 766,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, sec_3.id, true, {
                                                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                        lineNumber: 489,
                                                        columnNumber: 24
                                                    }, this);
                                                }),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    className: "section-divider-row",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "col-token"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                            lineNumber: 791,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "col-divider-cell",
                                                            colSpan: 5,
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                className: "btn-add-section-here",
                                                                id: "btn-add-section-bottom",
                                                                onClick: ()=>handleOpenAddSectionModal(null),
                                                                children: "+ Add section here"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                lineNumber: 793,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                            lineNumber: 792,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                    lineNumber: 790,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    className: `grandtotal-row ${selectedCell?.type === "grandTotal" ? "row-selected" : ""}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "col-token",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "badge-token badge-global",
                                                                children: grandTotalToken
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                lineNumber: 802,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                            lineNumber: 801,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "col-sl"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                            lineNumber: 804,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "col-item",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                children: "TOTAL"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                lineNumber: 806,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                            lineNumber: 805,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "col-type"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                            lineNumber: 808,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: `col-value cell-selectable ${selectedCell?.type === "grandTotal" ? "cell-selected" : ""}`,
                                                            style: {
                                                                fontSize: "1.05rem"
                                                            },
                                                            onClick: ()=>handleSelectCell({
                                                                    type: "grandTotal"
                                                                }),
                                                            onDoubleClick: ()=>handleOpenFormulaModal({
                                                                    type: "grandTotal"
                                                                }, grandTotalToken, activeTemplate.grandTotal?.equation || "0"),
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "val-cell-content",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(grandTotalVal)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                    lineNumber: 817,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                                lineNumber: 816,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                            lineNumber: 809,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "col-actions"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                            lineNumber: 820,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                                    lineNumber: 800,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                            lineNumber: 483,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                    lineNumber: 454,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                                lineNumber: 453,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                        lineNumber: 420,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$TokenPoolSidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TokenPoolSidebar"], {
                        officeId: officeId,
                        tenantId: tenantId,
                        template: activeTemplate,
                        evaluatedTokens: evaluatedTokens,
                        sidebarOpen: sidebarOpen,
                        onCloseSidebar: ()=>setSidebarOpen(false),
                        onInsertToken: handleInsertPoolToken,
                        onChangeTemplate: setActiveTemplate,
                        onDragPremadeStart: setDraggedPremade
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                        lineNumber: 827,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
                lineNumber: 419,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/office-config/InvoiceTemplatesView.tsx",
        lineNumber: 367,
        columnNumber: 10
    }, this);
}
_s(InvoiceTemplatesView, "Zx53dxla6w3KFRUDQT9SXohTOK0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQrewStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUiFeedback"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$shell$2f$AppShell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppShell"]
    ];
});
_c = InvoiceTemplatesView;
var _c;
__turbopack_context__.k.register(_c, "InvoiceTemplatesView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/office-config/StudioModals.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AddChargeModalContent",
    ()=>AddChargeModalContent,
    "AddConstantModalContent",
    ()=>AddConstantModalContent,
    "AddHeaderFieldModalContent",
    ()=>AddHeaderFieldModalContent,
    "AddRowModalContent",
    ()=>AddRowModalContent,
    "AddSectionModalContent",
    ()=>AddSectionModalContent,
    "CreateTemplateModalContent",
    ()=>CreateTemplateModalContent,
    "EditFormulaModalContent",
    ()=>EditFormulaModalContent,
    "PrepopulateFileModalContent",
    ()=>PrepopulateFileModalContent,
    "PreviewTemplateModalContent",
    ()=>PreviewTemplateModalContent,
    "RenameTokenModalContent",
    ()=>RenameTokenModalContent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dag-formula-engine.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/office-config/header-grid.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature(), _s7 = __turbopack_context__.k.signature(), _s8 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const CURRENCY_SYMBOLS = {
    USD: "$",
    BDT: "৳",
    EUR: "€",
    GBP: "£",
    SGD: "S$",
    AED: "AED"
};
function CreateTemplateModalContent(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(61);
    if ($[0] !== "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9") {
        for(let $i = 0; $i < 61; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9";
    }
    const { defaultName, defaultCode, onCancel, onCreate } = t0;
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultName);
    const [type, setType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("custom");
    const [code, setCode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultCode);
    const [currency, setCurrency] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("USD");
    const [description, setDescription] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    let t1;
    if ($[1] !== code || $[2] !== currency || $[3] !== defaultCode || $[4] !== defaultName || $[5] !== description || $[6] !== name || $[7] !== onCreate || $[8] !== type) {
        t1 = ({
            "CreateTemplateModalContent[handleSubmit]": (e)=>{
                e.preventDefault();
                const resolvedName = name.trim() || defaultName;
                const resolvedCode = code.trim() || defaultCode;
                const currencySymbol = CURRENCY_SYMBOLS[currency] || "$";
                const headerFields = [
                    {
                        key: "NAME",
                        label: "Name",
                        value: `${resolvedName} Operation`
                    },
                    {
                        key: "STATUS",
                        label: "Status",
                        value: "Active"
                    },
                    {
                        key: "CLIENTID",
                        label: "Client",
                        value: ""
                    },
                    {
                        key: "TERMINAL",
                        label: "Terminal",
                        value: ""
                    },
                    {
                        key: "VOYAGE_NO",
                        label: "Voyage No",
                        value: ""
                    },
                    {
                        key: "PORT",
                        label: "Port",
                        value: ""
                    },
                    {
                        key: "ARRIVAL",
                        label: "Arrival",
                        value: ""
                    },
                    {
                        key: "NRT",
                        label: "NRT",
                        value: ""
                    },
                    {
                        key: "BERTHING",
                        label: "Berthing",
                        value: ""
                    },
                    {
                        key: "GRT",
                        label: "GRT",
                        value: ""
                    },
                    {
                        key: "DEPARTURE",
                        label: "Departure",
                        value: ""
                    },
                    {
                        key: "NAME_OF_VESSEL",
                        label: "Name Of Vessel",
                        value: ""
                    }
                ];
                const sections = [
                    {
                        id: "sec_1",
                        title: "Section 1: Service Operations",
                        color: "green",
                        rows: [
                            {
                                id: `r1_${Date.now().toString(36)}`,
                                token: "SERVICE_BASE",
                                name: "Base Operational Service",
                                equation: "1000",
                                sl: 1,
                                editable: "NOT EDITABLE"
                            }
                        ],
                        charges: [],
                        subtotal: {
                            token: "SEC1_TOTAL",
                            label: "Section Total",
                            equation: "= SERVICE_BASE"
                        }
                    }
                ];
                onCreate({
                    name: resolvedName,
                    type,
                    tag: type.toUpperCase(),
                    code: resolvedCode,
                    description: description.trim() || "Custom invoice template",
                    status: "Active",
                    currency,
                    currencySymbol,
                    headerFields,
                    globalConstants: {
                        DOLLAR_RATE: 121,
                        PORT_DUES_PER_GRT: 0.31,
                        SOURCE_TAX_RATE: 0.08
                    },
                    localConstants: {},
                    sections,
                    grandTotal: {
                        token: "GRAND_TOTAL",
                        label: "TOTAL",
                        equation: "= SEC1_TOTAL"
                    }
                });
            }
        })["CreateTemplateModalContent[handleSubmit]"];
        $[1] = code;
        $[2] = currency;
        $[3] = defaultCode;
        $[4] = defaultName;
        $[5] = description;
        $[6] = name;
        $[7] = onCreate;
        $[8] = type;
        $[9] = t1;
    } else {
        t1 = $[9];
    }
    const handleSubmit = t1;
    let t2;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "new-tpl-name",
            children: [
                "Template Name ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    style: {
                        color: "var(--color-danger)"
                    },
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 157,
                    columnNumber: 77
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 157,
            columnNumber: 10
        }, this);
        $[10] = t2;
    } else {
        t2 = $[10];
    }
    let t3;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = ({
            "CreateTemplateModalContent[<input>.onChange]": (e_0)=>setName(e_0.target.value)
        })["CreateTemplateModalContent[<input>.onChange]"];
        $[11] = t3;
    } else {
        t3 = $[11];
    }
    let t4;
    if ($[12] !== name) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    id: "new-tpl-name",
                    className: "form-input",
                    value: name,
                    onChange: t3,
                    placeholder: "e.g. Chittagong Port PDA",
                    required: true,
                    autoFocus: true
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 175,
                    columnNumber: 42
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 175,
            columnNumber: 10
        }, this);
        $[12] = name;
        $[13] = t4;
    } else {
        t4 = $[13];
    }
    let t5;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = {
            display: "flex",
            gap: 12,
            marginTop: 14,
            flexWrap: "wrap"
        };
        $[14] = t5;
    } else {
        t5 = $[14];
    }
    let t6;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = {
            flex: 1,
            minWidth: 140
        };
        $[15] = t6;
    } else {
        t6 = $[15];
    }
    let t7;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "new-tpl-type",
            children: [
                "Type ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    style: {
                        color: "var(--color-danger)"
                    },
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 205,
                    columnNumber: 68
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 205,
            columnNumber: 10
        }, this);
        $[16] = t7;
    } else {
        t7 = $[16];
    }
    let t10;
    let t8;
    let t9;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = ({
            "CreateTemplateModalContent[<select>.onChange]": (e_1)=>setType(e_1.target.value)
        })["CreateTemplateModalContent[<select>.onChange]"];
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "custom",
            children: "Custom"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 219,
            columnNumber: 10
        }, this);
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "standard",
            children: "Standard"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 220,
            columnNumber: 11
        }, this);
        $[17] = t10;
        $[18] = t8;
        $[19] = t9;
    } else {
        t10 = $[17];
        t8 = $[18];
        t9 = $[19];
    }
    let t11;
    if ($[20] !== type) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t6,
            children: [
                t7,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    id: "new-tpl-type",
                    className: "form-select",
                    value: type,
                    onChange: t8,
                    children: [
                        t9,
                        t10
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 231,
                    columnNumber: 54
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 231,
            columnNumber: 11
        }, this);
        $[20] = type;
        $[21] = t11;
    } else {
        t11 = $[21];
    }
    let t12;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = {
            flex: 1.5,
            minWidth: 180
        };
        $[22] = t12;
    } else {
        t12 = $[22];
    }
    let t13;
    if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "new-tpl-code",
            children: [
                "Index (Document Indexing) ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    style: {
                        color: "var(--color-danger)"
                    },
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 249,
                    columnNumber: 90
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 249,
            columnNumber: 11
        }, this);
        $[23] = t13;
    } else {
        t13 = $[23];
    }
    let t14;
    let t15;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = ({
            "CreateTemplateModalContent[<input>.onChange]": (e_2)=>setCode(e_2.target.value)
        })["CreateTemplateModalContent[<input>.onChange]"];
        t15 = {
            fontFamily: "var(--font-mono)"
        };
        $[24] = t14;
        $[25] = t15;
    } else {
        t14 = $[24];
        t15 = $[25];
    }
    let t16;
    if ($[26] !== code) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t12,
            children: [
                t13,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    id: "new-tpl-code",
                    className: "form-input",
                    value: code,
                    onChange: t14,
                    style: t15,
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 273,
                    columnNumber: 56
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 273,
            columnNumber: 11
        }, this);
        $[26] = code;
        $[27] = t16;
    } else {
        t16 = $[27];
    }
    let t17;
    if ($[28] !== t11 || $[29] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-row form-row-responsive",
            style: t5,
            children: [
                t11,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 281,
            columnNumber: 11
        }, this);
        $[28] = t11;
        $[29] = t16;
        $[30] = t17;
    } else {
        t17 = $[30];
    }
    let t18;
    if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = {
            marginTop: 14
        };
        $[31] = t18;
    } else {
        t18 = $[31];
    }
    let t19;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "new-tpl-currency",
            children: [
                "Default Currency ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    style: {
                        color: "var(--color-danger)"
                    },
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 299,
                    columnNumber: 85
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 299,
            columnNumber: 11
        }, this);
        $[32] = t19;
    } else {
        t19 = $[32];
    }
    let t20;
    let t21;
    let t22;
    let t23;
    let t24;
    let t25;
    let t26;
    if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = ({
            "CreateTemplateModalContent[<select>.onChange]": (e_3)=>setCurrency(e_3.target.value)
        })["CreateTemplateModalContent[<select>.onChange]"];
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "USD",
            children: "USD ($)"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 317,
            columnNumber: 11
        }, this);
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "BDT",
            children: "BDT (৳)"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 318,
            columnNumber: 11
        }, this);
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "EUR",
            children: "EUR (€)"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 319,
            columnNumber: 11
        }, this);
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "GBP",
            children: "GBP (£)"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 320,
            columnNumber: 11
        }, this);
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "SGD",
            children: "SGD (S$)"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 321,
            columnNumber: 11
        }, this);
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "AED",
            children: "AED (AED)"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 322,
            columnNumber: 11
        }, this);
        $[33] = t20;
        $[34] = t21;
        $[35] = t22;
        $[36] = t23;
        $[37] = t24;
        $[38] = t25;
        $[39] = t26;
    } else {
        t20 = $[33];
        t21 = $[34];
        t22 = $[35];
        t23 = $[36];
        t24 = $[37];
        t25 = $[38];
        t26 = $[39];
    }
    let t27;
    if ($[40] !== currency) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t18,
            children: [
                t19,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    id: "new-tpl-currency",
                    className: "form-select",
                    value: currency,
                    onChange: t20,
                    children: [
                        t21,
                        t22,
                        t23,
                        t24,
                        t25,
                        t26
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 341,
                    columnNumber: 56
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 341,
            columnNumber: 11
        }, this);
        $[40] = currency;
        $[41] = t27;
    } else {
        t27 = $[41];
    }
    let t28;
    let t29;
    if ($[42] === Symbol.for("react.memo_cache_sentinel")) {
        t28 = {
            marginTop: 14
        };
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "new-tpl-desc",
            children: "Description"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 353,
            columnNumber: 11
        }, this);
        $[42] = t28;
        $[43] = t29;
    } else {
        t28 = $[42];
        t29 = $[43];
    }
    let t30;
    if ($[44] === Symbol.for("react.memo_cache_sentinel")) {
        t30 = ({
            "CreateTemplateModalContent[<textarea>.onChange]": (e_4)=>setDescription(e_4.target.value)
        })["CreateTemplateModalContent[<textarea>.onChange]"];
        $[44] = t30;
    } else {
        t30 = $[44];
    }
    let t31;
    if ($[45] !== description) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t28,
            children: [
                t29,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                    id: "new-tpl-desc",
                    className: "form-textarea",
                    rows: 3,
                    value: description,
                    onChange: t30,
                    placeholder: "Describe the purpose, scope, or usage of this template..."
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 371,
                    columnNumber: 56
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 371,
            columnNumber: 11
        }, this);
        $[45] = description;
        $[46] = t31;
    } else {
        t31 = $[46];
    }
    let t32;
    if ($[47] !== t17 || $[48] !== t27 || $[49] !== t31 || $[50] !== t4) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-body",
            children: [
                t4,
                t17,
                t27,
                t31
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 379,
            columnNumber: 11
        }, this);
        $[47] = t17;
        $[48] = t27;
        $[49] = t31;
        $[50] = t4;
        $[51] = t32;
    } else {
        t32 = $[51];
    }
    let t33;
    if ($[52] !== onCancel) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "btn btn-secondary",
            onClick: onCancel,
            children: "Cancel"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 390,
            columnNumber: 11
        }, this);
        $[52] = onCancel;
        $[53] = t33;
    } else {
        t33 = $[53];
    }
    let t34;
    if ($[54] === Symbol.for("react.memo_cache_sentinel")) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            className: "btn btn-primary",
            id: "btn-submit-create-tpl",
            style: {
                background: "#235F42",
                borderColor: "#1B4B34"
            },
            children: "Create & Open Builder"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 398,
            columnNumber: 11
        }, this);
        $[54] = t34;
    } else {
        t34 = $[54];
    }
    let t35;
    if ($[55] !== t33) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-footer",
            children: [
                t33,
                t34
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 408,
            columnNumber: 11
        }, this);
        $[55] = t33;
        $[56] = t35;
    } else {
        t35 = $[56];
    }
    let t36;
    if ($[57] !== handleSubmit || $[58] !== t32 || $[59] !== t35) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            children: [
                t32,
                t35
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 416,
            columnNumber: 11
        }, this);
        $[57] = handleSubmit;
        $[58] = t32;
        $[59] = t35;
        $[60] = t36;
    } else {
        t36 = $[60];
    }
    return t36;
}
_s(CreateTemplateModalContent, "CJab91Vta8yyuXTZISXG+qlZg60=");
_c = CreateTemplateModalContent;
function AddRowModalContent(t0) {
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(67);
    if ($[0] !== "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9") {
        for(let $i = 0; $i < 67; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9";
    }
    const { template, sectionId, sectionTitle, onCancel, onAdd } = t0;
    let t1;
    if ($[1] !== template.sections) {
        t1 = template.sections || [];
        $[1] = template.sections;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const rowCount = t1.reduce(_AddRowModalContentAnonymous, 0) + 1;
    const defaultToken = `ROW_${rowCount}`;
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [token, setToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultToken);
    const [tokenTouched, setTokenTouched] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [editable, setEditable] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("EDITABLE");
    const [equation, setEquation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("0");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t2;
    if ($[3] !== editable || $[4] !== equation || $[5] !== name || $[6] !== onAdd || $[7] !== sectionId || $[8] !== template || $[9] !== token) {
        t2 = ({
            "AddRowModalContent[handleSubmit]": (e)=>{
                e.preventDefault();
                const cleanName = name.trim();
                const cleanToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(token, "");
                if (!cleanName) {
                    setError("Please enter a row name.");
                    return;
                }
                if (!cleanToken) {
                    setError("Please enter a valid token identifier.");
                    return;
                }
                const engine = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAGFormulaEngine"](template);
                engine.buildGraph();
                if (engine.tokens.has(cleanToken)) {
                    setError(`Token "${cleanToken}" is already in use. Please choose a unique token name.`);
                    return;
                }
                const eq = equation.trim() || "0";
                const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(template);
                const sec = (next.sections || []).find({
                    "AddRowModalContent[handleSubmit > (anonymous)()]": (s_0)=>s_0.id === sectionId
                }["AddRowModalContent[handleSubmit > (anonymous)()]"]);
                if (!sec) {
                    return;
                }
                const newRow = {
                    id: `r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
                    token: cleanToken,
                    name: cleanName,
                    equation: eq,
                    editable,
                    sl: (sec.rows || []).length + 1
                };
                if (!sec.rows) {
                    sec.rows = [];
                }
                sec.rows.push(newRow);
                if (sec.subtotal?.equation?.startsWith("=")) {
                    sec.subtotal.equation = `= ${sec.rows.map(_AddRowModalContentHandleSubmitSecRowsMap).join(" + ")}`;
                }
                onAdd(next, newRow);
            }
        })["AddRowModalContent[handleSubmit]"];
        $[3] = editable;
        $[4] = equation;
        $[5] = name;
        $[6] = onAdd;
        $[7] = sectionId;
        $[8] = template;
        $[9] = token;
        $[10] = t2;
    } else {
        t2 = $[10];
    }
    const handleSubmit = t2;
    let t3;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-row-name",
            children: [
                "Row Name / Label ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 525,
                    columnNumber: 82
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 525,
            columnNumber: 10
        }, this);
        $[11] = t3;
    } else {
        t3 = $[11];
    }
    let t4;
    if ($[12] !== tokenTouched) {
        t4 = ({
            "AddRowModalContent[<input>.onChange]": (e_0)=>{
                const val = e_0.target.value;
                setName(val);
                setError(null);
                if (!tokenTouched) {
                    const suggested = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(val, "");
                    if (suggested) {
                        setToken(suggested);
                    }
                }
            }
        })["AddRowModalContent[<input>.onChange]"];
        $[12] = tokenTouched;
        $[13] = t4;
    } else {
        t4 = $[13];
    }
    let t5;
    if ($[14] !== name || $[15] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "text",
            id: "modal-row-name",
            className: "form-input",
            value: name,
            onChange: t4,
            placeholder: "e.g. PORT TUG HIRE 1 UNIT MANDATORY PAY",
            autoFocus: true,
            required: true
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 552,
            columnNumber: 10
        }, this);
        $[14] = name;
        $[15] = t4;
        $[16] = t5;
    } else {
        t5 = $[16];
    }
    let t6;
    if ($[17] !== sectionTitle) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "form-hint",
            children: [
                "Text displayed in client PDF document (",
                sectionTitle,
                ")."
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 561,
            columnNumber: 10
        }, this);
        $[17] = sectionTitle;
        $[18] = t6;
    } else {
        t6 = $[18];
    }
    let t7;
    if ($[19] !== t5 || $[20] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            children: [
                t3,
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 569,
            columnNumber: 10
        }, this);
        $[19] = t5;
        $[20] = t6;
        $[21] = t7;
    } else {
        t7 = $[21];
    }
    let t8;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = {
            marginTop: 14
        };
        $[22] = t8;
    } else {
        t8 = $[22];
    }
    let t9;
    if ($[23] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-row-token",
            children: [
                "Row Token Variable ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 587,
                    columnNumber: 85
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 587,
            columnNumber: 10
        }, this);
        $[23] = t9;
    } else {
        t9 = $[23];
    }
    let t10;
    let t11;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = ({
            "AddRowModalContent[<input>.onChange]": (e_1)=>{
                setTokenTouched(true);
                setError(null);
                setToken((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(e_1.target.value, ""));
            }
        })["AddRowModalContent[<input>.onChange]"];
        t11 = {
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase"
        };
        $[24] = t10;
        $[25] = t11;
    } else {
        t10 = $[24];
        t11 = $[25];
    }
    let t12;
    if ($[26] !== token) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "text",
            id: "modal-row-token",
            className: "form-input",
            value: token,
            onChange: t10,
            style: t11,
            required: true
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 614,
            columnNumber: 11
        }, this);
        $[26] = token;
        $[27] = t12;
    } else {
        t12 = $[27];
    }
    let t13;
    if ($[28] !== defaultToken) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "form-hint",
            children: [
                "Unique token identifier (e.g. ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                    children: defaultToken
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 622,
                    columnNumber: 69
                }, this),
                ") used in calculation formulas."
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 622,
            columnNumber: 11
        }, this);
        $[28] = defaultToken;
        $[29] = t13;
    } else {
        t13 = $[29];
    }
    let t14;
    if ($[30] !== t12 || $[31] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t8,
            children: [
                t9,
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 630,
            columnNumber: 11
        }, this);
        $[30] = t12;
        $[31] = t13;
        $[32] = t14;
    } else {
        t14 = $[32];
    }
    let t15;
    let t16;
    if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = {
            marginTop: 14
        };
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-row-type",
            children: "Billing Mode"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 643,
            columnNumber: 11
        }, this);
        $[33] = t15;
        $[34] = t16;
    } else {
        t15 = $[33];
        t16 = $[34];
    }
    let t17;
    let t18;
    let t19;
    if ($[35] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = ({
            "AddRowModalContent[<select>.onChange]": (e_2)=>setEditable(e_2.target.value === "FIXED" ? "FIXED" : "EDITABLE")
        })["AddRowModalContent[<select>.onChange]"];
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "EDITABLE",
            children: "Editable (Operator can adjust amount during billing)"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 657,
            columnNumber: 11
        }, this);
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "FIXED",
            children: "Fixed (Standard tariff or calculated by formula)"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 658,
            columnNumber: 11
        }, this);
        $[35] = t17;
        $[36] = t18;
        $[37] = t19;
    } else {
        t17 = $[35];
        t18 = $[36];
        t19 = $[37];
    }
    let t20;
    if ($[38] !== editable) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t15,
            children: [
                t16,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    id: "modal-row-type",
                    className: "form-select",
                    value: editable,
                    onChange: t17,
                    children: [
                        t18,
                        t19
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 669,
                    columnNumber: 56
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 669,
            columnNumber: 11
        }, this);
        $[38] = editable;
        $[39] = t20;
    } else {
        t20 = $[39];
    }
    let t21;
    let t22;
    if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = {
            marginTop: 14
        };
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-row-eq",
            children: "Amount or Formula"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 681,
            columnNumber: 11
        }, this);
        $[40] = t21;
        $[41] = t22;
    } else {
        t21 = $[40];
        t22 = $[41];
    }
    let t23;
    let t24;
    if ($[42] === Symbol.for("react.memo_cache_sentinel")) {
        t23 = ({
            "AddRowModalContent[<input>.onChange]": (e_3)=>setEquation(e_3.target.value)
        })["AddRowModalContent[<input>.onChange]"];
        t24 = {
            fontFamily: "var(--font-mono)"
        };
        $[42] = t23;
        $[43] = t24;
    } else {
        t23 = $[42];
        t24 = $[43];
    }
    let t25;
    if ($[44] !== equation) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "text",
            id: "modal-row-eq",
            className: "form-input",
            value: equation,
            onChange: t23,
            style: t24
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 705,
            columnNumber: 11
        }, this);
        $[44] = equation;
        $[45] = t25;
    } else {
        t25 = $[45];
    }
    let t26;
    if ($[46] === Symbol.for("react.memo_cache_sentinel")) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
            children: "1230"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 713,
            columnNumber: 11
        }, this);
        $[46] = t26;
    } else {
        t26 = $[46];
    }
    let t27;
    if ($[47] === Symbol.for("react.memo_cache_sentinel")) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "form-hint",
            children: [
                "Numeric value (e.g. ",
                t26,
                ") or formula (e.g. ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                    children: "= PILOT * 1.5"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 720,
                    columnNumber: 83
                }, this),
                ")."
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 720,
            columnNumber: 11
        }, this);
        $[47] = t27;
    } else {
        t27 = $[47];
    }
    let t28;
    if ($[48] !== t25) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t21,
            children: [
                t22,
                t25,
                t27
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 727,
            columnNumber: 11
        }, this);
        $[48] = t25;
        $[49] = t28;
    } else {
        t28 = $[49];
    }
    let t29;
    if ($[50] !== error) {
        t29 = error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                marginTop: 10,
                color: "var(--color-danger)",
                fontSize: 12.5
            },
            children: error
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 735,
            columnNumber: 19
        }, this) : null;
        $[50] = error;
        $[51] = t29;
    } else {
        t29 = $[51];
    }
    let t30;
    if ($[52] !== t14 || $[53] !== t20 || $[54] !== t28 || $[55] !== t29 || $[56] !== t7) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-body",
            children: [
                t7,
                t14,
                t20,
                t28,
                t29
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 747,
            columnNumber: 11
        }, this);
        $[52] = t14;
        $[53] = t20;
        $[54] = t28;
        $[55] = t29;
        $[56] = t7;
        $[57] = t30;
    } else {
        t30 = $[57];
    }
    let t31;
    if ($[58] !== onCancel) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "btn btn-secondary",
            onClick: onCancel,
            children: "Cancel"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 759,
            columnNumber: 11
        }, this);
        $[58] = onCancel;
        $[59] = t31;
    } else {
        t31 = $[59];
    }
    let t32;
    if ($[60] === Symbol.for("react.memo_cache_sentinel")) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            className: "btn btn-primary",
            id: "btn-submit-modal-row",
            children: "Add Row"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 767,
            columnNumber: 11
        }, this);
        $[60] = t32;
    } else {
        t32 = $[60];
    }
    let t33;
    if ($[61] !== t31) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-footer",
            children: [
                t31,
                t32
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 774,
            columnNumber: 11
        }, this);
        $[61] = t31;
        $[62] = t33;
    } else {
        t33 = $[62];
    }
    let t34;
    if ($[63] !== handleSubmit || $[64] !== t30 || $[65] !== t33) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            children: [
                t30,
                t33
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 782,
            columnNumber: 11
        }, this);
        $[63] = handleSubmit;
        $[64] = t30;
        $[65] = t33;
        $[66] = t34;
    } else {
        t34 = $[66];
    }
    return t34;
}
_s1(AddRowModalContent, "s7w+lxGwjSxj1W0y12u9HZUnqzU=");
_c1 = AddRowModalContent;
function _AddRowModalContentHandleSubmitSecRowsMap(r) {
    return r.token;
}
function _AddRowModalContentAnonymous(acc, s) {
    return acc + (s.rows || []).length;
}
function AddChargeModalContent(t0) {
    _s2();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(39);
    if ($[0] !== "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9") {
        for(let $i = 0; $i < 39; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9";
    }
    const { template, sectionId, onCancel, onAdd } = t0;
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [token, setToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [tokenTouched, setTokenTouched] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [equation, setEquation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("0");
    let t1;
    if ($[1] !== equation || $[2] !== name || $[3] !== onAdd || $[4] !== sectionId || $[5] !== template || $[6] !== token) {
        t1 = ({
            "AddChargeModalContent[handleSubmit]": (e)=>{
                e.preventDefault();
                const cleanName = name.trim();
                const cleanToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(token, "");
                if (!cleanName || !cleanToken) {
                    return;
                }
                const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(template);
                const sec = (next.sections || []).find({
                    "AddChargeModalContent[handleSubmit > (anonymous)()]": (s)=>s.id === sectionId
                }["AddChargeModalContent[handleSubmit > (anonymous)()]"]);
                if (!sec) {
                    return;
                }
                if (!sec.charges) {
                    sec.charges = [];
                }
                const newCharge = {
                    id: `c_${Date.now().toString(36)}`,
                    token: cleanToken,
                    name: cleanName,
                    equation: equation.trim() || "0",
                    editable: "FIXED"
                };
                sec.charges.push(newCharge);
                onAdd(next, cleanName);
            }
        })["AddChargeModalContent[handleSubmit]"];
        $[1] = equation;
        $[2] = name;
        $[3] = onAdd;
        $[4] = sectionId;
        $[5] = template;
        $[6] = token;
        $[7] = t1;
    } else {
        t1 = $[7];
    }
    const handleSubmit = t1;
    let t2;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-charge-name",
            children: [
                "Charge Name / Label ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 866,
                    columnNumber: 88
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 866,
            columnNumber: 10
        }, this);
        $[8] = t2;
    } else {
        t2 = $[8];
    }
    let t3;
    if ($[9] !== tokenTouched) {
        t3 = ({
            "AddChargeModalContent[<input>.onChange]": (e_0)=>{
                const val = e_0.target.value;
                setName(val);
                if (!tokenTouched) {
                    setToken((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(val, ""));
                }
            }
        })["AddChargeModalContent[<input>.onChange]"];
        $[9] = tokenTouched;
        $[10] = t3;
    } else {
        t3 = $[10];
    }
    let t4;
    if ($[11] !== name || $[12] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    id: "modal-charge-name",
                    className: "form-input",
                    value: name,
                    onChange: t3,
                    placeholder: "e.g. Vat or Source Tax",
                    autoFocus: true,
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 889,
                    columnNumber: 42
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 889,
            columnNumber: 10
        }, this);
        $[11] = name;
        $[12] = t3;
        $[13] = t4;
    } else {
        t4 = $[13];
    }
    let t5;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = {
            marginTop: 14
        };
        $[14] = t5;
    } else {
        t5 = $[14];
    }
    let t6;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-charge-token",
            children: [
                "Charge Token Variable ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 907,
                    columnNumber: 91
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 907,
            columnNumber: 10
        }, this);
        $[15] = t6;
    } else {
        t6 = $[15];
    }
    let t7;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = ({
            "AddChargeModalContent[<input>.onChange]": (e_1)=>{
                setTokenTouched(true);
                setToken((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(e_1.target.value, ""));
            }
        })["AddChargeModalContent[<input>.onChange]"];
        $[16] = t7;
    } else {
        t7 = $[16];
    }
    let t8;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = {
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase"
        };
        $[17] = t8;
    } else {
        t8 = $[17];
    }
    let t9;
    if ($[18] !== token) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t5,
            children: [
                t6,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    id: "modal-charge-token",
                    className: "form-input",
                    value: token,
                    onChange: t7,
                    placeholder: "e.g. SEC_VAT",
                    style: t8,
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 936,
                    columnNumber: 53
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 936,
            columnNumber: 10
        }, this);
        $[18] = token;
        $[19] = t9;
    } else {
        t9 = $[19];
    }
    let t10;
    let t11;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = {
            marginTop: 14
        };
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-charge-eq",
            children: "Amount or Formula"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 948,
            columnNumber: 11
        }, this);
        $[20] = t10;
        $[21] = t11;
    } else {
        t10 = $[20];
        t11 = $[21];
    }
    let t12;
    let t13;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = ({
            "AddChargeModalContent[<input>.onChange]": (e_2)=>setEquation(e_2.target.value)
        })["AddChargeModalContent[<input>.onChange]"];
        t13 = {
            fontFamily: "var(--font-mono)"
        };
        $[22] = t12;
        $[23] = t13;
    } else {
        t12 = $[22];
        t13 = $[23];
    }
    let t14;
    if ($[24] !== equation) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t10,
            children: [
                t11,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    id: "modal-charge-eq",
                    className: "form-input",
                    value: equation,
                    onChange: t12,
                    style: t13
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 972,
                    columnNumber: 56
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 972,
            columnNumber: 11
        }, this);
        $[24] = equation;
        $[25] = t14;
    } else {
        t14 = $[25];
    }
    let t15;
    if ($[26] !== t14 || $[27] !== t4 || $[28] !== t9) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-body",
            children: [
                t4,
                t9,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 980,
            columnNumber: 11
        }, this);
        $[26] = t14;
        $[27] = t4;
        $[28] = t9;
        $[29] = t15;
    } else {
        t15 = $[29];
    }
    let t16;
    if ($[30] !== onCancel) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "btn btn-secondary",
            onClick: onCancel,
            children: "Cancel"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 990,
            columnNumber: 11
        }, this);
        $[30] = onCancel;
        $[31] = t16;
    } else {
        t16 = $[31];
    }
    let t17;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            className: "btn btn-primary",
            id: "btn-submit-modal-charge",
            children: "Add Charge"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 998,
            columnNumber: 11
        }, this);
        $[32] = t17;
    } else {
        t17 = $[32];
    }
    let t18;
    if ($[33] !== t16) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-footer",
            children: [
                t16,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1005,
            columnNumber: 11
        }, this);
        $[33] = t16;
        $[34] = t18;
    } else {
        t18 = $[34];
    }
    let t19;
    if ($[35] !== handleSubmit || $[36] !== t15 || $[37] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            children: [
                t15,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1013,
            columnNumber: 11
        }, this);
        $[35] = handleSubmit;
        $[36] = t15;
        $[37] = t18;
        $[38] = t19;
    } else {
        t19 = $[38];
    }
    return t19;
}
_s2(AddChargeModalContent, "PIvPHegwnwm5bnADdwGDizCnce4=");
_c2 = AddChargeModalContent;
function AddSectionModalContent(t0) {
    _s3();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(43);
    if ($[0] !== "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9") {
        for(let $i = 0; $i < 43; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9";
    }
    const { template, insertBeforeId: t1, onCancel, onAdd } = t0;
    const insertBeforeId = t1 === undefined ? null : t1;
    let t2;
    if ($[1] !== template.sections) {
        t2 = template.sections || [];
        $[1] = template.sections;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    const secCount = t2.length + 1;
    const [title, setTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(`SECTION ${secCount}`);
    const [color, setColor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("green");
    const [subtotalToken, setSubtotalToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(`SEC${secCount}_TOTAL`);
    let t3;
    if ($[3] !== color || $[4] !== insertBeforeId || $[5] !== onAdd || $[6] !== secCount || $[7] !== subtotalToken || $[8] !== template || $[9] !== title) {
        t3 = ({
            "AddSectionModalContent[handleSubmit]": (e)=>{
                e.preventDefault();
                const cleanTitle = title.trim();
                const cleanToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(subtotalToken, `SEC${secCount}_TOTAL`);
                if (!cleanTitle || !cleanToken) {
                    return;
                }
                const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(template);
                const newSec = {
                    id: `sec_${Date.now().toString(36)}`,
                    title: cleanTitle.toUpperCase(),
                    color,
                    rows: [
                        {
                            id: `r_${Date.now().toString(36)}`,
                            token: `${cleanToken}_ITEM1`,
                            name: "Standard Deliverable",
                            equation: "0",
                            editable: "EDITABLE",
                            sl: 1
                        }
                    ],
                    charges: [],
                    subtotal: {
                        token: cleanToken,
                        label: "Section Total",
                        equation: `= ${cleanToken}_ITEM1`
                    }
                };
                if (!next.sections) {
                    next.sections = [];
                }
                if (insertBeforeId) {
                    const idx = next.sections.findIndex({
                        "AddSectionModalContent[handleSubmit > next.sections.findIndex()]": (s)=>s.id === insertBeforeId
                    }["AddSectionModalContent[handleSubmit > next.sections.findIndex()]"]);
                    if (idx !== -1) {
                        next.sections.splice(idx, 0, newSec);
                    } else {
                        next.sections.push(newSec);
                    }
                } else {
                    next.sections.push(newSec);
                }
                if (next.grandTotal?.equation?.includes("SEC")) {
                    next.grandTotal.equation = `= ${next.sections.map(_AddSectionModalContentHandleSubmitNextSectionsMap).join(" + ")}`;
                }
                onAdd(next, cleanTitle);
            }
        })["AddSectionModalContent[handleSubmit]"];
        $[3] = color;
        $[4] = insertBeforeId;
        $[5] = onAdd;
        $[6] = secCount;
        $[7] = subtotalToken;
        $[8] = template;
        $[9] = title;
        $[10] = t3;
    } else {
        t3 = $[10];
    }
    const handleSubmit = t3;
    let t4;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-sec-title",
            children: [
                "Section Name / Title ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1121,
                    columnNumber: 87
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1121,
            columnNumber: 10
        }, this);
        $[11] = t4;
    } else {
        t4 = $[11];
    }
    let t5;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = ({
            "AddSectionModalContent[<input>.onChange]": (e_0)=>setTitle(e_0.target.value)
        })["AddSectionModalContent[<input>.onChange]"];
        $[12] = t5;
    } else {
        t5 = $[12];
    }
    let t6;
    if ($[13] !== title) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            children: [
                t4,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    id: "modal-sec-title",
                    className: "form-input",
                    value: title,
                    onChange: t5,
                    placeholder: "e.g. AS PER PORT TARIFF",
                    autoFocus: true,
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1137,
                    columnNumber: 42
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1137,
            columnNumber: 10
        }, this);
        $[13] = title;
        $[14] = t6;
    } else {
        t6 = $[14];
    }
    let t7;
    let t8;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = {
            marginTop: 14
        };
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-sec-color",
            children: "Section Color Accent"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1149,
            columnNumber: 10
        }, this);
        $[15] = t7;
        $[16] = t8;
    } else {
        t7 = $[15];
        t8 = $[16];
    }
    let t10;
    let t11;
    let t12;
    let t13;
    let t9;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = ({
            "AddSectionModalContent[<select>.onChange]": (e_1)=>setColor(e_1.target.value)
        })["AddSectionModalContent[<select>.onChange]"];
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "green",
            children: "Green (Port Tariff)"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1165,
            columnNumber: 11
        }, this);
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "blue",
            children: "Blue (Tariff)"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1166,
            columnNumber: 11
        }, this);
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "orange",
            children: "Orange (Private Service)"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1167,
            columnNumber: 11
        }, this);
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
            value: "purple",
            children: "Purple (Standard)"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1168,
            columnNumber: 11
        }, this);
        $[17] = t10;
        $[18] = t11;
        $[19] = t12;
        $[20] = t13;
        $[21] = t9;
    } else {
        t10 = $[17];
        t11 = $[18];
        t12 = $[19];
        t13 = $[20];
        t9 = $[21];
    }
    let t14;
    if ($[22] !== color) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t7,
            children: [
                t8,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    id: "modal-sec-color",
                    className: "form-select",
                    value: color,
                    onChange: t9,
                    children: [
                        t10,
                        t11,
                        t12,
                        t13
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1183,
                    columnNumber: 54
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1183,
            columnNumber: 11
        }, this);
        $[22] = color;
        $[23] = t14;
    } else {
        t14 = $[23];
    }
    let t15;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = {
            marginTop: 14
        };
        $[24] = t15;
    } else {
        t15 = $[24];
    }
    let t16;
    if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-sec-token",
            children: [
                "Subtotal Token Variable ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1200,
                    columnNumber: 91
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1200,
            columnNumber: 11
        }, this);
        $[25] = t16;
    } else {
        t16 = $[25];
    }
    let t17;
    let t18;
    if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = ({
            "AddSectionModalContent[<input>.onChange]": (e_2)=>setSubtotalToken((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(e_2.target.value, ""))
        })["AddSectionModalContent[<input>.onChange]"];
        t18 = {
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase"
        };
        $[26] = t17;
        $[27] = t18;
    } else {
        t17 = $[26];
        t18 = $[27];
    }
    let t19;
    if ($[28] !== subtotalToken) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t15,
            children: [
                t16,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    id: "modal-sec-token",
                    className: "form-input",
                    value: subtotalToken,
                    onChange: t17,
                    style: t18,
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1223,
                    columnNumber: 56
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1223,
            columnNumber: 11
        }, this);
        $[28] = subtotalToken;
        $[29] = t19;
    } else {
        t19 = $[29];
    }
    let t20;
    if ($[30] !== t14 || $[31] !== t19 || $[32] !== t6) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-body",
            children: [
                t6,
                t14,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1231,
            columnNumber: 11
        }, this);
        $[30] = t14;
        $[31] = t19;
        $[32] = t6;
        $[33] = t20;
    } else {
        t20 = $[33];
    }
    let t21;
    if ($[34] !== onCancel) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "btn btn-secondary",
            onClick: onCancel,
            children: "Cancel"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1241,
            columnNumber: 11
        }, this);
        $[34] = onCancel;
        $[35] = t21;
    } else {
        t21 = $[35];
    }
    let t22;
    if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            className: "btn btn-primary",
            id: "btn-submit-modal-sec",
            children: "Add Section"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1249,
            columnNumber: 11
        }, this);
        $[36] = t22;
    } else {
        t22 = $[36];
    }
    let t23;
    if ($[37] !== t21) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-footer",
            children: [
                t21,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1256,
            columnNumber: 11
        }, this);
        $[37] = t21;
        $[38] = t23;
    } else {
        t23 = $[38];
    }
    let t24;
    if ($[39] !== handleSubmit || $[40] !== t20 || $[41] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            children: [
                t20,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1264,
            columnNumber: 11
        }, this);
        $[39] = handleSubmit;
        $[40] = t20;
        $[41] = t23;
        $[42] = t24;
    } else {
        t24 = $[42];
    }
    return t24;
}
_s3(AddSectionModalContent, "7jVNzM/hkvZE/wsJnDR9JuSxDK4=");
_c3 = AddSectionModalContent;
function _AddSectionModalContentHandleSubmitNextSectionsMap(s_0) {
    return s_0.subtotal.token;
}
function AddHeaderFieldModalContent(t0) {
    _s4();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(42);
    if ($[0] !== "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9") {
        for(let $i = 0; $i < 42; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9";
    }
    const { template, targetRow, targetCol, onCancel, onAdd } = t0;
    const [label, setLabel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [key, setKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [keyTouched, setKeyTouched] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    let t1;
    if ($[1] !== key || $[2] !== label || $[3] !== onAdd || $[4] !== targetCol || $[5] !== targetRow || $[6] !== template || $[7] !== value) {
        t1 = ({
            "AddHeaderFieldModalContent[handleSubmit]": (e)=>{
                e.preventDefault();
                const cleanLabel = label.trim();
                const cleanKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(key, "");
                if (!cleanLabel || !cleanKey) {
                    return;
                }
                const cleanVal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCleanFieldValue"])(value.trim());
                const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(template);
                const grid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ensureHeaderGrid"])(next);
                if (targetRow !== undefined && targetCol !== undefined) {
                    const existingCell = grid.cells.find({
                        "AddHeaderFieldModalContent[handleSubmit > grid.cells.find()]": (c)=>c.row === targetRow && c.col === targetCol
                    }["AddHeaderFieldModalContent[handleSubmit > grid.cells.find()]"]);
                    if (existingCell) {
                        existingCell.empty = false;
                        existingCell.key = cleanKey;
                        existingCell.label = cleanLabel;
                        existingCell.value = cleanVal;
                    } else {
                        grid.cells.push({
                            id: `cell_${targetRow}_${targetCol}_${Date.now()}`,
                            row: targetRow,
                            col: targetCol,
                            colspan: 1,
                            rowspan: 1,
                            empty: false,
                            key: cleanKey,
                            label: cleanLabel,
                            value: cleanVal
                        });
                    }
                } else {
                    const emptyCell = grid.cells.find(_AddHeaderFieldModalContentHandleSubmitGridCellsFind);
                    if (emptyCell) {
                        emptyCell.empty = false;
                        emptyCell.key = cleanKey;
                        emptyCell.label = cleanLabel;
                        emptyCell.value = cleanVal;
                    } else {
                        const newRow = grid.rowsCount;
                        grid.rowsCount = grid.rowsCount + 1;
                        grid.cells.push({
                            id: `cell_${newRow}_0_${Date.now()}`,
                            row: newRow,
                            col: 0,
                            colspan: 1,
                            rowspan: 1,
                            empty: false,
                            key: cleanKey,
                            label: cleanLabel,
                            value: cleanVal
                        });
                        for(let c_1 = 1; c_1 < grid.colsCount; c_1++){
                            grid.cells.push({
                                id: `cell_${newRow}_${c_1}_${Date.now()}`,
                                row: newRow,
                                col: c_1,
                                colspan: 1,
                                rowspan: 1,
                                empty: true,
                                key: "",
                                label: "",
                                value: ""
                            });
                        }
                    }
                }
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syncGridToHeaderFields"])(next);
                onAdd(next, cleanLabel);
            }
        })["AddHeaderFieldModalContent[handleSubmit]"];
        $[1] = key;
        $[2] = label;
        $[3] = onAdd;
        $[4] = targetCol;
        $[5] = targetRow;
        $[6] = template;
        $[7] = value;
        $[8] = t1;
    } else {
        t1 = $[8];
    }
    const handleSubmit = t1;
    let t2;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-field-label",
            children: [
                "Field Label ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1392,
                    columnNumber: 80
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1392,
            columnNumber: 10
        }, this);
        $[9] = t2;
    } else {
        t2 = $[9];
    }
    let t3;
    if ($[10] !== keyTouched) {
        t3 = ({
            "AddHeaderFieldModalContent[<input>.onChange]": (e_0)=>{
                const val = e_0.target.value;
                setLabel(val);
                if (!keyTouched) {
                    setKey((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(val, ""));
                }
            }
        })["AddHeaderFieldModalContent[<input>.onChange]"];
        $[10] = keyTouched;
        $[11] = t3;
    } else {
        t3 = $[11];
    }
    let t4;
    if ($[12] !== label || $[13] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    id: "modal-field-label",
                    className: "form-input",
                    value: label,
                    onChange: t3,
                    placeholder: "e.g. Master's Name or LOA (Length Overall)",
                    autoFocus: true,
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1415,
                    columnNumber: 42
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1415,
            columnNumber: 10
        }, this);
        $[12] = label;
        $[13] = t3;
        $[14] = t4;
    } else {
        t4 = $[14];
    }
    let t5;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = {
            marginTop: 14
        };
        $[15] = t5;
    } else {
        t5 = $[15];
    }
    let t6;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-field-key",
            children: [
                "Field Token Key ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1433,
                    columnNumber: 82
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1433,
            columnNumber: 10
        }, this);
        $[16] = t6;
    } else {
        t6 = $[16];
    }
    let t7;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = ({
            "AddHeaderFieldModalContent[<input>.onChange]": (e_1)=>{
                setKeyTouched(true);
                setKey((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(e_1.target.value, ""));
            }
        })["AddHeaderFieldModalContent[<input>.onChange]"];
        $[17] = t7;
    } else {
        t7 = $[17];
    }
    let t8;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = {
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase"
        };
        $[18] = t8;
    } else {
        t8 = $[18];
    }
    let t9;
    if ($[19] !== key) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "text",
            id: "modal-field-key",
            className: "form-input",
            value: key,
            onChange: t7,
            placeholder: "e.g. LOA",
            style: t8,
            required: true
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1462,
            columnNumber: 10
        }, this);
        $[19] = key;
        $[20] = t9;
    } else {
        t9 = $[20];
    }
    let t10;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "form-hint",
            children: [
                "Used as a token variable in formulas (e.g. ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                    children: "LOA"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1470,
                    columnNumber: 82
                }, this),
                ")."
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1470,
            columnNumber: 11
        }, this);
        $[21] = t10;
    } else {
        t10 = $[21];
    }
    let t11;
    if ($[22] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t5,
            children: [
                t6,
                t9,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1477,
            columnNumber: 11
        }, this);
        $[22] = t9;
        $[23] = t11;
    } else {
        t11 = $[23];
    }
    let t12;
    let t13;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = {
            marginTop: 14
        };
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-field-val",
            children: "Initial Value"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1489,
            columnNumber: 11
        }, this);
        $[24] = t12;
        $[25] = t13;
    } else {
        t12 = $[24];
        t13 = $[25];
    }
    let t14;
    if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = ({
            "AddHeaderFieldModalContent[<input>.onChange]": (e_2)=>setValue(e_2.target.value)
        })["AddHeaderFieldModalContent[<input>.onChange]"];
        $[26] = t14;
    } else {
        t14 = $[26];
    }
    let t15;
    if ($[27] !== value) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t12,
            children: [
                t13,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "text",
                    id: "modal-field-val",
                    className: "form-input",
                    value: value,
                    onChange: t14,
                    placeholder: "\u2014"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1507,
                    columnNumber: 56
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1507,
            columnNumber: 11
        }, this);
        $[27] = value;
        $[28] = t15;
    } else {
        t15 = $[28];
    }
    let t16;
    if ($[29] !== t11 || $[30] !== t15 || $[31] !== t4) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-body",
            children: [
                t4,
                t11,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1515,
            columnNumber: 11
        }, this);
        $[29] = t11;
        $[30] = t15;
        $[31] = t4;
        $[32] = t16;
    } else {
        t16 = $[32];
    }
    let t17;
    if ($[33] !== onCancel) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "btn btn-secondary",
            onClick: onCancel,
            children: "Cancel"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1525,
            columnNumber: 11
        }, this);
        $[33] = onCancel;
        $[34] = t17;
    } else {
        t17 = $[34];
    }
    let t18;
    if ($[35] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            className: "btn btn-primary",
            id: "btn-submit-modal-field",
            children: "Add Field"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1533,
            columnNumber: 11
        }, this);
        $[35] = t18;
    } else {
        t18 = $[35];
    }
    let t19;
    if ($[36] !== t17) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-footer",
            children: [
                t17,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1540,
            columnNumber: 11
        }, this);
        $[36] = t17;
        $[37] = t19;
    } else {
        t19 = $[37];
    }
    let t20;
    if ($[38] !== handleSubmit || $[39] !== t16 || $[40] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            children: [
                t16,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1548,
            columnNumber: 11
        }, this);
        $[38] = handleSubmit;
        $[39] = t16;
        $[40] = t19;
        $[41] = t20;
    } else {
        t20 = $[41];
    }
    return t20;
}
_s4(AddHeaderFieldModalContent, "C4vig3iAZ8j13tD78i6k/idyWAM=");
_c4 = AddHeaderFieldModalContent;
function _AddHeaderFieldModalContentHandleSubmitGridCellsFind(c_0) {
    return c_0.empty;
}
function RenameTokenModalContent(t0) {
    _s5();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(26);
    if ($[0] !== "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9") {
        for(let $i = 0; $i < 26; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9";
    }
    const { currentToken, onCancel, onRename } = t0;
    const [token, setToken] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(currentToken);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t1;
    if ($[1] !== onRename || $[2] !== token) {
        t1 = ({
            "RenameTokenModalContent[handleSubmit]": (e)=>{
                e.preventDefault();
                const cleaned = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(token, "");
                if (!cleaned) {
                    setError("Please enter a valid token name.");
                    return;
                }
                const err = onRename(cleaned);
                if (err) {
                    setError(err);
                }
            }
        })["RenameTokenModalContent[handleSubmit]"];
        $[1] = onRename;
        $[2] = token;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const handleSubmit = t1;
    let t2;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "rename-token-input",
            children: "Token Variable Name"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1606,
            columnNumber: 10
        }, this);
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    let t4;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = ({
            "RenameTokenModalContent[<input>.onChange]": (e_0)=>{
                setError(null);
                setToken((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(e_0.target.value, ""));
            }
        })["RenameTokenModalContent[<input>.onChange]"];
        t4 = {
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase"
        };
        $[5] = t3;
        $[6] = t4;
    } else {
        t3 = $[5];
        t4 = $[6];
    }
    let t5;
    if ($[7] !== token) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "text",
            id: "rename-token-input",
            className: "form-input",
            value: token,
            onChange: t3,
            style: t4,
            autoFocus: true,
            required: true
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1632,
            columnNumber: 10
        }, this);
        $[7] = token;
        $[8] = t5;
    } else {
        t5 = $[8];
    }
    let t6;
    if ($[9] !== currentToken) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "form-hint",
            children: [
                "Any section subtotal formulas referencing ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                    children: currentToken
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1640,
                    columnNumber: 80
                }, this),
                " will update automatically."
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1640,
            columnNumber: 10
        }, this);
        $[9] = currentToken;
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    let t7;
    if ($[11] !== error) {
        t7 = error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                marginTop: 8,
                color: "var(--color-danger)",
                fontSize: 12.5
            },
            children: error
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1648,
            columnNumber: 18
        }, this) : null;
        $[11] = error;
        $[12] = t7;
    } else {
        t7 = $[12];
    }
    let t8;
    if ($[13] !== t5 || $[14] !== t6 || $[15] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-body",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "form-group",
                children: [
                    t2,
                    t5,
                    t6,
                    t7
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 1660,
                columnNumber: 38
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1660,
            columnNumber: 10
        }, this);
        $[13] = t5;
        $[14] = t6;
        $[15] = t7;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    let t9;
    if ($[17] !== onCancel) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "btn btn-secondary",
            onClick: onCancel,
            children: "Cancel"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1670,
            columnNumber: 10
        }, this);
        $[17] = onCancel;
        $[18] = t9;
    } else {
        t9 = $[18];
    }
    let t10;
    if ($[19] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            className: "btn btn-primary",
            children: "Rename Token"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1678,
            columnNumber: 11
        }, this);
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    let t11;
    if ($[20] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-footer",
            children: [
                t9,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1685,
            columnNumber: 11
        }, this);
        $[20] = t9;
        $[21] = t11;
    } else {
        t11 = $[21];
    }
    let t12;
    if ($[22] !== handleSubmit || $[23] !== t11 || $[24] !== t8) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            children: [
                t8,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1693,
            columnNumber: 11
        }, this);
        $[22] = handleSubmit;
        $[23] = t11;
        $[24] = t8;
        $[25] = t12;
    } else {
        t12 = $[25];
    }
    return t12;
}
_s5(RenameTokenModalContent, "wfDVbyLtLWB7L2m/R40y/CWHXtc=");
_c5 = RenameTokenModalContent;
function EditFormulaModalContent(t0) {
    _s6();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(25);
    if ($[0] !== "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9") {
        for(let $i = 0; $i < 25; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9";
    }
    const { tokenLabel, initialEquation, onCancel, onSave } = t0;
    const [equation, setEquation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialEquation);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t1;
    if ($[1] !== equation || $[2] !== onSave) {
        t1 = ({
            "EditFormulaModalContent[handleSubmit]": (e)=>{
                e.preventDefault();
                const err = onSave(equation.trim() || "0");
                if (err) {
                    setError(err);
                }
            }
        })["EditFormulaModalContent[handleSubmit]"];
        $[1] = equation;
        $[2] = onSave;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const handleSubmit = t1;
    let t2;
    if ($[4] !== tokenLabel) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "inline-formula-modal-input",
            children: [
                "Amount or Formula for ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                    children: tokenLabel
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1745,
                    columnNumber: 99
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1745,
            columnNumber: 10
        }, this);
        $[4] = tokenLabel;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    let t3;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = ({
            "EditFormulaModalContent[<input>.onChange]": (e_0)=>{
                setError(null);
                setEquation(e_0.target.value);
            }
        })["EditFormulaModalContent[<input>.onChange]"];
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = {
            fontFamily: "var(--font-mono)"
        };
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    if ($[8] !== equation) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "text",
            id: "inline-formula-modal-input",
            className: "form-input",
            value: equation,
            onChange: t3,
            placeholder: "e.g. 1500 or = PILOT * 1.5",
            style: t4,
            autoFocus: true
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1774,
            columnNumber: 10
        }, this);
        $[8] = equation;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[10] !== error) {
        t6 = error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                marginTop: 8,
                color: "var(--color-danger)",
                fontSize: 12.5
            },
            children: error
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1782,
            columnNumber: 18
        }, this) : null;
        $[10] = error;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== t2 || $[13] !== t5 || $[14] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-body",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "form-group",
                children: [
                    t2,
                    t5,
                    t6
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 1794,
                columnNumber: 38
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1794,
            columnNumber: 10
        }, this);
        $[12] = t2;
        $[13] = t5;
        $[14] = t6;
        $[15] = t7;
    } else {
        t7 = $[15];
    }
    let t8;
    if ($[16] !== onCancel) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "btn btn-secondary",
            onClick: onCancel,
            children: "Cancel"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1804,
            columnNumber: 10
        }, this);
        $[16] = onCancel;
        $[17] = t8;
    } else {
        t8 = $[17];
    }
    let t9;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            className: "btn btn-primary",
            children: "Apply Formula"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1812,
            columnNumber: 10
        }, this);
        $[18] = t9;
    } else {
        t9 = $[18];
    }
    let t10;
    if ($[19] !== t8) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-footer",
            children: [
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1819,
            columnNumber: 11
        }, this);
        $[19] = t8;
        $[20] = t10;
    } else {
        t10 = $[20];
    }
    let t11;
    if ($[21] !== handleSubmit || $[22] !== t10 || $[23] !== t7) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            children: [
                t7,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1827,
            columnNumber: 11
        }, this);
        $[21] = handleSubmit;
        $[22] = t10;
        $[23] = t7;
        $[24] = t11;
    } else {
        t11 = $[24];
    }
    return t11;
}
_s6(EditFormulaModalContent, "CkXqUmF+P9+FLRWV50v04g0ZhVI=");
_c6 = EditFormulaModalContent;
function AddConstantModalContent(t0) {
    _s7();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(38);
    if ($[0] !== "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9") {
        for(let $i = 0; $i < 38; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9";
    }
    const { scopeLabel, defaultValue, onCancel, onSave } = t0;
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [valStr, setValStr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultValue);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t1;
    if ($[1] !== name || $[2] !== onSave || $[3] !== valStr) {
        t1 = ({
            "AddConstantModalContent[handleSubmit]": (e)=>{
                e.preventDefault();
                const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(name, "");
                const numeric = Number.parseFloat(valStr);
                if (!token) {
                    setError("Please enter a valid constant token name.");
                    return;
                }
                if (!Number.isFinite(numeric)) {
                    setError("Please enter a numeric constant value.");
                    return;
                }
                onSave(token, numeric);
            }
        })["AddConstantModalContent[handleSubmit]"];
        $[1] = name;
        $[2] = onSave;
        $[3] = valStr;
        $[4] = t1;
    } else {
        t1 = $[4];
    }
    const handleSubmit = t1;
    let t2;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "required",
            children: "*"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1888,
            columnNumber: 10
        }, this);
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    let t3;
    if ($[6] !== scopeLabel) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-const-name",
            children: [
                scopeLabel,
                " Constant Token Name ",
                t2
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1895,
            columnNumber: 10
        }, this);
        $[6] = scopeLabel;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = ({
            "AddConstantModalContent[<input>.onChange]": (e_0)=>{
                setError(null);
                setName((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(e_0.target.value, ""));
            }
        })["AddConstantModalContent[<input>.onChange]"];
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    let t5;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = {
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase"
        };
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[10] !== name) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "text",
            id: "modal-const-name",
            className: "form-input",
            value: name,
            onChange: t4,
            placeholder: "e.g. PORT_TAX",
            style: t5,
            autoFocus: true,
            required: true
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1925,
            columnNumber: 10
        }, this);
        $[10] = name;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== t3 || $[13] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            children: [
                t3,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1933,
            columnNumber: 10
        }, this);
        $[12] = t3;
        $[13] = t6;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    let t8;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = {
            marginTop: 14
        };
        $[15] = t8;
    } else {
        t8 = $[15];
    }
    let t9;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "modal-const-val",
            children: [
                "Numeric Value ",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "required",
                    children: "*"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1951,
                    columnNumber: 80
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1951,
            columnNumber: 10
        }, this);
        $[16] = t9;
    } else {
        t9 = $[16];
    }
    let t10;
    let t11;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = ({
            "AddConstantModalContent[<input>.onChange]": (e_1)=>{
                setError(null);
                setValStr(e_1.target.value);
            }
        })["AddConstantModalContent[<input>.onChange]"];
        t11 = {
            fontFamily: "var(--font-mono)"
        };
        $[17] = t10;
        $[18] = t11;
    } else {
        t10 = $[17];
        t11 = $[18];
    }
    let t12;
    if ($[19] !== valStr) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "form-group",
            style: t8,
            children: [
                t9,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "number",
                    step: "any",
                    id: "modal-const-val",
                    className: "form-input",
                    value: valStr,
                    onChange: t10,
                    style: t11,
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 1976,
                    columnNumber: 54
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1976,
            columnNumber: 11
        }, this);
        $[19] = valStr;
        $[20] = t12;
    } else {
        t12 = $[20];
    }
    let t13;
    if ($[21] !== error) {
        t13 = error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                marginTop: 8,
                color: "var(--color-danger)",
                fontSize: 12.5
            },
            children: error
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1984,
            columnNumber: 19
        }, this) : null;
        $[21] = error;
        $[22] = t13;
    } else {
        t13 = $[22];
    }
    let t14;
    if ($[23] !== t12 || $[24] !== t13 || $[25] !== t7) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-body",
            children: [
                t7,
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 1996,
            columnNumber: 11
        }, this);
        $[23] = t12;
        $[24] = t13;
        $[25] = t7;
        $[26] = t14;
    } else {
        t14 = $[26];
    }
    let t15;
    if ($[27] !== onCancel) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "btn btn-secondary",
            onClick: onCancel,
            children: "Cancel"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2006,
            columnNumber: 11
        }, this);
        $[27] = onCancel;
        $[28] = t15;
    } else {
        t15 = $[28];
    }
    let t16;
    if ($[29] !== scopeLabel) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            className: "btn btn-primary",
            children: [
                "Add ",
                scopeLabel,
                " Constant"
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2014,
            columnNumber: 11
        }, this);
        $[29] = scopeLabel;
        $[30] = t16;
    } else {
        t16 = $[30];
    }
    let t17;
    if ($[31] !== t15 || $[32] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-footer",
            children: [
                t15,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2022,
            columnNumber: 11
        }, this);
        $[31] = t15;
        $[32] = t16;
        $[33] = t17;
    } else {
        t17 = $[33];
    }
    let t18;
    if ($[34] !== handleSubmit || $[35] !== t14 || $[36] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            children: [
                t14,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2031,
            columnNumber: 11
        }, this);
        $[34] = handleSubmit;
        $[35] = t14;
        $[36] = t17;
        $[37] = t18;
    } else {
        t18 = $[37];
    }
    return t18;
}
_s7(AddConstantModalContent, "2FJXz+48/Uh71941z0OfZKf9nTA=");
_c7 = AddConstantModalContent;
function PrepopulateFileModalContent(t0) {
    _s8();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(26);
    if ($[0] !== "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9") {
        for(let $i = 0; $i < 26; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9";
    }
    const { template, operationalFiles, onCancel, onApply } = t0;
    const [selectedId, setSelectedId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(operationalFiles[0]?.id || "");
    let t1;
    if ($[1] !== onApply || $[2] !== operationalFiles || $[3] !== selectedId || $[4] !== template) {
        t1 = ({
            "PrepopulateFileModalContent[handleApply]": ()=>{
                const file = operationalFiles.find({
                    "PrepopulateFileModalContent[handleApply > operationalFiles.find()]": (f)=>f.id === selectedId
                }["PrepopulateFileModalContent[handleApply > operationalFiles.find()]"]);
                if (!file) {
                    return;
                }
                onApply((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyOperationalFileToTemplate"])(template, file), file.title);
            }
        })["PrepopulateFileModalContent[handleApply]"];
        $[1] = onApply;
        $[2] = operationalFiles;
        $[3] = selectedId;
        $[4] = template;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    const handleApply = t1;
    let t2;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "form-label",
            htmlFor: "select-prepop-proj",
            children: "Choose Operational Project / Product"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2086,
            columnNumber: 10
        }, this);
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    let t3;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = ({
            "PrepopulateFileModalContent[<select>.onChange]": (e)=>setSelectedId(e.target.value)
        })["PrepopulateFileModalContent[<select>.onChange]"];
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== operationalFiles) {
        t4 = operationalFiles.map(_PrepopulateFileModalContentOperationalFilesMap);
        $[8] = operationalFiles;
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    let t5;
    if ($[10] !== selectedId || $[11] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
            id: "select-prepop-proj",
            className: "form-select",
            value: selectedId,
            onChange: t3,
            children: t4
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2110,
            columnNumber: 10
        }, this);
        $[10] = selectedId;
        $[11] = t4;
        $[12] = t5;
    } else {
        t5 = $[12];
    }
    let t6;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "form-hint",
            children: "Applying an operational file will update header fields and recalculate dependent tokens live."
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2119,
            columnNumber: 10
        }, this);
        $[13] = t6;
    } else {
        t6 = $[13];
    }
    let t7;
    if ($[14] !== t5) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-body",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "form-group",
                children: [
                    t2,
                    t5,
                    t6
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2126,
                columnNumber: 38
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2126,
            columnNumber: 10
        }, this);
        $[14] = t5;
        $[15] = t7;
    } else {
        t7 = $[15];
    }
    let t8;
    if ($[16] !== onCancel) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "btn btn-secondary",
            onClick: onCancel,
            children: "Cancel"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2134,
            columnNumber: 10
        }, this);
        $[16] = onCancel;
        $[17] = t8;
    } else {
        t8 = $[17];
    }
    let t9;
    if ($[18] !== handleApply) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "btn btn-primary",
            id: "btn-confirm-prepop",
            onClick: handleApply,
            children: "Apply to Header Fields"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2142,
            columnNumber: 10
        }, this);
        $[18] = handleApply;
        $[19] = t9;
    } else {
        t9 = $[19];
    }
    let t10;
    if ($[20] !== t8 || $[21] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-footer",
            children: [
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2150,
            columnNumber: 11
        }, this);
        $[20] = t8;
        $[21] = t9;
        $[22] = t10;
    } else {
        t10 = $[22];
    }
    let t11;
    if ($[23] !== t10 || $[24] !== t7) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t7,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2159,
            columnNumber: 11
        }, this);
        $[23] = t10;
        $[24] = t7;
        $[25] = t11;
    } else {
        t11 = $[25];
    }
    return t11;
}
_s8(PrepopulateFileModalContent, "gAnFWqDpB4jl2F8AuuJA26+U3rg=");
_c8 = PrepopulateFileModalContent;
function _PrepopulateFileModalContentOperationalFilesMap(f_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
        value: f_0.id,
        children: [
            f_0.fileCode,
            ": ",
            f_0.title,
            " (",
            f_0.clientName,
            ")"
        ]
    }, f_0.id, true, {
        fileName: "[project]/src/features/office-config/StudioModals.tsx",
        lineNumber: 2169,
        columnNumber: 10
    }, this);
}
function PreviewTemplateModalContent(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(80);
    if ($[0] !== "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9") {
        for(let $i = 0; $i < 80; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "363b7e853f1e7ac37005f09f1356b4afce4d0512a0dad328542cbbf8e45600d9";
    }
    const { template, onClose } = t0;
    let t1;
    if ($[1] !== template) {
        const engine = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAGFormulaEngine"](template);
        t1 = engine.evaluateAll();
        $[1] = template;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const evalTokens = t1;
    let t10;
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    let t7;
    let t8;
    let t9;
    if ($[3] !== evalTokens || $[4] !== template.code || $[5] !== template.currency || $[6] !== template.currencySymbol || $[7] !== template.grandTotal?.token || $[8] !== template.headerFields || $[9] !== template.name || $[10] !== template.sections) {
        const total = evalTokens.get((template.grandTotal?.token || "TOTAL").toUpperCase())?.value || 0;
        t10 = "modal-body";
        t6 = "printable-invoice-canvas";
        let t11;
        let t12;
        let t13;
        if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
            t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        style: {
                            margin: 0,
                            fontSize: 20,
                            color: "#235F42",
                            fontWeight: 600
                        },
                        children: "SST SHIPPING & LOGISTICS"
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/StudioModals.tsx",
                        lineNumber: 2214,
                        columnNumber: 18
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontSize: 12,
                            color: "var(--color-text-muted)"
                        },
                        children: "Chittagong Port Marine Terminal"
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/StudioModals.tsx",
                        lineNumber: 2219,
                        columnNumber: 45
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2214,
                columnNumber: 13
            }, this);
            t12 = {
                textAlign: "right"
            };
            t13 = {
                fontSize: 18,
                fontWeight: 600
            };
            $[20] = t11;
            $[21] = t12;
            $[22] = t13;
        } else {
            t11 = $[20];
            t12 = $[21];
            t13 = $[22];
        }
        let t14;
        if ($[23] !== template.name) {
            t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: t13,
                children: template.name
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2240,
                columnNumber: 13
            }, this);
            $[23] = template.name;
            $[24] = t14;
        } else {
            t14 = $[24];
        }
        let t15;
        if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
            t15 = {
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                color: "var(--color-text-muted)"
            };
            $[25] = t15;
        } else {
            t15 = $[25];
        }
        let t16;
        if ($[26] !== template.code) {
            t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: t15,
                children: [
                    "Ref: ",
                    template.code
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2259,
                columnNumber: 13
            }, this);
            $[26] = template.code;
            $[27] = t16;
        } else {
            t16 = $[27];
        }
        if ($[28] !== t14 || $[29] !== t16) {
            t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "invoice-modal-header",
                children: [
                    t11,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: t12,
                        children: [
                            t14,
                            t16
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/office-config/StudioModals.tsx",
                        lineNumber: 2266,
                        columnNumber: 55
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2266,
                columnNumber: 12
            }, this);
            $[28] = t14;
            $[29] = t16;
            $[30] = t7;
        } else {
            t7 = $[30];
        }
        let t17;
        if ($[31] !== template.headerFields) {
            t17 = template.headerFields || [];
            $[31] = template.headerFields;
            $[32] = t17;
        } else {
            t17 = $[32];
        }
        let t18;
        if ($[33] !== t17) {
            t18 = t17.map(_PreviewTemplateModalContentAnonymous);
            $[33] = t17;
            $[34] = t18;
        } else {
            t18 = $[34];
        }
        if ($[35] !== t18) {
            t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "invoice-modal-details-grid",
                children: t18
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2290,
                columnNumber: 12
            }, this);
            $[35] = t18;
            $[36] = t8;
        } else {
            t8 = $[36];
        }
        let t19;
        let t20;
        let t21;
        if ($[37] === Symbol.for("react.memo_cache_sentinel")) {
            t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                style: {
                    width: 40
                },
                children: "SL"
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2300,
                columnNumber: 13
            }, this);
            t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                children: "Deliverable / Description"
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2303,
                columnNumber: 13
            }, this);
            t21 = {
                textAlign: "right",
                width: 140
            };
            $[37] = t19;
            $[38] = t20;
            $[39] = t21;
        } else {
            t19 = $[37];
            t20 = $[38];
            t21 = $[39];
        }
        const t22 = template.currency || "USD";
        let t23;
        if ($[40] !== t22) {
            t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                    children: [
                        t19,
                        t20,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                            style: t21,
                            children: [
                                "Amount (",
                                t22,
                                ")"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/features/office-config/StudioModals.tsx",
                            lineNumber: 2319,
                            columnNumber: 34
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                    lineNumber: 2319,
                    columnNumber: 20
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2319,
                columnNumber: 13
            }, this);
            $[40] = t22;
            $[41] = t23;
        } else {
            t23 = $[41];
        }
        let t24;
        if ($[42] !== template.sections) {
            t24 = template.sections || [];
            $[42] = template.sections;
            $[43] = t24;
        } else {
            t24 = $[43];
        }
        let t25;
        if ($[44] !== evalTokens || $[45] !== t24) {
            let t26;
            if ($[47] !== evalTokens) {
                t26 = ({
                    "PreviewTemplateModalContent[(anonymous)()]": (sec)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Fragment, {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "invoice-sec-header-row",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        colSpan: 3,
                                        style: {
                                            color: "#235F42",
                                            fontWeight: 600
                                        },
                                        children: sec.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/StudioModals.tsx",
                                        lineNumber: 2338,
                                        columnNumber: 132
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                                    lineNumber: 2338,
                                    columnNumber: 93
                                }, this),
                                (sec.rows || []).map({
                                    "PreviewTemplateModalContent[(anonymous)() > (anonymous)()]": (r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    style: {
                                                        color: "var(--color-text-muted)"
                                                    },
                                                    children: r.sl || ""
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                                                    lineNumber: 2342,
                                                    columnNumber: 97
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: r.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                                                    lineNumber: 2344,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    style: {
                                                        textAlign: "right",
                                                        fontFamily: "var(--font-mono)",
                                                        fontWeight: 600
                                                    },
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(evalTokens.get(r.token.toUpperCase())?.value || 0)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                                                    lineNumber: 2344,
                                                    columnNumber: 54
                                                }, this)
                                            ]
                                        }, r.id, true, {
                                            fileName: "[project]/src/features/office-config/StudioModals.tsx",
                                            lineNumber: 2342,
                                            columnNumber: 82
                                        }, this)
                                }["PreviewTemplateModalContent[(anonymous)() > (anonymous)()]"]),
                                (sec.charges || []).map({
                                    "PreviewTemplateModalContent[(anonymous)() > (anonymous)()]": (c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            style: {
                                                color: "var(--color-text-muted)",
                                                fontStyle: "italic"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {}, void 0, false, {
                                                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                                                    lineNumber: 2353,
                                                    columnNumber: 18
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    style: {
                                                        textAlign: "right",
                                                        paddingRight: 16
                                                    },
                                                    children: c.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                                                    lineNumber: 2353,
                                                    columnNumber: 24
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    style: {
                                                        textAlign: "right",
                                                        fontFamily: "var(--font-mono)"
                                                    },
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(evalTokens.get(c.token.toUpperCase())?.value || 0)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/office-config/StudioModals.tsx",
                                                    lineNumber: 2356,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, c.id, true, {
                                            fileName: "[project]/src/features/office-config/StudioModals.tsx",
                                            lineNumber: 2350,
                                            columnNumber: 82
                                        }, this)
                                }["PreviewTemplateModalContent[(anonymous)() > (anonymous)()]"])
                            ]
                        }, sec.id, true, {
                            fileName: "[project]/src/features/office-config/StudioModals.tsx",
                            lineNumber: 2338,
                            columnNumber: 64
                        }, this)
                })["PreviewTemplateModalContent[(anonymous)()]"];
                $[47] = evalTokens;
                $[48] = t26;
            } else {
                t26 = $[48];
            }
            t25 = t24.map(t26);
            $[44] = evalTokens;
            $[45] = t24;
            $[46] = t25;
        } else {
            t25 = $[46];
        }
        let t26;
        if ($[49] !== t25) {
            t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                children: t25
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2376,
                columnNumber: 13
            }, this);
            $[49] = t25;
            $[50] = t26;
        } else {
            t26 = $[50];
        }
        if ($[51] !== t23 || $[52] !== t26) {
            t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                className: "invoice-modal-table",
                children: [
                    t23,
                    t26
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2383,
                columnNumber: 12
            }, this);
            $[51] = t23;
            $[52] = t26;
            $[53] = t9;
        } else {
            t9 = $[53];
        }
        t4 = "invoice-modal-total-banner";
        if ($[54] === Symbol.for("react.memo_cache_sentinel")) {
            t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "TOTAL BALANCE DUE"
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2392,
                columnNumber: 12
            }, this);
            t2 = {
                fontFamily: "var(--font-mono)"
            };
            $[54] = t2;
            $[55] = t5;
        } else {
            t2 = $[54];
            t5 = $[55];
        }
        t3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(total, template.currencySymbol || "$");
        $[3] = evalTokens;
        $[4] = template.code;
        $[5] = template.currency;
        $[6] = template.currencySymbol;
        $[7] = template.grandTotal?.token;
        $[8] = template.headerFields;
        $[9] = template.name;
        $[10] = template.sections;
        $[11] = t10;
        $[12] = t2;
        $[13] = t3;
        $[14] = t4;
        $[15] = t5;
        $[16] = t6;
        $[17] = t7;
        $[18] = t8;
        $[19] = t9;
    } else {
        t10 = $[11];
        t2 = $[12];
        t3 = $[13];
        t4 = $[14];
        t5 = $[15];
        t6 = $[16];
        t7 = $[17];
        t8 = $[18];
        t9 = $[19];
    }
    let t11;
    if ($[56] !== t2 || $[57] !== t3) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            style: t2,
            children: t3
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2433,
            columnNumber: 11
        }, this);
        $[56] = t2;
        $[57] = t3;
        $[58] = t11;
    } else {
        t11 = $[58];
    }
    let t12;
    if ($[59] !== t11 || $[60] !== t4 || $[61] !== t5) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t4,
            children: [
                t5,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2442,
            columnNumber: 11
        }, this);
        $[59] = t11;
        $[60] = t4;
        $[61] = t5;
        $[62] = t12;
    } else {
        t12 = $[62];
    }
    let t13;
    if ($[63] !== t12 || $[64] !== t6 || $[65] !== t7 || $[66] !== t8 || $[67] !== t9) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t6,
            children: [
                t7,
                t8,
                t9,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2452,
            columnNumber: 11
        }, this);
        $[63] = t12;
        $[64] = t6;
        $[65] = t7;
        $[66] = t8;
        $[67] = t9;
        $[68] = t13;
    } else {
        t13 = $[68];
    }
    let t14;
    if ($[69] !== t10 || $[70] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t10,
            children: t13
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2464,
            columnNumber: 11
        }, this);
        $[69] = t10;
        $[70] = t13;
        $[71] = t14;
    } else {
        t14 = $[71];
    }
    let t15;
    if ($[72] !== onClose) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "btn btn-secondary",
            onClick: onClose,
            children: "Close"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2473,
            columnNumber: 11
        }, this);
        $[72] = onClose;
        $[73] = t15;
    } else {
        t15 = $[73];
    }
    let t16;
    if ($[74] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            className: "btn btn-primary",
            onClick: _PreviewTemplateModalContentButtonOnClick,
            style: {
                background: "#235F42",
                borderColor: "#1B4B34"
            },
            children: "Print / Save PDF"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2481,
            columnNumber: 11
        }, this);
        $[74] = t16;
    } else {
        t16 = $[74];
    }
    let t17;
    if ($[75] !== t15) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-footer",
            children: [
                t15,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2491,
            columnNumber: 11
        }, this);
        $[75] = t15;
        $[76] = t17;
    } else {
        t17 = $[76];
    }
    let t18;
    if ($[77] !== t14 || $[78] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t14,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/StudioModals.tsx",
            lineNumber: 2499,
            columnNumber: 11
        }, this);
        $[77] = t14;
        $[78] = t17;
        $[79] = t18;
    } else {
        t18 = $[79];
    }
    return t18;
}
_c9 = PreviewTemplateModalContent;
function _PreviewTemplateModalContentButtonOnClick() {
    return window.print();
}
function _PreviewTemplateModalContentAnonymous(f) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: [
                    f.label || f.key,
                    ":"
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/StudioModals.tsx",
                lineNumber: 2512,
                columnNumber: 27
            }, this),
            " ",
            f.value || "\u2014"
        ]
    }, f.key, true, {
        fileName: "[project]/src/features/office-config/StudioModals.tsx",
        lineNumber: 2512,
        columnNumber: 10
    }, this);
}
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9;
__turbopack_context__.k.register(_c, "CreateTemplateModalContent");
__turbopack_context__.k.register(_c1, "AddRowModalContent");
__turbopack_context__.k.register(_c2, "AddChargeModalContent");
__turbopack_context__.k.register(_c3, "AddSectionModalContent");
__turbopack_context__.k.register(_c4, "AddHeaderFieldModalContent");
__turbopack_context__.k.register(_c5, "RenameTokenModalContent");
__turbopack_context__.k.register(_c6, "EditFormulaModalContent");
__turbopack_context__.k.register(_c7, "AddConstantModalContent");
__turbopack_context__.k.register(_c8, "PrepopulateFileModalContent");
__turbopack_context__.k.register(_c9, "PreviewTemplateModalContent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/office-config/TemplateDirectory.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TemplateDirectory",
    ()=>TemplateDirectory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/StoreProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/UiFeedbackProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icons.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SegmentedPills$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/SegmentedPills.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$StudioModals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/office-config/StudioModals.tsx [app-client] (ecmascript)");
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
function TemplateDirectory(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(71);
    if ($[0] !== "8b0b1bfaaad3592cf43e5d7edcabeaa598660d83930b9e643c4a14b82fbbd943") {
        for(let $i = 0; $i < 71; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "8b0b1bfaaad3592cf43e5d7edcabeaa598660d83930b9e643c4a14b82fbbd943";
    }
    const { officeId, onOpenStudio } = t0;
    const { store, mutate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQrewStore"])();
    const { showToast, openModal, closeModal, confirmDialog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUiFeedback"])();
    const [searchTerm, setSearchTerm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [statusFilter, setStatusFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("active");
    let t1;
    if ($[1] !== officeId || $[2] !== store) {
        t1 = store.getInvoiceTemplates(officeId);
        $[1] = officeId;
        $[2] = store;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const templates = t1;
    let active;
    let archived;
    let t2;
    if ($[4] !== searchTerm || $[5] !== statusFilter || $[6] !== templates) {
        active = templates.filter(_TemplateDirectoryTemplatesFilter);
        archived = templates.filter(_TemplateDirectoryTemplatesFilter2);
        const q = searchTerm.trim().toLowerCase();
        t2 = (statusFilter === "archived" ? archived : active).filter({
            "TemplateDirectory[(anonymous)()]": (t_1)=>{
                if (!q) {
                    return true;
                }
                return t_1.name.toLowerCase().includes(q) || t_1.code.toLowerCase().includes(q) || (t_1.description || "").toLowerCase().includes(q);
            }
        }["TemplateDirectory[(anonymous)()]"]);
        $[4] = searchTerm;
        $[5] = statusFilter;
        $[6] = templates;
        $[7] = active;
        $[8] = archived;
        $[9] = t2;
    } else {
        active = $[7];
        archived = $[8];
        t2 = $[9];
    }
    const list = t2;
    let t3;
    if ($[10] !== active.length || $[11] !== archived.length || $[12] !== list) {
        t3 = {
            activeCount: active.length,
            archivedCount: archived.length,
            filtered: list
        };
        $[10] = active.length;
        $[11] = archived.length;
        $[12] = list;
        $[13] = t3;
    } else {
        t3 = $[13];
    }
    const { activeCount, archivedCount, filtered } = t3;
    let t4;
    if ($[14] !== closeModal || $[15] !== mutate || $[16] !== officeId || $[17] !== onOpenStudio || $[18] !== openModal || $[19] !== showToast || $[20] !== templates.length) {
        t4 = ({
            "TemplateDirectory[handleOpenCreateModal]": ()=>{
                const count = templates.length + 1;
                openModal({
                    title: "Create New Invoice Template",
                    content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$StudioModals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CreateTemplateModalContent"], {
                        defaultName: `Custom Template ${count}`,
                        defaultCode: `INV-26-${String(count).padStart(3, "0")}`,
                        onCancel: closeModal,
                        onCreate: {
                            "TemplateDirectory[handleOpenCreateModal > <CreateTemplateModalContent>.onCreate]": (draftTemplate)=>{
                                const created = mutate({
                                    "TemplateDirectory[handleOpenCreateModal > <CreateTemplateModalContent>.onCreate > mutate()]": (s)=>s.createInvoiceTemplate(officeId, draftTemplate)
                                }["TemplateDirectory[handleOpenCreateModal > <CreateTemplateModalContent>.onCreate > mutate()]"]);
                                closeModal();
                                showToast(`Template "${created.name}" created!`, "success");
                                onOpenStudio(created);
                            }
                        }["TemplateDirectory[handleOpenCreateModal > <CreateTemplateModalContent>.onCreate]"]
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                        lineNumber: 103,
                        columnNumber: 20
                    }, this)
                });
            }
        })["TemplateDirectory[handleOpenCreateModal]"];
        $[14] = closeModal;
        $[15] = mutate;
        $[16] = officeId;
        $[17] = onOpenStudio;
        $[18] = openModal;
        $[19] = showToast;
        $[20] = templates.length;
        $[21] = t4;
    } else {
        t4 = $[21];
    }
    const handleOpenCreateModal = t4;
    let t5;
    if ($[22] !== mutate || $[23] !== showToast) {
        t5 = ({
            "TemplateDirectory[handleArchive]": (tpl)=>{
                mutate({
                    "TemplateDirectory[handleArchive > mutate()]": (s_0)=>s_0.archiveInvoiceTemplate(tpl.id)
                }["TemplateDirectory[handleArchive > mutate()]"]);
                showToast(`Template "${tpl.name}" moved to archives.`, "info");
            }
        })["TemplateDirectory[handleArchive]"];
        $[22] = mutate;
        $[23] = showToast;
        $[24] = t5;
    } else {
        t5 = $[24];
    }
    const handleArchive = t5;
    let t6;
    if ($[25] !== mutate || $[26] !== showToast) {
        t6 = ({
            "TemplateDirectory[handleRestore]": (tpl_0)=>{
                mutate({
                    "TemplateDirectory[handleRestore > mutate()]": (s_1)=>s_1.unarchiveInvoiceTemplate(tpl_0.id)
                }["TemplateDirectory[handleRestore > mutate()]"]);
                showToast(`Template "${tpl_0.name}" restored to Active.`, "success");
            }
        })["TemplateDirectory[handleRestore]"];
        $[25] = mutate;
        $[26] = showToast;
        $[27] = t6;
    } else {
        t6 = $[27];
    }
    const handleRestore = t6;
    let t7;
    if ($[28] !== confirmDialog || $[29] !== mutate || $[30] !== showToast) {
        t7 = ({
            "TemplateDirectory[handleDelete]": (tpl_1)=>{
                confirmDialog({
                    title: "Delete Template Permanently",
                    message: `Are you sure you want to permanently delete template "${tpl_1.name}" (${tpl_1.code})? This action cannot be undone.`,
                    confirmText: "Delete Template",
                    confirmClass: "btn-danger",
                    onConfirm: ()=>{
                        mutate({
                            "TemplateDirectory[handleDelete > <anonymous> > mutate()]": (s_2)=>s_2.deleteInvoiceTemplate(tpl_1.id)
                        }["TemplateDirectory[handleDelete > <anonymous> > mutate()]"]);
                        showToast(`Template "${tpl_1.name}" deleted.`, "info");
                    }
                });
            }
        })["TemplateDirectory[handleDelete]"];
        $[28] = confirmDialog;
        $[29] = mutate;
        $[30] = showToast;
        $[31] = t7;
    } else {
        t7 = $[31];
    }
    const handleDelete = t7;
    let t8;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "page-title",
            style: {
                margin: 0,
                fontSize: "22px",
                fontWeight: 800
            },
            children: "Invoice Templates"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 190,
            columnNumber: 10
        }, this);
        $[32] = t8;
    } else {
        t8 = $[32];
    }
    let t9;
    if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t8,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "page-subtitle",
                    style: {
                        margin: "4px 0 0 0",
                        fontSize: "13.5px",
                        color: "var(--color-text-muted)"
                    },
                    children: "Build and manage reusable invoice structures, variable tokens, and formulas."
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                    lineNumber: 201,
                    columnNumber: 19
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 201,
            columnNumber: 10
        }, this);
        $[33] = t9;
    } else {
        t9 = $[33];
    }
    let t10;
    if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = {
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: "#235F42",
            borderColor: "#1B4B34"
        };
        $[34] = t10;
    } else {
        t10 = $[34];
    }
    let t11;
    let t12;
    if ($[35] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
            name: "plus",
            size: 15
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 226,
            columnNumber: 11
        }, this);
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Create Template"
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 227,
            columnNumber: 11
        }, this);
        $[35] = t11;
        $[36] = t12;
    } else {
        t11 = $[35];
        t12 = $[36];
    }
    let t13;
    if ($[37] !== handleOpenCreateModal) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
            className: "tpl-directory-header",
            children: [
                t9,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "btn btn-primary",
                    id: "btn-create-template-trigger",
                    style: t10,
                    onClick: handleOpenCreateModal,
                    children: [
                        t11,
                        t12
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                    lineNumber: 236,
                    columnNumber: 56
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 236,
            columnNumber: 11
        }, this);
        $[37] = handleOpenCreateModal;
        $[38] = t13;
    } else {
        t13 = $[38];
    }
    let t14;
    if ($[39] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
            name: "search",
            size: 15
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 244,
            columnNumber: 11
        }, this);
        $[39] = t14;
    } else {
        t14 = $[39];
    }
    let t15;
    if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = ({
            "TemplateDirectory[<input>.onChange]": (e)=>setSearchTerm(e.target.value)
        })["TemplateDirectory[<input>.onChange]"];
        $[40] = t15;
    } else {
        t15 = $[40];
    }
    let t16;
    if ($[41] !== searchTerm) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "tpl-search-box",
            children: [
                t14,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "search",
                    id: "tpl-search-input",
                    className: "tpl-search-input",
                    value: searchTerm,
                    onChange: t15,
                    placeholder: "Search templates by name, index, description...",
                    "aria-label": "Search invoice templates"
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                    lineNumber: 260,
                    columnNumber: 48
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 260,
            columnNumber: 11
        }, this);
        $[41] = searchTerm;
        $[42] = t16;
    } else {
        t16 = $[42];
    }
    const t17 = `Active (${activeCount})`;
    let t18;
    if ($[43] !== t17) {
        t18 = {
            id: "active",
            label: t17
        };
        $[43] = t17;
        $[44] = t18;
    } else {
        t18 = $[44];
    }
    const t19 = `Archived (${archivedCount})`;
    let t20;
    if ($[45] !== t19) {
        t20 = {
            id: "archived",
            label: t19
        };
        $[45] = t19;
        $[46] = t20;
    } else {
        t20 = $[46];
    }
    let t21;
    if ($[47] !== t18 || $[48] !== t20) {
        t21 = [
            t18,
            t20
        ];
        $[47] = t18;
        $[48] = t20;
        $[49] = t21;
    } else {
        t21 = $[49];
    }
    let t22;
    if ($[50] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = ({
            "TemplateDirectory[<SegmentedPills>.onChange]": (next)=>setStatusFilter(next === "archived" ? "archived" : "active")
        })["TemplateDirectory[<SegmentedPills>.onChange]"];
        $[50] = t22;
    } else {
        t22 = $[50];
    }
    let t23;
    if ($[51] !== statusFilter || $[52] !== t21) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SegmentedPills$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SegmentedPills"], {
            id: "tpl-status-filter-pills",
            ariaLabel: "Filter templates by status",
            activeId: statusFilter,
            options: t21,
            onChange: t22
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 310,
            columnNumber: 11
        }, this);
        $[51] = statusFilter;
        $[52] = t21;
        $[53] = t23;
    } else {
        t23 = $[53];
    }
    let t24;
    if ($[54] !== t16 || $[55] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "tpl-filter-bar",
            children: [
                t16,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 319,
            columnNumber: 11
        }, this);
        $[54] = t16;
        $[55] = t23;
        $[56] = t24;
    } else {
        t24 = $[56];
    }
    let t25;
    if ($[57] === Symbol.for("react.memo_cache_sentinel")) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        style: {
                            minWidth: "180px"
                        },
                        children: "Template Name"
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                        lineNumber: 328,
                        columnNumber: 22
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        style: {
                            width: "110px"
                        },
                        children: "Type"
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                        lineNumber: 330,
                        columnNumber: 30
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        style: {
                            width: "150px"
                        },
                        children: "Index"
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                        lineNumber: 332,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        style: {
                            width: "140px"
                        },
                        children: "Default Currency"
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                        lineNumber: 334,
                        columnNumber: 22
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        children: "Description"
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                        lineNumber: 336,
                        columnNumber: 33
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        style: {
                            width: "130px"
                        },
                        children: "Last Updated"
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                        lineNumber: 336,
                        columnNumber: 53
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                        style: {
                            width: "100px",
                            textAlign: "center"
                        },
                        children: "Actions"
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                        lineNumber: 338,
                        columnNumber: 29
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                lineNumber: 328,
                columnNumber: 18
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 328,
            columnNumber: 11
        }, this);
        $[57] = t25;
    } else {
        t25 = $[57];
    }
    let t26;
    if ($[58] !== filtered || $[59] !== handleArchive || $[60] !== handleDelete || $[61] !== handleRestore || $[62] !== onOpenStudio || $[63] !== statusFilter) {
        t26 = filtered.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                colSpan: 7,
                style: {
                    padding: "36px",
                    textAlign: "center",
                    color: "var(--color-text-muted)"
                },
                children: statusFilter === "archived" ? "No archived templates found." : "No active templates found. Click \"Create Template\" to get started."
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                lineNumber: 348,
                columnNumber: 39
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 348,
            columnNumber: 35
        }, this) : filtered.map({
            "TemplateDirectory[filtered.map()]": (tpl_2)=>{
                const resolvedType = (tpl_2.type || tpl_2.tag || (tpl_2.isDefault ? "standard" : "custom")).toLowerCase().includes("standard") ? "standard" : "custom";
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                    className: "tpl-row-item",
                    "data-tplid": tpl_2.id,
                    style: {
                        cursor: "pointer"
                    },
                    onClick: {
                        "TemplateDirectory[filtered.map() > <tr>.onClick]": (e_0)=>{
                            const target = e_0.target;
                            if (target.closest("button, a, input, select, textarea, .icon-btn")) {
                                return;
                            }
                            onOpenStudio(tpl_2);
                        }
                    }["TemplateDirectory[filtered.map() > <tr>.onClick]"],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "tpl-name-cell",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "tpl-name-title",
                                    children: tpl_2.name
                                }, void 0, false, {
                                    fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                    lineNumber: 365,
                                    columnNumber: 99
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                lineNumber: 365,
                                columnNumber: 68
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                            lineNumber: 365,
                            columnNumber: 64
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `cell-type-text ${resolvedType === "standard" ? "type-standard" : "type-custom"}`,
                                children: resolvedType.toUpperCase()
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                lineNumber: 365,
                                columnNumber: 166
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                            lineNumber: 365,
                            columnNumber: 162
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "cell-index-text",
                                children: tpl_2.code
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                lineNumber: 365,
                                columnNumber: 310
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                            lineNumber: 365,
                            columnNumber: 306
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "cell-currency-text",
                                children: [
                                    tpl_2.currency || "USD",
                                    " (",
                                    tpl_2.currencySymbol || "$",
                                    ")"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                lineNumber: 365,
                                columnNumber: 372
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                            lineNumber: 365,
                            columnNumber: 368
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                            className: "tpl-desc-cell",
                            title: tpl_2.description || "\u2014",
                            children: tpl_2.description || "\u2014"
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                            lineNumber: 365,
                            columnNumber: 478
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                            style: {
                                whiteSpace: "nowrap",
                                color: "var(--color-text-muted)"
                            },
                            children: tpl_2.updatedAt || "\u2014"
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                            lineNumber: 365,
                            columnNumber: 582
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "tpl-actions-cell",
                                children: statusFilter === "archived" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "icon-btn btn-action-restore btn-restore-tpl",
                                            title: "Restore Template",
                                            "aria-label": `Restore ${tpl_2.name}`,
                                            onClick: {
                                                "TemplateDirectory[filtered.map() > <button>.onClick]": ()=>handleRestore(tpl_2)
                                            }["TemplateDirectory[filtered.map() > <button>.onClick]"],
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                                                name: "refresh",
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                                lineNumber: 370,
                                                columnNumber: 76
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                            lineNumber: 368,
                                            columnNumber: 119
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "icon-btn btn-action-delete btn-delete-tpl",
                                            title: "Delete Permanently",
                                            "aria-label": `Delete ${tpl_2.name}`,
                                            onClick: {
                                                "TemplateDirectory[filtered.map() > <button>.onClick]": ()=>handleDelete(tpl_2)
                                            }["TemplateDirectory[filtered.map() > <button>.onClick]"],
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                                                name: "trash",
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                                lineNumber: 372,
                                                columnNumber: 76
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                            lineNumber: 370,
                                            columnNumber: 122
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                    lineNumber: 368,
                                    columnNumber: 117
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "icon-btn btn-action-edit btn-open-builder",
                                            title: "Open Template Studio",
                                            "aria-label": `Open Studio for ${tpl_2.name}`,
                                            onClick: {
                                                "TemplateDirectory[filtered.map() > <button>.onClick]": ()=>onOpenStudio(tpl_2)
                                            }["TemplateDirectory[filtered.map() > <button>.onClick]"],
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                                                name: "edit",
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                                lineNumber: 374,
                                                columnNumber: 76
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                            lineNumber: 372,
                                            columnNumber: 128
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "icon-btn btn-action-archive btn-archive-tpl",
                                            title: "Archive Template",
                                            "aria-label": `Archive ${tpl_2.name}`,
                                            onClick: {
                                                "TemplateDirectory[filtered.map() > <button>.onClick]": ()=>handleArchive(tpl_2)
                                            }["TemplateDirectory[filtered.map() > <button>.onClick]"],
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QrewIcon"], {
                                                name: "archive",
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                                lineNumber: 376,
                                                columnNumber: 76
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                            lineNumber: 374,
                                            columnNumber: 119
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                    lineNumber: 372,
                                    columnNumber: 126
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                                lineNumber: 368,
                                columnNumber: 52
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                            lineNumber: 368,
                            columnNumber: 48
                        }, this)
                    ]
                }, tpl_2.id, true, {
                    fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                    lineNumber: 355,
                    columnNumber: 16
                }, this);
            }
        }["TemplateDirectory[filtered.map()]"]);
        $[58] = filtered;
        $[59] = handleArchive;
        $[60] = handleDelete;
        $[61] = handleRestore;
        $[62] = onOpenStudio;
        $[63] = statusFilter;
        $[64] = t26;
    } else {
        t26 = $[64];
    }
    let t27;
    if ($[65] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "tpl-table-wrap",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                className: "tpl-directory-table",
                children: [
                    t25,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                        children: t26
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                        lineNumber: 391,
                        columnNumber: 87
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
                lineNumber: 391,
                columnNumber: 43
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 391,
            columnNumber: 11
        }, this);
        $[65] = t26;
        $[66] = t27;
    } else {
        t27 = $[66];
    }
    let t28;
    if ($[67] !== t13 || $[68] !== t24 || $[69] !== t27) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "tpl-directory-container",
            children: [
                t13,
                t24,
                t27
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/TemplateDirectory.tsx",
            lineNumber: 399,
            columnNumber: 11
        }, this);
        $[67] = t13;
        $[68] = t24;
        $[69] = t27;
        $[70] = t28;
    } else {
        t28 = $[70];
    }
    return t28;
}
_s(TemplateDirectory, "vbY33/DkplfOpoSQd+/TFQigFJM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQrewStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUiFeedback"]
    ];
});
_c = TemplateDirectory;
function _TemplateDirectoryTemplatesFilter2(t_0) {
    return t_0.status === "Archived";
}
function _TemplateDirectoryTemplatesFilter(t) {
    return t.status !== "Archived";
}
var _c;
__turbopack_context__.k.register(_c, "TemplateDirectory");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/office-config/TokenPoolSidebar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TokenPoolSidebar",
    ()=>TokenPoolSidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/StoreProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/UiFeedbackProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dag-formula-engine.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/routes.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/office-config/header-grid.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$StudioModals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/office-config/StudioModals.tsx [app-client] (ecmascript)");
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
const EXPENSE_CATEGORY_TOKENS = [
    {
        token: "LEVY_FUND",
        label: "Levy Fund 16.53"
    },
    {
        token: "MMD",
        label: "MMD 0"
    },
    {
        token: "TRANSPORTATION",
        label: "Transportation 0"
    },
    {
        token: "OFFICE",
        label: "Office 0"
    },
    {
        token: "OTHERS",
        label: "Others 0"
    }
];
function TokenPoolSidebar(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(55);
    if ($[0] !== "1f327c57a322c1a21aa67142d034a685330aab0164a60c350b86727c8cc19b77") {
        for(let $i = 0; $i < 55; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1f327c57a322c1a21aa67142d034a685330aab0164a60c350b86727c8cc19b77";
    }
    const { officeId, tenantId, template, evaluatedTokens, sidebarOpen, onCloseSidebar, onInsertToken, onChangeTemplate, onDragPremadeStart } = t0;
    const { store } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQrewStore"])();
    const { showToast, openModal, closeModal } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUiFeedback"])();
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("tokens");
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {};
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const [sectionTokenViews, setSectionTokenViews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    let t2;
    let t3;
    let t4;
    let t5;
    let t6;
    if ($[2] !== activeTab || $[3] !== closeModal || $[4] !== evaluatedTokens || $[5] !== officeId || $[6] !== onChangeTemplate || $[7] !== onCloseSidebar || $[8] !== onDragPremadeStart || $[9] !== onInsertToken || $[10] !== openModal || $[11] !== sectionTokenViews || $[12] !== showToast || $[13] !== sidebarOpen || $[14] !== store || $[15] !== template || $[16] !== tenantId) {
        const catalog = store.getPremadeDeliverables();
        const operationalFiles = store.getOperationalFiles(officeId);
        let t7;
        if ($[22] !== closeModal || $[23] !== onChangeTemplate || $[24] !== openModal || $[25] !== showToast || $[26] !== template) {
            t7 = ({
                "TokenPoolSidebar[handleOpenAddConstant]": (scope)=>{
                    openModal({
                        title: `Add ${scope} Constant`,
                        content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$StudioModals$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AddConstantModalContent"], {
                            scopeLabel: scope,
                            defaultValue: scope === "Global" ? "100" : "50",
                            onCancel: closeModal,
                            onSave: {
                                "TokenPoolSidebar[handleOpenAddConstant > <AddConstantModalContent>.onSave]": (token, value)=>{
                                    const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cloneTemplate"])(template);
                                    if (scope === "Global") {
                                        if (!next.globalConstants) {
                                            next.globalConstants = {};
                                        }
                                        next.globalConstants[token] = value;
                                    } else {
                                        if (!next.localConstants) {
                                            next.localConstants = {};
                                        }
                                        next.localConstants[token] = value;
                                    }
                                    onChangeTemplate(next);
                                    closeModal();
                                    showToast(`${scope} Constant "${token} = ${value}" added.`, "success");
                                }
                            }["TokenPoolSidebar[handleOpenAddConstant > <AddConstantModalContent>.onSave]"]
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                            lineNumber: 91,
                            columnNumber: 22
                        }, this)
                    });
                }
            })["TokenPoolSidebar[handleOpenAddConstant]"];
            $[22] = closeModal;
            $[23] = onChangeTemplate;
            $[24] = openModal;
            $[25] = showToast;
            $[26] = template;
            $[27] = t7;
        } else {
            t7 = $[27];
        }
        const handleOpenAddConstant = t7;
        t4 = `studio-sidebar docked-token-pool ${sidebarOpen ? "" : "collapsed"}`;
        t5 = "docked-token-pool";
        let t8;
        if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
            t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "# Token Pool"
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                lineNumber: 127,
                columnNumber: 12
            }, this);
            $[28] = t8;
        } else {
            t8 = $[28];
        }
        let t9;
        if ($[29] !== onCloseSidebar) {
            t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "token-pool-title",
                children: [
                    t8,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "sidebar-close-btn",
                        id: "btn-close-sidebar",
                        title: "Close Sidebar",
                        "aria-label": "Close Sidebar",
                        onClick: onCloseSidebar,
                        children: "×"
                    }, void 0, false, {
                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                        lineNumber: 134,
                        columnNumber: 50
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                lineNumber: 134,
                columnNumber: 12
            }, this);
            $[29] = onCloseSidebar;
            $[30] = t9;
        } else {
            t9 = $[30];
        }
        const t10 = `token-tab-btn ${activeTab === "tokens" ? "active" : ""}`;
        let t11;
        if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
            t11 = ({
                "TokenPoolSidebar[<button>.onClick]": ()=>setActiveTab("tokens")
            })["TokenPoolSidebar[<button>.onClick]"];
            $[31] = t11;
        } else {
            t11 = $[31];
        }
        let t12;
        if ($[32] !== t10) {
            t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: t10,
                onClick: t11,
                children: "Tokens"
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                lineNumber: 152,
                columnNumber: 13
            }, this);
            $[32] = t10;
            $[33] = t12;
        } else {
            t12 = $[33];
        }
        const t13 = `token-tab-btn ${activeTab === "catalog" ? "active" : ""}`;
        let t14;
        if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
            t14 = ({
                "TokenPoolSidebar[<button>.onClick]": ()=>setActiveTab("catalog")
            })["TokenPoolSidebar[<button>.onClick]"];
            $[34] = t14;
        } else {
            t14 = $[34];
        }
        let t15;
        if ($[35] !== t13) {
            t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: t13,
                onClick: t14,
                children: "📦 Catalog"
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                lineNumber: 170,
                columnNumber: 13
            }, this);
            $[35] = t13;
            $[36] = t15;
        } else {
            t15 = $[36];
        }
        const t16 = `token-tab-btn ${activeTab === "files" ? "active" : ""}`;
        let t17;
        if ($[37] === Symbol.for("react.memo_cache_sentinel")) {
            t17 = ({
                "TokenPoolSidebar[<button>.onClick]": ()=>setActiveTab("files")
            })["TokenPoolSidebar[<button>.onClick]"];
            $[37] = t17;
        } else {
            t17 = $[37];
        }
        let t18;
        if ($[38] !== t16) {
            t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: t16,
                onClick: t17,
                children: "⚡ Projects"
            }, void 0, false, {
                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                lineNumber: 188,
                columnNumber: 13
            }, this);
            $[38] = t16;
            $[39] = t18;
        } else {
            t18 = $[39];
        }
        let t19;
        if ($[40] !== t12 || $[41] !== t15 || $[42] !== t18) {
            t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "token-pool-tabs",
                children: [
                    t12,
                    t15,
                    t18
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                lineNumber: 196,
                columnNumber: 13
            }, this);
            $[40] = t12;
            $[41] = t15;
            $[42] = t18;
            $[43] = t19;
        } else {
            t19 = $[43];
        }
        if ($[44] !== t19 || $[45] !== t9) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "token-pool-header",
                children: [
                    t9,
                    t19
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                lineNumber: 205,
                columnNumber: 12
            }, this);
            $[44] = t19;
            $[45] = t9;
            $[46] = t6;
        } else {
            t6 = $[46];
        }
        t2 = "token-pool-body";
        t3 = activeTab === "tokens" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "token-group-card",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "token-group-header",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "token-group-title",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "GLOBAL CONSTANTS"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                            lineNumber: 213,
                                            columnNumber: 143
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: 10,
                                                color: "var(--color-text-muted)"
                                            },
                                            children: "ⓘ"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                            lineNumber: 213,
                                            columnNumber: 172
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                    lineNumber: 213,
                                    columnNumber: 107
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "btn btn-secondary btn-sm",
                                    id: "btn-add-global-const",
                                    style: {
                                        fontSize: 10,
                                        padding: "1px 6px",
                                        height: "auto"
                                    },
                                    onClick: {
                                        "TokenPoolSidebar[<button>.onClick]": ()=>handleOpenAddConstant("Global")
                                    }["TokenPoolSidebar[<button>.onClick]"],
                                    children: "+"
                                }, void 0, false, {
                                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                    lineNumber: 216,
                                    columnNumber: 31
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                            lineNumber: 213,
                            columnNumber: 71
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "token-items-list",
                            children: Object.entries(template.globalConstants || {}).map({
                                "TokenPoolSidebar[(anonymous)()]": (t20)=>{
                                    const [key, val] = t20;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "token-pill-item pool-insertable-token",
                                        title: `Click to insert ${key} into active formula`,
                                        onClick: {
                                            "TokenPoolSidebar[(anonymous)() > <button>.onClick]": ()=>onInsertToken(key)
                                        }["TokenPoolSidebar[(anonymous)() > <button>.onClick]"],
                                        style: {
                                            width: "100%",
                                            textAlign: "left",
                                            background: "transparent",
                                            border: "none"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "token-pill-name",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "token-pill-dot"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                        lineNumber: 232,
                                                        columnNumber: 52
                                                    }, this),
                                                    key
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 232,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "token-pill-val",
                                                children: val
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 232,
                                                columnNumber: 99
                                            }, this)
                                        ]
                                    }, key, true, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 225,
                                        columnNumber: 22
                                    }, this);
                                }
                            }["TokenPoolSidebar[(anonymous)()]"])
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                            lineNumber: 222,
                            columnNumber: 68
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                    lineNumber: 213,
                    columnNumber: 37
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "token-group-card",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "token-group-header",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "token-group-title",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "TEMPLATE CONSTANTS"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                            lineNumber: 234,
                                            columnNumber: 167
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: 10,
                                                color: "var(--color-text-muted)"
                                            },
                                            children: "ⓘ"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                            lineNumber: 234,
                                            columnNumber: 198
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                    lineNumber: 234,
                                    columnNumber: 131
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "btn btn-secondary btn-sm",
                                    id: "btn-add-local-const",
                                    style: {
                                        fontSize: 10,
                                        padding: "1px 6px",
                                        height: "auto"
                                    },
                                    onClick: {
                                        "TokenPoolSidebar[<button>.onClick]": ()=>handleOpenAddConstant("Template")
                                    }["TokenPoolSidebar[<button>.onClick]"],
                                    children: "+"
                                }, void 0, false, {
                                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                    lineNumber: 237,
                                    columnNumber: 31
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                            lineNumber: 234,
                            columnNumber: 95
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "token-items-list",
                            children: Object.keys(template.localConstants || {}).length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontSize: 11,
                                    color: "var(--color-text-muted)",
                                    fontStyle: "italic",
                                    padding: 4
                                },
                                children: "No template constants"
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                lineNumber: 243,
                                columnNumber: 161
                            }, this) : Object.entries(template.localConstants || {}).map({
                                "TokenPoolSidebar[(anonymous)()]": (t21)=>{
                                    const [key_0, val_0] = t21;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "token-pill-item pool-insertable-token",
                                        title: `Click to insert ${key_0} into active formula`,
                                        onClick: {
                                            "TokenPoolSidebar[(anonymous)() > <button>.onClick]": ()=>onInsertToken(key_0)
                                        }["TokenPoolSidebar[(anonymous)() > <button>.onClick]"],
                                        style: {
                                            width: "100%",
                                            textAlign: "left",
                                            background: "transparent",
                                            border: "none"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "token-pill-name",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "token-pill-dot",
                                                        style: {
                                                            background: "#78618A"
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                        lineNumber: 258,
                                                        columnNumber: 52
                                                    }, this),
                                                    key_0
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 258,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "token-pill-val",
                                                children: val_0
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 260,
                                                columnNumber: 38
                                            }, this)
                                        ]
                                    }, key_0, true, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 251,
                                        columnNumber: 22
                                    }, this);
                                }
                            }["TokenPoolSidebar[(anonymous)()]"])
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                            lineNumber: 243,
                            columnNumber: 68
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                    lineNumber: 234,
                    columnNumber: 61
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "token-group-card",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "token-group-header",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "token-group-title",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "FILE DETAILS"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 262,
                                        columnNumber: 167
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            fontSize: 10,
                                            color: "var(--color-text-muted)"
                                        },
                                        children: "ⓘ"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 262,
                                        columnNumber: 192
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                lineNumber: 262,
                                columnNumber: 131
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                            lineNumber: 262,
                            columnNumber: 95
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "token-items-list",
                            children: (template.headerFields || []).map({
                                "TokenPoolSidebar[(anonymous)()]": (f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "token-pill-item pool-insertable-token",
                                        title: `Click to insert ${f.key} into active formula`,
                                        onClick: {
                                            "TokenPoolSidebar[(anonymous)() > <button>.onClick]": ()=>onInsertToken(f.key)
                                        }["TokenPoolSidebar[(anonymous)() > <button>.onClick]"],
                                        style: {
                                            width: "100%",
                                            textAlign: "left",
                                            background: "transparent",
                                            border: "none"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "token-pill-name",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "token-pill-dot",
                                                        style: {
                                                            background: "#355C7D"
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                        lineNumber: 273,
                                                        columnNumber: 50
                                                    }, this),
                                                    f.key
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 273,
                                                columnNumber: 16
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "token-pill-val",
                                                children: f.value || "0"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 275,
                                                columnNumber: 36
                                            }, this)
                                        ]
                                    }, f.key, true, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 266,
                                        columnNumber: 53
                                    }, this)
                            }["TokenPoolSidebar[(anonymous)()]"])
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                            lineNumber: 265,
                            columnNumber: 37
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                    lineNumber: 262,
                    columnNumber: 61
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "token-group-card",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "token-group-header",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "token-group-title",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "EXPENSE CATEGORIES"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                            lineNumber: 276,
                                            columnNumber: 167
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: 10,
                                                color: "var(--color-text-muted)"
                                            },
                                            children: "ⓘ"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                            lineNumber: 276,
                                            columnNumber: 198
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                    lineNumber: 276,
                                    columnNumber: 131
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "token-cat-pill",
                                    children: "EXP_TOTAL ▾"
                                }, void 0, false, {
                                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                    lineNumber: 279,
                                    columnNumber: 31
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                            lineNumber: 276,
                            columnNumber: 95
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "token-items-list",
                            children: EXPENSE_CATEGORY_TOKENS.map({
                                "TokenPoolSidebar[EXPENSE_CATEGORY_TOKENS.map()]": (cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "token-pill-item pool-insertable-token",
                                        onClick: {
                                            "TokenPoolSidebar[EXPENSE_CATEGORY_TOKENS.map() > <button>.onClick]": ()=>onInsertToken(cat.token)
                                        }["TokenPoolSidebar[EXPENSE_CATEGORY_TOKENS.map() > <button>.onClick]"],
                                        style: {
                                            width: "100%",
                                            textAlign: "left",
                                            background: "transparent",
                                            border: "none"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "token-pill-name",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "token-pill-dot",
                                                        style: {
                                                            background: "#9E5334"
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                        lineNumber: 287,
                                                        columnNumber: 50
                                                    }, this),
                                                    cat.token
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 287,
                                                columnNumber: 16
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "token-pill-val",
                                                children: cat.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 289,
                                                columnNumber: 40
                                            }, this)
                                        ]
                                    }, cat.token, true, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 280,
                                        columnNumber: 71
                                    }, this)
                            }["TokenPoolSidebar[EXPENSE_CATEGORY_TOKENS.map()]"])
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                            lineNumber: 279,
                            columnNumber: 88
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                marginTop: 6,
                                fontSize: 11,
                                color: "var(--color-text-muted)"
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["routes"].officeConfig(tenantId, officeId, "customize-fields"),
                                style: {
                                    color: "var(--panel-accent)",
                                    textDecoration: "none"
                                },
                                children: "Manage categories in Customize Fields &nearr;"
                            }, void 0, false, {
                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                lineNumber: 294,
                                columnNumber: 12
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                            lineNumber: 290,
                            columnNumber: 71
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                    lineNumber: 276,
                    columnNumber: 61
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "token-group-card",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "token-group-header",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "token-group-title",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "SECTIONS"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 297,
                                        columnNumber: 188
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            fontSize: 10,
                                            color: "var(--color-text-muted)"
                                        },
                                        children: "ⓘ"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 297,
                                        columnNumber: 209
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                lineNumber: 297,
                                columnNumber: 152
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                            lineNumber: 297,
                            columnNumber: 116
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "token-items-list",
                            children: (template.sections || []).map({
                                "TokenPoolSidebar[(anonymous)()]": (sec)=>{
                                    const subToken = sec.subtotal?.token || "";
                                    const subVal = evaluatedTokens.get(subToken.toUpperCase())?.value || 0;
                                    const subView = sectionTokenViews[sec.id] || "rows";
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pool-section-block",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pool-sec-header",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: 6
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `section-color-strip strip-${sec.color || "purple"}`,
                                                                style: {
                                                                    height: 12,
                                                                    width: 3
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                                lineNumber: 309,
                                                                columnNumber: 22
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                style: {
                                                                    fontSize: 11.5
                                                                },
                                                                children: sec.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                                lineNumber: 312,
                                                                columnNumber: 26
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                        lineNumber: 305,
                                                        columnNumber: 104
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "pool-sec-total",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(subVal)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                        lineNumber: 314,
                                                        columnNumber: 51
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 305,
                                                columnNumber: 71
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pool-sec-subtoggles",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        className: `pool-toggle-pill ${subView === "rows" ? "active" : ""}`,
                                                        onClick: {
                                                            "TokenPoolSidebar[(anonymous)() > <button>.onClick]": ()=>setSectionTokenViews({
                                                                    "TokenPoolSidebar[(anonymous)() > <button>.onClick > setSectionTokenViews()]": (prev)=>({
                                                                            ...prev,
                                                                            [sec.id]: "rows"
                                                                        })
                                                                }["TokenPoolSidebar[(anonymous)() > <button>.onClick > setSectionTokenViews()]"])
                                                        }["TokenPoolSidebar[(anonymous)() > <button>.onClick]"],
                                                        children: [
                                                            "Row Tokens (",
                                                            (sec.rows || []).length,
                                                            ")"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                        lineNumber: 314,
                                                        columnNumber: 158
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        className: `pool-toggle-pill ${subView === "sections" ? "active" : ""}`,
                                                        onClick: {
                                                            "TokenPoolSidebar[(anonymous)() > <button>.onClick]": ()=>setSectionTokenViews({
                                                                    "TokenPoolSidebar[(anonymous)() > <button>.onClick > setSectionTokenViews()]": (prev_0)=>({
                                                                            ...prev_0,
                                                                            [sec.id]: "sections"
                                                                        })
                                                                }["TokenPoolSidebar[(anonymous)() > <button>.onClick > setSectionTokenViews()]"])
                                                        }["TokenPoolSidebar[(anonymous)() > <button>.onClick]"],
                                                        children: "Section Tokens"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                        lineNumber: 321,
                                                        columnNumber: 123
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 314,
                                                columnNumber: 121
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pool-tokens-sublist",
                                                children: subView === "rows" ? (sec.rows || []).map({
                                                    "TokenPoolSidebar[(anonymous)() > (anonymous)()]": (r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            className: "token-pill-item pool-insertable-token",
                                                            style: {
                                                                fontSize: 11,
                                                                padding: "2px 6px",
                                                                width: "100%",
                                                                textAlign: "left",
                                                                background: "transparent",
                                                                border: "none"
                                                            },
                                                            onClick: {
                                                                "TokenPoolSidebar[(anonymous)() > (anonymous)() > <button>.onClick]": ()=>onInsertToken(r.token)
                                                            }["TokenPoolSidebar[(anonymous)() > (anonymous)() > <button>.onClick]"],
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: [
                                                                        "• ",
                                                                        r.token,
                                                                        " ›"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                                    lineNumber: 338,
                                                                    columnNumber: 94
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    style: {
                                                                        color: "var(--color-text-muted)"
                                                                    },
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(evaluatedTokens.get(r.token.toUpperCase())?.value || 0)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                                    lineNumber: 338,
                                                                    columnNumber: 120
                                                                }, this)
                                                            ]
                                                        }, r.id, true, {
                                                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                            lineNumber: 329,
                                                            columnNumber: 77
                                                        }, this)
                                                }["TokenPoolSidebar[(anonymous)() > (anonymous)()]"]) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        subToken ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            type: "button",
                                                            className: "token-pill-item pool-insertable-token",
                                                            style: {
                                                                fontSize: 11,
                                                                padding: "2px 6px",
                                                                width: "100%",
                                                                textAlign: "left",
                                                                background: "transparent",
                                                                border: "none"
                                                            },
                                                            onClick: {
                                                                "TokenPoolSidebar[(anonymous)() > <button>.onClick]": ()=>onInsertToken(subToken)
                                                            }["TokenPoolSidebar[(anonymous)() > <button>.onClick]"],
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: [
                                                                        "Σ ",
                                                                        subToken
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                                    lineNumber: 350,
                                                                    columnNumber: 78
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    style: {
                                                                        fontWeight: 600,
                                                                        color: "var(--panel-accent)"
                                                                    },
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(subVal)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                                    lineNumber: 350,
                                                                    columnNumber: 103
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                            lineNumber: 341,
                                                            columnNumber: 89
                                                        }, this) : null,
                                                        (sec.charges || []).map({
                                                            "TokenPoolSidebar[(anonymous)() > (anonymous)()]": (c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    type: "button",
                                                                    className: "token-pill-item pool-insertable-token",
                                                                    style: {
                                                                        fontSize: 11,
                                                                        padding: "2px 6px",
                                                                        width: "100%",
                                                                        textAlign: "left",
                                                                        background: "transparent",
                                                                        border: "none"
                                                                    },
                                                                    onClick: {
                                                                        "TokenPoolSidebar[(anonymous)() > (anonymous)() > <button>.onClick]": ()=>onInsertToken(c.token)
                                                                    }["TokenPoolSidebar[(anonymous)() > (anonymous)() > <button>.onClick]"],
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: [
                                                                                "% ",
                                                                                c.token
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                                            lineNumber: 363,
                                                                            columnNumber: 96
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            style: {
                                                                                color: "var(--color-text-muted)"
                                                                            },
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(evaluatedTokens.get(c.token.toUpperCase())?.value || 0)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                                            lineNumber: 363,
                                                                            columnNumber: 120
                                                                        }, this)
                                                                    ]
                                                                }, c.id, true, {
                                                                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                                    lineNumber: 354,
                                                                    columnNumber: 79
                                                                }, this)
                                                        }["TokenPoolSidebar[(anonymous)() > (anonymous)()]"])
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                    lineNumber: 341,
                                                    columnNumber: 75
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 328,
                                                columnNumber: 105
                                            }, this)
                                        ]
                                    }, sec.id, true, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 305,
                                        columnNumber: 22
                                    }, this);
                                }
                            }["TokenPoolSidebar[(anonymous)()]"])
                        }, void 0, false, {
                            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                            lineNumber: 300,
                            columnNumber: 37
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                    lineNumber: 297,
                    columnNumber: 82
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
            lineNumber: 213,
            columnNumber: 35
        }, this) : activeTab === "catalog" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "catalog-shelf-wrap",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        fontSize: 11.5,
                        color: "var(--color-text-muted)",
                        marginBottom: 10
                    },
                    children: "Drag and drop any premade deliverable row directly into a section on the canvas."
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                    lineNumber: 368,
                    columnNumber: 129
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "catalog-items-list",
                    children: catalog.map({
                        "TokenPoolSidebar[catalog.map()]": (item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "catalog-draggable-card",
                                draggable: true,
                                onDragStart: {
                                    "TokenPoolSidebar[catalog.map() > <div>.onDragStart]": ()=>onDragPremadeStart(item)
                                }["TokenPoolSidebar[catalog.map() > <div>.onDragStart]"],
                                onDragEnd: {
                                    "TokenPoolSidebar[catalog.map() > <div>.onDragEnd]": ()=>onDragPremadeStart(null)
                                }["TokenPoolSidebar[catalog.map() > <div>.onDragEnd]"],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "catalog-card-header",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "catalog-card-token",
                                                children: item.token
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 377,
                                                columnNumber: 104
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "catalog-card-price",
                                                children: item.equation.startsWith("=") ? "Formula" : `$${item.equation}`
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 377,
                                                columnNumber: 160
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 377,
                                        columnNumber: 67
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "catalog-card-title",
                                        children: item.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 377,
                                        columnNumber: 275
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "catalog-card-footer",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "catalog-card-cat",
                                                children: item.category || "General"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 377,
                                                columnNumber: 365
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "catalog-card-drag-hint",
                                                children: "&varr; Drag to section"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 377,
                                                columnNumber: 435
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 377,
                                        columnNumber: 328
                                    }, this)
                                ]
                            }, item.token, true, {
                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                lineNumber: 373,
                                columnNumber: 54
                            }, this)
                    }["TokenPoolSidebar[catalog.map()]"])
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                    lineNumber: 372,
                    columnNumber: 96
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
            lineNumber: 368,
            columnNumber: 93
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "files-shelf-wrap",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        fontSize: 11.5,
                        color: "var(--color-text-muted)",
                        marginBottom: 10
                    },
                    children: "Select an operational project to prepopulate header fields and live values into this invoice template."
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                    lineNumber: 378,
                    columnNumber: 96
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "files-items-list",
                    children: operationalFiles.map({
                        "TokenPoolSidebar[operationalFiles.map()]": (f_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "file-select-card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "file-card-title",
                                        children: f_0.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 383,
                                        columnNumber: 109
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "file-card-meta",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "Code: ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: f_0.fileCode
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                        lineNumber: 383,
                                                        columnNumber: 203
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 383,
                                                columnNumber: 191
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "Client: ",
                                                    f_0.clientName
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 383,
                                                columnNumber: 241
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 383,
                                        columnNumber: 159
                                    }, this),
                                    f_0.vesselName ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "file-card-vessel",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "Vessel: ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: f_0.vesselName
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                        lineNumber: 383,
                                                        columnNumber: 350
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 383,
                                                columnNumber: 336
                                            }, this),
                                            " ",
                                            "| ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "GRT: ",
                                                    f_0.grt || 0
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 383,
                                                columnNumber: 397
                                            }, this),
                                            " |",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "Port: ",
                                                    f_0.portCall || "Chittagong"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                                lineNumber: 383,
                                                columnNumber: 436
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 383,
                                        columnNumber: 302
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn btn-secondary btn-sm btn-apply-file-details",
                                        style: {
                                            width: "100%",
                                            marginTop: 8,
                                            fontSize: 11.5
                                        },
                                        onClick: {
                                            "TokenPoolSidebar[operationalFiles.map() > <button>.onClick]": ()=>{
                                                onChangeTemplate((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$office$2d$config$2f$header$2d$grid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyOperationalFileToTemplate"])(template, f_0));
                                                showToast(`Applied header details from ${f_0.title}!`, "success");
                                            }
                                        }["TokenPoolSidebar[operationalFiles.map() > <button>.onClick]"],
                                        children: "Apply to Header Fields"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                        lineNumber: 383,
                                        columnNumber: 499
                                    }, this)
                                ]
                            }, f_0.id, true, {
                                fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                                lineNumber: 383,
                                columnNumber: 62
                            }, this)
                    }["TokenPoolSidebar[operationalFiles.map()]"])
                }, void 0, false, {
                    fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
                    lineNumber: 382,
                    columnNumber: 118
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
            lineNumber: 378,
            columnNumber: 62
        }, this);
        $[2] = activeTab;
        $[3] = closeModal;
        $[4] = evaluatedTokens;
        $[5] = officeId;
        $[6] = onChangeTemplate;
        $[7] = onCloseSidebar;
        $[8] = onDragPremadeStart;
        $[9] = onInsertToken;
        $[10] = openModal;
        $[11] = sectionTokenViews;
        $[12] = showToast;
        $[13] = sidebarOpen;
        $[14] = store;
        $[15] = template;
        $[16] = tenantId;
        $[17] = t2;
        $[18] = t3;
        $[19] = t4;
        $[20] = t5;
        $[21] = t6;
    } else {
        t2 = $[17];
        t3 = $[18];
        t4 = $[19];
        t5 = $[20];
        t6 = $[21];
    }
    let t7;
    if ($[47] !== t2 || $[48] !== t3) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t2,
            children: t3
        }, void 0, false, {
            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
            lineNumber: 423,
            columnNumber: 10
        }, this);
        $[47] = t2;
        $[48] = t3;
        $[49] = t7;
    } else {
        t7 = $[49];
    }
    let t8;
    if ($[50] !== t4 || $[51] !== t5 || $[52] !== t6 || $[53] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
            className: t4,
            id: t5,
            children: [
                t6,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/office-config/TokenPoolSidebar.tsx",
            lineNumber: 432,
            columnNumber: 10
        }, this);
        $[50] = t4;
        $[51] = t5;
        $[52] = t6;
        $[53] = t7;
        $[54] = t8;
    } else {
        t8 = $[54];
    }
    return t8;
}
_s(TokenPoolSidebar, "sQ80mt5y5szECSMfKcDAQ92YNFs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQrewStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$UiFeedbackProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUiFeedback"]
    ];
});
_c = TokenPoolSidebar;
var _c;
__turbopack_context__.k.register(_c, "TokenPoolSidebar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/office-config/header-grid.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MAX_GRID_COLS",
    ()=>MAX_GRID_COLS,
    "applyOperationalFileToTemplate",
    ()=>applyOperationalFileToTemplate,
    "autoBalanceGrid",
    ()=>autoBalanceGrid,
    "buildCellMatrix",
    ()=>buildCellMatrix,
    "clearGridCell",
    ()=>clearGridCell,
    "cloneTemplate",
    ()=>cloneTemplate,
    "deleteGridCol",
    ()=>deleteGridCol,
    "deleteGridRow",
    ()=>deleteGridRow,
    "ensureHeaderGrid",
    ()=>ensureHeaderGrid,
    "evaluateCenterCrossingCol",
    ()=>evaluateCenterCrossingCol,
    "evaluateCenterCrossingRow",
    ()=>evaluateCenterCrossingRow,
    "formatFieldLabel",
    ()=>formatFieldLabel,
    "getCellCapabilities",
    ()=>getCellCapabilities,
    "getCleanFieldValue",
    ()=>getCleanFieldValue,
    "insertGridCol",
    ()=>insertGridCol,
    "insertGridRow",
    ()=>insertGridRow,
    "insertPremadeDeliverableIntoSection",
    ()=>insertPremadeDeliverableIntoSection,
    "mergeGridCell",
    ()=>mergeGridCell,
    "nextTemplateItemId",
    ()=>nextTemplateItemId,
    "shiftInsertGridCell",
    ()=>shiftInsertGridCell,
    "sortAndNormalizeGrid",
    ()=>sortAndNormalizeGrid,
    "splitGridCell",
    ()=>splitGridCell,
    "swapCellPayloads",
    ()=>swapCellPayloads,
    "swapGridCellsById",
    ()=>swapGridCellsById,
    "switchGridCellDirection",
    ()=>switchGridCellDirection,
    "syncGridToHeaderFields",
    ()=>syncGridToHeaderFields
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dag-formula-engine.ts [app-client] (ecmascript)");
;
let localIdSeq = 0;
function nextTemplateItemId(prefix) {
    localIdSeq += 1;
    return `${prefix}_${localIdSeq}_${Date.now().toString(36)}`;
}
const ACRONYMS = new Set([
    "GRT",
    "NRT",
    "IMO",
    "LOA",
    "ETA",
    "ETD",
    "VAT",
    "ID"
]);
const MAX_GRID_COLS = 5;
function cloneTemplate(tpl) {
    return JSON.parse(JSON.stringify(tpl));
}
function formatFieldLabel(key) {
    const upper = String(key || "").trim().toUpperCase();
    if (!upper) return "Field";
    if (upper === "CLIENTID") return "Client";
    if (ACRONYMS.has(upper)) return upper;
    return upper.split("_").filter(Boolean).map((part)=>ACRONYMS.has(part) ? part : part.charAt(0) + part.slice(1).toLowerCase()).join(" ");
}
function getCleanFieldValue(val) {
    const raw = val ?? "";
    const trimmed = raw.trim();
    if (trimmed === "—" || trimmed === "-" || trimmed === "–") return "";
    return raw;
}
function sortAndNormalizeGrid(grid) {
    grid.colsCount = Math.max(1, Math.min(MAX_GRID_COLS, grid.colsCount || 2));
    grid.rowsCount = Math.max(1, grid.rowsCount || 1);
    const occupied = Array.from({
        length: grid.rowsCount
    }, ()=>Array.from({
            length: grid.colsCount
        }, ()=>false));
    const validCells = [];
    const sortedCandidates = [
        ...grid.cells || []
    ].sort((a, b)=>a.row !== b.row ? a.row - b.row : a.col - b.col);
    for (const rawCell of sortedCandidates){
        const r = rawCell.row;
        const c = rawCell.col;
        if (r < 0 || c < 0 || r >= grid.rowsCount || c >= grid.colsCount) continue;
        if (occupied[r][c]) continue;
        let rSpan = Math.max(1, Math.min(rawCell.rowspan || 1, grid.rowsCount - r));
        let cSpan = Math.max(1, Math.min(rawCell.colspan || 1, grid.colsCount - c));
        // Shrink spans if any overlapping cell was already placed
        let validSpan = true;
        for(let rr = r; rr < r + rSpan && validSpan; rr++){
            for(let cc = c; cc < c + cSpan; cc++){
                if (occupied[rr][cc]) {
                    validSpan = false;
                    break;
                }
            }
        }
        if (!validSpan) {
            rSpan = 1;
            cSpan = 1;
        }
        for(let rr = r; rr < r + rSpan; rr++){
            for(let cc = c; cc < c + cSpan; cc++){
                occupied[rr][cc] = true;
            }
        }
        validCells.push({
            id: rawCell.id || `cell_${r}_${c}_${Date.now().toString(36)}`,
            row: r,
            col: c,
            rowspan: rSpan,
            colspan: cSpan,
            empty: Boolean(rawCell.empty),
            key: rawCell.empty ? "" : rawCell.key || "",
            label: rawCell.empty ? "" : rawCell.label || "",
            value: rawCell.empty ? "" : getCleanFieldValue(rawCell.value)
        });
    }
    for(let r = 0; r < grid.rowsCount; r++){
        for(let c = 0; c < grid.colsCount; c++){
            if (!occupied[r][c]) {
                occupied[r][c] = true;
                validCells.push({
                    id: `cell_${r}_${c}_empty_${Math.random().toString(36).slice(2, 6)}`,
                    row: r,
                    col: c,
                    rowspan: 1,
                    colspan: 1,
                    empty: true,
                    key: "",
                    label: "",
                    value: ""
                });
            }
        }
    }
    validCells.sort((a, b)=>a.row !== b.row ? a.row - b.row : a.col - b.col);
    grid.cells = validCells;
    return grid;
}
function ensureHeaderGrid(tpl) {
    if (tpl.headerGrid && Array.isArray(tpl.headerGrid.cells) && tpl.headerGrid.cells.length > 0) {
        return sortAndNormalizeGrid(tpl.headerGrid);
    }
    const fields = tpl.headerFields || [];
    const colsCount = 2;
    const rowsCount = Math.max(1, Math.ceil(fields.length / colsCount));
    const cells = [];
    for(let i = 0; i < rowsCount * colsCount; i++){
        const row = Math.floor(i / colsCount);
        const col = i % colsCount;
        const field = fields[i];
        if (field) {
            cells.push({
                id: `cell_${row}_${col}_${field.key || i}`,
                row,
                col,
                rowspan: 1,
                colspan: 1,
                empty: false,
                key: field.key,
                label: field.label || formatFieldLabel(field.key),
                value: getCleanFieldValue(field.value)
            });
        } else {
            cells.push({
                id: `cell_${row}_${col}_empty`,
                row,
                col,
                rowspan: 1,
                colspan: 1,
                empty: true,
                key: "",
                label: "",
                value: ""
            });
        }
    }
    tpl.headerGrid = sortAndNormalizeGrid({
        colsCount,
        rowsCount,
        cells
    });
    return tpl.headerGrid;
}
function syncGridToHeaderFields(tpl) {
    const grid = ensureHeaderGrid(tpl);
    const nextFields = [];
    const seenKeys = new Set();
    const sorted = [
        ...grid.cells
    ].sort((a, b)=>a.row !== b.row ? a.row - b.row : a.col - b.col);
    for (const cell of sorted){
        if (cell.empty) continue;
        const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(cell.key || cell.label || "", "");
        if (!key) continue;
        if (seenKeys.has(key)) continue;
        seenKeys.add(key);
        nextFields.push({
            key,
            label: (cell.label || "").trim() || formatFieldLabel(key),
            value: getCleanFieldValue(cell.value)
        });
    }
    tpl.headerFields = nextFields;
}
function buildCellMatrix(grid) {
    const matrix = Array.from({
        length: grid.rowsCount
    }, ()=>Array.from({
            length: grid.colsCount
        }, ()=>null));
    for (const cell of grid.cells){
        const rSpan = cell.rowspan || 1;
        const cSpan = cell.colspan || 1;
        for(let rr = cell.row; rr < cell.row + rSpan && rr < grid.rowsCount; rr++){
            for(let cc = cell.col; cc < cell.col + cSpan && cc < grid.colsCount; cc++){
                matrix[rr][cc] = cell;
            }
        }
    }
    return matrix;
}
function getCellCapabilities(grid, row, col) {
    const cell = grid.cells.find((c)=>c.row === row && c.col === col);
    if (!cell) {
        return {
            canMergeLeft: false,
            canMergeRight: false,
            canMergeUp: false,
            canMergeDown: false,
            canSplit: false,
            canInsertCol: grid.colsCount < MAX_GRID_COLS,
            canSwitchRowLeft: false,
            canSwitchRowRight: false,
            canSwitchColAbove: false,
            canSwitchColBelow: false,
            canDeleteRow: grid.rowsCount > 1,
            canDeleteCol: grid.colsCount > 1
        };
    }
    const rSpan = cell.rowspan || 1;
    const cSpan = cell.colspan || 1;
    const matrix = buildCellMatrix(grid);
    const rightNeighbor = cell.col + cSpan < grid.colsCount ? matrix[cell.row]?.[cell.col + cSpan] ?? null : null;
    const leftNeighbor = cell.col > 0 ? matrix[cell.row]?.[cell.col - 1] ?? null : null;
    const downNeighbor = cell.row + rSpan < grid.rowsCount ? matrix[cell.row + rSpan]?.[cell.col] ?? null : null;
    const upNeighbor = cell.row > 0 ? matrix[cell.row - 1]?.[cell.col] ?? null : null;
    const canMergeRight = Boolean(rightNeighbor && rightNeighbor !== cell && rightNeighbor.row === cell.row && rightNeighbor.col === cell.col + cSpan && (rightNeighbor.rowspan || 1) === rSpan);
    const canMergeLeft = Boolean(leftNeighbor && leftNeighbor !== cell && leftNeighbor.row === cell.row && leftNeighbor.col + (leftNeighbor.colspan || 1) === cell.col && (leftNeighbor.rowspan || 1) === rSpan);
    const canMergeDown = Boolean(downNeighbor && downNeighbor !== cell && downNeighbor.col === cell.col && downNeighbor.row === cell.row + rSpan && (downNeighbor.colspan || 1) === cSpan);
    const canMergeUp = Boolean(upNeighbor && upNeighbor !== cell && upNeighbor.col === cell.col && upNeighbor.row + (upNeighbor.rowspan || 1) === cell.row && (upNeighbor.colspan || 1) === cSpan);
    const canSwitchRowLeft = Boolean(leftNeighbor && leftNeighbor !== cell);
    const canSwitchRowRight = Boolean(rightNeighbor && rightNeighbor !== cell);
    const canSwitchColAbove = Boolean(upNeighbor && upNeighbor !== cell);
    const canSwitchColBelow = Boolean(downNeighbor && downNeighbor !== cell);
    return {
        canMergeLeft,
        canMergeRight,
        canMergeUp,
        canMergeDown,
        canSplit: rSpan > 1 || cSpan > 1,
        canInsertCol: grid.colsCount < MAX_GRID_COLS,
        canSwitchRowLeft,
        canSwitchRowRight,
        canSwitchColAbove,
        canSwitchColBelow,
        canDeleteRow: grid.rowsCount > 1,
        canDeleteCol: grid.colsCount > 1
    };
}
function insertGridRow(tpl, insertAtRow) {
    const next = cloneTemplate(tpl);
    const grid = ensureHeaderGrid(next);
    const target = Math.max(0, Math.min(grid.rowsCount, insertAtRow));
    for (const cell of grid.cells){
        if (cell.row >= target) {
            cell.row += 1;
        } else if (cell.row + (cell.rowspan || 1) > target) {
            cell.rowspan = (cell.rowspan || 1) + 1;
        }
    }
    grid.rowsCount += 1;
    sortAndNormalizeGrid(grid);
    syncGridToHeaderFields(next);
    return next;
}
function insertGridCol(tpl, insertAtCol) {
    const next = cloneTemplate(tpl);
    const grid = ensureHeaderGrid(next);
    if (grid.colsCount >= MAX_GRID_COLS) {
        return {
            template: tpl,
            error: `Maximum ${MAX_GRID_COLS} columns reached for File Details grid.`
        };
    }
    const target = Math.max(0, Math.min(grid.colsCount, insertAtCol));
    for (const cell of grid.cells){
        if (cell.col >= target) {
            cell.col += 1;
        } else if (cell.col + (cell.colspan || 1) > target) {
            cell.colspan = (cell.colspan || 1) + 1;
        }
    }
    grid.colsCount += 1;
    sortAndNormalizeGrid(grid);
    syncGridToHeaderFields(next);
    return {
        template: next
    };
}
function deleteGridRow(tpl, targetRow) {
    const next = cloneTemplate(tpl);
    const grid = ensureHeaderGrid(next);
    if (grid.rowsCount <= 1) {
        return {
            template: tpl,
            removedFieldsCount: 0,
            error: "At least one row is required."
        };
    }
    let removedFieldsCount = 0;
    const remaining = [];
    for (const cell of grid.cells){
        const rSpan = cell.rowspan || 1;
        if (cell.row === targetRow) {
            if (rSpan > 1) {
                remaining.push({
                    ...cell,
                    rowspan: rSpan - 1
                });
            } else if (!cell.empty && (cell.key || "").trim()) {
                removedFieldsCount++;
            }
        } else if (cell.row < targetRow && cell.row + rSpan > targetRow) {
            remaining.push({
                ...cell,
                rowspan: rSpan - 1
            });
        } else if (cell.row > targetRow) {
            remaining.push({
                ...cell,
                row: cell.row - 1
            });
        } else {
            remaining.push(cell);
        }
    }
    grid.cells = remaining;
    grid.rowsCount -= 1;
    sortAndNormalizeGrid(grid);
    syncGridToHeaderFields(next);
    return {
        template: next,
        removedFieldsCount
    };
}
function deleteGridCol(tpl, targetCol) {
    const next = cloneTemplate(tpl);
    const grid = ensureHeaderGrid(next);
    if (grid.colsCount <= 1) {
        return {
            template: tpl,
            removedFieldsCount: 0,
            error: "At least one column is required."
        };
    }
    let removedFieldsCount = 0;
    const remaining = [];
    for (const cell of grid.cells){
        const cSpan = cell.colspan || 1;
        if (cell.col === targetCol) {
            if (cSpan > 1) {
                remaining.push({
                    ...cell,
                    colspan: cSpan - 1
                });
            } else if (!cell.empty && (cell.key || "").trim()) {
                removedFieldsCount++;
            }
        } else if (cell.col < targetCol && cell.col + cSpan > targetCol) {
            remaining.push({
                ...cell,
                colspan: cSpan - 1
            });
        } else if (cell.col > targetCol) {
            remaining.push({
                ...cell,
                col: cell.col - 1
            });
        } else {
            remaining.push(cell);
        }
    }
    grid.cells = remaining;
    grid.colsCount -= 1;
    sortAndNormalizeGrid(grid);
    syncGridToHeaderFields(next);
    return {
        template: next,
        removedFieldsCount
    };
}
function combineMergedCellContent(primary, absorbed) {
    if (primary.empty && !absorbed.empty) {
        primary.empty = false;
        primary.key = absorbed.key || "";
        primary.label = absorbed.label || "";
        primary.value = absorbed.value || "";
    }
}
function mergeGridCell(tpl, row, col, direction) {
    const next = cloneTemplate(tpl);
    const grid = ensureHeaderGrid(next);
    const matrix = buildCellMatrix(grid);
    const cell = grid.cells.find((c)=>c.row === row && c.col === col);
    if (!cell) return tpl;
    const rSpan = cell.rowspan || 1;
    const cSpan = cell.colspan || 1;
    if (direction === "right") {
        const target = cell.col + cSpan < grid.colsCount ? matrix[cell.row]?.[cell.col + cSpan] : null;
        if (!target || target === cell || target.row !== cell.row || (target.rowspan || 1) !== rSpan) {
            return tpl;
        }
        combineMergedCellContent(cell, target);
        cell.colspan = cSpan + (target.colspan || 1);
        grid.cells = grid.cells.filter((c)=>c !== target);
    } else if (direction === "left") {
        const left = cell.col > 0 ? matrix[cell.row]?.[cell.col - 1] : null;
        if (!left || left === cell || left.row !== cell.row || (left.rowspan || 1) !== rSpan) {
            return tpl;
        }
        combineMergedCellContent(left, cell);
        left.colspan = (left.colspan || 1) + cSpan;
        grid.cells = grid.cells.filter((c)=>c !== cell);
    } else if (direction === "down") {
        const down = cell.row + rSpan < grid.rowsCount ? matrix[cell.row + rSpan]?.[cell.col] : null;
        if (!down || down === cell || down.col !== cell.col || (down.colspan || 1) !== cSpan) {
            return tpl;
        }
        combineMergedCellContent(cell, down);
        cell.rowspan = rSpan + (down.rowspan || 1);
        grid.cells = grid.cells.filter((c)=>c !== down);
    } else if (direction === "up") {
        const up = cell.row > 0 ? matrix[cell.row - 1]?.[cell.col] : null;
        if (!up || up === cell || up.col !== cell.col || (up.colspan || 1) !== cSpan) {
            return tpl;
        }
        combineMergedCellContent(up, cell);
        up.rowspan = (up.rowspan || 1) + rSpan;
        grid.cells = grid.cells.filter((c)=>c !== cell);
    }
    sortAndNormalizeGrid(grid);
    syncGridToHeaderFields(next);
    return next;
}
function splitGridCell(tpl, row, col) {
    const next = cloneTemplate(tpl);
    const grid = ensureHeaderGrid(next);
    const cell = grid.cells.find((c)=>c.row === row && c.col === col);
    if (!cell || (cell.colspan || 1) <= 1 && (cell.rowspan || 1) <= 1) return tpl;
    cell.colspan = 1;
    cell.rowspan = 1;
    sortAndNormalizeGrid(grid);
    syncGridToHeaderFields(next);
    return next;
}
function swapCellPayloads(a, b) {
    const tmpId = a.id;
    const tmpEmpty = Boolean(a.empty);
    const tmpKey = a.key || "";
    const tmpLabel = a.label || "";
    const tmpValue = a.value || "";
    a.id = b.id;
    a.empty = Boolean(b.empty);
    a.key = b.key || "";
    a.label = b.label || "";
    a.value = b.value || "";
    b.id = tmpId;
    b.empty = tmpEmpty;
    b.key = tmpKey;
    b.label = tmpLabel;
    b.value = tmpValue;
}
function switchGridCellDirection(tpl, row, col, dir) {
    const next = cloneTemplate(tpl);
    const grid = ensureHeaderGrid(next);
    const matrix = buildCellMatrix(grid);
    const cell = grid.cells.find((c)=>c.row === row && c.col === col);
    if (!cell) return tpl;
    const rSpan = cell.rowspan || 1;
    const cSpan = cell.colspan || 1;
    let neighbor = null;
    if (dir === "left" && cell.col > 0) neighbor = matrix[cell.row]?.[cell.col - 1] ?? null;
    if (dir === "right" && cell.col + cSpan < grid.colsCount) {
        neighbor = matrix[cell.row]?.[cell.col + cSpan] ?? null;
    }
    if (dir === "above" && cell.row > 0) neighbor = matrix[cell.row - 1]?.[cell.col] ?? null;
    if (dir === "below" && cell.row + rSpan < grid.rowsCount) {
        neighbor = matrix[cell.row + rSpan]?.[cell.col] ?? null;
    }
    if (!neighbor || neighbor === cell) return tpl;
    swapCellPayloads(cell, neighbor);
    syncGridToHeaderFields(next);
    return next;
}
function swapGridCellsById(tpl, fromCellId, toCellId) {
    if (!fromCellId || !toCellId || fromCellId === toCellId) return tpl;
    const next = cloneTemplate(tpl);
    const grid = ensureHeaderGrid(next);
    const source = grid.cells.find((c)=>c.id === fromCellId);
    const target = grid.cells.find((c)=>c.id === toCellId);
    if (!source || !target) return tpl;
    swapCellPayloads(source, target);
    syncGridToHeaderFields(next);
    return next;
}
function clearGridCell(tpl, row, col) {
    const next = cloneTemplate(tpl);
    const grid = ensureHeaderGrid(next);
    const cell = grid.cells.find((c)=>c.row === row && c.col === col);
    if (!cell) return tpl;
    cell.empty = true;
    cell.key = "";
    cell.label = "";
    cell.value = "";
    syncGridToHeaderFields(next);
    return next;
}
function evaluateCenterCrossingRow(clientY, rowBounds, currentRow) {
    if (!rowBounds || rowBounds.length === 0) return 0;
    const count = rowBounds.length;
    for(let r = count - 1; r > currentRow; r--){
        if (clientY > rowBounds[r].mid + 3) {
            return r;
        }
    }
    for(let r = 0; r < currentRow; r++){
        if (clientY < rowBounds[r].mid - 3) {
            return r;
        }
    }
    return currentRow;
}
function evaluateCenterCrossingCol(clientX, colBounds, currentCol) {
    if (!colBounds || colBounds.length === 0) return 0;
    const count = colBounds.length;
    for(let c = count - 1; c > currentCol; c--){
        if (clientX > colBounds[c].left + 3) {
            return c;
        }
    }
    for(let c = 0; c < currentCol; c++){
        if (clientX < colBounds[c].right - 3) {
            return c;
        }
    }
    return currentCol;
}
function shiftInsertGridCell(tpl, sRow, sCol, tRow, tCol) {
    const next = cloneTemplate(tpl);
    const grid = ensureHeaderGrid(next);
    const sCell = grid.cells.find((c)=>c.row === sRow && c.col === sCol);
    if (!sCell || sCell.empty) return tpl;
    if (sCol === tCol && sRow === tRow) return tpl;
    const payload = {
        id: sCell.id || nextTemplateItemId(`cell_${sRow}_${sCol}`),
        key: sCell.key || "",
        label: sCell.label || "",
        value: getCleanFieldValue(sCell.value)
    };
    if (sCol === tCol) {
        const colCells = [];
        for(let r = 0; r < grid.rowsCount; r++){
            let cell = grid.cells.find((c)=>c.row === r && c.col === sCol);
            if (!cell) {
                cell = {
                    id: nextTemplateItemId(`cell_${r}_${sCol}_empty`),
                    row: r,
                    col: sCol,
                    colspan: 1,
                    rowspan: 1,
                    empty: true,
                    key: "",
                    label: "",
                    value: ""
                };
                grid.cells.push(cell);
            }
            colCells.push(cell);
        }
        const boundedTarget = Math.max(0, Math.min(colCells.length - 1, tRow));
        const [movedItem] = colCells.splice(sRow, 1);
        if (movedItem) {
            colCells.splice(boundedTarget, 0, movedItem);
        }
        colCells.forEach((c, idx)=>{
            c.row = idx;
        });
    } else {
        const tColCells = [];
        for(let r = 0; r < grid.rowsCount; r++){
            let cell = grid.cells.find((c)=>c.row === r && c.col === tCol);
            if (!cell) {
                cell = {
                    id: nextTemplateItemId(`cell_${r}_${tCol}_empty`),
                    row: r,
                    col: tCol,
                    colspan: 1,
                    rowspan: 1,
                    empty: true,
                    key: "",
                    label: "",
                    value: ""
                };
                grid.cells.push(cell);
            }
            tColCells.push(cell);
        }
        const boundedTarget = Math.max(0, Math.min(tColCells.length, tRow));
        const hasEmptyBelow = tColCells.slice(boundedTarget).some((c)=>c.empty);
        if (!hasEmptyBelow) {
            const newRowIdx = grid.rowsCount;
            grid.rowsCount += 1;
            for(let col = 0; col < grid.colsCount; col++){
                if (col !== tCol) {
                    grid.cells.push({
                        id: nextTemplateItemId(`cell_${newRowIdx}_${col}_empty`),
                        row: newRowIdx,
                        col,
                        colspan: 1,
                        rowspan: 1,
                        empty: true,
                        key: "",
                        label: "",
                        value: ""
                    });
                }
            }
        } else {
            for(let r = tColCells.length - 1; r >= boundedTarget; r--){
                if (tColCells[r].empty) {
                    tColCells.splice(r, 1);
                    break;
                }
            }
        }
        const insertedCell = {
            id: payload.id,
            row: boundedTarget,
            col: tCol,
            colspan: 1,
            rowspan: 1,
            empty: false,
            key: payload.key,
            label: payload.label,
            value: payload.value
        };
        tColCells.splice(boundedTarget, 0, insertedCell);
        tColCells.forEach((c, idx)=>{
            c.row = idx;
            c.col = tCol;
        });
        const sColCells = [];
        for(let r = 0; r < grid.rowsCount; r++){
            let cell = grid.cells.find((c)=>c.row === r && c.col === sCol);
            if (!cell) {
                cell = {
                    id: nextTemplateItemId(`cell_${r}_${sCol}_empty`),
                    row: r,
                    col: sCol,
                    colspan: 1,
                    rowspan: 1,
                    empty: true,
                    key: "",
                    label: "",
                    value: ""
                };
                grid.cells.push(cell);
            }
            sColCells.push(cell);
        }
        sColCells.splice(sRow, 1);
        sColCells.push({
            id: nextTemplateItemId(`cell_${grid.rowsCount - 1}_${sCol}_empty`),
            row: grid.rowsCount - 1,
            col: sCol,
            colspan: 1,
            rowspan: 1,
            empty: true,
            key: "",
            label: "",
            value: ""
        });
        sColCells.forEach((c, idx)=>{
            c.row = idx;
            c.col = sCol;
        });
        const otherColsCells = grid.cells.filter((c)=>c.col !== sCol && c.col !== tCol);
        grid.cells = [
            ...otherColsCells,
            ...sColCells,
            ...tColCells
        ];
    }
    sortAndNormalizeGrid(grid);
    syncGridToHeaderFields(next);
    return next;
}
function autoBalanceGrid(tpl) {
    const next = cloneTemplate(tpl);
    const grid = ensureHeaderGrid(next);
    const populated = grid.cells.filter((c)=>!c.empty && ((c.key || "").trim().length > 0 || (c.label || "").trim().length > 0));
    const N = populated.length;
    const activeColIndices = [
        ...new Set(populated.map((c)=>c.col))
    ].sort((a, b)=>a - b);
    let targetCols = 2;
    if (activeColIndices.length >= 2) {
        targetCols = Math.min(activeColIndices.length, MAX_GRID_COLS);
    } else if (N >= 2) {
        targetCols = 2;
    } else {
        targetCols = Math.max(1, Math.min(2, grid.colsCount || 2));
    }
    const targetRows = Math.max(Math.ceil(N / targetCols), 1);
    const remainder = N % targetCols;
    const highCap = Math.ceil(N / targetCols);
    const lowCap = Math.floor(N / targetCols);
    const targetCapacities = [];
    for(let c = 0; c < targetCols; c++){
        if (remainder === 0) {
            targetCapacities.push(highCap);
        } else {
            targetCapacities.push(c < remainder ? highCap : lowCap);
        }
    }
    const existingByCol = Array.from({
        length: targetCols
    }, ()=>[]);
    const overflowPool = [];
    populated.sort((a, b)=>a.row !== b.row ? a.row - b.row : a.col - b.col);
    for (const cell of populated){
        cell.colspan = 1;
        cell.rowspan = 1;
        if (cell.col < targetCols) {
            existingByCol[cell.col].push(cell);
        } else {
            overflowPool.push(cell);
        }
    }
    const colAllocations = Array.from({
        length: targetCols
    }, (_, c)=>[
            ...existingByCol[c]
        ]);
    // Pass 1: Right-to-Left transfers (top item of right col -> bottom of left col)
    for(let c = targetCols - 1; c > 0; c--){
        for(let leftCol = 0; leftCol < c; leftCol++){
            while(colAllocations[c].length > targetCapacities[c] && colAllocations[leftCol].length < targetCapacities[leftCol]){
                const item = colAllocations[c].shift();
                if (item) colAllocations[leftCol].push(item);
            }
        }
    }
    // Pass 2: Left-to-Right transfers (bottom excess of left col -> right col)
    for(let c = 0; c < targetCols - 1; c++){
        for(let rightCol = c + 1; rightCol < targetCols; rightCol++){
            if (colAllocations[c].length > targetCapacities[c] && colAllocations[rightCol].length < targetCapacities[rightCol]) {
                const count = Math.min(colAllocations[c].length - targetCapacities[c], targetCapacities[rightCol] - colAllocations[rightCol].length);
                const transferred = colAllocations[c].splice(colAllocations[c].length - count, count);
                colAllocations[rightCol].push(...transferred);
            }
        }
    }
    // Pass 3: Drain overflowPool from pruned columns >= targetCols
    for(let c = 0; c < targetCols; c++){
        while(colAllocations[c].length < targetCapacities[c] && overflowPool.length > 0){
            const item = overflowPool.shift();
            if (item) colAllocations[c].push(item);
        }
    }
    const newCells = [];
    for(let r = 0; r < targetRows; r++){
        for(let c = 0; c < targetCols; c++){
            const item = colAllocations[c][r];
            if (item) {
                newCells.push({
                    ...item,
                    row: r,
                    col: c,
                    colspan: 1,
                    rowspan: 1,
                    empty: false,
                    value: getCleanFieldValue(item.value)
                });
            } else {
                newCells.push({
                    id: nextTemplateItemId(`cell_${r}_${c}_empty`),
                    row: r,
                    col: c,
                    rowspan: 1,
                    colspan: 1,
                    empty: true,
                    key: "",
                    label: "",
                    value: ""
                });
            }
        }
    }
    next.headerGrid = sortAndNormalizeGrid({
        colsCount: targetCols,
        rowsCount: targetRows,
        cells: newCells
    });
    syncGridToHeaderFields(next);
    return next;
}
function applyOperationalFileToTemplate(tpl, file) {
    const next = cloneTemplate(tpl);
    const fieldValues = {
        NAME: `${file.title} Port Call`,
        STATUS: file.status || "Active",
        CLIENTID: file.clientName || "Apex Shipping Lines Ltd.",
        TERMINAL: file.terminal || "NCT Berth 4",
        VOYAGE_NO: file.voyageNo || "V-2026-08",
        PORT: file.portCall || "Chittagong Port",
        ARRIVAL: file.arrivalDate || "2026-11-20",
        NRT: String(file.nrt ?? 0),
        BERTHING: file.berthingDate || "2026-11-21",
        GRT: String(file.grt ?? 0),
        DEPARTURE: file.departureDate || "2026-11-25",
        NAME_OF_VESSEL: file.vesselName || file.title
    };
    const grid = ensureHeaderGrid(next);
    for (const cell of grid.cells){
        if (cell.empty) continue;
        const upper = (cell.key || "").trim().toUpperCase();
        if (fieldValues[upper] !== undefined) {
            cell.value = fieldValues[upper];
        }
    }
    next.sourceFileId = file.id;
    next.sourceFileType = file.type;
    syncGridToHeaderFields(next);
    return next;
}
function insertPremadeDeliverableIntoSection(tpl, item, targetSectionId) {
    const next = cloneTemplate(tpl);
    const sec = (next.sections || []).find((s)=>s.id === targetSectionId);
    if (!sec) return null;
    const baseToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sanitizeToken"])(item.token, "ITEM");
    const engine = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dag$2d$formula$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAGFormulaEngine"](next);
    engine.buildGraph();
    let token = baseToken;
    let counter = 1;
    while(engine.tokens.has(token)){
        token = `${baseToken}_${counter++}`;
    }
    if (!sec.rows) sec.rows = [];
    sec.rows.push({
        id: nextTemplateItemId("r"),
        token,
        name: item.name,
        equation: item.equation || "0",
        editable: "EDITABLE",
        sl: sec.rows.length + 1
    });
    if (sec.subtotal?.equation?.startsWith("=")) {
        sec.subtotal.equation = `= ${sec.rows.map((r)=>r.token).join(" + ")}`;
    }
    return {
        template: next,
        sectionTitle: sec.title
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/dag-formula-engine.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DAGFormulaEngine",
    ()=>DAGFormulaEngine,
    "evaluateSafeExpression",
    ()=>evaluateSafeExpression,
    "formatCurrency",
    ()=>formatCurrency,
    "sanitizeToken",
    ()=>sanitizeToken
]);
const RESERVED_IDENTIFIERS = new Set([
    "MIN",
    "MAX",
    "ABS",
    "ROUND",
    "SUM",
    "FLOOR",
    "CEIL"
]);
function sanitizeToken(raw, fallback = "TOKEN") {
    const cleaned = String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9_]+/g, "_").replace(/_{2,}/g, "_").replace(/^_+|_+$/g, "");
    if (!cleaned) return fallback;
    if (/^[0-9]/.test(cleaned)) return `F_${cleaned}`;
    return cleaned;
}
function formatCurrency(value, symbol = "") {
    const numeric = Number.isFinite(value) ? value : 0;
    const formatted = numeric.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    return symbol ? `${symbol}${formatted}` : formatted;
}
function tokenizeExpression(expr) {
    const tokens = [];
    let i = 0;
    while(i < expr.length){
        const ch = expr[i];
        if (/\s/.test(ch)) {
            i++;
            continue;
        }
        if (/[0-9.]/.test(ch)) {
            let numStr = "";
            let dotCount = 0;
            while(i < expr.length && /[0-9.]/.test(expr[i])){
                if (expr[i] === ".") {
                    dotCount++;
                    if (dotCount > 1) break;
                }
                numStr += expr[i++];
            }
            const parsed = Number.parseFloat(numStr);
            tokens.push({
                type: "number",
                value: Number.isFinite(parsed) ? parsed : 0
            });
            continue;
        }
        if (/[A-Za-z_]/.test(ch)) {
            let ident = "";
            while(i < expr.length && /[A-Za-z0-9_]/.test(expr[i])){
                ident += expr[i++];
            }
            tokens.push({
                type: "ident",
                value: ident.toUpperCase()
            });
            continue;
        }
        if (ch === "(") {
            tokens.push({
                type: "lparen"
            });
            i++;
            continue;
        }
        if (ch === ")") {
            tokens.push({
                type: "rparen"
            });
            i++;
            continue;
        }
        if (ch === ",") {
            tokens.push({
                type: "comma"
            });
            i++;
            continue;
        }
        if (ch === "+" || ch === "-" || ch === "*" || ch === "/" || ch === "%") {
            tokens.push({
                type: "op",
                value: ch
            });
            i++;
            continue;
        }
        // Skip unrecognized characters gracefully
        i++;
    }
    return tokens;
}
function evaluateSafeExpression(equation, resolveToken) {
    const raw = String(equation ?? "").trim();
    if (!raw || raw === "—" || raw === "-") return 0;
    const isFormula = raw.startsWith("=");
    const expr = isFormula ? raw.slice(1).trim() : raw;
    if (!expr) return 0;
    if (!isFormula) {
        const stripped = expr.replace(/,/g, "");
        const direct = Number.parseFloat(stripped);
        if (Number.isFinite(direct) && /^[+-]?\d+(\.\d+)?$/.test(stripped)) {
            return direct;
        }
    }
    const tokens = tokenizeExpression(expr);
    if (tokens.length === 0) return 0;
    let pos = 0;
    const peek = ()=>tokens[pos];
    const consume = ()=>tokens[pos++];
    const parseAddSub = ()=>{
        let left = parseMulDiv();
        while(true){
            const next = peek();
            if (next?.type === "op" && (next.value === "+" || next.value === "-")) {
                consume();
                const right = parseMulDiv();
                left = next.value === "+" ? left + right : left - right;
            } else {
                break;
            }
        }
        return left;
    };
    const parseMulDiv = ()=>{
        let left = parseUnary();
        while(true){
            const next = peek();
            if (next?.type === "op" && (next.value === "*" || next.value === "/")) {
                consume();
                const right = parseUnary();
                if (next.value === "*") {
                    left = left * right;
                } else {
                    left = right === 0 ? 0 : left / right;
                }
            } else {
                break;
            }
        }
        return left;
    };
    const parseUnary = ()=>{
        const next = peek();
        if (next?.type === "op" && (next.value === "+" || next.value === "-")) {
            consume();
            const val = parseUnary();
            return next.value === "-" ? -val : val;
        }
        return parsePostfix();
    };
    const parsePostfix = ()=>{
        let val = parsePrimary();
        while(true){
            const next = peek();
            if (next?.type === "op" && next.value === "%") {
                consume();
                val = val / 100;
            } else {
                break;
            }
        }
        return val;
    };
    const parsePrimary = ()=>{
        const tok = peek();
        if (!tok) return 0;
        if (tok.type === "number") {
            consume();
            return tok.value;
        }
        if (tok.type === "lparen") {
            consume();
            const inner = parseAddSub();
            if (peek()?.type === "rparen") consume();
            return inner;
        }
        if (tok.type === "ident") {
            consume();
            if (peek()?.type === "lparen") {
                consume();
                const args = [];
                if (peek()?.type !== "rparen") {
                    args.push(parseAddSub());
                    while(peek()?.type === "comma"){
                        consume();
                        args.push(parseAddSub());
                    }
                }
                if (peek()?.type === "rparen") consume();
                switch(tok.value){
                    case "SUM":
                        return args.reduce((sum, n)=>sum + n, 0);
                    case "MIN":
                        return args.length > 0 ? Math.min(...args) : 0;
                    case "MAX":
                        return args.length > 0 ? Math.max(...args) : 0;
                    case "ABS":
                        return args.length > 0 ? Math.abs(args[0]) : 0;
                    case "ROUND":
                        return args.length > 0 ? Math.round(args[0]) : 0;
                    case "FLOOR":
                        return args.length > 0 ? Math.floor(args[0]) : 0;
                    case "CEIL":
                        return args.length > 0 ? Math.ceil(args[0]) : 0;
                    default:
                        return resolveToken(tok.value);
                }
            }
            return resolveToken(tok.value);
        }
        consume();
        return 0;
    };
    const result = parseAddSub();
    return Number.isFinite(result) ? result : 0;
}
class DAGFormulaEngine {
    template;
    tokens = new Map();
    constructor(template){
        this.template = template;
    }
    extractReferences(equation) {
        const raw = String(equation || "").trim();
        if (!raw) return [];
        // Literal numbers have no dependencies; formulas (or bare token references) do
        if (!raw.startsWith("=") && /^[+-]?\d+(\.\d+)?$/.test(raw.replace(/,/g, ""))) {
            return [];
        }
        const expr = raw.startsWith("=") ? raw.slice(1) : raw;
        const matches = expr.match(/\b[A-Za-z_][A-Za-z0-9_]*\b/g) || [];
        const seen = new Set();
        const refs = [];
        for (const match of matches){
            const upper = match.toUpperCase();
            if (!RESERVED_IDENTIFIERS.has(upper) && !seen.has(upper)) {
                seen.add(upper);
                refs.push(upper);
            }
        }
        return refs;
    }
    buildGraph() {
        this.tokens.clear();
        for (const [k, v] of Object.entries(this.template.globalConstants || {})){
            const key = k.toUpperCase();
            const eq = String(v ?? 0);
            this.tokens.set(key, {
                token: key,
                kind: "global",
                equation: eq,
                deps: []
            });
        }
        for (const [k, v] of Object.entries(this.template.localConstants || {})){
            const key = k.toUpperCase();
            const eq = String(v ?? 0);
            this.tokens.set(key, {
                token: key,
                kind: "local",
                equation: eq,
                deps: []
            });
        }
        for (const field of this.template.headerFields || []){
            const key = (field.key || "").trim().toUpperCase();
            if (!key) continue;
            const numeric = Number.parseFloat(String(field.value || "").replace(/,/g, ""));
            const eq = Number.isFinite(numeric) ? String(numeric) : "0";
            this.tokens.set(key, {
                token: key,
                kind: "header",
                equation: eq,
                deps: []
            });
        }
        for (const sec of this.template.sections || []){
            for (const row of sec.rows || []){
                const key = (row.token || "").trim().toUpperCase();
                if (!key) continue;
                const eq = String(row.equation ?? "0");
                this.tokens.set(key, {
                    token: key,
                    kind: "row",
                    equation: eq,
                    deps: this.extractReferences(eq)
                });
            }
            for (const charge of sec.charges || []){
                const key = (charge.token || "").trim().toUpperCase();
                if (!key) continue;
                const eq = String(charge.equation ?? "0");
                this.tokens.set(key, {
                    token: key,
                    kind: "charge",
                    equation: eq,
                    deps: this.extractReferences(eq)
                });
            }
            if (sec.subtotal?.token) {
                const key = sec.subtotal.token.trim().toUpperCase();
                const eq = String(sec.subtotal.equation ?? "0");
                this.tokens.set(key, {
                    token: key,
                    kind: "subtotal",
                    equation: eq,
                    deps: this.extractReferences(eq)
                });
            }
        }
        if (this.template.grandTotal?.token) {
            const key = this.template.grandTotal.token.trim().toUpperCase();
            const eq = String(this.template.grandTotal.equation ?? "0");
            this.tokens.set(key, {
                token: key,
                kind: "grandTotal",
                equation: eq,
                deps: this.extractReferences(eq)
            });
        }
        return this.tokens;
    }
    detectCycle(targetToken, candidateEquation) {
        if (this.tokens.size === 0) {
            this.buildGraph();
        }
        const normalizedTarget = targetToken.trim().toUpperCase();
        const initialDeps = this.extractReferences(candidateEquation);
        if (initialDeps.includes(normalizedTarget)) {
            return `Circular dependency detected: ${normalizedTarget} -> ${normalizedTarget}`;
        }
        const visited = new Set();
        const dfs = (current, trail)=>{
            if (current === normalizedTarget) {
                return `Circular dependency detected: ${[
                    ...trail,
                    current
                ].join(" -> ")}`;
            }
            if (visited.has(current)) return null;
            visited.add(current);
            const node = this.tokens.get(current);
            if (!node) return null;
            for (const dep of node.deps){
                const cycle = dfs(dep, [
                    ...trail,
                    current
                ]);
                if (cycle) return cycle;
            }
            return null;
        };
        for (const dep of initialDeps){
            const cycle = dfs(dep, [
                normalizedTarget
            ]);
            if (cycle) return cycle;
        }
        return null;
    }
    evaluateAll() {
        this.buildGraph();
        const results = new Map();
        const visiting = new Set();
        const evalToken = (tokenKey)=>{
            const upper = tokenKey.trim().toUpperCase();
            const existing = results.get(upper);
            if (existing) return existing.value;
            const node = this.tokens.get(upper);
            if (!node) return 0;
            if (visiting.has(upper)) {
                return 0;
            }
            visiting.add(upper);
            const val = evaluateSafeExpression(node.equation, (ref)=>evalToken(ref));
            visiting.delete(upper);
            results.set(upper, {
                token: upper,
                kind: node.kind,
                equation: node.equation,
                value: val
            });
            return val;
        };
        for (const key of this.tokens.keys()){
            evalToken(key);
        }
        return results;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_1anebo84vy_5c._.js.map