---
trigger: always_on
description: "Authoritative Master UI/UX, Design System, Seven-Interface Color Palette, and Responsiveness Rulebook for Qrew 2.0."
---

# Qrew 2.0 — Authoritative Master UI/UX & Design System Rulebook

> [!IMPORTANT]
> **SINGLE SOURCE OF TRUTH & HIGHEST PRIORITY**
> This document is the **single authoritative source of truth** for all visual design, layout architecture, component styling, responsiveness, interaction standards, theme stability, and the finalized color palette across all seven interfaces of Qrew.
> 
> Any previous or archived instruction files, legacy style guides, or conflicting rules are superseded by this rulebook. Every frontend interface, component, refactor, or modification **must strictly comply** with these rules.

---

## 1. Core Philosophy & Anti-AI Tropes Mandate

### 1.1 Distinctive Visual Identity
* **Aesthetic Tone**: Clean, calm, professional, high-density enterprise SaaS. The interface balances data clarity with comfortable readability.
* **Anti-AI Tropes Mandate**:
  * ❌ **NO** generic purple/blue neon gradients.
  * ❌ **NO** unprompted glassmorphism (`backdrop-filter: blur()`).
  * ❌ **NO** glowing box-shadows or floating decorative orb elements.
  * ❌ **NO** repetitive, generic card-grid spam when tabular or structured lists serve users better.
  * ❌ **NO** decorative badges or icons without functional meaning.
* **Form Follows Function**: Every line, border, color tint, and container must have an explicit domain purpose.

### 1.2 Decision Pre-Flight Rule
Before writing or modifying any UI code:
1. Identify the **target interface & persona** (e.g., Platform Admin, Platform Super Admin, Office Config, Tenant Workspace, Tenant Super Admin, Office, Office Admin).
2. Prioritize **clarity and ergonomics** over visual ornamentation.
3. Verify that the component works gracefully on both a **360px mobile viewport** and a **2560px ultra-wide display**.
4. Check both **Light Mode** and **Dark Mode** for contrast and aesthetic fidelity.

---

## 2. The Seven Interfaces Architecture

Qrew has seven core interfaces organized into two major coordinated color sections:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           QREW PLATFORM SUITE                               │
├──────────────────────────────────────┬──────────────────────────────────────┤
│ SECTION 1: PLATFORM MANAGEMENT       │ SECTION 2: TENANT MANAGEMENT         │
│ (Coordinated Cool-Color Family)      │ (Coordinated Warm-Color Family)      │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ 1. Platform Admin                    │ 4. Tenant Workspace                  │
│ 2. Platform Super Admin              │ 5. Tenant Super Admin                │
│ 3. Office Config                     │ 6. Office                            │
│                                      │ 7. Office Admin Panel                │
└──────────────────────────────────────┴──────────────────────────────────────┘
```

Each interface has its own recognizable primary accent color, but all seven share the same global neutral foundation, typography, spacing, border styles, and interaction behaviors.

---

## 3. Finalized Color Palette (Single Source of Truth)

### 3.1 Seven Workspaces Color Identity (Quiet Luxury × Modern SaaS)

| Interface | Workspace Key | Primary Accent (Light) | Dark Mode Accent | Light Tint | Stronger Tint (Hover) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Platform Super Admin** | `super-admin` | `#247C73` | `#4EC2B4` | `rgba(36, 124, 115, 0.12)` | `rgba(36, 124, 115, 0.22)` |
| **Platform Admin** | `platform` | `#4779B8` | `#7DAAE0` | `rgba(71, 121, 184, 0.12)` | `rgba(71, 121, 184, 0.22)` |
| **Tenant Workspace** | `tenant` | `#8871AC` | `#B8A5D6` | `rgba(136, 113, 172, 0.12)` | `rgba(136, 113, 172, 0.22)` |
| **Tenant Admin** | `tenant-super-admin` / `tenant-admin` | `#438A9C` | `#72B9CB` | `rgba(67, 138, 156, 0.12)` | `rgba(67, 138, 156, 0.22)` |
| **Office** | `office` | `#47856C` | `#79BFA4` | `rgba(71, 133, 108, 0.12)` | `rgba(71, 133, 108, 0.22)` |
| **Office Admin Panel** | `office-admin` | `#B38A4C` | `#E2B877` | `rgba(179, 138, 76, 0.12)` | `rgba(179, 138, 76, 0.22)` |
| **Office Config** | `office-config` | `#B66F79` | `#E49FA8` | `rgba(182, 111, 121, 0.12)` | `rgba(182, 111, 121, 0.22)` |

---

## 4. Global Neutral Themes & Design Tokens

All seven interfaces share the identical neutral foundation. Never create separate neutral backgrounds for different interfaces.

### 4.1 Light Mode Foundation (Quiet Luxury)

