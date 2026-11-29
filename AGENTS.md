# AGENTS.md — Authoritative Engineering & Operational Manual for AI Coding Agents

> **Repository**: Qrew 2.0 (Multi-Tenant Enterprise SaaS Platform)  
> **Target Audience**: Autonomous and Semi-Autonomous AI Coding Agents (Antigravity, Claude Code, Cursor, GitHub Copilot, Codex, Gemini CLI, Aider)  
> **Status**: Single Source of Truth for Agent Operations & System Architecture  
> **Version**: 2.0.0

---

## 1. Executive Mission & System Architecture

### 1.1 What is Qrew 2.0?
**Qrew 2.0** is a high-density, multi-tenant enterprise operations and workspace management platform. It coordinates complex multi-entity organizational hierarchies across five administrative tiers:

```
Platform → Tenant → Office → Department → Member
```

The system delivers a centralized, calm, high-efficiency SaaS environment for tenant provisioning, multi-office logistics, custom field configurations, invoice templating, and role-based operational tracking.

### 1.2 Core Architectural Invariant: Zero-Build Vanilla Web Standard
Qrew 2.0 deliberately operates with **zero bundler dependencies, zero transpilation steps, and zero heavy frontend frameworks**.
* **Direct Runtime**: The entire application runs natively in modern evergreen browsers directly via standard HTTP servers (`npx serve .`, `python -m http.server 8080`) or local `file://` protocols.
* **Global Namespace Architecture**: All shared systems, controllers, stores, and UI libraries attach strictly to the global `window.Qrew` object.
* **Component Encapsulation**: Interface views dynamically mount and unmount into standard semantic DOM containers through classic ES script modules loaded in deterministic order via `index.html`.
* **Agent Mandate**: **NEVER** attempt to install Webpack, Vite, Rollup, Next.js, React, or TypeScript. Preserve the lean, ultra-fast vanilla JavaScript architecture without exception.

---

## 2. Directory Structure & Module Responsibilities

```text
d:/Projects/Qrew2.0/
├── AGENTS.md                       # ⭐ This document (Authoritative operational manual for AI agents)
├── README.md                       # Human developer overview & quickstart
├── index.html                      # Root HTML shell & script/style manifest
├── package.json                    # Dev server conveniences (serve, headless testing)
├── .agents/
│   ├── README.md                   # Agent directory overview
│   └── rules/
│       └── master-style-rulebook.md # Authoritative UI/UX & Design System Rulebook
├── assets/                         # SVG/PNG logos, brand marks, and static media
├── core/                           # Shared runtime engine (window.Qrew)
│   ├── app.js                      # Application lifecycle, workspace theme dispatcher, registry
│   ├── data.js                     # QrewStore: reactive state, localStorage persistence, RBAC, business rules
│   ├── router.js                   # Hash-based SPA router, route parameter parser, navigation dispatcher
│   ├── shell.js                    # Shell layout: sidebar navigation, header, theme toggler, user drawer
│   └── ui.js                       # QrewUI: standardized SVG icons, modals, confirm dialogs, toasts, badges
├── interfaces/                     # Self-contained workspace interfaces
│   ├── department/                 # Department operational queue, rosters, KPIs
│   ├── landing/                    # Platform & Tenant public landings
│   ├── member/                     # Member shift, checklist, profile, activity
│   ├── office/                     # Office operational management
│   ├── office-admin/               # Office administration & local settings
│   ├── office-config/              # Office configuration center (templates, roles, custom fields)
│   ├── platform/                   # Platform administration & tenant directory
│   ├── profile/                    # User profile, appearance preferences, security
│   ├── super-admin/                # Platform super admin & permission catalogs
│   ├── tenant/                     # Tenant workspace, offices, members, roles, settings
│   └── tenant-super-admin/         # Tenant super admin controls
├── scratch/                        # Automated headless test scripts, visual audits, and verifications
├── styles/                         # Centralized CSS design system
│   ├── tokens.css                  # CSS custom properties: colors, typography, elevations, radii, layout
│   ├── shell.css                   # App shell layout, sidebar, header, navigation, responsive grids
│   └── components.css              # Universal UI components (buttons, cards, tables, modals, forms)
└── wireframe/                      # Prototyping conveniences (1-click persona switcher)
```

---

## 3. Seven-Interface Design System & Palette Governance

The platform suite spans **seven specialized administrative interfaces**, categorized into two coordinated color families. Every interface shares the same neutral foundation, typography scale, radii, and spacing grid, but maintains its distinct domain identity through dedicated accent tokens.

### 3.1 Finalized Color Palette (Single Source of Truth)

