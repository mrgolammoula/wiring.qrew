# Qrew Agent Instructions & Rules Directory

This directory contains instructions and rules for AI coding agents working on the Qrew project.

## Directory Structure

```
.agents/
├── README.md                          # Directory guide & priority specifications
└── rules/
    └── master-style-rulebook.md       # ⭐ SINGLE SOURCE OF TRUTH (Active Master UI/UX Rulebook)
```

## Rules Priority & Authority

1. **Active Rulebook**:
   - `rules/master-style-rulebook.md` is the **sole, authoritative rulebook** for UI/UX design, global neutral tokens, the 7-interface color palette, responsive design, component standards, and accessibility across Qrew.
   - All historical and draft files have been removed to prevent instruction conflicts.
   - Any AI coding agent must strictly follow `rules/master-style-rulebook.md`.

## The Seven Interfaces Color Palette Quick Reference

### Section 1 — Cool Color Family (Platform Management)
- **Platform Admin** (`platform`): `#0F766E` (Dark: `#2DD4BF`), Tints: `#E6F4F2` / `#B8E2DC`
- **Platform Super Admin** (`super-admin`): `#1D4ED8` (Dark: `#60A5FA`), Tints: `#EFF6FF` / `#DBEAFE`
- **Office Config** (`office-config`): `#4D7C3A` (Dark: `#86C96B`), Tints: `#EDF4E9` / `#D0E3C5`

### Section 2 — Warm Color Family (Tenant Management)
- **Tenant Workspace** (`tenant`): `#B54770` (Dark: `#F08AAE`), Tints: `#F9E9EF` / `#EDC3D2`
- **Tenant Super Admin** (`tenant-super-admin`): `#6D28D9` (Dark: `#C084FC`), Tints: `#F5F3FF` / `#EDE9FE`
- **Office** (`office`): `#B45309` (Dark: `#FB923C`), Tints: `#FBEEE3` / `#F1CFB0`
- **Office Admin Panel** (`office-admin`): `#8A6500` (Dark: `#FACC15`), Tints: `#FAF2D9` / `#EEDDA6`

## Interaction & Hover Rule (Anti-Color Breaking)
- When an element is styled with an interface accent (e.g. `.nav-item.active`, `.footer-action-link`, `.btn-primary`), its `:hover` state **MUST** use `--panel-accent-hover` (the stronger tint) or `--color-accent-hover`.
- **NEVER** fall back to neutral gray (`--color-surface-hover`) on accent-themed interactive elements, as this causes sudden color-breaking when hovering.