| Token | CSS Variable | Hex Value | Purpose |
| :--- | :--- | :--- | :--- |
| **Background** | `--color-bg` | `#F8F9FA` | Page body background (Crisp Universal Neutral Canvas) |
| **Primary Surface** | `--color-surface-white` | `#FFFFFF` | Cards, elevated containers, input backgrounds |
| **Secondary Surface** | `--color-surface` | `#F1F3F5` | Light subcontainers, subtle group containers |
| **Hover Surface** | `--color-surface-hover` | `#E9ECEF` | Hover states for rows, neutral menu items |
| **Nested Surface** | `--color-surface-nested` | `#F8F9FA` | Indented tree branches, nested list areas |
| **Sidebar Canvas** | `--color-sidebar-bg` | *Dynamic per workspace* | Soft desaturated light tint (e.g. `#EFF4FA` for Platform, `#F4F1F8` for Tenant) |
| **Sidebar Border** | `--color-sidebar-border` | *Dynamic per workspace* | 1px refined border divider (e.g. `#D6E2F0` for Platform, `#E0D9EB` for Tenant) |
| **Sidebar Heading** | `--color-sidebar-text` | *Dynamic per workspace* | Crisp high-contrast deep text (e.g. `#1E3A5F` for Platform) |
| **Sidebar Muted** | `--color-sidebar-text-muted` | *Dynamic per workspace* | Refined muted labels, section titles (e.g. `#475B72` for Platform) |
| **Primary Text** | `--color-text-primary` | `#243746` | Slate Charcoal Headings & High-contrast Text |
| **Muted Text** | `--color-text-muted` | `#52616A` | Slate Neutral Body Copy & Secondary Metadata |
| **Border** | `--color-border` | `#E5E7EB` | Cards, standard dividers, outlines |
| **Subtle Border** | `--color-border-subtle` | `#F3F4F6` | Hairline dividers |
| **Strong Border** | `--color-border-strong` | `#D1D5DB` | Inputs, active card borders |

### 4.2 Dark Mode Foundation (`[data-theme="dark"]`)

| Token | CSS Variable | Hex Value | Purpose |
| :--- | :--- | :--- | :--- |
| **Background** | `--color-bg` | `#0C1516` | Deep Slate-Pine Canvas (never pure black) |
| **Primary Surface** | `--color-surface-white` | `#132021` | Elevated cards, modals, popovers |
| **Secondary Surface** | `--color-surface` | `#192A2C` | Subcontainers, table headers, container backgrounds |
| **Hover Surface** | `--color-surface-hover` | `#22383B` | Interactive row and button hover states |
| **Nested Surface** | `--color-surface-nested` | `#0E1819` | Sub-containers and nested directory branches |
| **Sidebar Canvas** | `--color-sidebar-bg` | *Dynamic per workspace* | Jewel-Slate deep canvas (e.g. `#0D1622` for Platform, `#15111F` for Tenant) |
| **Sidebar Heading** | `--color-sidebar-text` | *Dynamic per workspace* | Luminous Alabaster High-contrast text |
| **Sidebar Muted** | `--color-sidebar-text-muted` | *Dynamic per workspace* | Muted Slate Text |
| **Primary Text** | `--color-text-primary` | `#EDECE6` | High contrast readable warm text |
| **Muted Text** | `--color-text-muted` | `#95A5A3` | Subtitles, metadata, secondary text |
| **Border** | `--color-border` | `#243739` | Elevated borders and card dividers |
| **Subtle Border** | `--color-border-subtle` | `#192A2C` | Hairline separators |
| **Strong Border** | `--color-border-strong` | `#3A5255` | Focus boundaries and active borders |

### 4.3 Semantic Feedback Colors (Strictly Independent)
Semantic colors convey system status, **never interface identity**. They must remain consistent across all seven interfaces and must never be overridden by workspace accents:

| Semantic State | Light Color | Light Bg | Dark Color | Dark Bg |
| :--- | :--- | :--- | :--- | :--- |
| **Success** (Green) | `#059669` | `#ECFDF5` | `#10B981` | `rgba(16, 185, 129, 0.15)` |
| **Warning** (Amber) | `#D97706` | `#FFFBEB` | `#F59E0B` | `rgba(245, 158, 11, 0.15)` |
| **Danger / Error** (Red) | `#DC2626` | `#FEF2F2` | `#EF4444` | `rgba(239, 68, 68, 0.15)` |
| **Information** (Blue) | `#0284C7` | `#F0F9FF` | `#38BDF8` | `rgba(56, 189, 248, 0.15)` |

---

## 5. How to Apply the Colors