#### Seven Workspaces (Quiet Luxury × Modern SaaS)
| Interface | Workspace Key | Primary Accent (Light) | Dark Mode Accent | Light Tint | Stronger Tint (Hover) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Platform Super Admin** | `super-admin` | `#247C73` | `#4EC2B4` | `rgba(36, 124, 115, 0.12)` | `rgba(36, 124, 115, 0.22)` |
| **Platform Admin** | `platform` | `#4779B8` | `#7DAAE0` | `rgba(71, 121, 184, 0.12)` | `rgba(71, 121, 184, 0.22)` |
| **Tenant Workspace** | `tenant` | `#8871AC` | `#B8A5D6` | `rgba(136, 113, 172, 0.12)` | `rgba(136, 113, 172, 0.22)` |
| **Tenant Admin** | `tenant-super-admin` / `tenant-admin` | `#438A9C` | `#72B9CB` | `rgba(67, 138, 156, 0.12)` | `rgba(67, 138, 156, 0.22)` |
| **Office** | `office` | `#47856C` | `#79BFA4` | `rgba(71, 133, 108, 0.12)` | `rgba(71, 133, 108, 0.22)` |
| **Office Admin Panel** | `office-admin` | `#B38A4C` | `#E2B877` | `rgba(179, 138, 76, 0.12)` | `rgba(179, 138, 76, 0.22)` |
| **Office Config** | `office-config` | `#B66F79` | `#E49FA8` | `rgba(182, 111, 121, 0.12)` | `rgba(182, 111, 121, 0.22)` |

### 3.2 Global Neutral Design Tokens
Neutral foundations must remain identical across all seven interfaces:

```css
/* Light Mode Foundation (:root) - Quiet Luxury × Modern SaaS */
--color-bg:              #F8F9FA;  /* Main Canvas: Crisp Universal Neutral (Zinc-50) */
--color-surface-white:   #FFFFFF;  /* Cards, modals, elevated surfaces */
--color-surface:         #F1F3F5;  /* Subcontainers, light filters */
--color-surface-hover:   #E9ECEF;  /* Neutral row & button hover */
--color-surface-nested:  #F8F9FA;  /* Indented tree branches */
--color-sidebar-bg:      #EFF4FA;  /* Dynamic Workspace Tinted Canvas (Default: Muted Blue) */
--color-sidebar-text:    #1E3A5F;  /* Crisp Deep Brand Headings */
--color-sidebar-text-muted: #475B72; /* Muted Tinted Labels & Section Titles */
--color-sidebar-border:  #D6E2F0;  /* 1px Refined Tinted Border */
--color-text-primary:    #243746;  /* Slate Charcoal Headings & High-contrast Text */
--color-text-muted:      #52616A;  /* Slate Neutral Body Copy & Secondary Metadata */
--color-border:          #E5E7EB;  /* Standard dividers & borders (Neutral 200) */
--color-border-subtle:   #F3F4F6;  /* Hairline dividers */
--color-border-strong:   #D1D5DB;  /* Input borders & active cards (Neutral 300) */

/* Dark Mode Foundation ([data-theme="dark"]) */
--color-bg:              #0C1516;  /* Deep Slate-Pine Canvas */
--color-surface-white:   #132021;  /* Elevated cards, modals, dropdowns */
--color-surface:         #192A2C;  /* Secondary containers, filter bars */
--color-surface-hover:   #22383B;  /* Interactive hover states */
--color-surface-nested:  #0E1819;  /* Nested tree branches */
--color-sidebar-bg:      #0D1622;  /* Dynamic Jewel-Slate Dark Canvas (Default: Muted Blue) */
--color-sidebar-text:    #E6F0FA;  /* Luminous High-Contrast Text */
--color-sidebar-text-muted: #7D98B8; /* Muted Slate-Blue Text */
--color-sidebar-border:  rgba(125, 170, 224, 0.14); /* Subtle Hairline Jewel Divider */
--color-text-primary:    #EDECE6;  /* Warm Alabaster Text */
--color-text-muted:      #95A5A3;  /* Subdued text */
--color-border:          #243739;  /* Card dividers & boundaries */
--color-border-subtle:   #192A2C;  /* Subtle hairline dividers */
--color-border-strong:   #3A5255;  /* Active boundaries & input outlines */
```

### 3.3 Semantic Status Colors (Strictly Independent of Workspace)
Semantic status tokens communicate system feedback and must **never** be replaced or overridden by workspace accent colors:
* **Success**: `#059669` (Light) / `#10B981` (Dark)
* **Warning**: `#D97706` (Light) / `#F59E0B` (Dark)
* **Danger**: `#DC2626` (Light) / `#EF4444` (Dark)
* **Information**: `#0284C7` (Light) / `#38BDF8` (Dark)

