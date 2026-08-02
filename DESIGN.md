---
name: SpendTrace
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
  category-food: "#e99054"
  category-transport: "#67a994"
  category-shopping: "#d4a65f"
  category-bills: "#7792bd"
  category-health: "#d57878"
  category-other: "#84958f"
typography:
  display:
    fontFamily: "Georgia, serif"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: 1.05
  body:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "16px"
    fontWeight: 400
rounded:
  sm: "8px"
  md: "14px"
  lg: "24px"
spacing:
  sm: "8px"
  md: "18px"
  lg: "28px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "15px 20px"
  icon-tile:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.green}"
    rounded: "{rounded.md}"
    size: "44px"
---

## Overview

Operate-mode product UI: cream canvas, dark capture card, mint active states, terracotta CTA. Icons are authored SVG strokes (24×24 grid, ~1.75 stroke) — never emoji or unicode stand-ins.

## Colors

Ink and cream carry the shell. Green/mint mark selection and navigation. Orange is reserved for primary actions and the brand accent stroke. Category tiles tint from their own color at ~13% fill with matching stroke icons.

## Typography

Display titles use Georgia. Body and controls use the current sans stack. Prefer short functional labels over eyebrows or poetic kickers.

## Layout

Mobile-first shell with bottom nav; desktop sticky sidebar from 800px. Cards use 24px radius; forms use 14px fields. Tight grouping inside cards, generous section gaps.

## Elevation & Depth

Soft card shadow only (`0 5px 22px` tinted). No glow halos. Toast uses a stronger elevated shadow for temporary feedback.

## Shapes

Rounded rectangles throughout. Chips are pills. Icon tiles are 44×44 with 14px radius.

## Components

- **BrandMark** — circle + warm accent stroke next to the wordmark
- **Nav icons** — Today, History, Insights, Categories, Settings
- **Category glyphs** — food, transport, shopping, bills, health, other
- **Capture form** — dark entry card with amount-first field
- **Expense row** — colored icon tile + body + amount + actions

## Do's and Don'ts

- Do keep one SVG icon family with consistent stroke weight and caps
- Do tint category icon tiles from the category color
- Don't use emoji or unicode ornaments as icons
- Don't add fake settings chrome or decorative avatars
- Don't introduce purple gradients, glass kitsch, or nested cards
