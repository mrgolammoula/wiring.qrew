module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[project]/src/components/providers/StoreProvider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StoreProvider",
    ()=>StoreProvider,
    "useQrewStore",
    ()=>useQrewStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2d$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data-store.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/seed-data.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const OVERRIDES_KEY = "qrew_panel_user_overrides";
function readOverridesFromStorage() {
    if ("TURBOPACK compile-time truthy", 1) return {};
    //TURBOPACK unreachable
    ;
}
const serverReadonlyRepo = {
    loadSync: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_DATA"],
    saveSync: ()=>{},
    resetSync: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_DATA"],
    loadAsync: async ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_DATA"],
    saveAsync: async ()=>{}
};
class StoreController {
    serverStore;
    clientStore;
    version = 0;
    hydrated = false;
    listeners = new Set();
    serverSnapshot;
    clientSnapshot;
    constructor(){
        this.serverStore = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2d$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DataStore"](serverReadonlyRepo, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_DATA"]);
        this.clientStore = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2d$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DataStore"]();
        this.serverSnapshot = {
            version: 0,
            store: this.serverStore,
            panelOverrides: {}
        };
        this.clientSnapshot = {
            version: 0,
            store: this.clientStore,
            panelOverrides: {}
        };
    }
    subscribe = (listener)=>{
        this.listeners.add(listener);
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return ()=>{
            this.listeners.delete(listener);
        };
    };
    getServerSnapshot = ()=>this.serverSnapshot;
    getSnapshot = ()=>{
        if (("TURBOPACK compile-time value", "undefined") !== "undefined" && !this.hydrated) //TURBOPACK unreachable
        ;
        return this.clientSnapshot;
    };
    bump = ()=>{
        this.clientSnapshot = {
            version: ++this.version,
            store: this.clientStore,
            panelOverrides: readOverridesFromStorage()
        };
        this.listeners.forEach((l)=>l());
    };
    setPanelOverride = (workspace, patch)=>{
        if ("TURBOPACK compile-time truthy", 1) return;
        //TURBOPACK unreachable
        ;
        const current = undefined;
    };
}
const sharedController = new StoreController();
const StoreContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null);
function StoreProvider({ children }) {
    const mutate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((fn)=>{
        // Ensure client store is hydrated from localStorage before first mutation
        sharedController.getSnapshot();
        const result = fn(sharedController.clientStore);
        sharedController.bump();
        return result;
    }, []);
    const resetDemoData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        sharedController.clientStore.reset();
        sharedController.bump();
    }, []);
    const setPanelUserOverride = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((workspace, patch)=>{
        sharedController.setPanelOverride(workspace, patch);
    }, []);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            controller: sharedController,
            mutate,
            resetDemoData,
            setPanelUserOverride
        }), [
        mutate,
        resetDemoData,
        setPanelUserOverride
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StoreContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/providers/StoreProvider.tsx",
        lineNumber: 164,
        columnNumber: 10
    }, this);
}
function useQrewStore() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(StoreContext);
    if (!ctx) {
        throw new Error("useQrewStore must be used inside StoreProvider.");
    }
    const snapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(ctx.controller.subscribe, ctx.controller.getSnapshot, ctx.controller.getServerSnapshot);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            store: snapshot.store,
            version: snapshot.version,
            panelOverrides: snapshot.panelOverrides,
            mutate: ctx.mutate,
            resetDemoData: ctx.resetDemoData,
            setPanelUserOverride: ctx.setPanelUserOverride
        }), [
        snapshot,
        ctx.mutate,
        ctx.resetDemoData,
        ctx.setPanelUserOverride
    ]);
}
}),
"[project]/src/components/providers/ThemeProvider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider,
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/routes.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/workspace-config.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"];
const THEME_STORAGE_KEY = "qrew_ui_theme";
const SECONDARY_STORAGE_KEY = "qrew_ui_secondary";
const ACCENT_LEGACY_KEY = "qrew_ui_accent";
const DENSITY_STORAGE_KEY = "qrew_ui_density";
const DEFAULT_SNAPSHOT = {
    theme: "system",
    secondaryColor: "default",
    density: "comfortable",
    systemDark: false
};
function readClientSnapshot() {
    if ("TURBOPACK compile-time truthy", 1) return DEFAULT_SNAPSHOT;
    //TURBOPACK unreachable
    ;
}
class AppearanceController {
    listeners = new Set();
    snapshot = DEFAULT_SNAPSHOT;
    hydrated = false;
    subscribe = (listener)=>{
        this.listeners.add(listener);
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return ()=>{
            this.listeners.delete(listener);
        };
    };
    getServerSnapshot = ()=>DEFAULT_SNAPSHOT;
    getSnapshot = ()=>{
        if (("TURBOPACK compile-time value", "undefined") !== "undefined" && !this.hydrated) //TURBOPACK unreachable
        ;
        return this.snapshot;
    };
    update = ()=>{
        this.snapshot = readClientSnapshot();
        this.listeners.forEach((l)=>l());
    };
}
const appearanceController = new AppearanceController();
const ThemeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null);
function ThemeProvider({ children }) {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])() || "/";
    const snap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(appearanceController.subscribe, appearanceController.getSnapshot, appearanceController.getServerSnapshot);
    const routeParsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["parseRouteFromPathname"])(pathname), [
        pathname
    ]);
    const [shellFlags, setShellFlagsState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>({
            workspace: routeParsed.workspace,
            isLandingMode: routeParsed.isLanding,
            isProfileMode: routeParsed.isProfile
        }));
    useIsomorphicLayoutEffect(()=>{
        let targetWorkspace = routeParsed.workspace;
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        setShellFlagsState((prev)=>{
            if (prev.workspace === targetWorkspace && prev.isLandingMode === routeParsed.isLanding && prev.isProfileMode === routeParsed.isProfile) {
                return prev;
            }
            return {
                workspace: targetWorkspace,
                isLandingMode: routeParsed.isLanding,
                isProfileMode: routeParsed.isProfile
            };
        });
    }, [
        routeParsed.workspace,
        routeParsed.isLanding,
        routeParsed.isProfile
    ]);
    const resolvedDark = snap.theme === "dark" || snap.theme === "system" && snap.systemDark;
    const setShellFlags = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((flags)=>{
        setShellFlagsState((prev)=>{
            const nextLanding = Boolean(flags.isLandingMode);
            const nextProfile = Boolean(flags.isProfileMode);
            if (prev.workspace === flags.workspace && prev.isLandingMode === nextLanding && prev.isProfileMode === nextProfile) {
                return prev;
            }
            return {
                workspace: flags.workspace,
                isLandingMode: nextLanding,
                isProfileMode: nextProfile
            };
        });
    }, []);
    useIsomorphicLayoutEffect(()=>{
        const root = document.documentElement;
        const body = document.body;
        if (resolvedDark) {
            root.setAttribute("data-theme", "dark");
            root.style.backgroundColor = "#0B1220";
            root.style.colorScheme = "dark";
        } else {
            root.removeAttribute("data-theme");
            root.style.backgroundColor = "#F8FAFC";
            root.style.colorScheme = "light";
        }
        body.setAttribute("data-workspace", shellFlags.workspace);
        body.classList.remove("ws-platform", "ws-super-admin", "ws-tenant", "ws-tenant-super-admin", "ws-office", "ws-office-admin", "ws-office-config", "ws-department", "ws-member", "ws-landing", "ws-tenant-landing");
        body.classList.add(`ws-${shellFlags.workspace}`);
        body.classList.toggle("landing-mode", shellFlags.isLandingMode);
        body.classList.toggle("profile-mode", shellFlags.isProfileMode);
        body.classList.toggle("density-compact", snap.density === "compact");
        const panelTheme = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PANEL_THEMES"][shellFlags.workspace] || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PANEL_THEMES"].platform;
        if (snap.secondaryColor && snap.secondaryColor !== "default") {
            const rgb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hexToRgb"])(snap.secondaryColor);
            const lightTint = resolvedDark ? `rgba(${rgb}, 0.2)` : `rgba(${rgb}, 0.12)`;
            const hoverTint = resolvedDark ? `rgba(${rgb}, 0.32)` : `rgba(${rgb}, 0.2)`;
            const accentHover = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAccentHover"])(snap.secondaryColor, resolvedDark);
            root.style.setProperty("--color-secondary", snap.secondaryColor);
            root.style.setProperty("--panel-accent", snap.secondaryColor);
            root.style.setProperty("--panel-accent-light", lightTint);
            root.style.setProperty("--panel-accent-hover", hoverTint);
            root.style.setProperty("--color-accent", snap.secondaryColor);
            root.style.setProperty("--color-accent-hover", accentHover);
        } else {
            const effectiveAccent = resolvedDark ? panelTheme.darkAccent || panelTheme.primaryAccent : panelTheme.primaryAccent;
            const light = resolvedDark ? panelTheme.darkLightAccent : panelTheme.lightAccent;
            const hover = resolvedDark ? panelTheme.darkHoverAccent : panelTheme.hoverAccent;
            const accentHover = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$workspace$2d$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAccentHover"])(effectiveAccent, resolvedDark);
            root.style.removeProperty("--color-secondary");
            root.style.setProperty("--panel-accent", effectiveAccent);
            root.style.setProperty("--panel-accent-light", light);
            root.style.setProperty("--panel-accent-hover", hover);
            root.style.setProperty("--color-accent", effectiveAccent);
            root.style.setProperty("--color-accent-hover", accentHover);
        }
    }, [
        resolvedDark,
        snap.secondaryColor,
        snap.density,
        shellFlags
    ]);
    const setTheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((next)=>{
        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, next);
            appearanceController.update();
        } catch  {}
    }, []);
    const toggleTheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        const next = resolvedDark ? "light" : "dark";
        setTheme(next);
    }, [
        resolvedDark,
        setTheme
    ]);
    const setSecondaryColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((color)=>{
        try {
            if (!color || color === "default") {
                window.localStorage.removeItem(SECONDARY_STORAGE_KEY);
                window.localStorage.removeItem(ACCENT_LEGACY_KEY);
            } else {
                window.localStorage.setItem(SECONDARY_STORAGE_KEY, color);
            }
            appearanceController.update();
        } catch  {}
    }, []);
    const setDensity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((density)=>{
        try {
            window.localStorage.setItem(DENSITY_STORAGE_KEY, density);
            appearanceController.update();
        } catch  {}
    }, []);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            theme: snap.theme,
            resolvedDark,
            secondaryColor: snap.secondaryColor,
            density: snap.density,
            activeWorkspace: shellFlags.workspace,
            isLandingMode: shellFlags.isLandingMode,
            isProfileMode: shellFlags.isProfileMode,
            setTheme,
            toggleTheme,
            setSecondaryColor,
            setDensity,
            setShellFlags
        }), [
        snap.theme,
        resolvedDark,
        snap.secondaryColor,
        snap.density,
        shellFlags,
        setTheme,
        toggleTheme,
        setSecondaryColor,
        setDensity,
        setShellFlags
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ThemeContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/providers/ThemeProvider.tsx",
        lineNumber: 309,
        columnNumber: 10
    }, this);
}
function useTheme() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(ThemeContext);
    if (!ctx) {
        throw new Error("useTheme must be used inside ThemeProvider.");
    }
    return ctx;
}
}),
"[project]/src/components/providers/UiFeedbackProvider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UiFeedbackProvider",
    ()=>UiFeedbackProvider,
    "useUiFeedback",
    ()=>useUiFeedback
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Icons.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
const UiFeedbackContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null);
function UiFeedbackProvider({ children }) {
    const [toasts, setToasts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [modal, setModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [modalVisible, setModalVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const timersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const closeModalTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const clearPendingModalClose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        if (closeModalTimerRef.current !== null) {
            window.clearTimeout(closeModalTimerRef.current);
            closeModalTimerRef.current = null;
        }
    }, []);
    const closeModal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        clearPendingModalClose();
        setModalVisible(false);
        document.body.style.overflow = "";
        const t = window.setTimeout(()=>{
            closeModalTimerRef.current = null;
            setModal((prev)=>{
                prev?.onClose?.();
                return null;
            });
        }, 200);
        closeModalTimerRef.current = t;
        timersRef.current.push(t);
    }, [
        clearPendingModalClose
    ]);
    const openModal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((options)=>{
        clearPendingModalClose();
        setModal(options);
        setModalVisible(true);
        document.body.style.overflow = "hidden";
    }, [
        clearPendingModalClose
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!modal) return;
        const onKeyDown = (e)=>{
            if (e.key === "Escape") {
                closeModal();
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return ()=>document.removeEventListener("keydown", onKeyDown);
    }, [
        modal,
        closeModal
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const timers = timersRef.current;
        return ()=>{
            timers.forEach((t)=>window.clearTimeout(t));
            document.body.style.overflow = "";
        };
    }, []);
    const showToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((message, type = "success", duration = 3200, action = null)=>{
        const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        setToasts((prev)=>[
                ...prev,
                {
                    id,
                    message,
                    type,
                    action
                }
            ]);
        const fadeTimer = window.setTimeout(()=>{
            setToasts((prev)=>prev.map((t)=>t.id === id ? {
                        ...t,
                        leaving: true
                    } : t));
            const removeTimer = window.setTimeout(()=>{
                setToasts((prev)=>prev.filter((t)=>t.id !== id));
            }, 200);
            timersRef.current.push(removeTimer);
        }, duration);
        timersRef.current.push(fadeTimer);
    }, []);
    const dismissToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        setToasts((prev)=>prev.filter((t)=>t.id !== id));
    }, []);
    const confirmDialog = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(({ title = "Confirm Action", message, confirmText = "Confirm", confirmClass = "btn-danger", confirmStyle, icon = "alert", iconColor = "var(--color-danger)", showDoNotAskAgain = true, doNotAskAgainKey = null, onConfirm })=>{
        const key = doNotAskAgainKey || (title ? `qrew_skip_confirm_${title.toLowerCase().replace(/[^a-z0-9]/g, "_")}` : null);
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        let doNotAskChecked = false;
        openModal({
            title,
            body: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: "flex",
                    gap: "14px",
                    alignItems: "flex-start"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            color: iconColor,
                            flexShrink: 0,
                            marginTop: "2px"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QrewIcon"], {
                            name: icon
                        }, void 0, false, {
                            fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                            lineNumber: 165,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                        lineNumber: 164,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontSize: "13.5px",
                            color: "var(--color-text-primary)",
                            lineHeight: 1.5
                        },
                        children: message
                    }, void 0, false, {
                        fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                        lineNumber: 167,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                lineNumber: 163,
                columnNumber: 11
            }, this),
            footer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    gap: "12px"
                },
                children: [
                    showDoNotAskAgain ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "confirm-do-not-ask",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                id: "confirm-dialog-do-not-ask",
                                onChange: (e)=>{
                                    doNotAskChecked = e.target.checked;
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                lineNumber: 184,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Do not ask again"
                            }, void 0, false, {
                                fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                lineNumber: 191,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                        lineNumber: 183,
                        columnNumber: 15
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {}, void 0, false, {
                        fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                        lineNumber: 194,
                        columnNumber: 15
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "10px"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "btn btn-secondary",
                                onClick: closeModal,
                                children: "Cancel"
                            }, void 0, false, {
                                fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                lineNumber: 197,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `btn ${confirmClass}`,
                                style: confirmStyle,
                                id: "confirm-dialog-btn",
                                onClick: ()=>{
                                    if (key && doNotAskChecked) {
                                        try {
                                            window.localStorage.setItem(key, "true");
                                        } catch (e) {
                                            console.warn("Could not save do not ask again preference", e);
                                        }
                                    }
                                    closeModal();
                                    onConfirm?.();
                                },
                                children: confirmText
                            }, void 0, false, {
                                fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                lineNumber: 200,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                        lineNumber: 196,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                lineNumber: 173,
                columnNumber: 11
            }, this)
        });
    }, [
        openModal,
        closeModal
    ]);
    const resetConfirmPreferences = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        try {
            Object.keys(window.localStorage).forEach((k)=>{
                if (k.startsWith("qrew_skip_confirm_")) {
                    window.localStorage.removeItem(k);
                }
            });
        } catch  {}
    }, []);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            showToast,
            openModal,
            closeModal,
            confirmDialog,
            resetConfirmPreferences
        }), [
        showToast,
        openModal,
        closeModal,
        confirmDialog,
        resetConfirmPreferences
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(UiFeedbackContext.Provider, {
        value: value,
        children: [
            children,
            toasts.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "toast-container",
                className: "toast-container",
                children: toasts.map((t)=>{
                    const iconName = t.type === "danger" || t.type === "warning" ? "alert" : t.type === "info" ? "info" : "check";
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `toast toast-${t.type}`,
                        style: t.leaving ? {
                            opacity: 0,
                            transform: "translateY(12px)",
                            transition: "opacity 0.2s, transform 0.2s"
                        } : undefined,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    display: "flex",
                                    alignItems: "center"
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QrewIcon"], {
                                    name: iconName
                                }, void 0, false, {
                                    fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                    lineNumber: 273,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                lineNumber: 272,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: t.message
                            }, void 0, false, {
                                fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                lineNumber: 275,
                                columnNumber: 17
                            }, this),
                            t.action?.label ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "toast-action-btn",
                                style: {
                                    marginLeft: "auto",
                                    background: "none",
                                    border: "none",
                                    color: "inherit",
                                    textDecoration: "underline",
                                    cursor: "pointer",
                                    fontWeight: 600,
                                    fontSize: "12px",
                                    padding: "2px 6px",
                                    borderRadius: "2px"
                                },
                                onClick: (e)=>{
                                    e.stopPropagation();
                                    t.action?.onClick();
                                    dismissToast(t.id);
                                },
                                children: t.action.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                lineNumber: 277,
                                columnNumber: 19
                            }, this) : null
                        ]
                    }, t.id, true, {
                        fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                        lineNumber: 263,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                lineNumber: 254,
                columnNumber: 9
            }, this) : null,
            modal ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                id: "modal-overlay",
                className: `modal-overlay${modalVisible ? " show" : ""}`,
                onClick: (e)=>{
                    if (e.target === e.currentTarget) {
                        closeModal();
                    }
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "modal-container",
                    role: "dialog",
                    "aria-modal": "true",
                    "aria-labelledby": "modal-title",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "modal-header",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "modal-title",
                                    id: "modal-title",
                                    children: modal.title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                    lineNumber: 320,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "modal-close-btn",
                                    id: "modal-close-btn",
                                    "aria-label": "Close dialog",
                                    onClick: closeModal,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["QrewIcon"], {
                                        name: "close"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                        lineNumber: 330,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                    lineNumber: 323,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                            lineNumber: 319,
                            columnNumber: 13
                        }, this),
                        modal.content ? modal.content : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "modal-body",
                                    id: "modal-body",
                                    children: modal.body
                                }, void 0, false, {
                                    fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                    lineNumber: 337,
                                    columnNumber: 17
                                }, this),
                                modal.footer ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "modal-footer",
                                    children: modal.footer
                                }, void 0, false, {
                                    fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                                    lineNumber: 340,
                                    columnNumber: 33
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                            lineNumber: 336,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                    lineNumber: 318,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
                lineNumber: 309,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/providers/UiFeedbackProvider.tsx",
        lineNumber: 249,
        columnNumber: 5
    }, this);
}
function useUiFeedback() {
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(UiFeedbackContext);
    if (!ctx) {
        throw new Error("useUiFeedback must be used inside UiFeedbackProvider.");
    }
    return ctx;
}
}),
"[project]/src/components/ui/Icons.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QrewIcon",
    ()=>QrewIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.4.6_@babel+core@7.2_5a7f3bd3ca7caf25200adeb8fb4548d8/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function QrewIcon({ name, size, className, "aria-hidden": ariaHidden = true }) {
    const s = (defaultSize)=>size ?? defaultSize;
    switch(name){
        case "overview":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(18),
                height: s(18),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        width: "7",
                        height: "9",
                        x: "3",
                        y: "3",
                        rx: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 18,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        width: "7",
                        height: "5",
                        x: "14",
                        y: "3",
                        rx: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 19,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        width: "7",
                        height: "9",
                        x: "14",
                        y: "12",
                        rx: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        width: "7",
                        height: "5",
                        x: "3",
                        y: "16",
                        rx: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 21,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 17,
                columnNumber: 9
            }, this);
        case "tenants":
        case "building2":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(name === "building2" ? 16 : 18),
                height: s(name === "building2" ? 16 : 18),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 28,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 29,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 30,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M10 6h4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M10 10h4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 32,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M10 14h4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M10 18h4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 34,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 27,
                columnNumber: 9
            }, this);
        case "offices":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(18),
                height: s(18),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M3 21h18"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 40,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M9 9h1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M9 13h1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 43,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M9 17h1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 44,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M14 9h1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 45,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M14 13h1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 46,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M14 17h1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 47,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 39,
                columnNumber: 9
            }, this);
        case "users":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(18),
                height: s(18),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 53,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "9",
                        cy: "7",
                        r: "4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M22 21v-2a4 4 0 0 0-3-3.87"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 55,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M16 3.13a4 4 0 0 1 0 7.75"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 52,
                columnNumber: 9
            }, this);
        case "department":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 62,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "9",
                        cy: "7",
                        r: "4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 63,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M23 21v-2a4 4 0 0 0-3-3.87"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 64,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M16 3.13a4 4 0 0 1 0 7.75"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 65,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 61,
                columnNumber: 9
            }, this);
        case "roles":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(18),
                height: s(18),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 71,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m9 12 2 2 4-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 70,
                columnNumber: 9
            }, this);
        case "audit":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(18),
                height: s(18),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "10"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 78,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                        points: "12 6 12 12 16 14"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 79,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 77,
                columnNumber: 9
            }, this);
        case "search":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "11",
                        cy: "11",
                        r: "8"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 85,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m21 21-4.3-4.3"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 86,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 84,
                columnNumber: 9
            }, this);
        case "plus":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(16),
                height: s(16),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M5 12h14"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 92,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 5v14"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 93,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 91,
                columnNumber: 9
            }, this);
        case "edit":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 99,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m15 5 4 4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 98,
                columnNumber: 9
            }, this);
        case "trash":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M3 6h18"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 106,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 107,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 108,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 105,
                columnNumber: 9
            }, this);
        case "close":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(16),
                height: s(16),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M18 6 6 18"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 114,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m6 6 12 12"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 115,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 113,
                columnNumber: 9
            }, this);
        case "chevronRight":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                    points: "9 18 15 12 9 6"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Icons.tsx",
                    lineNumber: 121,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 120,
                columnNumber: 9
            }, this);
        case "chevronLeft":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                    points: "15 18 9 12 15 6"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Icons.tsx",
                    lineNumber: 127,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 126,
                columnNumber: 9
            }, this);
        case "chevronDown":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                    points: "6 9 12 15 18 9"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Icons.tsx",
                    lineNumber: 133,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 132,
                columnNumber: 9
            }, this);
        case "arrowRight":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "5",
                        y1: "12",
                        x2: "19",
                        y2: "12"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 139,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                        points: "12 5 19 12 12 19"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 140,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 138,
                columnNumber: 9
            }, this);
        case "bell":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(16),
                height: s(16),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 146,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M10.3 21a1.94 1.94 0 0 0 3.4 0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 147,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 145,
                columnNumber: 9
            }, this);
        case "menu":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(18),
                height: s(18),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "4",
                        x2: "20",
                        y1: "12",
                        y2: "12"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 153,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "4",
                        x2: "20",
                        y1: "6",
                        y2: "6"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 154,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "4",
                        x2: "20",
                        y1: "18",
                        y2: "18"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 155,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 152,
                columnNumber: 9
            }, this);
        case "info":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(16),
                height: s(16),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "10"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 161,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 16v-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 162,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 8h.01"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 163,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 160,
                columnNumber: 9
            }, this);
        case "alert":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(16),
                height: s(16),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 169,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "12",
                        y1: "9",
                        x2: "12",
                        y2: "13"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 170,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "12",
                        y1: "17",
                        x2: "12.01",
                        y2: "17"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 171,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 168,
                columnNumber: 9
            }, this);
        case "power":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M18.36 6.64a9 9 0 1 1-12.73 0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 177,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "12",
                        y1: "2",
                        x2: "12",
                        y2: "12"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 178,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 176,
                columnNumber: 9
            }, this);
        case "pause":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "6",
                        y: "4",
                        width: "4",
                        height: "16"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 184,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "14",
                        y: "4",
                        width: "4",
                        height: "16"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 185,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 183,
                columnNumber: 9
            }, this);
        case "play":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                    points: "5 3 19 12 5 21 5 3"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Icons.tsx",
                    lineNumber: 191,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 190,
                columnNumber: 9
            }, this);
        case "phone":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Icons.tsx",
                    lineNumber: 197,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 196,
                columnNumber: 9
            }, this);
        case "check":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                    points: "20 6 9 17 4 12"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Icons.tsx",
                    lineNumber: 203,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 202,
                columnNumber: 9
            }, this);
        case "refresh":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 209,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M21 3v5h-5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 210,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 211,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M8 16H3v5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 212,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 208,
                columnNumber: 9
            }, this);
        case "settings":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "3"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 218,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 219,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 217,
                columnNumber: 9
            }, this);
        case "building":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "4",
                        y: "2",
                        width: "16",
                        height: "20",
                        rx: "2",
                        ry: "2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 225,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M9 22v-4h6v4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 226,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "8",
                        y1: "6",
                        x2: "8.01",
                        y2: "6"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 227,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "16",
                        y1: "6",
                        x2: "16.01",
                        y2: "6"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 228,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "8",
                        y1: "10",
                        x2: "8.01",
                        y2: "10"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 229,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "16",
                        y1: "10",
                        x2: "16.01",
                        y2: "10"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 230,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "8",
                        y1: "14",
                        x2: "8.01",
                        y2: "14"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 231,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "16",
                        y1: "14",
                        x2: "16.01",
                        y2: "14"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 232,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 224,
                columnNumber: 9
            }, this);
        case "file":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 238,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                        points: "14 2 14 8 20 8"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 239,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 237,
                columnNumber: 9
            }, this);
        case "dollar":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "12",
                        y1: "2",
                        x2: "12",
                        y2: "22"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 245,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 246,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 244,
                columnNumber: 9
            }, this);
        case "shield":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Icons.tsx",
                    lineNumber: 252,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 251,
                columnNumber: 9
            }, this);
        case "invoice":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M14 2H6a2 2 0 0 0-2 2v16l3-1.5 3 1.5 3-1.5 3 1.5 3-1.5 3 1.5V4a2 2 0 0 0-2-2z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 258,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "8",
                        y1: "7",
                        x2: "16",
                        y2: "7"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 259,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "8",
                        y1: "11",
                        x2: "16",
                        y2: "11"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 260,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "8",
                        y1: "15",
                        x2: "12",
                        y2: "15"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 261,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 257,
                columnNumber: 9
            }, this);
        case "activity":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                    points: "22 12 18 12 15 21 9 3 6 12 2 12"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Icons.tsx",
                    lineNumber: 267,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 266,
                columnNumber: 9
            }, this);
        case "layers":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                        points: "12 2 2 7 12 12 22 7 12 2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 273,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                        points: "2 17 12 22 22 17"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 274,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                        points: "2 12 12 17 22 12"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 275,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 272,
                columnNumber: 9
            }, this);
        case "globe":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "10"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 281,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "2",
                        y1: "12",
                        x2: "22",
                        y2: "12"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 282,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 283,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 280,
                columnNumber: 9
            }, this);
        case "folder":
        case "folderClosed":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(16),
                height: s(16),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Icons.tsx",
                    lineNumber: 290,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 289,
                columnNumber: 9
            }, this);
        case "folderOpen":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(16),
                height: s(16),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Icons.tsx",
                    lineNumber: 296,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 295,
                columnNumber: 9
            }, this);
        case "mapPin":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 302,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "10",
                        r: "3"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 303,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 301,
                columnNumber: 9
            }, this);
        case "expand":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                        points: "15 3 21 3 21 9"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 309,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                        points: "9 21 3 21 3 15"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 310,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "21",
                        x2: "14",
                        y1: "3",
                        y2: "10"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 311,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "3",
                        x2: "10",
                        y1: "21",
                        y2: "14"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 312,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 308,
                columnNumber: 9
            }, this);
        case "collapse":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                        points: "4 14 10 14 10 20"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 318,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                        points: "20 10 14 10 14 4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 319,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "14",
                        x2: "21",
                        y1: "10",
                        y2: "3"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 320,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "3",
                        x2: "10",
                        y1: "21",
                        y2: "14"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 321,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 317,
                columnNumber: 9
            }, this);
        case "moreHorizontal":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(16),
                height: s(16),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 327,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "19",
                        cy: "12",
                        r: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 328,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "5",
                        cy: "12",
                        r: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 329,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 326,
                columnNumber: 9
            }, this);
        case "moreVertical":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(16),
                height: s(16),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 335,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "5",
                        r: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 336,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "19",
                        r: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 337,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 334,
                columnNumber: 9
            }, this);
        case "archive":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(14),
                height: s(14),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        width: "20",
                        height: "5",
                        x: "2",
                        y: "3",
                        rx: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 343,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 344,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M10 12h4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 345,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 342,
                columnNumber: 9
            }, this);
        case "sun":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 351,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 2v2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 352,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 20v2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 353,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m4.93 4.93 1.41 1.41"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 354,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m17.66 17.66 1.41 1.41"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 355,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M2 12h2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 356,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M20 12h2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 357,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m6.34 17.66-1.41 1.41"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 358,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m19.07 4.93-1.41 1.41"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Icons.tsx",
                        lineNumber: 359,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 350,
                columnNumber: 9
            }, this);
        case "moon":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: s(15),
                height: s(15),
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: className,
                "aria-hidden": ariaHidden,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$4$2e$6_$40$babel$2b$core$40$7$2e$2_5a7f3bd3ca7caf25200adeb8fb4548d8$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Icons.tsx",
                    lineNumber: 365,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Icons.tsx",
                lineNumber: 364,
                columnNumber: 9
            }, this);
        default:
            return null;
    }
}
}),
"[project]/src/lib/data-store.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DataStore",
    ()=>DataStore,
    "LocalStorageQrewRepository",
    ()=>LocalStorageQrewRepository
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/seed-data.ts [app-ssr] (ecmascript)");
;
function clone(value) {
    return JSON.parse(JSON.stringify(value));
}
class LocalStorageQrewRepository {
    loadSync() {
        if ("TURBOPACK compile-time truthy", 1) {
            return clone(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_DATA"]);
        }
        //TURBOPACK unreachable
        ;
        const fresh = undefined;
    }
    saveSync(data) {
        if ("TURBOPACK compile-time truthy", 1) return;
        //TURBOPACK unreachable
        ;
    }
    resetSync() {
        const fresh = clone(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_DATA"]);
        this.saveSync(fresh);
        return fresh;
    }
    async loadAsync() {
        return this.loadSync();
    }
    async saveAsync(data) {
        this.saveSync(data);
    }
}
class DataStore {
    data;
    repo;
    constructor(repo = new LocalStorageQrewRepository(), initialData){
        this.repo = repo;
        this.data = initialData ? clone(initialData) : clone(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_DATA"]);
    }
    hydrateFromStorage() {
        this.data = this.repo.loadSync();
        return this.data;
    }
    save() {
        this.repo.saveSync(this.data);
    }
    reset() {
        this.data = this.repo.resetSync();
        return this.data;
    }
    // --- Current User ---
    getCurrentUser() {
        return this.data.currentUser;
    }
    setCurrentUser(userId) {
        const user = this.data.users.find((u)=>u.id === userId);
        if (!user) return null;
        this.data.currentUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            platformRole: user.platformRole,
            avatar: user.name.trim().charAt(0).toUpperCase()
        };
        this.save();
        return this.data.currentUser;
    }
    updateCurrentUser({ name, email }) {
        if (!name || !email) throw new Error("Name and email are required.");
        this.data.currentUser.name = name.trim();
        this.data.currentUser.email = email.trim();
        this.data.currentUser.avatar = name.trim().charAt(0).toUpperCase();
        const userInList = this.data.users.find((u)=>u.id === this.data.currentUser.id);
        if (userInList) {
            userInList.name = this.data.currentUser.name;
            userInList.email = this.data.currentUser.email;
        }
        this.addAuditLog(this.data.currentUser.name, "UPDATE", "Platform User", this.data.currentUser.id, `Updated user profile (Name: "${this.data.currentUser.name}", Email: "${this.data.currentUser.email}")`);
        this.save();
        return this.data.currentUser;
    }
    // --- Statistics ---
    getStats() {
        return {
            totalTenants: this.data.tenants.length,
            activeTenants: this.data.tenants.filter((t)=>t.status === "Active").length,
            totalOffices: this.data.offices.length,
            totalUsers: this.data.users.length
        };
    }
    // --- Tenants ---
    getTenants() {
        return this.data.tenants.map((tenant)=>({
                ...tenant,
                officeCount: this.data.offices.filter((o)=>o.tenantId === tenant.id).length,
                memberCount: this.data.tenantMembers.filter((m)=>m.tenantId === tenant.id).length
            }));
    }
    getTenantById(id) {
        let tenant = this.data.tenants.find((t)=>t.id === id);
        if (!tenant && (id === "ten_ctg" || !id || this.data.tenants.length === 1)) {
            tenant = this.data.tenants[0];
        }
        if (!tenant) return null;
        const offices = this.getOfficesByTenant(tenant.id);
        const members = this.getTenantMembers(tenant.id);
        return {
            ...tenant,
            offices,
            members,
            officeCount: offices.length,
            memberCount: members.length
        };
    }
    createTenant({ name, ownerName, ownerEmail, plan, status }) {
        const id = "ten_" + name.toLowerCase().replace(/[^a-z0-9]/g, "_").substring(0, 16) + "_" + Math.floor(Math.random() * 1000);
        const date = new Date().toISOString().split("T")[0];
        let user = this.data.users.find((u)=>u.email.toLowerCase() === ownerEmail.toLowerCase() || u.name.toLowerCase() === ownerName.toLowerCase());
        // BUSINESS RULE: A Platform Owner cannot be assigned as a Tenant Admin or Tenant Owner
        if (user && user.platformRole === "Platform Owner") {
            throw new Error(`Business Rule Violation: "${user.name}" is a Platform Owner. A Platform Owner cannot be a Tenant Admin or Tenant Owner.`);
        }
        if (!user) {
            user = {
                id: "usr_" + Math.floor(Math.random() * 9000 + 1000),
                name: ownerName,
                email: ownerEmail,
                platformRole: "Platform User",
                status: "Active",
                createdAt: date
            };
            this.data.users.push(user);
        }
        const newTenant = {
            id,
            name,
            ownerName: user.name,
            ownerEmail: user.email,
            status: status || "Active",
            plan: plan || "Enterprise",
            createdAt: date
        };
        this.data.tenants.unshift(newTenant);
        this.data.tenantMembers.push({
            id: "tm_" + Date.now() + "_" + Math.floor(Math.random() * 100),
            tenantId: id,
            userId: user.id,
            tenantRole: "Tenant Admin",
            status: "Active",
            joinedAt: date
        });
        this.addAuditLog(this.data.currentUser.name, "CREATE", "Tenant", id, `Created tenant "${name}" assigned to ${ownerName}`);
        this.save();
        return newTenant;
    }
    updateTenant(id, updates) {
        const tenant = this.data.tenants.find((t)=>t.id === id);
        if (!tenant) return null;
        const oldStatus = tenant.status;
        Object.assign(tenant, updates);
        let action = "UPDATE";
        let desc = `Updated tenant "${tenant.name}" properties`;
        if (updates.status && updates.status !== oldStatus) {
            action = "STATUS_CHANGE";
            desc = `${updates.status === "Active" ? "Activated" : "Suspended"} tenant "${tenant.name}"`;
        }
        this.addAuditLog(this.data.currentUser.name, action, "Tenant", id, desc);
        this.save();
        return tenant;
    }
    deleteTenant(id) {
        const index = this.data.tenants.findIndex((t)=>t.id === id);
        if (index === -1) throw new Error("Tenant not found");
        const tenant = this.data.tenants[index];
        const tenantOfficeIds = this.data.offices.filter((o)=>o.tenantId === id).map((o)=>o.id);
        this.data.officeStaff = this.data.officeStaff.filter((os)=>!tenantOfficeIds.includes(os.officeId));
        this.data.offices = this.data.offices.filter((o)=>o.tenantId !== id);
        this.data.tenantMembers = this.data.tenantMembers.filter((tm)=>tm.tenantId !== id);
        this.data.tenants.splice(index, 1);
        this.addAuditLog(this.data.currentUser.name, "DELETE", "Tenant", id, `Permanently deleted tenant organization "${tenant.name}"`);
        this.save();
        return true;
    }
    // --- Offices ---
    getOfficesByTenant(tenantId) {
        const targetId = tenantId === "ten_ctg" || !tenantId ? "ten_sst" : tenantId;
        return this.data.offices.filter((o)=>o.tenantId === targetId || o.tenantId === tenantId).map((office)=>({
                ...office,
                staffCount: this.data.officeStaff.filter((s)=>s.officeId === office.id).length
            }));
    }
    getOfficeById(officeId) {
        if (!officeId) return null;
        let office = this.data.offices.find((o)=>o.id === officeId);
        if (!office && officeId === "off_ctg_agr") {
            office = this.data.offices.find((o)=>o.id === "off_mgl_port");
        }
        if (!office) return null;
        const tenant = this.data.tenants.find((t)=>t.id === office.tenantId);
        const staff = this.getOfficeStaff(office.id);
        return {
            ...office,
            tenant,
            staff,
            staffCount: staff.length
        };
    }
    createOffice(tenantId, { name, location }) {
        if (!tenantId) {
            throw new Error("Scope Violation: An office can only be created under an explicit tenant organization.");
        }
        const tenant = this.data.tenants.find((t)=>t.id === tenantId);
        if (!tenant) throw new Error("Parent tenant not found.");
        const id = "off_" + name.toLowerCase().replace(/[^a-z0-9]/g, "_").substring(0, 14) + "_" + Math.floor(Math.random() * 1000);
        const date = new Date().toISOString().split("T")[0];
        const newOffice = {
            id,
            tenantId,
            name,
            location: location || "Headquarters",
            status: "Active",
            createdAt: date
        };
        this.data.offices.push(newOffice);
        this.addAuditLog(this.data.currentUser.name, "CREATE", "Office", id, `Created office "${name}" under tenant "${tenant.name}"`);
        this.save();
        return newOffice;
    }
    updateOffice(officeId, updates, tenantId) {
        const office = this.data.offices.find((o)=>o.id === officeId);
        if (!office) throw new Error("Office not found");
        if (tenantId && office.tenantId !== tenantId) {
            throw new Error("Scope Violation: Office does not belong to the specified tenant organization.");
        }
        const oldStatus = office.status;
        const safeUpdates = {
            ...updates
        };
        delete safeUpdates.tenantId;
        delete safeUpdates.id;
        Object.assign(office, safeUpdates);
        let action = "UPDATE";
        let desc = `Updated office "${office.name}" information`;
        if (updates.status && updates.status !== oldStatus) {
            action = "STATUS_CHANGE";
            desc = `${updates.status === "Active" ? "Activated" : "Suspended"} office "${office.name}"`;
        }
        this.addAuditLog(this.data.currentUser.name, action, "Office", officeId, desc);
        this.save();
        return office;
    }
    deleteOffice(officeId, tenantId) {
        const index = this.data.offices.findIndex((o)=>o.id === officeId);
        if (index === -1) throw new Error("Office not found");
        const office = this.data.offices[index];
        if (tenantId && office.tenantId !== tenantId) {
            throw new Error("Scope Violation: Office does not belong to the specified tenant organization.");
        }
        this.data.officeStaff = this.data.officeStaff.filter((os)=>os.officeId !== officeId);
        this.data.offices.splice(index, 1);
        this.addAuditLog(this.data.currentUser.name, "DELETE", "Office", officeId, `Deleted office branch "${office.name}"`);
        this.save();
        return true;
    }
    // --- Tenant Members ---
    getTenantMembers(tenantId) {
        const targetId = tenantId === "ten_ctg" || !tenantId ? "ten_sst" : tenantId;
        return this.data.tenantMembers.filter((tm)=>tm.tenantId === targetId || tm.tenantId === tenantId).map((tm)=>{
            const user = this.data.users.find((u)=>u.id === tm.userId);
            return {
                ...tm,
                user: user || {
                    id: tm.userId,
                    name: "Unknown User",
                    email: "unknown@qrew.io"
                }
            };
        });
    }
    addTenantMember(tenantId, { userId, name, email, tenantRole }) {
        const tenant = this.data.tenants.find((t)=>t.id === tenantId);
        if (!tenant) throw new Error("Tenant not found");
        let user;
        if (userId) {
            user = this.data.users.find((u)=>u.id === userId);
        } else if (email) {
            user = this.data.users.find((u)=>u.email.toLowerCase() === email.toLowerCase());
            if (!user) {
                user = {
                    id: "usr_" + Math.floor(Math.random() * 9000 + 1000),
                    name: name || email.split("@")[0],
                    email,
                    platformRole: "Platform User",
                    status: "Active",
                    createdAt: new Date().toISOString().split("T")[0]
                };
                this.data.users.push(user);
            }
        }
        if (!user) throw new Error("User selection or valid email is required.");
        if (user.platformRole === "Platform Owner" && (tenantRole === "Tenant Admin" || !tenantRole)) {
            throw new Error(`Business Rule Violation: "${user.name}" is a Platform Owner. A Platform Owner cannot be assigned as a Tenant Admin.`);
        }
        const existing = this.data.tenantMembers.find((m)=>m.tenantId === tenantId && m.userId === user.id);
        if (existing) {
            throw new Error(`"${user.name}" is already a member of this tenant.`);
        }
        const newMember = {
            id: "tm_" + Date.now(),
            tenantId,
            userId: user.id,
            tenantRole: tenantRole || "Tenant Member",
            status: "Active",
            joinedAt: new Date().toISOString().split("T")[0]
        };
        this.data.tenantMembers.push(newMember);
        this.addAuditLog(this.data.currentUser.name, "ADD_MEMBER", "Tenant Member", tenantId, `Added "${user.name}" as ${newMember.tenantRole} to tenant "${tenant.name}"`);
        this.save();
        return {
            ...newMember,
            user
        };
    }
    updateTenantMemberRole(tenantId, userId, newRole) {
        const member = this.data.tenantMembers.find((m)=>m.tenantId === tenantId && m.userId === userId);
        if (!member) throw new Error("Tenant membership not found.");
        const user = this.data.users.find((u)=>u.id === userId);
        if (user && user.platformRole === "Platform Owner" && newRole === "Tenant Admin") {
            throw new Error(`Business Rule Violation: "${user.name}" is a Platform Owner and cannot hold the Tenant Admin role.`);
        }
        const tenant = this.data.tenants.find((t)=>t.id === tenantId);
        const oldRole = member.tenantRole;
        member.tenantRole = newRole;
        this.addAuditLog(this.data.currentUser.name, "ASSIGN_ROLE", "Tenant Member", tenantId, `Changed role of "${user ? user.name : userId}" from "${oldRole}" to "${newRole}" in tenant "${tenant ? tenant.name : tenantId}"`);
        this.save();
        return member;
    }
    removeTenantMember(tenantId, userId) {
        const memberIndex = this.data.tenantMembers.findIndex((m)=>m.tenantId === tenantId && m.userId === userId);
        if (memberIndex === -1) throw new Error("Tenant member not found.");
        const user = this.data.users.find((u)=>u.id === userId);
        const tenant = this.data.tenants.find((t)=>t.id === tenantId);
        const tenantOffices = this.data.offices.filter((o)=>o.tenantId === tenantId).map((o)=>o.id);
        this.data.officeStaff = this.data.officeStaff.filter((os)=>!(tenantOffices.includes(os.officeId) && os.userId === userId));
        this.data.tenantMembers.splice(memberIndex, 1);
        this.addAuditLog(this.data.currentUser.name, "DELETE", "Tenant Member", tenantId, `Removed "${user ? user.name : userId}" from tenant "${tenant ? tenant.name : tenantId}" and associated offices`);
        this.save();
        return true;
    }
    // --- Office Staff ---
    getOfficeStaff(officeId) {
        return this.data.officeStaff.filter((os)=>os.officeId === officeId).map((os)=>{
            const user = this.data.users.find((u)=>u.id === os.userId);
            return {
                ...os,
                user: user || {
                    id: os.userId,
                    name: "Unknown User",
                    email: "unknown@qrew.io"
                }
            };
        });
    }
    getEligibleUsersForOffice(officeId) {
        const office = this.data.offices.find((o)=>o.id === officeId);
        if (!office) return [];
        const tenantMembers = this.getTenantMembers(office.tenantId);
        const existingStaffUserIds = this.data.officeStaff.filter((os)=>os.officeId === officeId).map((os)=>os.userId);
        return tenantMembers.filter((tm)=>!existingStaffUserIds.includes(tm.userId)).map((tm)=>({
                userId: tm.userId,
                name: tm.user.name,
                email: tm.user.email,
                tenantRole: tm.tenantRole
            }));
    }
    addOfficeStaff(officeId, { userId, name, email, officeRole }) {
        const office = this.data.offices.find((o)=>o.id === officeId);
        if (!office) throw new Error("Office not found");
        let user;
        if (userId) {
            user = this.data.users.find((u)=>u.id === userId);
        } else if (name && name.trim()) {
            const cleanName = name.trim();
            user = this.data.users.find((u)=>u.name.toLowerCase() === cleanName.toLowerCase());
            if (!user) {
                const slug = cleanName.toLowerCase().replace(/[^a-z0-9]/g, ".");
                const tenant = this.data.tenants.find((t)=>t.id === office.tenantId);
                const domain = tenant ? tenant.name.toLowerCase().replace(/[^a-z0-9]/g, "") : "qrew";
                user = {
                    id: "usr_" + Math.floor(Math.random() * 9000 + 1000),
                    name: cleanName,
                    email: email || `${slug}@${domain}.io`,
                    platformRole: "Platform User",
                    status: "Active",
                    createdAt: new Date().toISOString().split("T")[0]
                };
                this.data.users.push(user);
            }
        }
        if (!user) {
            throw new Error("Staff name is required.");
        }
        const isTenantMember = this.data.tenantMembers.some((tm)=>tm.tenantId === office.tenantId && tm.userId === user.id);
        if (!isTenantMember) {
            this.data.tenantMembers.push({
                id: "tm_" + Date.now(),
                tenantId: office.tenantId,
                userId: user.id,
                tenantRole: "Tenant Member",
                status: "Active",
                joinedAt: new Date().toISOString().split("T")[0]
            });
        }
        const existing = this.data.officeStaff.find((os)=>os.officeId === officeId && os.userId === user.id);
        if (existing) {
            throw new Error(`"${user.name}" is already assigned as staff in this office.`);
        }
        const newStaff = {
            id: "os_" + Date.now(),
            officeId,
            tenantId: office.tenantId,
            userId: user.id,
            officeRole: officeRole || "Office Staff",
            status: "Active",
            assignedAt: new Date().toISOString().split("T")[0]
        };
        this.data.officeStaff.push(newStaff);
        this.addAuditLog(this.data.currentUser.name, "ASSIGN_ROLE", "Office Staff", officeId, `Assigned "${user.name}" as ${newStaff.officeRole} in office "${office.name}"`);
        this.save();
        return {
            ...newStaff,
            user
        };
    }
    updateOfficeStaffRole(officeId, userId, newRole) {
        const staff = this.data.officeStaff.find((s)=>s.officeId === officeId && s.userId === userId);
        if (!staff) throw new Error("Staff member not found in this office.");
        const user = this.data.users.find((u)=>u.id === userId);
        const office = this.data.offices.find((o)=>o.id === officeId);
        const oldRole = staff.officeRole;
        staff.officeRole = newRole;
        this.addAuditLog(this.data.currentUser.name, "ASSIGN_ROLE", "Office Staff", officeId, `Changed office role of "${user ? user.name : userId}" from "${oldRole}" to "${newRole}" at "${office ? office.name : officeId}"`);
        this.save();
        return staff;
    }
    removeOfficeStaff(officeId, userId) {
        const index = this.data.officeStaff.findIndex((s)=>s.officeId === officeId && s.userId === userId);
        if (index === -1) throw new Error("Staff record not found.");
        const user = this.data.users.find((u)=>u.id === userId);
        const office = this.data.offices.find((o)=>o.id === officeId);
        this.data.officeStaff.splice(index, 1);
        this.addAuditLog(this.data.currentUser.name, "DELETE", "Office Staff", officeId, `Removed "${user ? user.name : userId}" from office "${office ? office.name : officeId}"`);
        this.save();
        return true;
    }
    // --- Platform Users ---
    getPlatformUsers() {
        return this.data.users.map((u)=>({
                ...u,
                tenantCount: this.data.tenantMembers.filter((tm)=>tm.userId === u.id).length
            }));
    }
    getUsers() {
        return this.getPlatformUsers();
    }
    getUserById(userId) {
        if (!userId) return null;
        return this.getUserDetails(userId);
    }
    getUserDetails(userId) {
        const user = this.data.users.find((u)=>u.id === userId);
        if (!user) return null;
        const tenantMemberships = this.data.tenantMembers.filter((tm)=>tm.userId === userId).map((tm)=>{
            const tenant = this.data.tenants.find((t)=>t.id === tm.tenantId);
            return {
                ...tm,
                tenantName: tenant ? tenant.name : tm.tenantId
            };
        });
        const officeAssignments = this.data.officeStaff.filter((os)=>os.userId === userId).map((os)=>{
            const office = this.data.offices.find((o)=>o.id === os.officeId);
            const tenant = this.data.tenants.find((t)=>t.id === os.tenantId);
            return {
                ...os,
                officeName: office ? office.name : os.officeId,
                tenantName: tenant ? tenant.name : os.tenantId
            };
        });
        return {
            ...user,
            tenantMemberships,
            officeAssignments
        };
    }
    createPlatformUser({ name, email, platformRole }) {
        const existing = this.data.users.find((u)=>u.email.toLowerCase() === email.toLowerCase());
        if (existing) throw new Error("A user with this email address already exists.");
        const newUser = {
            id: "usr_" + Math.floor(Math.random() * 9000 + 1000),
            name,
            email,
            platformRole: platformRole || "Platform User",
            status: "Active",
            createdAt: new Date().toISOString().split("T")[0]
        };
        this.data.users.unshift(newUser);
        this.addAuditLog(this.data.currentUser.name, "CREATE", "Platform User", newUser.id, `Created platform user "${name}" (${email}) with role ${newUser.platformRole}`);
        this.save();
        return newUser;
    }
    updatePlatformUser(userId, updates) {
        const user = this.data.users.find((u)=>u.id === userId);
        if (!user) return null;
        if (updates.platformRole === "Platform Owner") {
            const isTenantAdmin = this.data.tenantMembers.some((tm)=>tm.userId === userId && tm.tenantRole === "Tenant Admin");
            if (isTenantAdmin) {
                throw new Error(`Business Rule Violation: "${user.name}" is currently a Tenant Admin in an organization and cannot be assigned the Platform Owner role.`);
            }
        }
        const oldRole = user.platformRole;
        const oldStatus = user.status;
        Object.assign(user, updates);
        let action = "UPDATE";
        let desc = `Updated user "${user.name}" profile`;
        if (updates.platformRole && updates.platformRole !== oldRole) {
            action = "ASSIGN_ROLE";
            desc = `Changed platform role of "${user.name}" from "${oldRole}" to "${updates.platformRole}"`;
        } else if (updates.status && updates.status !== oldStatus) {
            action = "STATUS_CHANGE";
            desc = `${updates.status === "Active" ? "Activated" : "Deactivated"} platform user "${user.name}"`;
        }
        this.addAuditLog(this.data.currentUser.name, action, "Platform User", userId, desc);
        this.save();
        return user;
    }
    getRoles(level) {
        if (level && this.data.roles[level]) {
            return this.data.roles[level];
        }
        return this.data.roles;
    }
    getAssignedCountForRole(roleName, level) {
        if (level === "platform") {
            return this.data.users.filter((u)=>u.platformRole === roleName).length;
        }
        if (level === "tenant") {
            return this.data.tenantMembers.filter((tm)=>tm.tenantRole === roleName).length;
        }
        if (level === "office") {
            return this.data.officeStaff.filter((os)=>os.officeRole === roleName).length;
        }
        return 0;
    }
    // --- Audit Logs ---
    getAuditLogs() {
        return [
            ...this.data.auditLogs
        ].sort((a, b)=>new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    }
    getAuditLogsByTenant(tenantId) {
        const targetId = tenantId === "ten_ctg" || !tenantId ? "ten_sst" : tenantId;
        const tenantOffices = this.data.offices.filter((o)=>o.tenantId === targetId).map((o)=>o.id);
        return this.getAuditLogs().filter((log)=>log.resourceId === targetId || tenantOffices.includes(log.resourceId));
    }
    getAuditLogsByOffice(officeId) {
        return this.getAuditLogs().filter((log)=>log.resourceId === officeId || log.description && log.description.toLowerCase().includes(officeId.toLowerCase()));
    }
    addAuditLog(actor, action, resourceType, resourceId, description) {
        const pad = (n)=>String(n).padStart(2, "0");
        const now = new Date();
        const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
        const newLog = {
            id: "LOG-" + Math.floor(Math.random() * 90000 + 10000),
            actor: actor || this.data.currentUser.name,
            action,
            resourceType,
            resourceId,
            description,
            timestamp
        };
        this.data.auditLogs.unshift(newLog);
        if (this.data.auditLogs.length > 200) {
            this.data.auditLogs.pop();
        }
        this.save();
        return newLog;
    }
    // --- Office Configuration ---
    getOfficeConfig(officeId) {
        if (!this.data.officeConfigs) this.data.officeConfigs = {};
        if (this.data.officeConfigs[officeId]) {
            return {
                ...this.data.officeConfigs[officeId]
            };
        }
        const office = this.getOfficeById(officeId);
        const officeName = office ? office.name : "Branch";
        return {
            code: officeName.slice(0, 3).toUpperCase() + "-01",
            tier: "Standard Branch Facility",
            floorArea: "5,000 sq ft",
            maxOccupancy: 50,
            operatingHours: "09:00 - 18:00 (Standard Shift)",
            primaryContact: "+880 31 000000",
            emergencyContact: "+880 31 999999",
            shifts: [
                "Standard Day (09:00 - 18:00)"
            ],
            checkInGrace: "15 mins",
            accessControlMode: "Smart Card RFID"
        };
    }
    saveOfficeConfig(officeId, specs) {
        if (!this.data.officeConfigs) this.data.officeConfigs = {};
        this.data.officeConfigs[officeId] = {
            ...this.getOfficeConfig(officeId),
            ...specs
        };
        const office = this.getOfficeById(officeId);
        const officeName = office ? office.name : officeId;
        this.addAuditLog(this.data.currentUser.name, "UPDATE_CONFIG", "Office Facility", officeId, `Updated facility specifications and operational parameters for "${officeName}"`);
        this.save();
        return this.data.officeConfigs[officeId];
    }
    // --- Departments ---
    getDepartments(officeId = null) {
        if (!this.data.departments) this.data.departments = [];
        if (officeId) {
            return this.data.departments.filter((d)=>d.officeId === officeId);
        }
        return [
            ...this.data.departments
        ];
    }
    getDepartmentById(deptId) {
        if (!deptId || !this.data.departments) return null;
        return this.data.departments.find((d)=>d.id === deptId) || null;
    }
    createDepartment(deptData) {
        if (!this.data.departments) this.data.departments = [];
        const id = "dept_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);
        const newDept = {
            id,
            officeId: deptData.officeId,
            name: (deptData.name || "").trim(),
            code: (deptData.code || "GEN").toUpperCase().trim(),
            leadName: (deptData.leadName || "Unassigned").trim(),
            capacity: parseInt(String(deptData.capacity ?? 10), 10) || 10,
            status: deptData.status || "Active",
            description: (deptData.description || "").trim(),
            createdAt: new Date().toISOString().split("T")[0]
        };
        this.data.departments.push(newDept);
        const office = this.getOfficeById(deptData.officeId);
        this.addAuditLog(this.data.currentUser.name, "CREATE_DEPT", "Department", id, `Provisioned department "${newDept.name}" [${newDept.code}] at ${office ? office.name : deptData.officeId}`);
        this.save();
        return newDept;
    }
    updateDepartment(deptId, updates) {
        const dept = this.getDepartmentById(deptId);
        if (!dept) throw new Error("Department not found");
        if (updates.name) dept.name = updates.name.trim();
        if (updates.code) dept.code = updates.code.toUpperCase().trim();
        if (updates.leadName) dept.leadName = updates.leadName.trim();
        if (updates.capacity !== undefined) dept.capacity = parseInt(String(updates.capacity), 10);
        if (updates.status) dept.status = updates.status;
        if (updates.description !== undefined) dept.description = updates.description.trim();
        this.addAuditLog(this.data.currentUser.name, "UPDATE_DEPT", "Department", deptId, `Updated settings for department "${dept.name}"`);
        this.save();
        return dept;
    }
    deleteDepartment(deptId) {
        const dept = this.getDepartmentById(deptId);
        if (!dept) throw new Error("Department not found");
        const deptName = dept.name;
        this.data.departments = this.data.departments.filter((d)=>d.id !== deptId);
        if (this.data.departmentMembers) {
            this.data.departmentMembers = this.data.departmentMembers.filter((dm)=>dm.deptId !== deptId);
        }
        this.addAuditLog(this.data.currentUser.name, "DELETE_DEPT", "Department", deptId, `Deprovisioned department "${deptName}" and reallocated roster`);
        this.save();
        return true;
    }
    // --- Department Members ---
    getDepartmentMembers(deptId = null) {
        if (!this.data.departmentMembers) this.data.departmentMembers = [];
        const list = deptId ? this.data.departmentMembers.filter((dm)=>dm.deptId === deptId) : this.data.departmentMembers;
        return list.map((dm)=>{
            const user = this.getUserById(dm.userId) || {
                name: "Unknown User",
                email: "",
                platformRole: "Staff"
            };
            return {
                ...dm,
                user
            };
        });
    }
    addDepartmentMember(deptId, userId, deptRole = "Staff Specialist", shift = "Standard Day (09:00 - 18:00)") {
        if (!this.data.departmentMembers) this.data.departmentMembers = [];
        const existing = this.data.departmentMembers.find((dm)=>dm.deptId === deptId && dm.userId === userId);
        if (existing) {
            existing.deptRole = deptRole;
            existing.shift = shift;
            this.save();
            return existing;
        }
        const id = "dm_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);
        const newAssignment = {
            id,
            deptId,
            userId,
            deptRole,
            shift,
            status: "On Duty"
        };
        this.data.departmentMembers.push(newAssignment);
        const user = this.getUserById(userId);
        const dept = this.getDepartmentById(deptId);
        this.addAuditLog(this.data.currentUser.name, "ASSIGN_DEPT_MEMBER", "Department Member", id, `Assigned ${user ? user.name : userId} to ${dept ? dept.name : deptId} as ${deptRole}`);
        this.save();
        return newAssignment;
    }
    removeDepartmentMember(memberId) {
        if (!this.data.departmentMembers) return false;
        const member = this.data.departmentMembers.find((m)=>m.id === memberId);
        if (!member) return false;
        const user = this.getUserById(member.userId);
        const dept = this.getDepartmentById(member.deptId);
        this.data.departmentMembers = this.data.departmentMembers.filter((m)=>m.id !== memberId);
        this.addAuditLog(this.data.currentUser.name, "REMOVE_DEPT_MEMBER", "Department Member", memberId, `Removed ${user ? user.name : "Member"} from ${dept ? dept.name : "Department"}`);
        this.save();
        return true;
    }
    // --- Member Workspace Tasks & Activity ---
    getMemberTasks(userId = null) {
        if (!this.data.memberTasks) this.data.memberTasks = [];
        if (userId) {
            return this.data.memberTasks.filter((t)=>t.userId === userId);
        }
        return [
            ...this.data.memberTasks
        ];
    }
    getTasksByDepartment(deptId) {
        if (!this.data.memberTasks) this.data.memberTasks = [];
        return this.data.memberTasks.filter((t)=>t.deptId === deptId);
    }
    toggleTaskStatus(taskId) {
        if (!this.data.memberTasks) return null;
        const task = this.data.memberTasks.find((t)=>t.id === taskId);
        if (!task) return null;
        task.status = task.status === "Completed" ? "In Progress" : "Completed";
        this.addMemberActivity(task.userId, task.status === "Completed" ? "Task Completed" : "Task Reopened", `Marked task "${task.title}" as ${task.status}`, "task");
        this.save();
        return task;
    }
    createMemberTask(userId, deptId, title, priority = "Normal", dueTime = "Today", category = "Operations") {
        if (!this.data.memberTasks) this.data.memberTasks = [];
        const id = "tsk_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);
        const newTask = {
            id,
            userId,
            deptId,
            title: title.trim(),
            priority,
            dueTime,
            category,
            status: "Pending"
        };
        this.data.memberTasks.unshift(newTask);
        this.addMemberActivity(userId, "New Task Assigned", `Assigned task: "${newTask.title}" [${priority} Priority]`, "task");
        this.save();
        return newTask;
    }
    getMemberActivities(userId) {
        if (!this.data.memberActivity) this.data.memberActivity = [];
        return this.data.memberActivity.filter((a)=>a.userId === userId);
    }
    addMemberActivity(userId, title, description, type = "general") {
        if (!this.data.memberActivity) this.data.memberActivity = [];
        const pad = (n)=>String(n).padStart(2, "0");
        const now = new Date();
        const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
        const newActivity = {
            id: "act_" + Date.now().toString(36),
            userId,
            title,
            description,
            timestamp: `Today, ${timeStr}`,
            type
        };
        this.data.memberActivity.unshift(newActivity);
        if (this.data.memberActivity.length > 50) this.data.memberActivity.pop();
        this.save();
        return newActivity;
    }
    // --- Operational Files & Deliverables ---
    getOperationalFiles(officeId = null, type = null) {
        if (!this.data.operationalFiles) this.data.operationalFiles = [];
        return this.data.operationalFiles.filter((f)=>{
            const matchOffice = !officeId || f.officeId === officeId;
            const matchType = !type || type === "all" || f.type === type;
            return matchOffice && matchType;
        });
    }
    getOperationalFileById(fileId) {
        if (!this.data.operationalFiles) this.data.operationalFiles = [];
        return this.data.operationalFiles.find((f)=>f.id === fileId) || null;
    }
    getPremadeDeliverables() {
        if (!this.data.premadeDeliverables) this.data.premadeDeliverables = [];
        return clone(this.data.premadeDeliverables);
    }
    // --- Invoice Templates ---
    getInvoiceTemplates(officeId = null) {
        if (!this.data.invoiceTemplates) this.data.invoiceTemplates = [];
        const list = officeId ? this.data.invoiceTemplates.filter((t)=>t.officeId === officeId) : this.data.invoiceTemplates;
        return clone(list);
    }
    getInvoiceTemplateById(templateId) {
        if (!this.data.invoiceTemplates) this.data.invoiceTemplates = [];
        const found = this.data.invoiceTemplates.find((t)=>t.id === templateId);
        return found ? clone(found) : null;
    }
    createInvoiceTemplate(officeId, templateData) {
        if (!this.data.invoiceTemplates) this.data.invoiceTemplates = [];
        const office = this.getOfficeById(officeId);
        const tenantId = office ? office.tenantId : "ten_sst";
        const id = "tpl_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);
        const count = this.data.invoiceTemplates.filter((t)=>t.officeId === officeId).length + 1;
        const prefix = office ? office.name.substring(0, 3).toUpperCase() : "OFF";
        const code = templateData.code || `SST-${prefix}-INV-${String(count).padStart(2, "0")}`;
        if (templateData.isDefault) {
            this.data.invoiceTemplates.forEach((t)=>{
                if (t.officeId === officeId) t.isDefault = false;
            });
        }
        const newTemplate = {
            id,
            officeId,
            tenantId,
            name: templateData.name || "Untitled Invoice Template",
            type: templateData.type,
            description: templateData.description,
            code,
            tag: templateData.tag,
            status: templateData.status || "Active",
            isDefault: Boolean(templateData.isDefault),
            currency: templateData.currency || "USD",
            currencySymbol: templateData.currencySymbol || "$",
            clientName: templateData.clientName || "",
            clientCode: templateData.clientCode || "",
            billingTerms: templateData.billingTerms || "Net 30",
            sourceFileId: templateData.sourceFileId ?? null,
            sourceFileType: templateData.sourceFileType ?? null,
            createdAt: new Date().toISOString().split("T")[0],
            updatedAt: new Date().toISOString().split("T")[0],
            headerFields: templateData.headerFields ? clone(templateData.headerFields) : undefined,
            headerGrid: templateData.headerGrid ? clone(templateData.headerGrid) : undefined,
            globalConstants: templateData.globalConstants || {
                BASE_VAT: 0.15,
                PORT_SURCHARGE: 0.05,
                DOLLAR_RATE: 120.5
            },
            localConstants: templateData.localConstants || {
                SETUP_FEE: 250.0
            },
            sections: templateData.sections || [
                {
                    id: "sec_1",
                    title: "Section 1: General Deliverables",
                    rows: [
                        {
                            id: "r1",
                            token: "ITEM_1",
                            name: "Primary Operational Service",
                            equation: "1000.00"
                        }
                    ],
                    subtotal: {
                        token: "SEC1_TOTAL",
                        label: "Section Total",
                        equation: "= ITEM_1"
                    }
                }
            ],
            grandTotal: templateData.grandTotal || {
                token: "GRAND_TOTAL",
                label: "*** GRAND TOTAL (Balance Due)",
                equation: "= SEC1_TOTAL * (1 + BASE_VAT)"
            }
        };
        this.data.invoiceTemplates.unshift(newTemplate);
        this.addAuditLog(this.data.currentUser.name, "CREATE_TEMPLATE", "Invoice Template", newTemplate.id, `Created invoice template "${newTemplate.name}" (${newTemplate.code}) for office ${office ? office.name : officeId}`);
        this.save();
        return clone(newTemplate);
    }
    updateInvoiceTemplate(id, templateData) {
        if (!this.data.invoiceTemplates) this.data.invoiceTemplates = [];
        const idx = this.data.invoiceTemplates.findIndex((t)=>t.id === id);
        if (idx === -1) throw new Error(`Invoice template ${id} not found.`);
        const existing = this.data.invoiceTemplates[idx];
        const officeId = existing.officeId;
        if (templateData.isDefault && !existing.isDefault) {
            this.data.invoiceTemplates.forEach((t)=>{
                if (t.officeId === officeId && t.id !== id) t.isDefault = false;
            });
        }
        const updated = {
            ...existing,
            ...templateData,
            id,
            officeId,
            updatedAt: new Date().toISOString().split("T")[0]
        };
        this.data.invoiceTemplates[idx] = updated;
        this.addAuditLog(this.data.currentUser.name, "UPDATE_TEMPLATE", "Invoice Template", id, `Updated invoice template "${updated.name}" (${updated.code})`);
        this.save();
        return clone(updated);
    }
    duplicateInvoiceTemplate(id) {
        const original = this.getInvoiceTemplateById(id);
        if (!original) throw new Error(`Invoice template ${id} not found.`);
        const count = this.data.invoiceTemplates.filter((t)=>t.officeId === original.officeId).length + 1;
        const clonedData = clone(original);
        clonedData.name = `${original.name} (Copy)`;
        clonedData.code = `${original.code}-CPY${count}`;
        clonedData.isDefault = false;
        return this.createInvoiceTemplate(original.officeId, clonedData);
    }
    deleteInvoiceTemplate(id) {
        if (!this.data.invoiceTemplates) return false;
        const idx = this.data.invoiceTemplates.findIndex((t)=>t.id === id);
        if (idx === -1) return false;
        const removed = this.data.invoiceTemplates.splice(idx, 1)[0];
        this.addAuditLog(this.data.currentUser.name, "DELETE_TEMPLATE", "Invoice Template", id, `Deleted invoice template "${removed.name}" (${removed.code})`);
        this.save();
        return true;
    }
    archiveInvoiceTemplate(id) {
        const updated = this.updateInvoiceTemplate(id, {
            status: "Archived"
        });
        this.addAuditLog(this.data.currentUser.name, "ARCHIVE_TEMPLATE", "Invoice Template", id, `Archived invoice template "${updated.name}" (${updated.code})`);
        return updated;
    }
    unarchiveInvoiceTemplate(id) {
        const updated = this.updateInvoiceTemplate(id, {
            status: "Active"
        });
        this.addAuditLog(this.data.currentUser.name, "UNARCHIVE_TEMPLATE", "Invoice Template", id, `Restored invoice template "${updated.name}" (${updated.code}) to active status`);
        return updated;
    }
    setDefaultInvoiceTemplate(officeId, id) {
        if (!this.data.invoiceTemplates) return;
        this.data.invoiceTemplates.forEach((t)=>{
            if (t.officeId === officeId) {
                t.isDefault = t.id === id;
            }
        });
        this.addAuditLog(this.data.currentUser.name, "SET_DEFAULT_TEMPLATE", "Invoice Template", id, `Set invoice template ${id} as default for office ${officeId}`);
        this.save();
    }
}
}),
"[project]/src/lib/routes.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_CONTEXT_IDS",
    ()=>DEFAULT_CONTEXT_IDS,
    "WORKSPACE_BLANK_TITLES",
    ()=>WORKSPACE_BLANK_TITLES,
    "getWorkspacePageTitle",
    ()=>getWorkspacePageTitle,
    "mapHashToPath",
    ()=>mapHashToPath,
    "parseRouteFromPathname",
    ()=>parseRouteFromPathname,
    "routes",
    ()=>routes
]);
const DEFAULT_CONTEXT_IDS = {
    tenantId: "ten_sst",
    officeId: "off_ctg_port",
    deptId: "dept_ctg_ops",
    memberId: "usr_nusrat"
};
const WORKSPACE_BLANK_TITLES = {
    platform: {
        overview: "Platform Dashboard",
        "platform-access": "Platform Access",
        "permission-access": "Permission Access",
        "template-defaults": "Template & Defaults",
        "templates-defaults": "Template & Defaults",
        "plans-entitlements": "Plans and Entitlements",
        "usage-analytics": "Usage & Analytics",
        "audit-log": "Audit log",
        "audit-logs": "Audit log",
        "support-access": "Support Access",
        "system-health": "System Health and Incidents"
    },
    "super-admin": {
        overview: "Overview"
    },
    "tenant-super-admin": {
        overview: "Overview",
        "plan-and-entitlement": "Plan and Entitlement",
        "qrew-profile": "Qrew Profile",
        setting: "Setting",
        settings: "Setting",
        "domain-config": "Domain Config",
        "company-profile": "Company Profile"
    },
    "office-config": {
        overview: "Overview",
        "roles-permissions": "Roles and Permissions",
        roles: "Roles and Permissions",
        "customize-fields": "Customize fields",
        "plans-entitlements": "Plans and Entitlement",
        plans: "Plans and Entitlement"
    },
    office: {
        dashboard: "Dashboard",
        overview: "Dashboard",
        clients: "Clients",
        files: "Files",
        financials: "Financials",
        staffs: "Staffs",
        staff: "Staffs"
    },
    "office-admin": {
        overview: "Overview",
        invoice: "Invoice",
        "staffs-management": "Staffs Management",
        staff: "Staffs Management"
    }
};
function getWorkspacePageTitle(workspace, view) {
    const map = WORKSPACE_BLANK_TITLES[workspace];
    if (!map) return null;
    if (view in map) return map[view];
    if (workspace === "platform" && view !== "tenants" && view !== "archive") {
        return "Platform Dashboard";
    }
    if (workspace === "office") {
        return "Dashboard";
    }
    if (workspace === "office-admin") {
        return "Overview";
    }
    if (workspace === "office-config" && view !== "invoice-templates") {
        return "Overview";
    }
    if (workspace === "tenant-super-admin") {
        return "Overview";
    }
    if (workspace === "super-admin" && view !== "platform-access" && view !== "permission-catalog" && view !== "platform-settings" && view !== "platform-setting") {
        return "Overview";
    }
    return null;
}
const routes = {
    landing: ()=>"/",
    tenantLanding: (tenantId = DEFAULT_CONTEXT_IDS.tenantId)=>`/tenant-landing/${encodeURIComponent(tenantId)}`,
    platform: (view = "overview")=>`/platform/${encodeURIComponent(view)}`,
    superAdmin: (view = "overview")=>`/super-admin/${encodeURIComponent(view)}`,
    tenant: (tenantId = DEFAULT_CONTEXT_IDS.tenantId, view = "overview")=>`/tenant/${encodeURIComponent(tenantId)}/${encodeURIComponent(view)}`,
    tenantSuperAdmin: (tenantId = DEFAULT_CONTEXT_IDS.tenantId, view = "overview")=>`/tenant-super-admin/${encodeURIComponent(tenantId)}/${encodeURIComponent(view)}`,
    officeConfig: (tenantId = DEFAULT_CONTEXT_IDS.tenantId, officeId = DEFAULT_CONTEXT_IDS.officeId, view = "overview")=>`/office-config/${encodeURIComponent(tenantId)}/${encodeURIComponent(officeId)}/${encodeURIComponent(view)}`,
    office: (tenantId = DEFAULT_CONTEXT_IDS.tenantId, officeId = DEFAULT_CONTEXT_IDS.officeId, view = "dashboard")=>`/office/${encodeURIComponent(tenantId)}/${encodeURIComponent(officeId)}/${encodeURIComponent(view)}`,
    officeAdmin: (tenantId = DEFAULT_CONTEXT_IDS.tenantId, officeId = DEFAULT_CONTEXT_IDS.officeId, view = "overview")=>`/office-admin/${encodeURIComponent(tenantId)}/${encodeURIComponent(officeId)}/${encodeURIComponent(view)}`,
    department: (deptId = DEFAULT_CONTEXT_IDS.deptId, view = "overview")=>`/department/${encodeURIComponent(deptId)}/${encodeURIComponent(view)}`,
    member: (userId = DEFAULT_CONTEXT_IDS.memberId, view = "overview")=>`/member/${encodeURIComponent(userId)}/${encodeURIComponent(view)}`,
    profile: (tab, ws, context)=>{
        const params = new URLSearchParams();
        if (tab) params.set("tab", tab);
        if (ws) params.set("ws", ws);
        if (context?.tenantId) params.set("tenantId", context.tenantId);
        if (context?.officeId) params.set("officeId", context.officeId);
        if (context?.deptId) params.set("deptId", context.deptId);
        if (context?.userId) params.set("userId", context.userId);
        const qs = params.toString();
        return qs ? `/profile?${qs}` : "/profile";
    }
};
function parseRouteFromPathname(pathname, searchParams, fallbackWorkspace = "platform") {
    const cleanPath = pathname.replace(/\/+$/, "") || "/";
    const segments = cleanPath === "/" ? [] : cleanPath.slice(1).split("/").map(decodeURIComponent);
    if (segments.length === 0) {
        return {
            workspace: "landing",
            view: "landing",
            isLanding: true,
            isProfile: false
        };
    }
    const root = segments[0];
    if (root === "tenant-landing") {
        return {
            workspace: "tenant-landing",
            view: "landing",
            tenantId: segments[1] || searchParams?.get("id") || DEFAULT_CONTEXT_IDS.tenantId,
            isLanding: true,
            isProfile: false
        };
    }
    if (root === "profile") {
        const paramWs = searchParams?.get("ws") || searchParams?.get("workspace") || searchParams?.get("from");
        const profileTab = searchParams?.get("tab") || "profile";
        return {
            workspace: paramWs || fallbackWorkspace,
            view: "profile",
            tenantId: searchParams?.get("tenantId") || undefined,
            officeId: searchParams?.get("officeId") || undefined,
            deptId: searchParams?.get("deptId") || undefined,
            userId: searchParams?.get("userId") || searchParams?.get("memberId") || undefined,
            profileTab,
            isLanding: false,
            isProfile: true
        };
    }
    if (root === "platform") {
        return {
            workspace: "platform",
            view: segments[1] || "overview",
            isLanding: false,
            isProfile: false
        };
    }
    if (root === "super-admin") {
        return {
            workspace: "super-admin",
            view: segments[1] || "overview",
            isLanding: false,
            isProfile: false
        };
    }
    if (root === "tenant") {
        return {
            workspace: "tenant",
            tenantId: segments[1] || DEFAULT_CONTEXT_IDS.tenantId,
            view: segments[2] || "overview",
            isLanding: false,
            isProfile: false
        };
    }
    if (root === "tenant-super-admin") {
        return {
            workspace: "tenant-super-admin",
            tenantId: segments[1] || DEFAULT_CONTEXT_IDS.tenantId,
            view: segments[2] || "overview",
            isLanding: false,
            isProfile: false
        };
    }
    if (root === "office-config") {
        return {
            workspace: "office-config",
            tenantId: segments[1] || DEFAULT_CONTEXT_IDS.tenantId,
            officeId: segments[2] || DEFAULT_CONTEXT_IDS.officeId,
            view: segments[3] || "overview",
            isLanding: false,
            isProfile: false
        };
    }
    if (root === "office") {
        return {
            workspace: "office",
            tenantId: segments[1] || DEFAULT_CONTEXT_IDS.tenantId,
            officeId: segments[2] || DEFAULT_CONTEXT_IDS.officeId,
            view: segments[3] || "dashboard",
            isLanding: false,
            isProfile: false
        };
    }
    if (root === "office-admin") {
        return {
            workspace: "office-admin",
            tenantId: segments[1] || DEFAULT_CONTEXT_IDS.tenantId,
            officeId: segments[2] || DEFAULT_CONTEXT_IDS.officeId,
            view: segments[3] || "overview",
            isLanding: false,
            isProfile: false
        };
    }
    if (root === "department") {
        return {
            workspace: "department",
            deptId: segments[1] || DEFAULT_CONTEXT_IDS.deptId,
            view: segments[2] || "overview",
            isLanding: false,
            isProfile: false
        };
    }
    if (root === "member") {
        return {
            workspace: "member",
            userId: segments[1] || DEFAULT_CONTEXT_IDS.memberId,
            view: segments[2] || "overview",
            isLanding: false,
            isProfile: false
        };
    }
    return {
        workspace: "platform",
        view: "overview",
        isLanding: false,
        isProfile: false
    };
}
function mapHashToPath(rawHash, defaults = {}) {
    const trimmed = rawHash.replace(/^#/, "").trim();
    if (!trimmed || trimmed === "landing") {
        return routes.landing();
    }
    const [pathPart, queryString] = trimmed.split("?");
    const params = new URLSearchParams(queryString || "");
    const tenantId = params.get("tenantId") || params.get("id") || defaults.tenantId || DEFAULT_CONTEXT_IDS.tenantId;
    const officeId = params.get("officeId") || defaults.officeId || DEFAULT_CONTEXT_IDS.officeId;
    const deptId = params.get("deptId") || defaults.deptId || DEFAULT_CONTEXT_IDS.deptId;
    const userId = params.get("userId") || params.get("memberId") || defaults.userId || DEFAULT_CONTEXT_IDS.memberId;
    if (pathPart === "tenant-landing" || pathPart.startsWith("tenant-landing/")) {
        return routes.tenantLanding(params.get("id") || tenantId);
    }
    if (pathPart === "profile" || pathPart.startsWith("profile/")) {
        const tab = params.get("tab") || undefined;
        const ws = params.get("ws") || params.get("workspace") || params.get("from") || undefined;
        const ctx = {
            tenantId: params.get("tenantId") || params.get("id") || undefined,
            officeId: params.get("officeId") || undefined,
            deptId: params.get("deptId") || undefined,
            userId: params.get("userId") || params.get("memberId") || undefined
        };
        return routes.profile(tab, ws, ctx);
    }
    if (pathPart === "super-admin" || pathPart.startsWith("super-admin/") || pathPart === "permission-catalog" || pathPart === "platform-settings" || pathPart === "platform-access") {
        let view = "overview";
        if (pathPart.startsWith("super-admin/")) {
            view = pathPart.replace("super-admin/", "") || "overview";
        } else if (pathPart === "platform-settings") {
            view = "platform-settings";
        } else if (pathPart === "platform-access") {
            view = "platform-access";
        } else if (pathPart === "permission-catalog") {
            view = "permission-catalog";
        }
        return routes.superAdmin(view);
    }
    if (pathPart === "office-config" || pathPart.startsWith("office-config/")) {
        const view = pathPart.startsWith("office-config/") ? pathPart.replace("office-config/", "") || "overview" : "overview";
        return routes.officeConfig(tenantId, officeId, view);
    }
    if (pathPart === "department" || pathPart.startsWith("department/")) {
        const view = pathPart.startsWith("department/") ? pathPart.replace("department/", "") || "overview" : "overview";
        return routes.department(deptId, view);
    }
    if (pathPart === "member" || pathPart.startsWith("member/")) {
        const view = pathPart.startsWith("member/") ? pathPart.replace("member/", "") || "overview" : "overview";
        return routes.member(userId, view);
    }
    if (pathPart === "tenant-super-admin" || pathPart.startsWith("tenant-super-admin/")) {
        const view = pathPart.startsWith("tenant-super-admin/") ? pathPart.replace("tenant-super-admin/", "") || "overview" : "overview";
        return routes.tenantSuperAdmin(tenantId, view);
    }
    if (pathPart.startsWith("tenant/") || pathPart === "tenant-details" || pathPart === "tenant-overview" || pathPart === "tenant-offices" || pathPart === "tenant-members" || pathPart === "tenant-roles" || pathPart === "tenant-settings" || pathPart === "tenant") {
        let view = "overview";
        if (pathPart.startsWith("tenant/")) {
            view = pathPart.replace("tenant/", "") || "overview";
        } else if (pathPart === "tenant-offices") {
            view = "offices";
        } else if (pathPart === "tenant-members") {
            view = "members";
        } else if (pathPart === "tenant-roles") {
            view = "roles";
        } else if (pathPart === "tenant-settings") {
            view = "settings";
        }
        return routes.tenant(tenantId, view);
    }
    if (pathPart.startsWith("office-admin/") || pathPart === "office-admin" || pathPart === "office-admin-overview" || pathPart === "office-admin-staff" || pathPart === "office-admin-departments" || pathPart === "office-admin-roles" || pathPart === "office-admin-activity" || pathPart === "office-admin-invoice" || pathPart === "office-admin-staffs-management") {
        let view = "overview";
        if (pathPart.startsWith("office-admin/")) {
            view = pathPart.replace("office-admin/", "") || "overview";
        } else if (pathPart === "office-admin-staff" || pathPart === "office-admin-staffs-management") {
            view = "staffs-management";
        } else if (pathPart === "office-admin-invoice") {
            view = "invoice";
        }
        return routes.officeAdmin(tenantId, officeId, view);
    }
    if (pathPart.startsWith("office/") || pathPart === "office-details" || pathPart === "office-overview" || pathPart === "office-staff" || pathPart === "office-roles" || pathPart === "office-activity" || pathPart === "office-departments" || pathPart === "office" || pathPart === "office-dashboard" || pathPart === "office-clients" || pathPart === "office-files" || pathPart === "office-financials" || pathPart === "office-staffs") {
        let view = "dashboard";
        if (pathPart.startsWith("office/")) {
            view = pathPart.replace("office/", "") || "dashboard";
        } else if (pathPart === "office-clients") {
            view = "clients";
        } else if (pathPart === "office-files") {
            view = "files";
        } else if (pathPart === "office-financials") {
            view = "financials";
        } else if (pathPart === "office-staffs" || pathPart === "office-staff") {
            view = "staffs";
        }
        return routes.office(tenantId, officeId, view);
    }
    // Default: platform workspace
    let view = "overview";
    if (pathPart.startsWith("platform/")) {
        view = pathPart.replace("platform/", "") || "overview";
    } else if (pathPart === "tenants") {
        view = "tenants";
    } else if (pathPart === "archive") {
        view = "archive";
    } else if (pathPart === "platform-users") {
        view = "platform-access";
    } else if (pathPart === "roles-permissions" || pathPart === "platform-roles" || pathPart === "permission-access") {
        view = "permission-access";
    } else if (pathPart === "template-defaults" || pathPart === "templates-defaults") {
        view = "template-defaults";
    } else if (pathPart === "plans-entitlements") {
        view = "plans-entitlements";
    } else if (pathPart === "usage-analytics") {
        view = "usage-analytics";
    } else if (pathPart === "audit-logs" || pathPart === "audit-log") {
        view = "audit-log";
    } else if (pathPart === "support-access") {
        view = "support-access";
    } else if (pathPart === "system-health") {
        view = "system-health";
    }
    return routes.platform(view);
}
}),
"[project]/src/lib/seed-data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_DATA",
    ()=>DEFAULT_DATA,
    "STORAGE_KEY",
    ()=>STORAGE_KEY
]);
const STORAGE_KEY = "qrew_platform_state_v5";
const DEFAULT_DATA = {
    currentUser: {
        id: "usr_sakib",
        name: "Sakib",
        email: "sakib@qrew.io",
        platformRole: "Platform Owner",
        avatar: "S"
    },
    users: [
        {
            id: "usr_sakib",
            name: "Sakib",
            email: "sakib@qrew.io",
            platformRole: "Platform Owner",
            status: "Active",
            createdAt: "2026-08-01"
        },
        {
            id: "usr_mina",
            name: "Mina Chowdhury",
            email: "mina@qrew.io",
            platformRole: "Platform Admin",
            status: "Active",
            createdAt: "2026-08-15"
        },
        {
            id: "usr_jack",
            name: "Jack Rahman",
            email: "jack@qrew.io",
            platformRole: "Platform User",
            status: "Active",
            createdAt: "2026-09-01"
        },
        {
            id: "usr_fahim",
            name: "Fahim Karim",
            email: "fahim@qrew.io",
            platformRole: "Platform User",
            status: "Active",
            createdAt: "2026-09-10"
        },
        {
            id: "usr_nusrat",
            name: "Nusrat Jahan",
            email: "nusrat@qrew.io",
            platformRole: "Platform User",
            status: "Active",
            createdAt: "2026-09-22"
        },
        {
            id: "usr_rafiq",
            name: "Rafiqul Islam",
            email: "rafiq@qrew.io",
            phone: "+880 1711-234567",
            platformRole: "Platform User",
            status: "Active",
            createdAt: "2026-10-02"
        },
        {
            id: "usr_tanvir",
            name: "Tanvir Hasan",
            email: "tanvir@qrew.io",
            platformRole: "Platform User",
            status: "Active",
            createdAt: "2026-10-18"
        },
        {
            id: "usr_tariq",
            name: "Tariqul Alam",
            email: "tariq@apex.com",
            phone: "+880 1712-987654",
            platformRole: "Platform User",
            status: "Active",
            createdAt: "2026-10-01"
        }
    ],
    tenants: [
        {
            id: "ten_sst",
            name: "SST",
            ownerName: "Rafiqul Islam",
            ownerEmail: "rafiq@sst.com",
            phone: "+880 1711-234567",
            address: "Port Access Road, Agrabad C/A, Chittagong",
            status: "Active",
            plan: "Enterprise",
            createdAt: "2026-09-12"
        },
        {
            id: "ten_apex",
            name: "Apex Logistics",
            ownerName: "Tariqul Alam",
            ownerEmail: "tariq@apex.com",
            phone: "+880 1712-987654",
            address: "Gulshan Center Point, Road 90, Gulshan-2, Dhaka",
            status: "Active",
            plan: "Professional",
            createdAt: "2026-10-01"
        }
    ],
    offices: [
        {
            id: "off_ctg_port",
            tenantId: "ten_sst",
            name: "Chittagong Port Office",
            location: "Port Access Road, Chittagong",
            status: "Active",
            createdAt: "2026-09-15"
        },
        {
            id: "off_mgl_port",
            tenantId: "ten_sst",
            name: "Mongla Port Office",
            location: "Mongla Port Area, Bagerhat, Khulna",
            status: "Active",
            createdAt: "2026-09-18"
        },
        {
            id: "off_dhk_corp",
            tenantId: "ten_apex",
            name: "Dhaka Corporate Office",
            location: "Gulshan-2, Dhaka",
            status: "Active",
            createdAt: "2026-10-05"
        },
        {
            id: "off_syl_depot",
            tenantId: "ten_apex",
            name: "Sylhet Regional Depot",
            location: "Airport Road, Subidbazar, Sylhet",
            status: "Active",
            createdAt: "2026-10-12"
        }
    ],
    tenantMembers: [
        {
            id: "tm_1",
            tenantId: "ten_sst",
            userId: "usr_rafiq",
            tenantRole: "Tenant Admin",
            status: "Active",
            joinedAt: "2026-09-12"
        },
        {
            id: "tm_2",
            tenantId: "ten_sst",
            userId: "usr_jack",
            tenantRole: "Tenant Manager",
            status: "Active",
            joinedAt: "2026-09-14"
        },
        {
            id: "tm_3",
            tenantId: "ten_sst",
            userId: "usr_nusrat",
            tenantRole: "Tenant Member",
            status: "Active",
            joinedAt: "2026-09-25"
        },
        {
            id: "tm_4",
            tenantId: "ten_sst",
            userId: "usr_tanvir",
            tenantRole: "Tenant Member",
            status: "Active",
            joinedAt: "2026-10-05"
        },
        {
            id: "tm_5",
            tenantId: "ten_sst",
            userId: "usr_mina",
            tenantRole: "Tenant Member",
            status: "Active",
            joinedAt: "2026-10-10"
        },
        {
            id: "tm_6",
            tenantId: "ten_sst",
            userId: "usr_fahim",
            tenantRole: "Tenant Member",
            status: "Active",
            joinedAt: "2026-10-12"
        },
        {
            id: "tm_7",
            tenantId: "ten_apex",
            userId: "usr_tariq",
            tenantRole: "Tenant Admin",
            status: "Active",
            joinedAt: "2026-10-01"
        },
        {
            id: "tm_8",
            tenantId: "ten_apex",
            userId: "usr_fahim",
            tenantRole: "Tenant Manager",
            status: "Active",
            joinedAt: "2026-10-05"
        },
        {
            id: "tm_9",
            tenantId: "ten_apex",
            userId: "usr_mina",
            tenantRole: "Tenant Member",
            status: "Active",
            joinedAt: "2026-10-08"
        }
    ],
    officeStaff: [
        {
            id: "os_1",
            officeId: "off_ctg_port",
            tenantId: "ten_sst",
            userId: "usr_rafiq",
            officeRole: "Office Manager",
            status: "Active",
            assignedAt: "2026-09-15"
        },
        {
            id: "os_2",
            officeId: "off_ctg_port",
            tenantId: "ten_sst",
            userId: "usr_jack",
            officeRole: "Office Supervisor",
            status: "Active",
            assignedAt: "2026-09-16"
        },
        {
            id: "os_3",
            officeId: "off_ctg_port",
            tenantId: "ten_sst",
            userId: "usr_nusrat",
            officeRole: "Office Staff",
            status: "Active",
            assignedAt: "2026-09-26"
        },
        {
            id: "os_4",
            officeId: "off_mgl_port",
            tenantId: "ten_sst",
            userId: "usr_tanvir",
            officeRole: "Office Staff",
            status: "Active",
            assignedAt: "2026-10-06"
        },
        {
            id: "os_5",
            officeId: "off_dhk_corp",
            tenantId: "ten_apex",
            userId: "usr_tariq",
            officeRole: "Office Manager",
            status: "Active",
            assignedAt: "2026-10-05"
        },
        {
            id: "os_6",
            officeId: "off_dhk_corp",
            tenantId: "ten_apex",
            userId: "usr_fahim",
            officeRole: "Operations Lead",
            status: "Active",
            assignedAt: "2026-10-06"
        },
        {
            id: "os_7",
            officeId: "off_syl_depot",
            tenantId: "ten_apex",
            userId: "usr_mina",
            officeRole: "Depot Supervisor",
            status: "Active",
            assignedAt: "2026-10-12"
        }
    ],
    departments: [
        {
            id: "dept_ctg_ops",
            officeId: "off_ctg_port",
            name: "Port Operations",
            code: "OPS",
            leadName: "Rafiqul Islam",
            capacity: 15,
            status: "Active",
            description: "Container terminal dispatch, berths, and vessel clearance"
        },
        {
            id: "dept_ctg_log",
            officeId: "off_ctg_port",
            name: "Fleet & Logistics",
            code: "LOG",
            leadName: "Jack Rahman",
            capacity: 10,
            status: "Active",
            description: "Heavy transport logistics, truck fleets, and freight forwarding"
        },
        {
            id: "dept_ctg_sec",
            officeId: "off_ctg_port",
            name: "Facility Security",
            code: "SEC",
            leadName: "Nusrat Jahan",
            capacity: 8,
            status: "Active",
            description: "CCTV surveillance, entry-exit gate control, and safety protocols"
        },
        {
            id: "dept_ctg_cust",
            officeId: "off_ctg_port",
            name: "Customs & Compliance",
            code: "CST",
            leadName: "Tanvir Hasan",
            capacity: 6,
            status: "Active",
            description: "Tariff verification, regulatory filings, and inspection oversight"
        },
        {
            id: "dept_mgl_ops",
            officeId: "off_mgl_port",
            name: "Maritime Cargo & Dispatch",
            code: "MCD",
            leadName: "Tanvir Hasan",
            capacity: 12,
            status: "Active",
            description: "Mongla jetty cargo operations, lighter vessel coordination, and customs handling"
        },
        {
            id: "dept_dhk_ops",
            officeId: "off_dhk_corp",
            name: "Central Logistics Dispatch",
            code: "CLD",
            leadName: "Tariqul Alam",
            capacity: 20,
            status: "Active",
            description: "National freight scheduling, supply chain routing, and vendor management"
        },
        {
            id: "dept_syl_ops",
            officeId: "off_syl_depot",
            name: "Regional Cargo & Transit",
            code: "RCT",
            leadName: "Mina Chowdhury",
            capacity: 10,
            status: "Active",
            description: "Northeast zone warehousing, tea and agro cargo logistics"
        }
    ],
    departmentMembers: [
        {
            id: "dm_1",
            deptId: "dept_ctg_ops",
            userId: "usr_rafiq",
            deptRole: "Department Lead",
            shift: "Morning (08:00 - 16:00)",
            status: "On Duty"
        },
        {
            id: "dm_2",
            deptId: "dept_ctg_ops",
            userId: "usr_nusrat",
            deptRole: "Operations Specialist",
            shift: "Morning (08:00 - 16:00)",
            status: "On Duty"
        },
        {
            id: "dm_3",
            deptId: "dept_ctg_log",
            userId: "usr_jack",
            deptRole: "Logistics Supervisor",
            shift: "Evening (14:00 - 22:00)",
            status: "Upcoming"
        },
        {
            id: "dm_4",
            deptId: "dept_ctg_sec",
            userId: "usr_tanvir",
            deptRole: "Security Officer",
            shift: "Night (22:00 - 06:00)",
            status: "Off Duty"
        },
        {
            id: "dm_5",
            deptId: "dept_dhk_ops",
            userId: "usr_tariq",
            deptRole: "Department Lead",
            shift: "Morning (08:00 - 16:00)",
            status: "On Duty"
        },
        {
            id: "dm_6",
            deptId: "dept_syl_ops",
            userId: "usr_mina",
            deptRole: "Department Lead",
            shift: "Morning (08:00 - 16:00)",
            status: "On Duty"
        }
    ],
    officeConfigs: {
        off_ctg_port: {
            code: "CTG-PORT-01",
            tier: "Tier 1 Regional Hub",
            floorArea: "18,500 sq ft",
            maxOccupancy: 120,
            operatingHours: "24/7 Continuous (3 Shifts)",
            primaryContact: "+880 31 710000",
            emergencyContact: "+880 31 710999",
            shifts: [
                "Morning (08:00 - 16:00)",
                "Evening (14:00 - 22:00)",
                "Night (22:00 - 06:00)"
            ],
            checkInGrace: "15 mins",
            accessControlMode: "Biometric + Smart Card"
        },
        off_mgl_port: {
            code: "MGL-PORT-02",
            tier: "Tier 2 Coastal Port Facility",
            floorArea: "12,400 sq ft",
            maxOccupancy: 80,
            operatingHours: "24/7 Continuous Operations",
            primaryContact: "+880 4662 75100",
            emergencyContact: "+880 4662 75199",
            shifts: [
                "Morning (08:00 - 16:00)",
                "Evening (14:00 - 22:00)"
            ],
            checkInGrace: "15 mins",
            accessControlMode: "Biometric Smart Access"
        },
        off_dhk_corp: {
            code: "DHK-CORP-01",
            tier: "Tier 1 Headquarters",
            floorArea: "14,000 sq ft",
            maxOccupancy: 90,
            operatingHours: "08:00 - 20:00 (2 Shifts)",
            primaryContact: "+880 2 9880001",
            emergencyContact: "+880 2 9880009",
            shifts: [
                "Morning (08:00 - 16:00)",
                "Evening (14:00 - 22:00)"
            ],
            checkInGrace: "15 mins",
            accessControlMode: "Smart Card Access"
        },
        off_syl_depot: {
            code: "SYL-DEP-02",
            tier: "Tier 2 Regional Facility",
            floorArea: "9,500 sq ft",
            maxOccupancy: 45,
            operatingHours: "24/7 Continuous Operations",
            primaryContact: "+880 821 710001",
            emergencyContact: "+880 821 710009",
            shifts: [
                "Morning (08:00 - 16:00)",
                "Night (22:00 - 06:00)"
            ],
            checkInGrace: "15 mins",
            accessControlMode: "Biometric Access"
        }
    },
    memberTasks: [
        {
            id: "tsk_1",
            userId: "usr_nusrat",
            deptId: "dept_ctg_ops",
            title: "Verify inbound cargo manifests for Berth 4",
            status: "Completed",
            priority: "High",
            dueTime: "11:00 AM",
            category: "Compliance"
        },
        {
            id: "tsk_2",
            userId: "usr_nusrat",
            deptId: "dept_ctg_ops",
            title: "Conduct dock gantry crane equipment safety checklist",
            status: "In Progress",
            priority: "High",
            dueTime: "02:30 PM",
            category: "Inspection"
        },
        {
            id: "tsk_3",
            userId: "usr_nusrat",
            deptId: "dept_ctg_ops",
            title: "Submit end-of-shift dispatch report to Rafiqul Islam",
            status: "Pending",
            priority: "Normal",
            dueTime: "03:45 PM",
            category: "Reporting"
        },
        {
            id: "tsk_4",
            userId: "usr_jack",
            deptId: "dept_ctg_log",
            title: "Audit fleet fuel consumption logs for October",
            status: "Completed",
            priority: "Normal",
            dueTime: "04:00 PM",
            category: "Audit"
        },
        {
            id: "tsk_5",
            userId: "usr_jack",
            deptId: "dept_ctg_log",
            title: "Dispatch trailer convoy 12-B to Dhaka corridor",
            status: "In Progress",
            priority: "High",
            dueTime: "06:00 PM",
            category: "Dispatch"
        },
        {
            id: "tsk_6",
            userId: "usr_rafiq",
            deptId: "dept_ctg_ops",
            title: "Review port authority customs clearance backlog",
            status: "In Progress",
            priority: "High",
            dueTime: "01:00 PM",
            category: "Review"
        },
        {
            id: "tsk_7",
            userId: "usr_mina",
            deptId: "dept_dhk_trade",
            title: "Authorize quarterly agricultural commodity futures",
            status: "Pending",
            priority: "High",
            dueTime: "04:30 PM",
            category: "Trading"
        },
        {
            id: "tsk_8",
            userId: "usr_tanvir",
            deptId: "dept_ctg_sec",
            title: "Patrol Gate 3 biometric access terminals",
            status: "In Progress",
            priority: "Normal",
            dueTime: "11:30 PM",
            category: "Security"
        }
    ],
    memberActivity: [
        {
            id: "act_1",
            userId: "usr_nusrat",
            title: "Shift Check-In",
            description: "Checked in for Morning Shift (08:00 - 16:00) at Terminal 1",
            timestamp: "Today, 07:54 AM",
            type: "checkin"
        },
        {
            id: "act_2",
            userId: "usr_nusrat",
            title: "Task Completed",
            description: 'Marked "Verify inbound cargo manifests" as Completed',
            timestamp: "Today, 10:48 AM",
            type: "task"
        },
        {
            id: "act_3",
            userId: "usr_nusrat",
            title: "Safety Protocol Acknowledged",
            description: "Read and acknowledged Terminal Safety Circular #402",
            timestamp: "Yesterday, 03:15 PM",
            type: "system"
        }
    ],
    roles: {
        platform: [
            {
                id: "role_plt_owner",
                name: "Platform Owner",
                description: "Complete administrative control over the entire platform, tenants, and system-level configuration.",
                permissions: [
                    "platform_read",
                    "platform_crud",
                    "tenant_create",
                    "tenant_read",
                    "tenant_update",
                    "tenant_delete"
                ]
            },
            {
                id: "role_plt_admin",
                name: "Platform Admin",
                description: "Operational administration of tenants, user accounts, and platform monitoring.",
                permissions: [
                    "platform_read",
                    "tenant_create",
                    "tenant_read",
                    "tenant_update"
                ]
            },
            {
                id: "role_plt_user",
                name: "Platform User",
                description: "Base platform account with view privileges and membership access across assigned tenants.",
                permissions: [
                    "platform_read",
                    "tenant_read"
                ]
            }
        ],
        tenant: [
            {
                id: "role_ten_admin",
                name: "Tenant Admin",
                description: "Autonomous administration within the tenant: manage tenant offices, tenant members, and tenant settings.",
                permissions: [
                    "tenant_read",
                    "tenant_update",
                    "office_create",
                    "office_read",
                    "office_update",
                    "office_delete"
                ]
            },
            {
                id: "role_ten_manager",
                name: "Tenant Manager",
                description: "Supervise office operations, oversee member assignments, and audit tenant activities.",
                permissions: [
                    "tenant_read",
                    "office_read",
                    "office_update"
                ]
            },
            {
                id: "role_ten_member",
                name: "Tenant Member",
                description: "Verified organization member eligible for assignment to tenant offices.",
                permissions: [
                    "tenant_read",
                    "office_read"
                ]
            }
        ],
        office: [
            {
                id: "role_off_manager",
                name: "Office Manager",
                description: "Oversees office facilities, assigns office staff, and controls branch operations.",
                permissions: [
                    "office_read",
                    "office_update",
                    "office_create_off_mem",
                    "office_del_off_mem",
                    "office_update_off_mem",
                    "office_read_off_mem"
                ]
            },
            {
                id: "role_off_supervisor",
                name: "Office Supervisor",
                description: "Supervises daily office workflows, shift rosters, and staff check-ins.",
                permissions: [
                    "office_read",
                    "office_update_off_mem",
                    "office_read_off_mem"
                ]
            },
            {
                id: "role_off_staff",
                name: "Office Staff",
                description: "General staff member working on-site at this designated office location.",
                permissions: [
                    "office_read",
                    "office_read_off_mem"
                ]
            }
        ]
    },
    auditLogs: [
        {
            id: "LOG-108",
            actor: "Sakib",
            action: "ASSIGN_ROLE",
            resourceType: "Office Staff",
            resourceId: "off_mgl_port",
            description: "Assigned Tanvir Hasan as Office Staff for Mongla Port Office",
            timestamp: "2026-10-18 14:15:00"
        },
        {
            id: "LOG-107",
            actor: "Sakib",
            action: "CREATE",
            resourceType: "Office",
            resourceId: "off_mgl_port",
            description: "Created office Mongla Port Office under SST",
            timestamp: "2026-09-18 11:30:00"
        },
        {
            id: "LOG-106",
            actor: "Sakib",
            action: "ASSIGN_ROLE",
            resourceType: "Office Staff",
            resourceId: "off_ctg_port",
            description: "Assigned Jack Rahman as Office Supervisor for Chittagong Port Office",
            timestamp: "2026-09-16 09:45:00"
        },
        {
            id: "LOG-105",
            actor: "Sakib",
            action: "CREATE",
            resourceType: "Office",
            resourceId: "off_ctg_port",
            description: "Created office Chittagong Port Office under SST",
            timestamp: "2026-09-15 13:00:00"
        },
        {
            id: "LOG-104",
            actor: "Sakib",
            action: "ADD_MEMBER",
            resourceType: "Tenant Member",
            resourceId: "ten_sst",
            description: "Added Jack Rahman as Tenant Manager in SST",
            timestamp: "2026-09-14 15:10:00"
        },
        {
            id: "LOG-101",
            actor: "Sakib",
            action: "CREATE",
            resourceType: "Tenant",
            resourceId: "ten_sst",
            description: "Provisioned organization SST for Rafiqul Islam",
            timestamp: "2026-09-12 09:00:00"
        }
    ],
    operationalFiles: [
        {
            id: "prj_ctg_01",
            type: "project",
            fileCode: "PRJ-CTG-0042",
            title: "MV Meghna Harmony - Berth 4 Discharge & Port Call",
            officeId: "off_ctg_port",
            tenantId: "ten_sst",
            clientName: "Apex Shipping Lines Ltd.",
            clientCode: "CLI-APX-88",
            billingTerms: "Net 30",
            status: "In-Progress",
            vesselName: "MV Meghna Harmony",
            portCall: "Chittagong Port",
            terminal: "NCT Berth 4",
            voyageNo: "V-2026-08",
            grt: 3500,
            nrt: 1800,
            arrivalDate: "2026-11-20",
            berthingDate: "2026-11-21",
            departureDate: "2026-11-25",
            scheduledDates: "2026-11-20 to 2026-11-25",
            defaultDeliverables: [
                {
                    name: "Harbor Pilotage & Vessel Escort",
                    token: "PILOT_FEE",
                    equation: "1200.00"
                },
                {
                    name: "Berth Clearance & Port Authority Dues",
                    token: "BERTH_PERMIT",
                    equation: "800.00"
                },
                {
                    name: "Gantry Crane Operations (10 hrs)",
                    token: "CRANE_OPS",
                    equation: "= 10 * 350"
                },
                {
                    name: "Container Terminal Yard Storage",
                    token: "TERMINAL_FEE",
                    equation: "1500.00"
                }
            ]
        },
        {
            id: "prj_ctg_02",
            type: "project",
            fileCode: "PRJ-CTG-0055",
            title: "MV Banglar Joy - Dredging Supervision & Cargo Discharge",
            officeId: "off_ctg_port",
            tenantId: "ten_sst",
            clientName: "Pacific Ocean Transport Inc.",
            clientCode: "CLI-POT-42",
            billingTerms: "Due on Receipt",
            status: "Scheduled",
            vesselName: "MV Banglar Joy",
            portCall: "Chittagong Port",
            terminal: "CCT Berth 2",
            voyageNo: "V-2026-11",
            grt: 4200,
            nrt: 2150,
            arrivalDate: "2026-12-01",
            berthingDate: "2026-12-02",
            departureDate: "2026-12-07",
            scheduledDates: "2026-12-01 to 2026-12-10",
            defaultDeliverables: [
                {
                    name: "Rapid Response Harbor Tugboat Fleet",
                    token: "DISPATCH_BASE",
                    equation: "3200.00"
                },
                {
                    name: "Under-Hull Diving Inspection Crew",
                    token: "DIVER_CREW",
                    equation: "1400.00"
                }
            ]
        },
        {
            id: "prj_mgl_02",
            type: "project",
            fileCode: "PRJ-MGL-0105",
            title: "MV Mongla Express - Jetty Towage & Handling",
            officeId: "off_mgl_port",
            tenantId: "ten_sst",
            clientName: "Bengal Maritime Freight Ltd.",
            clientCode: "CLI-BMF-10",
            billingTerms: "Net 15",
            status: "Scheduled",
            vesselName: "MV Mongla Express",
            portCall: "Mongla Port",
            terminal: "Jetty 5",
            voyageNo: "V-2026-03",
            grt: 2800,
            nrt: 1400,
            arrivalDate: "2026-11-28",
            berthingDate: "2026-11-29",
            departureDate: "2026-12-04",
            scheduledDates: "2026-11-28 to 2026-12-04",
            defaultDeliverables: [
                {
                    name: "Lighter Barge Towage & Jetty Shunting",
                    token: "LIGHTER_TOW",
                    equation: "1850.00"
                },
                {
                    name: "Mongla Port Basin Wharfage Surcharge",
                    token: "WHARF_CHARGE",
                    equation: "650.00"
                }
            ]
        },
        {
            id: "prod_stevedoring_std",
            type: "product",
            fileCode: "PROD-STEVE-20",
            title: "Standard 20ft Container Stevedoring",
            officeId: "off_ctg_port",
            tenantId: "ten_sst",
            clientName: "Apex Shipping Lines Ltd.",
            clientCode: "CLI-APX-88",
            billingTerms: "Net 30",
            status: "Active",
            sku: "SKU-STEVE-20",
            baseUnitPrice: 350.0,
            stockOnHand: "Unlimited Service",
            defaultDeliverables: [
                {
                    name: "Standard 20ft Container Stevedoring (Unit)",
                    token: "UNIT_STEVEDORE",
                    equation: "350.00"
                },
                {
                    name: "Quayside Handling Tariff",
                    token: "QUAY_TARIFF",
                    equation: "120.00"
                }
            ]
        },
        {
            id: "prod_gantry_block",
            type: "product",
            fileCode: "PROD-CRANE-10H",
            title: "Gantry Heavy-Lift Crane Block (10h Package)",
            officeId: "off_ctg_port",
            tenantId: "ten_sst",
            clientName: "Pacific Ocean Transport Inc.",
            clientCode: "CLI-POT-42",
            billingTerms: "Due on Receipt",
            status: "Active",
            sku: "SKU-CRANE-10H",
            baseUnitPrice: 3500.0,
            stockOnHand: "12 Available",
            defaultDeliverables: [
                {
                    name: "Gantry Heavy-Lift Crane Block (10h Package)",
                    token: "CRANE_BLOCK",
                    equation: "3500.00"
                },
                {
                    name: "Operator & Rigging Certification Fee",
                    token: "RIG_CERT",
                    equation: "450.00"
                }
            ]
        }
    ],
    premadeDeliverables: [
        {
            token: "PILOT_FEE",
            name: "Harbor Pilotage & Vessel Escort",
            equation: "1200.00",
            category: "Navigation & Port"
        },
        {
            token: "WHARFAGE_FEE",
            name: "Wharfage Dues & Quay Access",
            equation: "850.00",
            category: "Navigation & Port"
        },
        {
            token: "CRANE_OPS",
            name: "Gantry Heavy-Lift Crane (10 hrs)",
            equation: "= 10 * 350",
            category: "Stevedoring & Cargo"
        },
        {
            token: "TERMINAL_FEE",
            name: "Container Terminal Yard Storage",
            equation: "1500.00",
            category: "Stevedoring & Cargo"
        },
        {
            token: "CUSTOMS_CLR",
            name: "Customs Regulatory Document Clearance",
            equation: "450.00",
            category: "Compliance & Legal"
        },
        {
            token: "TOWAGE_DISP",
            name: "Emergency Harbor Towage Assistance",
            equation: "2200.00",
            category: "Emergency Services"
        },
        {
            token: "MOORING_FEE",
            name: "Vessel Berthing & Line Handlers",
            equation: "400.00",
            category: "Navigation & Port"
        },
        {
            token: "INSPECT_CERT",
            name: "Maritime Dangerous Goods Compliance Signoff",
            equation: "650.00",
            category: "Compliance & Legal"
        }
    ],
    invoiceTemplates: [
        {
            id: "tpl_pda",
            officeId: "off_ctg_port",
            tenantId: "ten_sst",
            name: "PDA",
            description: "Proforma Disbursement Account for Chittagong Port calls",
            code: "PDA-2026-001",
            tag: "STANDARD",
            isDefault: true,
            status: "Active",
            currency: "USD",
            currencySymbol: "$",
            updatedAt: "Nov 19, 2026",
            createdAt: "2026-10-10",
            headerFields: [
                {
                    key: "NAME",
                    label: "Name",
                    value: "MV Banglar Samriddhi Port Call"
                },
                {
                    key: "STATUS",
                    label: "Status",
                    value: "Active"
                },
                {
                    key: "CLIENTID",
                    label: "Client",
                    value: "Apex Shipping Lines Ltd."
                },
                {
                    key: "TERMINAL",
                    label: "Terminal",
                    value: "NCT Berth 4"
                },
                {
                    key: "VOYAGE_NO",
                    label: "Voyage No",
                    value: "V-2026-08"
                },
                {
                    key: "PORT",
                    label: "Port",
                    value: "Chittagong Port"
                },
                {
                    key: "ARRIVAL",
                    label: "Arrival",
                    value: "2026-11-20"
                },
                {
                    key: "NRT",
                    label: "NRT",
                    value: "1800"
                },
                {
                    key: "BERTHING",
                    label: "Berthing",
                    value: "2026-11-21"
                },
                {
                    key: "GRT",
                    label: "GRT",
                    value: "3500"
                },
                {
                    key: "DEPARTURE",
                    label: "Departure",
                    value: "2026-11-25"
                },
                {
                    key: "NAME_OF_VESSEL",
                    label: "Name Of Vessel",
                    value: "MV Banglar Samriddhi"
                }
            ],
            globalConstants: {
                DOLLAR_RATE: 121,
                PORT_DUES_PER_GRT: 0.31,
                IN_OUT_WARD: 2500,
                MMD: 1150,
                LEVY_FUND_BDT: 2000,
                LIGHT_DUES_PER_NRT: 12.5,
                NOC: 1150,
                WAIVER: 2500,
                SOURCE_TAX_RATE: 0.08
            },
            localConstants: {
                AGENCY_BASE: 500.0
            },
            sections: [
                {
                    id: "sec_port_tariff",
                    title: "AS PER PORT TARIFF",
                    color: "green",
                    rows: [
                        {
                            id: "r_port_1",
                            token: "PORT_DUES",
                            name: "PORT DUES",
                            equation: "0",
                            sl: 1,
                            editable: "NOT EDITABLE"
                        },
                        {
                            id: "r_port_2",
                            token: "PILOT",
                            name: "PILOT-1 UNIT MANDATORY PAY",
                            equation: "1230",
                            sl: 2,
                            editable: "NOT EDITABLE"
                        },
                        {
                            id: "r_port_3",
                            token: "TUGBOAT",
                            name: "PORT TUG HIRE 1 UNIT MANDATORY PAY",
                            equation: "800",
                            sl: 3,
                            editable: "NOT EDITABLE"
                        }
                    ],
                    charges: [
                        {
                            id: "c_port_vat",
                            token: "ON_1_VAT",
                            name: "Vat",
                            equation: "0",
                            editable: "NOT EDITABLE"
                        }
                    ],
                    subtotal: {
                        token: "SEC_PORT_TARIFF_TOTAL",
                        label: "Section Total",
                        equation: "= PORT_DUES + PILOT + TUGBOAT"
                    }
                },
                {
                    id: "sec_as_tariff",
                    title: "AS PER TARIFF",
                    color: "blue",
                    rows: [
                        {
                            id: "r_tar_1",
                            token: "LEVY_FUND",
                            name: "Levy Fund",
                            equation: "16.53",
                            sl: 4,
                            editable: "NOT EDITABLE"
                        },
                        {
                            id: "r_tar_2",
                            token: "LIGHT_DUES",
                            name: "Light Dues",
                            equation: "0",
                            sl: 5,
                            editable: "NOT EDITABLE"
                        },
                        {
                            id: "r_tar_3",
                            token: "IN_OUT_MMD_NOC",
                            name: "IN /OUT WARD AND MMD NOC CHARGE",
                            equation: "30.17",
                            sl: 6,
                            editable: "NOT EDITABLE"
                        },
                        {
                            id: "r_tar_4",
                            token: "WAIVER_CLEARANCE",
                            name: "Waiver Clearance",
                            equation: "20.66",
                            sl: 7,
                            editable: "NOT EDITABLE"
                        }
                    ],
                    charges: [],
                    subtotal: {
                        token: "SEC_AS_TARIFF_TOTAL",
                        label: "Section Total",
                        equation: "= LEVY_FUND + LIGHT_DUES + IN_OUT_MMD_NOC + WAIVER_CLEARANCE"
                    }
                },
                {
                    id: "sec_private",
                    title: "PRIVATE SERVICE",
                    color: "orange",
                    rows: [
                        {
                            id: "r_pvt_1",
                            token: "PRIVATE_PILOT",
                            name: "PRIVATE PILOT IN/OUT WARD",
                            equation: "0",
                            sl: 8,
                            editable: "NOT EDITABLE"
                        },
                        {
                            id: "r_pvt_2",
                            token: "TUG_BOAT",
                            name: "TUG BOAT 2 UNITS 2200-2400 HP BERTHING & UNBERTHING",
                            equation: "0",
                            sl: 9,
                            editable: "NOT EDITABLE"
                        },
                        {
                            id: "r_pvt_3",
                            token: "SOURCE_TAX",
                            name: "Source Tax",
                            equation: "0",
                            sl: 10,
                            editable: "NOT EDITABLE"
                        },
                        {
                            id: "r_pvt_4",
                            token: "AGENCY_FEE",
                            name: "Agency Fee",
                            equation: "0",
                            sl: 11,
                            editable: "NOT EDITABLE"
                        }
                    ],
                    charges: [
                        {
                            id: "c_pvt_st",
                            token: "PVT_SOURCE_TAX",
                            name: "Source Tax",
                            equation: "0",
                            editable: "NOT EDITABLE"
                        },
                        {
                            id: "c_pvt_vat",
                            token: "PVT_VAT",
                            name: "Vat",
                            equation: "0",
                            editable: "NOT EDITABLE"
                        }
                    ],
                    subtotal: {
                        token: "SEC_PRIVATE_TOTAL",
                        label: "Section Total",
                        equation: "= PRIVATE_PILOT + TUG_BOAT + SOURCE_TAX + AGENCY_FEE"
                    }
                }
            ],
            grandTotal: {
                token: "TOTAL",
                label: "TOTAL",
                equation: "= SEC_PORT_TARIFF_TOTAL + SEC_AS_TARIFF_TOTAL + SEC_PRIVATE_TOTAL"
            }
        },
        {
            id: "tpl_fda",
            officeId: "off_ctg_port",
            tenantId: "ten_sst",
            name: "FDA",
            description: "Final Disbursement Account for completed vessel clearance",
            code: "FDA-2026-001",
            tag: "STANDARD",
            isDefault: false,
            status: "Active",
            currency: "USD",
            currencySymbol: "$",
            updatedAt: "Oct 22, 2026",
            createdAt: "2026-09-15",
            headerFields: [
                {
                    key: "NAME",
                    label: "Name",
                    value: "Final Disbursement Clearance"
                },
                {
                    key: "STATUS",
                    label: "Status",
                    value: "Completed"
                },
                {
                    key: "CLIENTID",
                    label: "Client",
                    value: "Apex Shipping Lines Ltd."
                },
                {
                    key: "TERMINAL",
                    label: "Terminal",
                    value: "NCT Berth 4"
                },
                {
                    key: "VOYAGE_NO",
                    label: "Voyage No",
                    value: "V-2026-07"
                },
                {
                    key: "PORT",
                    label: "Port",
                    value: "Chittagong Port"
                },
                {
                    key: "ARRIVAL",
                    label: "Arrival",
                    value: "2026-10-18"
                },
                {
                    key: "NRT",
                    label: "NRT",
                    value: "2100"
                },
                {
                    key: "BERTHING",
                    label: "Berthing",
                    value: "2026-10-19"
                },
                {
                    key: "GRT",
                    label: "GRT",
                    value: "4200"
                },
                {
                    key: "DEPARTURE",
                    label: "Departure",
                    value: "2026-10-22"
                },
                {
                    key: "NAME_OF_VESSEL",
                    label: "Name Of Vessel",
                    value: "MV Banglar Agradoot"
                }
            ],
            globalConstants: {
                DOLLAR_RATE: 121,
                PORT_DUES_PER_GRT: 0.31,
                IN_OUT_WARD: 2500,
                MMD: 1150
            },
            localConstants: {},
            sections: [
                {
                    id: "sec_fda_port",
                    title: "AS PER PORT TARIFF",
                    color: "green",
                    rows: [
                        {
                            id: "r_fda_1",
                            token: "FDA_PORT_DUES",
                            name: "PORT DUES",
                            equation: "1302",
                            sl: 1,
                            editable: "NOT EDITABLE"
                        },
                        {
                            id: "r_fda_2",
                            token: "FDA_PILOT",
                            name: "PILOT-1 UNIT MANDATORY PAY",
                            equation: "1230",
                            sl: 2,
                            editable: "NOT EDITABLE"
                        }
                    ],
                    charges: [],
                    subtotal: {
                        token: "SEC_FDA_PORT_TOTAL",
                        label: "Section Total",
                        equation: "= FDA_PORT_DUES + FDA_PILOT"
                    }
                }
            ],
            grandTotal: {
                token: "TOTAL",
                label: "TOTAL",
                equation: "= SEC_FDA_PORT_TOTAL"
            }
        },
        {
            id: "tpl_expense1",
            officeId: "off_ctg_port",
            tenantId: "ten_sst",
            name: "expense1",
            description: "Standard operational field expense billing",
            code: "EXPENSE1-2026-001",
            tag: "STANDARD",
            isDefault: false,
            status: "Active",
            currency: "USD",
            currencySymbol: "$",
            updatedAt: "Oct 22, 2026",
            createdAt: "2026-09-20",
            headerFields: [
                {
                    key: "NAME",
                    label: "Name",
                    value: "Fleet Expense Allocation"
                },
                {
                    key: "STATUS",
                    label: "Status",
                    value: "Active"
                },
                {
                    key: "CLIENTID",
                    label: "Client",
                    value: "General Port Fleet"
                },
                {
                    key: "TERMINAL",
                    label: "Terminal",
                    value: "Fleet Anchorage B"
                },
                {
                    key: "VOYAGE_NO",
                    label: "Voyage No",
                    value: "EXP-2026-03"
                },
                {
                    key: "PORT",
                    label: "Port",
                    value: "Chittagong Port"
                },
                {
                    key: "ARRIVAL",
                    label: "Arrival",
                    value: "2026-10-15"
                },
                {
                    key: "NRT",
                    label: "NRT",
                    value: "950"
                },
                {
                    key: "BERTHING",
                    label: "Berthing",
                    value: "2026-10-16"
                },
                {
                    key: "GRT",
                    label: "GRT",
                    value: "1850"
                },
                {
                    key: "DEPARTURE",
                    label: "Departure",
                    value: "2026-10-22"
                },
                {
                    key: "NAME_OF_VESSEL",
                    label: "Name Of Vessel",
                    value: "MT Chittagong Pioneer"
                }
            ],
            globalConstants: {
                DOLLAR_RATE: 121
            },
            localConstants: {},
            sections: [
                {
                    id: "sec_exp_1",
                    title: "OPERATIONAL EXPENSES",
                    color: "blue",
                    rows: [
                        {
                            id: "r_exp_1",
                            token: "FUEL_COST",
                            name: "Tugboat Marine Diesel Bunkering",
                            equation: "2400",
                            sl: 1,
                            editable: "EDITABLE"
                        },
                        {
                            id: "r_exp_2",
                            token: "CREW_ALLOW",
                            name: "Deck Crew Shift Allowance",
                            equation: "650",
                            sl: 2,
                            editable: "EDITABLE"
                        }
                    ],
                    charges: [],
                    subtotal: {
                        token: "SEC_EXP_TOTAL",
                        label: "Section Total",
                        equation: "= FUEL_COST + CREW_ALLOW"
                    }
                }
            ],
            grandTotal: {
                token: "TOTAL",
                label: "TOTAL",
                equation: "= SEC_EXP_TOTAL"
            }
        },
        {
            id: "tpl_template11",
            officeId: "off_ctg_port",
            tenantId: "ten_sst",
            name: "template11",
            description: "Standard container freight retainer billing",
            code: "INV-26-001",
            tag: "STANDARD",
            isDefault: false,
            status: "Active",
            currency: "USD",
            currencySymbol: "$",
            updatedAt: "Nov 19, 2026",
            createdAt: "2026-10-01",
            headerFields: [
                {
                    key: "NAME",
                    label: "Name",
                    value: "Container Freight Retainer"
                },
                {
                    key: "STATUS",
                    label: "Status",
                    value: "Active"
                },
                {
                    key: "CLIENTID",
                    label: "Client",
                    value: "Pacific Ocean Transport Inc."
                },
                {
                    key: "TERMINAL",
                    label: "Terminal",
                    value: "CCT Berth 2"
                },
                {
                    key: "VOYAGE_NO",
                    label: "Voyage No",
                    value: "V-2026-11"
                },
                {
                    key: "PORT",
                    label: "Port",
                    value: "Chittagong Port"
                },
                {
                    key: "ARRIVAL",
                    label: "Arrival",
                    value: "2026-11-12"
                },
                {
                    key: "NRT",
                    label: "NRT",
                    value: "2400"
                },
                {
                    key: "BERTHING",
                    label: "Berthing",
                    value: "2026-11-13"
                },
                {
                    key: "GRT",
                    label: "GRT",
                    value: "4800"
                },
                {
                    key: "DEPARTURE",
                    label: "Departure",
                    value: "2026-11-18"
                },
                {
                    key: "NAME_OF_VESSEL",
                    label: "Name Of Vessel",
                    value: "MV Pacific Voyager"
                }
            ],
            globalConstants: {
                DOLLAR_RATE: 121
            },
            localConstants: {},
            sections: [
                {
                    id: "sec_t11_1",
                    title: "AS PER TARIFF",
                    color: "green",
                    rows: [
                        {
                            id: "r_t11_1",
                            token: "RETAINER_FEE",
                            name: "Quarterly Terminal Access Retainer",
                            equation: "5000",
                            sl: 1,
                            editable: "EDITABLE"
                        }
                    ],
                    charges: [],
                    subtotal: {
                        token: "SEC_T11_TOTAL",
                        label: "Section Total",
                        equation: "= RETAINER_FEE"
                    }
                }
            ],
            grandTotal: {
                token: "TOTAL",
                label: "TOTAL",
                equation: "= SEC_T11_TOTAL"
            }
        }
    ]
};
}),
"[project]/src/lib/workspace-config.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PANEL_THEMES",
    ()=>PANEL_THEMES,
    "buildWorkspaceContext",
    ()=>buildWorkspaceContext,
    "getAccentHover",
    ()=>getAccentHover,
    "getDomainBadge",
    ()=>getDomainBadge,
    "getOfficeDomain",
    ()=>getOfficeDomain,
    "getPanelUserInfo",
    ()=>getPanelUserInfo,
    "getSidebarConfig",
    ()=>getSidebarConfig,
    "getTenantDomain",
    ()=>getTenantDomain,
    "hexToRgb",
    ()=>hexToRgb,
    "isTenantContextWorkspace",
    ()=>isTenantContextWorkspace
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/routes.ts [app-ssr] (ecmascript)");
;
const PANEL_THEMES = {
    platform: {
        name: "Platform Admin Panel",
        primaryAccent: "#2563EB",
        darkAccent: "#60A5FA",
        lightAccent: "#EFF6FF",
        hoverAccent: "#DBEAFE",
        darkLightAccent: "rgba(96, 165, 250, 0.18)",
        darkHoverAccent: "rgba(96, 165, 250, 0.30)"
    },
    "super-admin": {
        name: "Super Admin",
        primaryAccent: "#2563EB",
        darkAccent: "#60A5FA",
        lightAccent: "#EFF6FF",
        hoverAccent: "#DBEAFE",
        darkLightAccent: "rgba(96, 165, 250, 0.18)",
        darkHoverAccent: "rgba(96, 165, 250, 0.30)"
    },
    tenant: {
        name: "Tenant Workspace",
        primaryAccent: "#7C3AED",
        darkAccent: "#A78BFA",
        lightAccent: "#F5F3FF",
        hoverAccent: "#EDE9FE",
        darkLightAccent: "rgba(167, 139, 250, 0.18)",
        darkHoverAccent: "rgba(167, 139, 250, 0.30)"
    },
    "tenant-landing": {
        name: "Tenant Portal",
        primaryAccent: "#7C3AED",
        darkAccent: "#A78BFA",
        lightAccent: "#F5F3FF",
        hoverAccent: "#EDE9FE",
        darkLightAccent: "rgba(167, 139, 250, 0.18)",
        darkHoverAccent: "rgba(167, 139, 250, 0.30)"
    },
    "tenant-super-admin": {
        name: "Tenant Super Admin",
        primaryAccent: "#7C3AED",
        darkAccent: "#A78BFA",
        lightAccent: "#F5F3FF",
        hoverAccent: "#EDE9FE",
        darkLightAccent: "rgba(167, 139, 250, 0.18)",
        darkHoverAccent: "rgba(167, 139, 250, 0.30)"
    },
    office: {
        name: "Office Workspace",
        primaryAccent: "#0F766E",
        darkAccent: "#2DD4BF",
        lightAccent: "#F0FDFA",
        hoverAccent: "#CCFBF1",
        darkLightAccent: "rgba(45, 212, 191, 0.18)",
        darkHoverAccent: "rgba(45, 212, 191, 0.30)"
    },
    "office-admin": {
        name: "Office Admin Panel",
        primaryAccent: "#EA580C",
        darkAccent: "#FB923C",
        lightAccent: "#FFF7ED",
        hoverAccent: "#FFEDD5",
        darkLightAccent: "rgba(251, 146, 60, 0.18)",
        darkHoverAccent: "rgba(251, 146, 60, 0.30)"
    },
    "office-config": {
        name: "Office Config",
        primaryAccent: "#EA580C",
        darkAccent: "#FB923C",
        lightAccent: "#FFF7ED",
        hoverAccent: "#FFEDD5",
        darkLightAccent: "rgba(251, 146, 60, 0.18)",
        darkHoverAccent: "rgba(251, 146, 60, 0.30)"
    },
    department: {
        name: "Department Workspace",
        primaryAccent: "#0F766E",
        darkAccent: "#2DD4BF",
        lightAccent: "#F0FDFA",
        hoverAccent: "#CCFBF1",
        darkLightAccent: "rgba(45, 212, 191, 0.18)",
        darkHoverAccent: "rgba(45, 212, 191, 0.30)"
    },
    member: {
        name: "Member Workspace",
        primaryAccent: "#0F766E",
        darkAccent: "#2DD4BF",
        lightAccent: "#F0FDFA",
        hoverAccent: "#CCFBF1",
        darkLightAccent: "rgba(45, 212, 191, 0.18)",
        darkHoverAccent: "rgba(45, 212, 191, 0.30)"
    }
};
function hexToRgb(hex) {
    if (!hex || typeof hex !== "string") return "37, 99, 235";
    let c = hex.replace("#", "");
    if (c.length === 3) c = c.split("").map((x)=>x + x).join("");
    const num = parseInt(c, 16);
    if (Number.isNaN(num)) return "37, 99, 235";
    const r = num >> 16 & 255;
    const g = num >> 8 & 255;
    const b = num & 255;
    return `${r}, ${g}, ${b}`;
}
const ACCENT_HOVER_MAP = {
    "#2563EB": {
        light: "#1D4ED8",
        dark: "#3B82F6"
    },
    "#60A5FA": {
        light: "#2563EB",
        dark: "#93C5FD"
    },
    "#7C3AED": {
        light: "#6D28D9",
        dark: "#8B5CF6"
    },
    "#A78BFA": {
        light: "#7C3AED",
        dark: "#C4B5FD"
    },
    "#0F766E": {
        light: "#115E59",
        dark: "#14B8A6"
    },
    "#0D9488": {
        light: "#0F766E",
        dark: "#14B8A6"
    },
    "#2DD4BF": {
        light: "#0F766E",
        dark: "#5EEAD4"
    },
    "#EA580C": {
        light: "#C2410C",
        dark: "#FB923C"
    },
    "#F97316": {
        light: "#EA580C",
        dark: "#FB923C"
    },
    "#FB923C": {
        light: "#EA580C",
        dark: "#FDBA74"
    },
    "#059669": {
        light: "#047857",
        dark: "#10B981"
    }
};
function getAccentHover(hex, isDark) {
    if (!hex || typeof hex !== "string") return isDark ? "#3B82F6" : "#1D4ED8";
    const upper = hex.toUpperCase();
    for (const [key, val] of Object.entries(ACCENT_HOVER_MAP)){
        if (key.toUpperCase() === upper) {
            return isDark ? val.dark : val.light;
        }
    }
    let c = hex.replace("#", "");
    if (c.length === 3) c = c.split("").map((x)=>x + x).join("");
    const num = parseInt(c, 16);
    if (Number.isNaN(num)) return isDark ? "#3B82F6" : "#1D4ED8";
    const factor = isDark ? 28 : -28;
    const r = Math.min(255, Math.max(0, (num >> 16 & 255) + factor));
    const g = Math.min(255, Math.max(0, (num >> 8 & 255) + factor));
    const b = Math.min(255, Math.max(0, (num & 255) + factor));
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}
function getTenantDomain(store, tenantId) {
    const targetId = !tenantId || tenantId === "ten_ctg" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_CONTEXT_IDS"].tenantId : tenantId;
    const tenant = store.getTenantById(targetId) || store.getTenants()[0];
    if (tenant && tenant.domain) return tenant.domain;
    return "sst.com";
}
function getOfficeDomain(office) {
    const isMongla = Boolean(office && (office.id === "off_mgl_port" || office.name && office.name.toLowerCase().includes("mongla")));
    return isMongla ? "sst.mgl.com" : "sst.ctg.com";
}
const TENANT_WORKSPACES = [
    "tenant",
    "office",
    "tenant-super-admin",
    "office-admin",
    "office-config",
    "department",
    "member"
];
function isTenantContextWorkspace(workspace) {
    return TENANT_WORKSPACES.includes(workspace);
}
function buildWorkspaceContext(store, workspace, view, ids) {
    let tenantId = ids.tenantId || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_CONTEXT_IDS"].tenantId;
    let officeId = ids.officeId || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_CONTEXT_IDS"].officeId;
    let deptId = ids.deptId || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_CONTEXT_IDS"].deptId;
    const userId = ids.userId || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_CONTEXT_IDS"].memberId;
    if (workspace === "department" && ids.deptId) {
        const linkedDept = store.getDepartmentById(ids.deptId);
        const linkedOffice = linkedDept ? store.getOfficeById(linkedDept.officeId) : null;
        if (linkedOffice) {
            officeId = linkedOffice.id;
            tenantId = linkedOffice.tenantId;
        }
    } else if (workspace === "member" && ids.userId && !ids.officeId) {
        const staffEntry = (store.data.officeStaff || []).find((os)=>os.userId === ids.userId);
        if (staffEntry) {
            officeId = staffEntry.officeId;
            if (!ids.tenantId) tenantId = staffEntry.tenantId;
        }
    }
    const tenants = store.getTenants();
    if (!tenantId && tenants.length > 0) {
        tenantId = tenants[0].id;
    }
    const tenant = store.getTenantById(tenantId) || (tenants[0] ? store.getTenantById(tenants[0].id) : null);
    const resolvedTenantId = tenant ? tenant.id : tenantId;
    const tenantOffices = store.getOfficesByTenant(resolvedTenantId);
    if ((!officeId || !tenantOffices.some((o)=>o.id === officeId)) && tenantOffices.length > 0) {
        officeId = tenantOffices[0].id;
    }
    const office = store.getOfficeById(officeId);
    const resolvedOfficeId = office ? office.id : officeId;
    const officeDepts = store.getDepartments(resolvedOfficeId);
    if ((!deptId || !officeDepts.some((d)=>d.id === deptId)) && officeDepts.length > 0) {
        deptId = officeDepts[0].id;
    }
    const dept = store.getDepartmentById(deptId);
    return {
        store,
        workspace,
        view,
        tenantId: resolvedTenantId,
        officeId: resolvedOfficeId,
        deptId: dept ? dept.id : deptId,
        userId,
        tenant,
        office,
        dept
    };
}
function getPanelUserInfo(workspace, ctx, overrides = {}) {
    const { store, tenant, dept, userId } = ctx;
    let defaultInfo;
    if (workspace === "platform") {
        defaultInfo = {
            name: "Sakib",
            role: "Platform Admin",
            email: "sakib@qrew.io",
            address: "Gulshan-2, Dhaka",
            avatar: "S",
            avatarBg: "var(--panel-accent)"
        };
    } else if (workspace === "super-admin") {
        defaultInfo = {
            name: "Sakib",
            role: "Super Admin",
            email: "sakib@qrew.io",
            address: "Gulshan-2, Dhaka",
            avatar: "S",
            avatarBg: "var(--panel-accent)"
        };
    } else if (workspace === "tenant" || workspace === "tenant-super-admin") {
        const ownerName = tenant?.ownerName || "Rafiqul Islam";
        const ownerEmail = tenant?.ownerEmail || "rafiq@sst.com";
        defaultInfo = {
            name: ownerName,
            role: workspace === "tenant-super-admin" ? "Tenant Super Admin" : "Tenant Admin",
            email: ownerEmail,
            address: tenant?.address || "Port Access Road, Agrabad C/A, Chittagong",
            avatar: ownerName.charAt(0).toUpperCase(),
            avatarBg: "var(--panel-accent)"
        };
    } else if (workspace === "office-admin") {
        defaultInfo = {
            name: "Jack Rahman",
            role: "Office Admin",
            email: "jack@sst.com",
            address: "Port Access Road, Chittagong",
            avatar: "J",
            avatarBg: "var(--panel-accent)"
        };
    } else if (workspace === "office") {
        defaultInfo = {
            name: "Jack Rahman",
            role: "Office Manager",
            email: "jack@sst.com",
            address: "Port Access Road, Chittagong",
            avatar: "J",
            avatarBg: "var(--panel-accent)"
        };
    } else if (workspace === "office-config") {
        defaultInfo = {
            name: "Jack Rahman",
            role: "Office Admin",
            email: "jack@sst.com",
            address: "Port Access Road, Chittagong",
            avatar: "J",
            avatarBg: "var(--panel-accent)"
        };
    } else if (workspace === "department") {
        const leadName = dept?.leadName || "Jack Rahman";
        defaultInfo = {
            name: leadName,
            role: "Department Lead",
            email: "lead@sst.com",
            address: "Port Access Road, Chittagong",
            avatar: leadName.charAt(0).toUpperCase(),
            avatarBg: "var(--color-accent)"
        };
    } else if (workspace === "member") {
        const member = store.getUserById(userId);
        const memName = member?.name || "Nusrat Jahan";
        const memEmail = member?.email || "nusrat@sst.com";
        defaultInfo = {
            name: memName,
            role: "Office Staff",
            email: memEmail,
            address: "Port Access Road, Chittagong",
            avatar: memName.charAt(0).toUpperCase(),
            avatarBg: "var(--color-text-muted)"
        };
    } else {
        defaultInfo = {
            name: "Sakib",
            role: "Platform Admin",
            email: "sakib@qrew.io",
            address: "Gulshan-2, Dhaka",
            avatar: "S",
            avatarBg: "var(--color-dark)"
        };
    }
    const override = overrides[workspace];
    return override ? {
        ...defaultInfo,
        ...override
    } : defaultInfo;
}
function getDomainBadge(ctx, options = {}) {
    const { workspace, view, tenant, office } = ctx;
    const tenantName = tenant?.name ? tenant.name.toLowerCase() : "sst";
    const officeDomain = getOfficeDomain(office);
    if (options.isProfile) {
        const activeTab = options.profileTab || "profile";
        let domainText = `app.qrew.com/admin/setting/${activeTab}`;
        if (workspace === "super-admin") {
            domainText = `app.qrew.com/super-admin/setting/${activeTab}`;
        } else if (workspace === "tenant" || workspace === "tenant-super-admin") {
            domainText = `app.${tenantName}.com/tenants/setting/${activeTab}`;
        } else if (workspace === "office") {
            domainText = `${officeDomain}/office/setting/${activeTab}`;
        } else if (workspace === "office-admin") {
            domainText = `${officeDomain}/office-admin/setting/${activeTab}`;
        } else if (workspace === "office-config") {
            domainText = `app.qrew.com/office-config/setting/${activeTab}`;
        } else if (workspace === "department") {
            domainText = `${officeDomain}/department/setting/${activeTab}`;
        } else if (workspace === "member") {
            domainText = `${officeDomain}/member/setting/${activeTab}`;
        }
        return {
            text: `url: ${domainText}`,
            dotColor: "var(--panel-accent, #0D9488)"
        };
    }
    let badgePath = "app.qrew.com/admin";
    if (workspace === "platform") {
        const subPath = view && view !== "overview" ? `/${view}` : "";
        badgePath = `app.qrew.com/admin${subPath}`;
    } else if (workspace === "super-admin") {
        const subPath = view ? `/${view}` : "/overview";
        badgePath = `app.qrew.com/super-admin${subPath}`;
    } else if (workspace === "tenant") {
        const subPath = view && view !== "overview" ? `/${view}` : "";
        badgePath = `app.${tenantName}.com${subPath}`;
    } else if (workspace === "tenant-super-admin") {
        const subPath = view ? `/${view}` : "/overview";
        badgePath = `app.${tenantName}.com/super-admin${subPath}`;
    } else if (workspace === "office-config") {
        const subPath = view ? `/${view}` : "";
        badgePath = `app.qrew.com/office-config${subPath}`;
    } else if (workspace === "office") {
        const subPath = view && view !== "dashboard" && view !== "overview" ? `/${view}` : "";
        badgePath = `${officeDomain}${subPath}`;
    } else if (workspace === "office-admin") {
        const subPath = view && view !== "overview" ? `/${view}` : "";
        badgePath = `${officeDomain}/admin${subPath}`;
    } else if (workspace === "department") {
        const subPath = view && view !== "overview" ? `/${view}` : "";
        badgePath = `${officeDomain}/department${subPath}`;
    } else if (workspace === "member") {
        const subPath = view && view !== "overview" ? `/${view}` : "";
        badgePath = `${officeDomain}/member${subPath}`;
    }
    return {
        text: `url: ${badgePath}`,
        dotColor: "var(--panel-accent)"
    };
}
function getSidebarConfig(ctx) {
    const { store, workspace, view, tenantId, officeId, deptId, userId, tenant, office, dept } = ctx;
    const tenantDomain = getTenantDomain(store, tenantId);
    const tenantInitial = tenant ? tenant.name.charAt(0).toUpperCase() : "T";
    if (workspace === "super-admin") {
        return {
            brandHome: "platform",
            brandHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].landing(),
            logoImg: "/assets/logo.png",
            logoText: "Q",
            logoBg: "transparent",
            brandName: "Qrew",
            brandBadge: "Super Admin",
            brandTitle: "Go to Platform Landing Page (qrew.com)",
            picker: null,
            items: [
                {
                    label: "Overview",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].superAdmin("overview"),
                    icon: "overview",
                    active: view === "overview"
                },
                {
                    label: "Platform Access",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].superAdmin("platform-access"),
                    icon: "users",
                    active: view === "platform-access",
                    dividerBefore: true
                },
                {
                    label: "Permission Catalog",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].superAdmin("permission-catalog"),
                    icon: "shield",
                    active: view === "permission-catalog"
                },
                {
                    label: "Platform Settings",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].superAdmin("platform-settings"),
                    icon: "settings",
                    active: view === "platform-settings" || view === "platform-setting"
                }
            ],
            footerAction: {
                label: "← Platform Admin",
                tooltip: "Platform Admin",
                icon: "chevronLeft",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("overview")
            },
            backHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].superAdmin("overview")
        };
    }
    if (workspace === "tenant") {
        return {
            brandHome: "tenant",
            brandHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantLanding(tenantId),
            logoImg: null,
            logoText: tenantInitial,
            logoBg: "var(--panel-accent, var(--color-warning))",
            brandName: tenant ? tenant.name : "Tenant",
            brandBadge: "Tenant Workspace",
            brandTitle: `Go to ${tenant ? tenant.name : "Tenant"} Landing Page (${tenantDomain})`,
            picker: null,
            items: [
                {
                    label: "Overview",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenant(tenantId, "overview"),
                    icon: "overview",
                    active: view === "overview"
                },
                {
                    label: "Offices",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenant(tenantId, "offices"),
                    icon: "offices",
                    active: view === "offices",
                    dividerBefore: true
                },
                {
                    label: "Members",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenant(tenantId, "members"),
                    icon: "users",
                    active: view === "members",
                    dividerBefore: true
                },
                {
                    label: "Tenant Roles",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenant(tenantId, "roles"),
                    icon: "roles",
                    active: view === "roles"
                }
            ],
            footerAction: {
                label: "Tenant Super Admin →",
                tooltip: "Tenant Super Admin",
                icon: "shield",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantSuperAdmin(tenantId, "overview"),
                confirmKind: "tenant-super-admin"
            },
            backHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenant(tenantId, "overview")
        };
    }
    if (workspace === "tenant-super-admin") {
        return {
            brandHome: "tenant",
            brandHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantLanding(tenantId),
            logoImg: null,
            logoText: tenantInitial,
            logoBg: "var(--panel-accent, var(--color-warning))",
            brandName: tenant ? tenant.name : "Tenant",
            brandBadge: "Tenant Super Admin",
            brandTitle: `Go to ${tenant ? tenant.name : "Tenant"} Landing Page (${tenantDomain})`,
            picker: null,
            items: [
                {
                    label: "Overview",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantSuperAdmin(tenantId, "overview"),
                    icon: "overview",
                    active: view === "overview"
                },
                {
                    label: "Plan and Entitlement",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantSuperAdmin(tenantId, "plan-and-entitlement"),
                    icon: "layers",
                    active: view === "plan-and-entitlement",
                    dividerBefore: true
                },
                {
                    label: "Qrew Profile",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantSuperAdmin(tenantId, "qrew-profile"),
                    icon: "users",
                    active: view === "qrew-profile"
                },
                {
                    label: "Setting",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantSuperAdmin(tenantId, "setting"),
                    icon: "settings",
                    active: view === "setting" || view === "settings"
                },
                {
                    label: "Domain Config",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantSuperAdmin(tenantId, "domain-config"),
                    icon: "globe",
                    active: view === "domain-config"
                },
                {
                    label: "Company Profile",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantSuperAdmin(tenantId, "company-profile"),
                    icon: "building",
                    active: view === "company-profile"
                }
            ],
            footerAction: {
                label: "← Tenant Workspace",
                tooltip: "Tenant Workspace",
                icon: "chevronLeft",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenant(tenantId, "overview")
            },
            backHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantSuperAdmin(tenantId, "overview")
        };
    }
    if (workspace === "office-config") {
        const allOffices = [];
        store.getTenants().forEach((t)=>{
            store.getOfficesByTenant(t.id).forEach((o)=>{
                allOffices.push({
                    value: o.id,
                    label: o.name
                });
            });
        });
        return {
            brandHome: "platform",
            brandHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].landing(),
            logoImg: null,
            logoText: "⚙",
            logoBg: "var(--panel-accent, var(--color-accent))",
            brandName: office ? office.name : "Office Config",
            brandBadge: "Configuration Centre",
            brandTitle: "Go to Platform Landing Page (qrew.com)",
            picker: {
                label: "",
                value: officeId,
                options: allOffices
            },
            items: [
                {
                    label: "Overview",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].officeConfig(tenantId, officeId, "overview"),
                    icon: "overview",
                    active: view === "overview"
                },
                {
                    label: "Invoice Templates",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].officeConfig(tenantId, officeId, "invoice-templates"),
                    icon: "invoice",
                    active: view === "invoice-templates",
                    dividerBefore: true
                },
                {
                    label: "Roles and Permissions",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].officeConfig(tenantId, officeId, "roles-permissions"),
                    icon: "shield",
                    active: view === "roles-permissions" || view === "roles"
                },
                {
                    label: "Customize fields",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].officeConfig(tenantId, officeId, "customize-fields"),
                    icon: "settings",
                    active: view === "customize-fields",
                    dividerBefore: true
                },
                {
                    label: "Plans and Entitlement",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].officeConfig(tenantId, officeId, "plans-entitlements"),
                    icon: "layers",
                    active: view === "plans-entitlements" || view === "plans"
                }
            ],
            footerAction: {
                label: "← Platform Admin",
                tooltip: "Platform Admin",
                icon: "chevronLeft",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("overview")
            },
            backHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].officeConfig(tenantId, officeId, "overview")
        };
    }
    if (workspace === "office") {
        const officesInTenant = tenant ? store.getOfficesByTenant(tenant.id) : [];
        return {
            brandHome: "tenant",
            brandHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantLanding(tenantId),
            logoImg: null,
            logoText: tenant ? tenant.name.charAt(0).toUpperCase() : "S",
            logoBg: "var(--panel-accent, var(--color-info))",
            brandName: tenant ? tenant.name : "SST",
            brandBadge: office ? office.name : "Chittagong Port Office",
            brandTitle: `Go to ${tenant ? tenant.name : "Tenant"} Landing Page (${tenantDomain})`,
            picker: {
                label: "",
                value: officeId,
                options: officesInTenant.map((o)=>({
                        value: o.id,
                        label: o.name
                    })),
                emptyLabel: "No offices created"
            },
            items: [
                {
                    label: "Dashboard",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].office(tenantId, officeId, "dashboard"),
                    icon: "overview",
                    active: view === "dashboard" || view === "overview"
                },
                {
                    label: "Clients",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].office(tenantId, officeId, "clients"),
                    icon: "users",
                    active: view === "clients",
                    dividerBefore: true
                },
                {
                    label: "Files",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].office(tenantId, officeId, "files"),
                    icon: "file",
                    active: view === "files"
                },
                {
                    label: "Financials",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].office(tenantId, officeId, "financials"),
                    icon: "dollar",
                    active: view === "financials"
                },
                {
                    label: "Staffs",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].office(tenantId, officeId, "staffs"),
                    icon: "users",
                    active: view === "staffs" || view === "staff",
                    dividerBefore: true
                }
            ],
            footerAction: {
                label: "Office Admin Panel →",
                tooltip: "Office Admin",
                icon: "settings",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].officeAdmin(tenantId, officeId, "overview"),
                confirmKind: "office-admin"
            },
            backHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].office(tenantId, officeId, "dashboard")
        };
    }
    if (workspace === "office-admin") {
        const officesInTenant = tenant ? store.getOfficesByTenant(tenant.id) : [];
        const officeName = office ? office.name : "Chittagong Port Office";
        return {
            brandHome: "tenant",
            brandHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantLanding(tenantId),
            logoImg: null,
            logoText: tenant ? tenant.name.charAt(0).toUpperCase() : "S",
            logoBg: "var(--panel-accent, var(--color-accent))",
            brandName: tenant ? tenant.name : "SST",
            brandBadge: `${officeName} Admin`,
            brandTitle: `Go to ${tenant ? tenant.name : "Tenant"} Landing Page (${tenantDomain})`,
            picker: {
                label: "",
                value: officeId,
                options: officesInTenant.map((o)=>({
                        value: o.id,
                        label: o.name
                    })),
                emptyLabel: "No offices created"
            },
            items: [
                {
                    label: "Overview",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].officeAdmin(tenantId, officeId, "overview"),
                    icon: "overview",
                    active: view === "overview"
                },
                {
                    label: "Invoice",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].officeAdmin(tenantId, officeId, "invoice"),
                    icon: "invoice",
                    active: view === "invoice",
                    dividerBefore: true
                },
                {
                    label: "Staffs Management",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].officeAdmin(tenantId, officeId, "staffs-management"),
                    icon: "users",
                    active: view === "staffs-management" || view === "staff",
                    dividerBefore: true
                }
            ],
            footerAction: {
                label: "← Office Workspace",
                tooltip: "Office Workspace",
                icon: "chevronLeft",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].office(tenantId, officeId, "dashboard")
            },
            backHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].officeAdmin(tenantId, officeId, "overview")
        };
    }
    if (workspace === "department") {
        const activeDept = dept || {
            id: deptId,
            name: "Department",
            code: "DEP"
        };
        const deptsInOffice = office ? store.getDepartments(office.id) : [];
        return {
            brandHome: "tenant",
            brandHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantLanding(tenantId),
            logoImg: null,
            logoText: activeDept.code || "D",
            logoBg: "var(--color-accent)",
            brandName: activeDept.name,
            brandBadge: "Department Workspace",
            brandTitle: `Go to ${tenant ? tenant.name : "Tenant"} Landing Page (${tenantDomain})`,
            picker: {
                label: `Departments (${office ? office.name : ""})`,
                value: activeDept.id,
                options: deptsInOffice.map((d)=>({
                        value: d.id,
                        label: `${d.name} [${d.code}]`
                    }))
            },
            items: [
                {
                    label: "Overview & KPIs",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].department(deptId, "overview"),
                    icon: "overview",
                    active: view === "overview"
                },
                {
                    label: "Staff Roster",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].department(deptId, "members"),
                    icon: "users",
                    active: view === "members",
                    dividerBefore: true
                },
                {
                    label: "Operational Queue",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].department(deptId, "queue"),
                    icon: "audit",
                    active: view === "queue"
                }
            ],
            footerAction: null,
            backHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].department(deptId, "overview")
        };
    }
    if (workspace === "member") {
        const memberUser = store.getUserById(userId) || {
            id: userId,
            name: "Staff Member"
        };
        return {
            brandHome: "tenant",
            brandHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].tenantLanding(tenantId),
            logoImg: null,
            logoText: memberUser.name ? memberUser.name.charAt(0).toUpperCase() : "M",
            logoBg: "var(--color-accent)",
            brandName: memberUser.name,
            brandBadge: "Member Workspace",
            brandTitle: `Go to ${tenant ? tenant.name : "Tenant"} Landing Page (${tenantDomain})`,
            picker: null,
            items: [
                {
                    label: "Schedule & Tasks",
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].member(memberUser.id, "overview"),
                    icon: "users",
                    active: true
                }
            ],
            footerAction: null,
            backHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].member(memberUser.id, "overview")
        };
    }
    // Default: Platform Admin
    return {
        brandHome: "platform",
        brandHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].landing(),
        logoImg: "/assets/logo.png",
        logoText: "Q",
        logoBg: "transparent",
        brandName: "Qrew",
        brandBadge: "Platform Admin",
        brandTitle: "Go to Platform Landing Page (qrew.com)",
        picker: null,
        items: [
            {
                label: "Overview",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("overview"),
                icon: "overview",
                active: view === "overview"
            },
            {
                label: "All Tenants",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("tenants"),
                icon: "tenants",
                active: view === "tenants",
                dividerBefore: true
            },
            {
                label: "Archive",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("archive"),
                icon: "archive",
                active: view === "archive"
            },
            {
                label: "Platform Access",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("platform-access"),
                icon: "users",
                active: view === "platform-access",
                dividerBefore: true
            },
            {
                label: "Permission Access",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("permission-access"),
                icon: "shield",
                active: view === "permission-access"
            },
            {
                label: "Template & Defaults",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("template-defaults"),
                icon: "layers",
                active: view === "template-defaults" || view === "templates-defaults",
                dividerBefore: true
            },
            {
                label: "Plans and Entitlements",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("plans-entitlements"),
                icon: "dollar",
                active: view === "plans-entitlements"
            },
            {
                label: "Usage & Analytics",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("usage-analytics"),
                icon: "activity",
                active: view === "usage-analytics",
                dividerBefore: true
            },
            {
                label: "Audit log",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("audit-log"),
                icon: "audit",
                active: view === "audit-log" || view === "audit-logs"
            },
            {
                label: "Support Access",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("support-access"),
                icon: "users",
                active: view === "support-access",
                dividerBefore: true
            },
            {
                label: "System Health and Incidents",
                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("system-health"),
                icon: "activity",
                active: view === "system-health"
            }
        ],
        footerAction: {
            label: "Super Admin →",
            tooltip: "Super Admin",
            icon: "shield",
            href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].superAdmin("overview"),
            confirmKind: "super-admin"
        },
        backHref: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$routes$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["routes"].platform("overview")
    };
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0z41kao9z5vlv._.js.map