### 3.4 Anti-Color Breaking Hover Mandate
When styling actionable elements with an interface accent (e.g. `.nav-item.active`, `.btn-primary`, `.footer-action-link`, active filter chips):
* **REST**: Background uses `var(--panel-accent-light)` or `var(--panel-accent)`, text uses `var(--panel-accent)` or white.
* **HOVER**: Hover **MUST** transition to the stronger tint `var(--panel-accent-hover)` or `var(--color-accent-hover)`.
* ❌ **NEVER** fall back to neutral gray (`var(--color-surface-hover)`) on accent-colored elements. Falling back to gray causes jarring color breaks during user interactions.

---

## 4. Hard Operational Rules for AI Agents (Non-Negotiable)

> [!CAUTION]
> **RULE 1: STRICT GIT REMOTE PUSH BAN**
> **NEVER execute `git push`, `git push origin`, or any remote publishing command unless the human user has explicitly and unequivocally instructed you to push in that specific conversation turn.**
> All commits, branches, and test executions must remain strictly local to the workspace until explicitly approved.

> [!IMPORTANT]
> **RULE 2: NO HARDCODED ACCENT COLORS IN COMPONENT STYLES**
> Never introduce hardcoded hex colors (e.g. `#2563EB`, `#0F766E`) directly inside component CSS classes. All styling must consume semantic design tokens:
> `var(--panel-accent)`, `var(--panel-accent-light)`, `var(--panel-accent-hover)`, `var(--color-bg)`, `var(--color-surface)`.

> [!WARNING]
> **RULE 3: ANTI-AI TROPES MANDATE**
> Respect enterprise SaaS ergonomics. Strictly adhere to these restrictions:
> * ❌ **NO generic purple/blue neon gradients.**
> * ❌ **NO unprompted glassmorphism (`backdrop-filter: blur()`).**
> * ❌ **NO glowing neon shadows or floating decorative orb elements.**
> * ❌ **NO repetitive card-grid spam when tables or structured trees serve users better.**
> * ❌ **NO decorative badges without functional status meaning.**

> [!NOTE]
> **RULE 4: USER APPEARANCE OVERRIDE INTEGRITY**
> * By default, each interface displays its assigned preset color defined in `tokens.css`.
> * The user may configure a secondary color override in `#profile?tab=appearance`.
> * Selecting a swatch in the UI must **not** prematurely overwrite `localStorage`.
> * The override only persists and applies when the user explicitly clicks **"Save Preferences"**.
> * Selecting **"Default (Preset)"** and clicking "Save Preferences" must remove `qrew_ui_secondary` and `qrew_ui_accent` from `localStorage` and strip inline overrides from both `document.documentElement` and `document.body`.

---

## 5. Architectural Contracts & Core APIs

### 5.1 The `window.Qrew` Namespace
All core subsystems register under `window.Qrew`:
```javascript
window.Qrew = {
  store: QrewStore,       // Data persistence, seed generator, RBAC rules
  ui: QrewUI,             // Component factory: modals, dialogs, toasts, icons
  router: { ... },        // Route parsing, history synchronization, hash watcher
  shell: { ... },         // Layout management, sidebar toggle, profile drawer
  interfaces: { ... },    // Interface module registry
  navigateTo(hash),       // Programmatic route navigation
  handleRouteChange()     // Route execution controller
};
```

### 5.2 Routing & Navigation
* Routing is hash-based: `#<workspace>/<view>?param1=value&param2=value`.
* Example routes:
  - `#platform/tenants` (Platform Admin - Tenants Directory)
  - `#office-config/overview?tenantId=t1&officeId=o1` (Office Config Center)
  - `#tenant/offices?id=t1` (Tenant Workspace - Offices)
  - `#profile?tab=appearance` (User Profile - Appearance Settings)
* When navigating programmatically, always invoke `Qrew.navigateTo('#new-route')` to ensure history update and lifecycle execution.

### 5.3 Data Layer & Cascade Integrity (`core/data.js`)
* Multi-tenant data structures are persisted in browser `localStorage` under keys `qrew_tenants`, `qrew_offices`, `qrew_members`, `qrew_roles`, `qrew_audit_log`.
* **Cascade Rules**:
  - Deleting a Tenant cascades to delete all associated Offices, Members, and Role assignments.
  - Deleting an Office cascades to unassign all members from that office.
  - All mutating operations must write an entry to `QrewStore.recordAudit(...)`.

### 5.4 Unified UI Factory (`core/ui.js`)
* **Icons**: Use `QrewUI.getIcon(name, size)` for scalable, crisp inline SVG icons. Never use external icon fonts.
* **Toasts**: Use `QrewUI.showToast(message, type)` (`'success'`, `'error'`, `'warning'`, `'info'`).
* **Modals**: Use `QrewUI.createModal({ title, bodyHtml, footerHtml, size })`.
* **Confirm Dialogs**: Use `QrewUI.confirmDialog({ title, message, confirmText, confirmVariant, onConfirm })`.
* **Empty States**: Use `QrewUI.renderEmptyState({ icon, title, description, actionBtn })`.

