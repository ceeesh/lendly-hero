# Lendly — Loan Hero block (Payload CMS + Next.js + SQLite)

A production-style **hero section built as a reusable Payload CMS block**. A content
editor adds the block to a page in the admin panel, fills in the fields, and the
Next.js frontend renders the design — including the interactive 4-step loan
application wizard. No developer needed to change the content afterwards.

<br>

## Quick start

Requirements: **Node.js 20.9+** and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. Create the database + an admin user + a demo "home" page
npm run seed

# 3. Start the app
npm run dev
```

Then open:

| URL | What |
|-----|------|
| http://localhost:3000 | The rendered Loan Hero (the demo "home" page) |
| http://localhost:3000/admin | The Payload admin panel |

**Demo admin login** (created by the seed):

```
email:    admin@lendly.test
password: password123
```

> The database is a single SQLite file (`lendly.db`) created on first run — nothing
> else to install or configure. It is git-ignored; run `npm run seed` to recreate it.

<br>

## How an editor uses it

1. Log in at `/admin`.
2. Open **Pages → Home** (or create a new page).
3. In **Page sections**, add a **Loan Hero** block (or edit the existing one).
4. Edit any of the grouped fields — headline, feature chips, avatars, the loan
   calculator numbers (min/max amount, term, APR), wizard labels, consent text, etc.
5. **Save.** Refresh the frontend to see the change.

Every visible piece of marketing copy and every number that drives the calculator is
editable. See **"What's editable"** below.

<br>

## Project structure

```
src/
├── blocks/
│   ├── HeroLoan/
│   │   ├── config.ts        # Payload field definitions for the block
│   │   ├── Component.tsx     # React rendering + wizard logic (client component)
│   │   ├── styles.css        # Ported design styles (scoped under .lendly)
│   │   └── icons.tsx         # Inline SVG icons
│   └── RenderBlocks.tsx      # Maps block types → React components
├── collections/
│   ├── Pages.ts             # Page builder: title + slug + `layout` (blocks)
│   ├── Users.ts             # Admin users (auth)
│   └── Media.ts             # Uploads
├── lib/getPage.ts           # Fetch a page by slug from Payload
├── app/(frontend)/
│   ├── page.tsx             # "/" → renders the page with slug "home"
│   └── [slug]/page.tsx      # "/{slug}" → renders any other page
├── app/(payload)/           # Payload admin panel + API (auto-generated routes)
├── payload.config.ts        # Payload config (SQLite adapter, collections)
└── seed.ts                  # Creates admin user + demo home page
```

**The block is reusable.** `Pages.layout` is a Payload `blocks` field, so the Loan
Hero can be added to any page, multiple times, in any order — and new blocks can be
added later by dropping them into the `blocks` array + `RenderBlocks` map.

<br>

## What's editable (block fields)

Grouped in the admin panel for a tidy editing experience:

- **Header & branding** — brand wordmark, header button label.
- **Hero copy** — badge text, headline (normal + highlighted part), intro paragraph.
- **Feature chips & social proof** — the chips, the avatar circles (initials + colour),
  star rating toggle, and the "12,000+ people…" proof line.
- **Loan calculator** — currency symbol, representative APR, and the amount/term slider
  bounds, defaults and steps. These drive the live monthly-payment estimate.
- **Wizard labels** — eyebrow, time badge, final CTA label, consent text, fine print.

The wizard's *question content* (loan purpose options, employment options, and the
yes/no credit questions) is intentionally kept in the component (`Component.tsx`) rather
than the CMS — these rarely change, and keeping them out keeps the editor focused on the
content that actually gets tuned. They're in one clearly-labelled place if needed.

<br>

## Notes & decisions

- **SQLite** via `@payloadcms/db-sqlite`, as requested — zero-config and easy to hand over.
- **Faithful to the design.** The supplied HTML/CSS was ported closely; all styles are
  scoped under a `.lendly` wrapper so they never leak into the admin panel or other blocks.
  Fonts fall back to the system stack (add `Manrope` / `JetBrains Mono` if pixel-exact
  fonts are required).
- **Wizard behaviour** — the 4-step flow, live loan estimate, per-field blur validation,
  and progress stepper are all reimplemented in React. On submit it shows a
  "searching → application received" confirmation. There is **no real submission
  endpoint** — wiring the collected data to a CRM/lender API is the natural next step and
  is deliberately left out of a CMS-block deliverable.
- **No PII is stored.** The form is presentational; nothing is persisted or sent anywhere.

<br>

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the dev server |
| `npm run seed` | Create DB + admin user + demo home page |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run generate:types` | Regenerate `payload-types.ts` after changing fields |

<br>

## With more time

- Move the wizard's question sets into the CMS as editable arrays.
- Add a form-submission endpoint (Payload `Submissions` collection or a lender API).
- Add live preview + draft/publish in the admin panel.
- Ship the `Manrope` / `JetBrains Mono` fonts via `next/font` for exact typography.
