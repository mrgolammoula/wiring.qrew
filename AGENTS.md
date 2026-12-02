# Qrew Project Context & Domain Model

## Active Application Scope
- **All active development happens strictly inside `next-app/`** (Next.js App Router + TypeScript).
- The legacy root-level HTML/CSS/JS files (`index.html`, `core/`, `interfaces/`, `styles/`, `wireframe/`) are the original static frontend wireframe kept only for historical reference.

## What Qrew Is
Qrew is a multi-tenant B2B SaaS platform (`Platform → Tenant → Office → Department → Member`) that delivers tailored webapp access to registered, paying tenants:
- **Qrew Team / Platform** builds and customizes each tenant's version of the webapp individually to match that tenant's contract, branding, and operational requirements.
- **Platform Admin & Super Admin** are Qrew's internal workspaces for managing tenants, platform access, permissions, and tenant-specific deliverables.
- **Tenant / Office / Department / Member** workspaces are the customer-facing environments scoped strictly to a specific tenant.

## Theme System & Deliverable Model
- **Super Admin (`/super-admin/theme-settings`)** is Qrew's internal workbench/toolbox where the Qrew team assembles an individual **Theme Package** as a contract deliverable for each specific tenant:
  - Craft custom presets specifically for that tenant and choose which built-in/library presets are bundled into that tenant's package.
  - Set that tenant's default preset, color mode, layout density, and optional workspace/route rules.
  - Configure which customization features are available to that tenant using **checkbox-based feature permissions** (defaulting from the tenant's subscription tier, or overridden permanently/temporarily by Super Admin).
  - Each tenant's delivered Theme Package is **strictly isolated** from other tenants, from Qrew's internal panels, and from individual users' personal overrides.
- **Profile → Appearance (`/profile?tab=appearance`)** (plus the quick Light/Dark mode toggle in the Topbar) is strictly for individual users to change or override appearance **only for themselves**, bounded by the presets and feature checkboxes bundled in their active tenant's delivered Theme Package.
- Theme customization studio/package controls must **not** live in the global Topbar (only the quick Light/Dark toggle remains in the Topbar).

## Local Commands (`next-app/`)
- Avoid running `next build` automatically after every edit unless explicitly requested; share the commands for local verification when helpful (`pnpm dev`, `pnpm test`, `pnpm lint`, `pnpm build` inside `next-app/`).
