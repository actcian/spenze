---
name: Spenze
description: Calm local expense journal with warm ink and mint accents
colors:
  ink: "#18332d"
  muted: "#70817c"
  cream: "#f7f5ef"
  card: "#ffffff"
  line: "#e6e8e2"
  green: "#1d6b57"
  mint: "#dceee7"
  orange: "#e99054"
  dark-canvas: "#0e1714"
  dark-card: "#15221d"
  dark-ink: "#e8efe9"
  dark-muted: "#8fa39b"
  dark-line: "#2a3c35"
  dark-green: "#6bc4a8"
  dark-mint: "#1c332c"
  dark-orange: "#f0a46a"
  entry-paper: "#f3eee4"
  category-food: "#e99054"
  category-transport: "#67a994"
  category-shopping: "#d4a65f"
  category-bills: "#7792bd"
  category-health: "#d57878"
  category-other: "#84958f"
typography:
  display:
    fontFamily: "Source Serif 4, ui-serif, serif"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Source Serif 4, ui-serif, serif"
    fontSize: "34px"
    fontWeight: 500
    lineHeight: 1.1
  section:
    fontFamily: "Source Serif 4, ui-serif, serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.15
  amount:
    fontFamily: "Source Serif 4, ui-serif, serif"
    fontSize: "48px"
    fontWeight: 600
    lineHeight: 1
  body:
    fontFamily: "Source Sans 3, ui-sans-serif, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.45
  button:
    fontFamily: "Source Sans 3, ui-sans-serif, sans-serif"
    fontSize: "15px"
    fontWeight: 600
  label:
    fontFamily: "Source Sans 3, ui-sans-serif, sans-serif"
    fontSize: "13px"
    fontWeight: 500
  meta:
    fontFamily: "Source Sans 3, ui-sans-serif, sans-serif"
    fontSize: "12px"
    fontWeight: 500
rounded:
  sm: "8px"
  md: "14px"
  lg: "20px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "20px"
  6: "24px"
  7: "32px"
  8: "40px"
  9: "48px"
  page-x-mobile: "16px"
  page-x-desktop: "40px"
  stack: "24px"
  card: "20px"
  form: "12px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "13px 20px"
  icon-tile:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.green}"
    rounded: "12px"
    size: "40px"
---

## Overview

Operate-mode product UI: cream canvas, dark capture card, mint active states, terracotta CTA. Dark theme is a **night desk** shell with a **warm paper** capture card — composed, not inverted. Icons are authored SVG strokes (24×24 grid, ~1.75 stroke) — never emoji or unicode stand-ins.

## Colors

Ink and cream carry the light shell. Green/mint mark selection and navigation. Orange is reserved for primary actions and the brand accent stroke. Category tiles tint from their own color at ~13% fill with matching stroke icons.

**Dark theme:** deep forest canvas (`#0e1714`), elevated cards (`#15221d`), brighter mint/green for nav and focus, slightly lifted orange. Capture uses warm paper (`#f3eee4`) with ink text so the amount-first form stays the brightest focal plane.

Theme preference: `light` | `dark` | `system`, stored as `spenze.theme`. Topbar/sidebar quick toggle flips resolved light↔dark; Settings offers Light / Dark / System.

## Typography

Two loaded families, clear roles:
- **Source Serif 4** — brand, page titles, section heads, amounts, prices
- **Source Sans 3** — body, labels, buttons, nav, metadata

Weight ladder is 400 / 500 / 600 / 700 only. Size tokens: meta 12, label 13, button 15, body 16, section/brand 22, title 34–36, amount 42–48. Prefer short functional labels over eyebrows or poetic kickers.

## Layout

Mobile-first shell with bottom nav; desktop sticky sidebar from 800px. Use the 4-unit spacing scale (`--space-1`…`--space-9`). Page sections stack at 24px (`.stack`); peer cards at 16px (`.grid` / `.stack-sm`). Card padding is 20px; form controls gap at 12px. Page titles use `.pagehead` with 8px under the heading and 24px before content. Desktop hides the mobile topbar brand (sidebar owns branding) but keeps the theme toggle in the sidebar head.

## Elevation & Depth

Soft card shadow only (`0 4px 18px` tinted light; deeper night shadow in dark). No decorative glow kitsch. Toast uses a stronger elevated shadow for temporary feedback.

## Motion

Operate-mode motion thesis: **ink settling on paper**.
- Focal: expense-added sequence (entry settle + ink flash + new row reveal + toast + stat tick)
- Atmosphere: slow cream/mint wash + capture-card ink breath
- Feedback: chip/button press, amount scale, brand stroke draw, page enter, insight bars
- Respect `prefers-reduced-motion`

## Shapes

Rounded rectangles throughout. Chips are pills. Icon tiles are 44×44 with 14px radius.

## Components

- **BrandMark** — circle + warm accent stroke next to the wordmark
- **Nav icons** — Today, History, Insights, Categories, Settings
- **Theme icons** — Sun / Moon for the quick toggle
- **Category glyphs** — food, transport, shopping, bills, health, other
- **Capture form** — light: dark ink entry; dark: warm paper entry
- **Expense row** — colored icon tile + body + amount + actions
- **HeroUI primitives** — Button, Input, Select, ToggleButton, Toast remapped to Spenze tokens

## Do's and Don'ts

- Do keep one SVG icon family with consistent stroke weight and caps
- Do tint category icon tiles from the category color
- Do design dark elevation and capture contrast deliberately
- Don't use emoji or unicode ornaments as icons
- Don't add fake settings chrome or decorative avatars
- Don't introduce purple gradients, glass kitsch, or nested cards
- Don't mechanically invert the light palette for dark mode
