# JE Labs Demo v2

A product-centered frontend demo connecting product discovery, influential creator perspectives, short-term Content Rewards and longer-term community ambassador partnerships.

Built with **Next.js 16 Pages Router, React 19, TypeScript, Geist and Lucide**. All pages export to static HTML; there is no authentication service, business API, database or payment integration. Products, personas and metrics are fictional.

## Run locally

Use Node.js 22.12+ or 24 and npm 10.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

```sh
npm run typecheck
npm run check:data
npm run build
```

The production build generates `out/` for static hosting. Vercel can use the Next.js preset with `npm run build`; no backend environment variables are required. A branch deployment is separate from merging this feature into `main` or replacing the existing production site.

## What is new

- Light canvas, deep-green brand accent, fixed sidebar, responsive mobile navigation and a shared component system.
- Discovery lists ten products and ten creators in each of the three fields. Directory links carry the field, and Mindshare uses three benchmark products per field.
- Product detail tabs for overview, source/author-filtered discussion, Mindshare and collaboration opportunities. Specific viewpoints have stable deep links that open the correct tab.
- Creator profiles separate external field influence from platform works, partner products and delivery records. No combined contribution score.
- Comparable Mindshare charts: three products on one 0–100% axis, fixed dates, keyboard/touch date selection and previous-week comparison.
- Opportunities distinguish shared content reward pools from per-ambassador cycle rewards. Works have stable author/product/campaign relationships and read-only example references.
- My Hub and Nova Labs’ product view derive their summaries and details from shared records rather than duplicate hardcoded figures.

## Five-minute interview walkthrough

1. **Discover**: start in Productivity; switch to Finance and open **Nova Wallet**. Compare ranking, community recommendations and conversation share.
2. **Discussion**: compare a platform opinion with an External X example. Open the mock reference, then Luna’s creator profile. Click a specific product perspective to return to the exact viewpoint.
3. **Mindshare**: Nova has 900 of 2,000 valid discussions in this three-product Finance comparison set: **45%, up 5 percentage points from 40%**. This is not whole-market share. Change dates to compare the three daily series on the same scale.
4. **Opportunities**: compare the YouTube challenge’s **$1,000 shared pool** with a two-week ambassador’s **$500 full-cycle reward**. The UGC result is explicitly a future **Dec 31, 2026** snapshot, not live activity.
5. **Switch identity → Luna Chen**: apply to Nova’s two-week plan. Introduction, reason and available time are required; work experience is optional. Review the simulated pending application in **My Hub** alongside the independent Orbit historical cooperation.
6. **Switch identity → Nova Labs**: inspect **My products**, connected voices and the same Mindshare/Programs components. Switching back to Luna retains the application; a full refresh resets the identity and clears simulated applications.

## Demo boundaries

The only writable business state is Luna’s in-memory Nova ambassador application, deduplicated by user and plan. It is never sent, reviewed or accepted and earns no reward. Every identity sees My Hub and My products in the navigation. Opening either workspace as another identity shows a switch prompt. Luna can view My Hub and Nova Labs can view My products. Switching away from the owner while viewing their workspace returns to Discover. Switching identity on a public page preserves the current page.

Viewpoint editing accepts temporary text but submission stays disabled and leaving discards it. UGC uploads, reviews, settlement and payment are not implemented. `MOCK-*` references describe fictional examples, not real social posts, videos or endorsements.

The fixed UGC pool allocates $500/$300/$200 across 5,000/3,000/2,000 approved views; pending and unapproved works are excluded. Luna’s four approved works comprise one current campaign work and three historical works; only the current work has a $500 estimate. Orbit’s historical $3,000 cycle reward is pending fulfillment, not earned or paid.

## Structure

- `pages/`: Discover, product/creator profiles, opportunities, application, My Hub and brand product view.
- `components/`: shared layout/session, UI primitives, Charts, Programs and work references.
- `lib/data.ts`: fixtures and relationship-based selectors; `lib/data-check.ts`: data invariants.
- `styles/app.css`, `styles/connected.css`: design tokens, layout and responsive component styles.
- `public/manus-routes.json`: complete page route patterns. [Static route inventory](docs/routes.md) lists exported concrete pages.
- [DESIGN.md](DESIGN.md): the approved v2 visual and interaction conventions.