### 5.1 Discipline & Restraint
* **Do NOT make entire pages colorful**: Main surfaces, cards, tables, forms, and dialogs must always use neutral tokens (`--color-bg`, `--color-surface-white`, `--color-surface`).
* **Where to apply Interface Accents (`--panel-accent`)**:
  - Active sidebar navigation link & active indicator pill
  - Primary call-to-action buttons (`.btn-primary`)
  - Selected tabs and filter states (`.active`)
  - Small icon accents & identity icons
  - Focus rings (`:focus-visible`)
  - Selected cards & active radio/checkbox states
  - Key identity badges (e.g. office identifier badge)
* **Where to apply Supporting Tints (`--panel-accent-light`, `--panel-accent-hover`)**:
  - Active navigation background wash
  - Table row active/selected state wash
  - Soft badge backgrounds

---

## 6. Radii, Shadows & Typography Standards

### 6.1 Radii Tokens
```css
:root {
  --radius-xs: 4px;     /* Tags, Badges, Micro-chips */
  --radius-sm: 6px;     /* Buttons, Form Inputs, Dropdown Menus */
  --radius-md: 8px;     /* Cards, Modals, Popovers */
  --radius-lg: 12px;    /* Nested Containers, Sheet Panels */
  --radius-full: 9999px;/* Avatars, Circular Status Pills */
}
```

### 6.2 Elevation Tokens (Soft Shadows)
```css
:root {
  --shadow-xs: 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.08), 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow-md: 0 4px 12px rgba(15, 23, 42, 0.08), 0 2px 4px rgba(15, 23, 42, 0.04);
  --shadow-lg: 0 12px 28px rgba(15, 23, 42, 0.12), 0 4px 8px rgba(15, 23, 42, 0.06);
}

[data-theme="dark"] {
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.4);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.5), 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 12px 28px rgba(0, 0, 0, 0.7), 0 4px 8px rgba(0, 0, 0, 0.5);
}
```

### 6.3 Typography Scale & Font Weights
* **Font Family**: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;`
* **Monospace**: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;` (strictly for IDs, codes, numerical data, dates).
* **Allowed Weights**:
  - `400` (Regular): Main body, descriptions.
  - `500` (Medium): Form labels, table cells, tabs.
  - `600` (Semi-bold): Headings, active links, primary buttons, badges.
  - ❌ Avoid `700`, `800`, or `900` bold weights.

---

## 7. Universal Responsiveness Mandate

1. **Fluid Containers**: Never declare fixed pixel widths on layout containers (e.g. `width: 900px` is forbidden). Always use `width: 100%; max-width: ...px; margin-inline: auto;`.
2. **Data Tables & Wide Views**: All tabular data must be wrapped in an overflow container:
   ```css
   .table-responsive {
     width: 100%;
     overflow-x: auto;
     -webkit-overflow-scrolling: touch;
   }
   ```
3. **Touch Targets**: Minimum clickable target size of **36px – 44px** on touch viewports (`< 640px`).
4. **Modals & Drawers**: Modals must scale responsively (`width: 90vw; max-width: 600px; max-height: 90vh; overflow-y: auto;`) and forms must stack vertically on mobile.
5. **No Viewport Blowout**: Horizontal scrolling on `window` or `body` is strictly prohibited.

---

## 8. Interactive State Machine & Hover Consistency Mandate

Every actionable element (button, link, row, input, tab) must handle all fundamental states cleanly without color breaking:
1. **Rest**: Baseline semantic tokens.
2. **Hover**:
   - **For Accent-Themed Elements** (`.nav-item.active`, `.footer-action-link`, `.btn-primary`, accent chips): Hover **MUST** use the stronger tint `--panel-accent-hover` (or `--color-accent-hover`) and border `--panel-accent`. **NEVER** fall back to neutral gray (`--color-surface-hover`) on accent elements, as this causes sudden color-breaking when hovering.
   - **For Neutral Elements** (standard rows, secondary buttons, neutral dropdown items): Hover uses `--color-surface-hover` or `--color-surface`.
3. **Active / Pressed**: Subtle 1px physical compression (`transform: translateY(1px);`).
4. **Focus-Visible**: Standard 2px focus ring (`outline: 2px solid var(--panel-accent); outline-offset: 2px;`). Never use `outline: none` without immediate replacement.
5. **Disabled**: `opacity: 0.5; cursor: not-allowed; pointer-events: none;`.
6. **Feedback States**: Shimmer skeleton animations for pending loads, clear empty state illustrations with CTA, and inline validation with icons.

---

## 9. Conflict Resolution & Migration Rules

* If any older component references legacy colors (such as `#7C3AED` for tenant, `#EA580C` for office config, `#2563EB` for platform admin, or Terracotta `#9E5334`), **immediately replace them with the semantic token `var(--panel-accent)`**.
* When implementing new features, components must consume tokens exclusively (`var(--panel-accent)`, `var(--panel-accent-light)`, `var(--color-bg)`, `var(--color-surface)`, etc.).
* Never introduce hardcoded hex colors inside component style rules.