---

## 6. Pre-Flight Checklist Before Applying Changes

Before modifying any interface, style rule, or runtime script, execute this 4-step pre-flight check:

```
┌────────────────────────────────────────────────────────────────────────┐
│                      AGENT PRE-FLIGHT CHECKLIST                        │
├────────────────────────────────────────────────────────────────────────┤
│ 1. TARGET INTERFACE IDENTIFICATION                                     │
│    - Which of the 7 interfaces does this change belong to?             │
│    - What is the active workspace key? (e.g. platform, office-config)  │
│                                                                        │
│ 2. DESIGN TOKEN INTEGRITY                                              │
│    - Am I using var(--panel-accent) instead of a hardcoded hex code?   │
│    - Does the hover state use var(--panel-accent-hover)?               │
│    - Are surface backgrounds using var(--color-surface-white)?         │
│                                                                        │
│ 3. DUAL-THEME FIDELITY                                                 │
│    - Does this look sharp and legible in Light Mode (#F8FAFC canvas)?  │
│    - Does this maintain high contrast in Dark Mode (#0B1220 canvas)?   │
│                                                                        │
│ 4. RESPONSIVENESS & TOUCH ERGONOMICS                                   │
│    - Does this container flex gracefully down to 360px mobile?         │
│    - Are tables wrapped in an overflow container?                      │
│    - Is horizontal window blowout completely prevented?                │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 7. Verification Protocols & Test Automation

When verifying code changes, agents must avoid superficial assumptions and instead rely on programmatic verification via headless automation:

### 7.1 Headless Chrome Verification Pattern
Use Node.js scripts in `scratch/` running against local Chrome (`--headless=new`, `http://localhost:3000`) to evaluate DOM states, computed CSS variables, and capture screenshots:

```javascript
// Example Verification Script: scratch/verify_example.js
const puppeteer = require('puppeteer'); // Or native CDP via Chrome Remote Interface

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/#platform/tenants', { waitUntil: 'networkidle0' });

  // 1. Verify computed accent color
  const btnColor = await page.$eval('.btn-primary', el => getComputedStyle(el).backgroundColor);
  console.log('Primary Button Computed Background:', btnColor);

  // 2. Capture verification artifact
  await page.screenshot({ path: 'scratch/artifacts/platform_tenants_verified.png' });
  await browser.close();
})();
```

### 7.2 Screenshot Artifacts
Store all generated visual proof artifacts in the designated artifact directory:
`<appDataDir>/brain/<conversation-id>/<artifact_name>.png`
Always provide clean markdown file links in responses so human engineers can inspect the visual changes directly.

---

## 8. Common Playbooks for Agents

### Playbook A: Standardizing Button Colors in an Interface
1. Identify the interface file (e.g., `interfaces/office-config/index.js`).
2. Search for inline styles or legacy utility classes (e.g. `style="background: #2563EB;"`, `btn-blue`).
3. Replace with standard semantic button classes:
   - Primary: `<button class="btn btn-primary">...</button>`
   - Secondary: `<button class="btn btn-secondary">...</button>`
   - Danger: `<button class="btn btn-danger">...</button>`
4. Verify that `styles/components.css` applies `var(--panel-accent)` and `var(--panel-accent-hover)` based on the parent workspace `[data-workspace="..."]`.
5. Run a headless verification script to assert computed RGB matches the palette.

### Playbook B: Adding a New Workspace Sub-Page
1. Register route handler inside the interface module (e.g. `interfaces/platform/index.js`).
2. Define page header using `.page-header`, `.page-title-group`, and `.page-actions`.
3. Wrap main tabular or list content in `.card` and `.table-responsive`.
4. Ensure empty states are gracefully handled using `QrewUI.renderEmptyState(...)`.
5. Check mobile responsiveness at `360px` viewport.

### Playbook C: Resolving Hover and Focus Conflicts
1. Inspect the CSS selector in `styles/components.css` or `styles/shell.css`.
2. Ensure `:hover` declarations on accent elements do not use neutral `--color-surface-hover`.
3. Implement 2px focus ring:
   ```css
   .interactive-element:focus-visible {
     outline: 2px solid var(--panel-accent);
     outline-offset: 2px;
   }
   ```
4. Verify smooth 1px physical press on `:active`:
   ```css
   .interactive-element:active {
     transform: translateY(1px);
   }
   ```

---

*This document is the authoritative standard for all agent operations on Qrew 2.0. Follow these rules rigorously to maintain architectural excellence, enterprise stability, and visual elegance.*
