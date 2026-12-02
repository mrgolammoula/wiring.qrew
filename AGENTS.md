# Qrew Project Context & Domain Model

## Active Application Scope
- **All active application code lives at the repository root** (`src/` + `public/`, Next.js App Router + TypeScript).
  - `src/app/` — Next.js App Router layouts, landing pages, and workspace routes.
  - `src/components/` — Shell (`AppShell`, `Sidebar`, `Topbar`, `PersonaModal`), providers (`StoreProvider`, `QrewThemeProvider`, `ShellLayoutProvider`, `UiFeedbackProvider`), theme UI, and shared UI primitives.
  - `src/features/` — Workspace-specific feature views and modals (`landing`, `platform`, `super-admin`, `tenant`, `office-config`, `department`, `member`, `ui-components`, `profile`).
  - `src/lib/` — Client data store, seed data, routes, workspace config, theme config, theme governance, and DAG formula engine.
  - `src/styles/` — Shared design tokens bridge, shell, component, and workspace stylesheets.
  - `src/theme/` — Portable unified theme engine (`@earatul/theme` source copy); see [`src/theme/AGENTS.md`](src/theme/AGENTS.md) for strict boundary and token-generation rules.

## What Qrew Is
Qrew is a multi-tenant B2B SaaS platform (`Platform → Tenant → Office → Department → Member`) that delivers tailored webapp access to registered, paying tenants:
- **Qrew Team / Platform** builds and customizes each tenant's version of the webapp individually to match that tenant's contract, branding, and operational requirements.
- **Platform Admin & Super Admin** are Qrew's internal workspaces for managing tenants, platform access, permissions, and tenant-specific deliverables.
- **Tenant / Office / Department / Member** workspaces are the customer-facing environments scoped strictly to a specific tenant.

## Theme System & Deliverable Model
- **Super Admin (`/super-admin/theme-settings`)** is Qrew's internal workbench/toolbox where the Qrew team assembles an individual **Theme Package** as a contract deliverable for each specific tenant:
  - Craft custom presets specifically for that tenant and choose which built-in/library presets are bundled into that tenant's package.
  - Set that tenant's deliverable default preset, color mode, and optional workspace/route rules.
  - Configure which customization features are available to that tenant using **checkbox-based feature permissions** (defaulting from the tenant's subscription tier, or overridden permanently/temporarily by Super Admin).
  - Live Qrew workspaces (`platform`, `super-admin`, `tenant`, `tenant-landing`, `tenant-super-admin`, `office`, `office-admin`, `office-config`, `department`, `member`, `ui-components`) **always keep their own Qrew workspace colors** and are never altered by Super Admin's Theme Package workbench; each tenant's delivered Theme Package gates `/profile?tab=appearance` and mode switching for that tenant's scope, strictly isolated from other tenants and Qrew's internal panels.
- **Profile → Appearance (`/profile?tab=appearance`)** (plus the quick Light/Dark mode toggle in the Topbar) is strictly for individual users to change or override appearance **only for themselves**, bounded by the presets and feature checkboxes bundled in their active tenant's delivered Theme Package.
- Theme customization studio/package controls must **not** live in the global Topbar (only the quick Light/Dark toggle remains in the Topbar).
- **Theme Token & Dark Mode Convention**:
  - Always use `src/theme` Tier 2 semantic CSS variables (`--bg-*`, `--text-*`, `--border-*`, `--accent-*`, `--status-*`, `--radius-*`, `--shadow-*`, `--focus-ring`) — never legacy `--color-*` or `--panel-accent*` variables.
  - Dark mode selectors must target `html[data-mode="dark"]` (never `[data-theme="dark"]`).

## Local Commands
- Run commands from the repository root: `pnpm dev`, `pnpm test`, `pnpm lint`, `pnpm build`.
- Avoid running `next build` automatically after every edit unless explicitly requested; share the commands for local verification when helpful.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
