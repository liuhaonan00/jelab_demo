# v2 validation record

Validated on December 2, 2026. This record describes the feature-branch implementation, not a production deployment.

## Automated checks

| Check | Result |
|---|---|
| `npm run typecheck` | Passed |
| `npm run check:data` | 321 fixture invariants passed |
| `npm run build` | Passed; Next static export generated 38 application pages plus framework/error pages |
| Concrete application routes | All 38 returned HTTP 200 with Next HTML |
| Historical Orbit application URL | HTTP 404, deliberately not exported |
| `/manus-routes.json` | HTTP 200 JSON; 10 patterns covering all page types |
| Browser JavaScript page errors | None during tested desktop/mobile flows |

## Actual browser coverage

Chromium desktop viewport **1440 × 1000** and touch-enabled mobile viewport **390 × 844** were used for real rendering and interactions. Additional **360px** and **1024px** layout checks covered Discover, Creators and the campaign detail. This was browser-device emulation, not a physical-phone or cross-browser certification.

Discover, creator directory, product detail, full Mindshare, opportunity list, UGC detail, application, My Hub, brand product view and work-reference dialog were rendered. Checked pages and tested states did not create horizontal overflow on the document; wide work tables scroll inside their own container.

Seven interaction groups passed on both desktop and mobile:

1. Discovery: default Productivity, Finance selection, search/clear, all four sort modes and no-result recovery.
2. Mindshare: common 0–100% labels, Nova’s 45%/40%/+5pp comparison, date selection by click and keyboard; touch selection additionally checked on mobile.
3. Discussion: source/author filters, fictional X reference dialog, Escape close, creator-profile link and exact-viewpoint deep link. Target tab, filters, focus and settled scroll position were checked.
4. Viewpoint editor: read-only product/author, temporary input, disabled submission and discarded text after leaving.
5. Ambassador application: native required-field validation, whitespace rejection, simulated pending feedback, shared status, revisit/duplicate prevention, saved application details and independent historical records in My Hub.
6. Identity perspectives: role-specific navigation/redirects, relationship-driven Nova brand metrics, application retention after switching identities, independent two-week/monthly applications and non-applicable Orbit history.
7. UGC and resets: five work rows, future snapshot label, stable mock work reference/close, full-refresh clearing, direct restricted-page redirects and menu Escape behavior.

## Data and scope

Nova Wallet’s weekly conversation share is 900/2,000 = 45%, compared with 40% last week. The denominator is the three Finance demo products’ valid X discussions, not all of X. Daily curves and weekly shares are distinct measurements and explicitly labeled.

The YouTube challenge is a future Dec 31, 2026 illustrative result. A $1,000 shared pool allocates estimates of $500/$300/$200 over 5,000/3,000/2,000 approved views. Pending/unapproved works and historical views do not enter that denominator. Luna’s four approved works and two partner products derive from shared records. Orbit’s 10/12, 5/6 and 72/90 progress and $3,000 pending-fulfillment reward remain independent of new simulated applications.

No authentication, business API, database, persistent storage, actual social publication, upload, review, acceptance, settlement or payment is performed. Only Luna’s in-memory Nova application is writable. No production publication or merge into the source repository’s `main` is part of this delivery.
