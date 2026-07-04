# Project overview & progress notes

A plain-language companion to the code. Read this to understand **what was built,
what each part is for, and how the pieces fit together.** (For run instructions see
the main [README](../README.md).)

---

## 1. What this project is

A **loan-comparison hero section** ("Lendly") built as a **reusable content block in
Payload CMS**, rendered by a **Next.js** frontend, backed by a **SQLite** database.

The goal wasn't just "make the page look right" — it was to make it so a **non-technical
person can edit the content later without a developer**. That's why it's a CMS block and
not a hard-coded page.

---

## 2. What "headless CMS" means (the core idea)

A **CMS** (Content Management System) is software for editing website content through a
friendly dashboard instead of editing code.

**Headless** means the CMS is split into two halves that talk over an API:

```
   ┌─────────────────────┐          ┌─────────────────────────┐
   │   THE "BODY"        │   API    │   THE "HEAD"            │
   │   (Payload CMS)      │ ───────► │   (our Next.js frontend)│
   │                     │  data    │                         │
   │  • admin dashboard   │          │  • decides how it LOOKS │
   │  • database          │          │  • the Lendly design    │
   │  • stores content    │          │  • renders the HTML     │
   └─────────────────────┘          └─────────────────────────┘
        manages content                   presents content
```

- A **traditional CMS** (like classic WordPress) controls *both* the content **and** how
  it looks — the two are glued together and hard to separate.
- A **headless CMS** only manages the **content and data**. It has *no opinion* about how
  the site looks. It just exposes the content through an API. You build the visual
  frontend separately (in our case, with Next.js + React).

**Why that's good here:**

| Benefit | What it means for this project |
|---|---|
| Freedom of design | We reproduced the exact Lendly design in React — the CMS never gets in the way. |
| Editor-friendly | The client edits text/numbers in Payload's dashboard; the design updates automatically. |
| Reusable content | The same "Loan Hero" block can be dropped onto any page. |
| Future-proof | The same content could later feed a mobile app, another site, etc. — because it's just data behind an API. |

**Analogy:** the CMS is the *kitchen* (prepares the ingredients/content); the frontend is
the *dining room* (how it's plated and served). Headless = the two rooms are separate, so
you can redecorate the dining room without touching the kitchen.

---

## 3. How the pieces fit together

```
Editor logs into /admin  ──►  edits the "Loan Hero" block  ──►  clicks Save
                                                                    │
                                                        stored in SQLite (lendly.db)
                                                                    │
Visitor opens localhost:3000  ──►  Next.js fetches the page  ──►  our React component
                                    from Payload's API              renders the design
```

1. **Payload** gives us an admin dashboard + database + API — for free.
2. **We** defined *what content the block holds* (the fields) and *how it looks* (the React
   component + CSS).
3. When someone visits the site, Next.js asks Payload for the page's content, then our
   component turns that content into the visible Lendly hero.

---

## 4. What each part of the code is for

| Path | What it is | Who "owns" it |
|---|---|---|
| `src/blocks/HeroLoan/config.ts` | **The block's fields** — defines every editable input (headline, APR, chips, etc.). This is what shapes the admin form. | We wrote it |
| `src/blocks/HeroLoan/Component.tsx` | **The visual + behaviour** — the React component that renders the hero and runs the 4-step wizard (sliders, estimate, validation). | We wrote it |
| `src/blocks/HeroLoan/styles.css` | The design's CSS, scoped under `.lendly` so it can't leak. | We wrote it |
| `src/blocks/HeroLoan/icons.tsx` | Inline SVG icons used in the design. | We wrote it |
| `src/blocks/RenderBlocks.tsx` | Maps a block's type → its React component. Add future blocks here. | We wrote it |
| `src/collections/Pages.ts` | **The page builder** — a Page has a title, a URL slug, and a `layout` made of blocks. | We wrote it |
| `src/collections/Users.ts` | Admin login accounts. | Template |
| `src/collections/Media.ts` | Uploaded files/images. | Template |
| `src/lib/getPage.ts` | Helper that fetches a page by its slug from Payload. | We wrote it |
| `src/app/(frontend)/page.tsx` | The public home page (`/`) — renders the page whose slug is `home`. | We wrote it |
| `src/app/(frontend)/[slug]/page.tsx` | Renders any other page by URL (`/about`, etc.). | We wrote it |
| `src/app/(payload)/…` | The Payload admin panel + API routes. Auto-generated machinery. | Payload |
| `src/payload.config.ts` | Central Payload config — connects SQLite, lists the collections. | We wrote it |
| `src/seed.ts` | One-off script: creates the admin user + a demo home page so there's something to see on first run. | We wrote it |

> **Route-folder naming note:** `(payload)` / `(frontend)` are **route groups** —
> parentheses organize files without appearing in the URL. `[[...segments]]` is an
> **optional catch-all** route — it lets one file handle every URL under `/admin`. Both are
> Next.js conventions, not names we invented.

---

## 5. Build progress / status

| Step | Status |
|---|---|
| Scaffold Payload project (blank template) | ✅ Done |
| Switch database to **SQLite** + pin stable versions (Payload 3.85) | ✅ Done |
| Define the reusable **Loan Hero** block (editable fields) | ✅ Done |
| Add a **Pages** collection with a blocks-based layout | ✅ Done |
| Build the **frontend** rendering (hero + 4-step wizard, faithful to the design) | ✅ Done |
| Seed script (admin user + demo page) | ✅ Done |
| Verified in the browser — renders correctly, wizard works, no console errors | ✅ Done |
| Production build passes (`npm run build`) | ✅ Done |
| Handover README + this overview doc | ✅ Done |
| Pushed to GitHub | ✅ Done |

**Not included (intentional, would be next steps):**
- A real form-submission endpoint (the wizard is presentational — no data is stored/sent).
- Moving the wizard's fixed questions (loan purpose, employment, yes/no) into the CMS.
- Admin live-preview and draft/publish.
- Shipping the exact `Manrope` / `JetBrains Mono` fonts (currently falls back to system fonts).

---

## 6. The one thing to remember

> **Payload = where content is edited and stored (the dashboard + database + API).
> Our code = the field definitions + the visible design.**
> Change content in `/admin` → refresh the site → the design updates. No developer needed.
