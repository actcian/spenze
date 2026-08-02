# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People who want a fast personal expense journal on their phone or desktop browser, often mid-day between errands, without signing up.

## Product Purpose

Spenze lets someone capture a spend in a few seconds, then review history, totals, and categories later. Success is a trustworthy local journal that stays out of the way.

## Positioning

Frontend-only, local-first expense capture with quick entry (`amount description yesterday #tags`) and portable backups — no accounts required.

## Operating Context

Used as an installable web app / browser tab. Data lives in localStorage on that device. Typical ritual: open → enter amount → pick category → done; occasionally filter history, export CSV/JSON, or manage categories.

## Capabilities and Constraints

- Create, edit, duplicate, delete expenses (amount, description, category, date, tags)
- Quick entry parse into the capture form
- Today / week / month totals and simple insights charts
- Shared categories with rename propagation
- CSV export; validated JSON backup import/export; clear all
- Light / dark / system theme (persisted in this browser)
- No sync, accounts, or server storage in the current mode
- Currency is currently hard-coded to THB in the UI formatters

## Brand Commitments

- Name: Spenze
- Voice: direct, short, non-wellness, non-marketing
- Brand mark: circle with a warm stroke accent (see `public/icon.svg` and `BrandMark`)

## Evidence on Hand

- Live UI under `src/app/*` and `src/components/*`
- PWA assets in `public/`
- README documents frontend-only mode and the repository adapter

## Product Principles

1. Capture must be faster than opening a notes app.
2. Never advertise a control that does not persist.
3. Local data ownership is obvious (export/import/clear).
4. UI language stays plain; no architecture lectures in product copy.
5. Icons and chrome stay consistent, drawn, and quiet — operate mode over decoration.

## Accessibility & Inclusion

Keyboard-usable forms and labeled controls; contrast should meet WCAG AA for body text. No product-specific assistive requirement beyond standard web a11y was confirmed.
