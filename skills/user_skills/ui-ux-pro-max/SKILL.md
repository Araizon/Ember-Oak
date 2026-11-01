---
name: ui-ux-pro-max
description: Modern UI/UX design system intelligence, anti-slop rules, design token scales, contrast rules, typography hierarchy, micro-interactions, and component architecture.
repository: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
version: 2.5.0
tags: [ui, ux, design-systems, tailwind, accessibility, animations, typography]
---

# UI/UX Pro Max Skill

A rigorous, battle-tested design intelligence skill built for software engineers and AI coding agents to create clean, human-crafted web and mobile interfaces.

## Core Directives & Principles

### 1. The Anti-AI Slop Mandate
- **No generic floating glass cards**: Avoid overuse of identical rounded-2xl glassmorphism cards with huge purple/blue drop shadows.
- **Intentional Contrast & Elevation**: Establish depth with 1px border contrast (`border-slate-800` or `border-zinc-200/80`) and subtle directional lighting, not indiscriminate 40px blurs.
- **Color Discipline (60-30-10 Rule)**:
  - 60% Dominant Base (Background canvas & neutral surfaces)
  - 30% Structural Neutral (Card fills, borders, secondary text)
  - 10% Accent Pigment (Primary CTAs, focused indicators, semantic highlights)

### 2. Zero-Pill Discipline
- Avoid slapping full-radius pill buttons (`rounded-full`) everywhere.
- Use intentional corner radii aligned with the design token scale:
  - Small inputs/buttons: `rounded-md` (6px) or `rounded-lg` (8px)
  - Content cards: `rounded-xl` (12px) or `rounded-2xl` (16px)
  - Badges / tags: `rounded-md` or `rounded` with crisp padding

### 3. Typography Hierarchy
- Set high-contrast ratio between headings and body text.
- Pair a distinctive, high-legibility sans-serif (`Plus Jakarta Sans`, `Inter`, `Geist`) with a crisp monospaced font for data and code (`JetBrains Mono`).
- Strictly adhere to typographic scale:
  - Display: 2.25rem - 3.5rem (`text-4xl` to `text-6xl`), tight leading (`leading-tight`), tracking `-0.025em`.
  - Section Headings: 1.25rem - 1.75rem (`text-xl` to `text-2xl`), bold/semibold.
  - Body: 0.9375rem - 1rem (`text-sm` to `text-base`), relaxed leading (`leading-relaxed`).
  - Micro-copy & Metadata: 0.75rem - 0.8125rem (`text-xs`), semibold, tracking wide (`tracking-wider uppercase`).

### 4. Accessibility (WCAG 2.1 AA / AAA)
- Minimum contrast ratio for normal text: 4.5:1 (AA) or 7:1 (AAA).
- Minimum contrast ratio for large text (>= 18pt or 14pt bold): 3:1.
- Active & focus states MUST include keyboard focus rings (`focus-visible:ring-2 focus-visible:ring-offset-2`).
- Interactive target touch sizes must be at least 44x44 CSS pixels.

### 5. Micro-Interactions & Spring Physics
- Use physics-based springs instead of linear easing curves.
- Stagger lists with subtle delays (30ms - 50ms per item).
- Active tap states: `active:scale-[0.98]` with quick transition duration (`150ms`).
- Hover transitions: `transition-all duration-200 ease-out`.

### 6. Component Blueprint Specs
- **Data Tables**: Fixed headers, striped or border-separated rows, right-aligned numbers, monospaced tabular figures (`tabular-nums`).
- **Modal Dialogs**: Backdrop blur with darkened scrim, trap focus, escape key listener, click-outside dismiss.
- **Empty States**: High-contrast icon, affirmative headline, contextual explanation, and primary recovery action.
