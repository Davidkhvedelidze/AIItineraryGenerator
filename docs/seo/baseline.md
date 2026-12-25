# TripMate Georgia — Stage 0 SEO baseline (2026-12-25)

Status: **T0.1 and T0.2 are incomplete**. This is a read-only baseline, not permission to implement fixes. Results are a point-in-time observation. No production, CMS, firewall, robots, redirect or pricing changes were made. Stage 1 requires owner approval; the audit document also requires completion of earlier acceptance criteria.

## Scope and method

- Production Sanity project `fsb01gwc`, dataset `production`, published perspective. Schema and published document inventory inspected. Production sitemap and initial server HTML fetched on 2026-12-25, with six concurrent read-only requests; link graph is limited to those responses, not an exhaustive internet crawl.
- 140 sitemap URLs: 104 article details, 13 tour details, 10 destination details, and 13 other URLs. All 140 returned HTTP 200 on this single pass; none had a `noindex` meta directive in the sampled HTML. This is not a stability, historical 5xx, or Search Console indexing guarantee.
- Five additional published article URLs returned 200, `index, follow`, and self-canonical but were absent from the sitemap. Six self-canonical, indexable blog pagination URLs (`?page=2`–`7`) were discovered. The companion inventory therefore contains 151 URLs. Completeness is provisional: hidden/externally linked pages, parameters and auth-dependent routes were not exhaustively discovered.
- Last available ordinary Search Console export: 17 December 2026, `Pages.csv`, Web search, last three months (roughly 16 September–15 December). 131 inventory URLs match an export row. A missing row is `NEEDS_HUMAN`, not zero. Aggregate Queries.csv does not map query to URL, so primary queries remain `NEEDS_HUMAN`. Data is not a current live Search Console view.
- `word_count` is a rough count of visible text in initial HTML including shared navigation and footer, not article-only body length. `inlinks` is the number of source pages in this limited initial-HTML crawl, not Search Console internal links. `links_to_tour` includes any visible page links, including related-tour/navigation placements. `_updatedAt` is document update time, not verified editorial review time. Fields without reliable evidence are `NEEDS_HUMAN`.

## Technical checks (T0.1)

### Robots and bot protection
`https://tripmategeorgia.com/robots.txt` returns `User-Agent: *`, `Allow: /`, plus the sitemap URL. It does not expressly disallow Googlebot, Bingbot, OAI-SearchBot, PerplexityBot or Claude-SearchBot. Requests to the homepage with those five user-agent strings each returned 200 and no `x-vercel-mitigated` value. These are spoofed user agents, not verification of real crawler IPs, challenge behavior on every URL, or indexing.

**NEEDS_HUMAN:** Vercel MCP returned 404 `not_found`/access denied for the project's active firewall configuration. An owner must grant the integration access to Firewall/Bot Protection or provide its active rules and logs. Until then, the firewall criterion cannot be signed off.

### Sitemap completeness and dates
Sanity has 109 published blog posts, 13 tours and 10 `isLive` destinations. The sitemap includes 104, 13 and 10 respectively. Five published, 200/self-canonical article URLs absent from the sitemap:

- https://tripmategeorgia.com/blog/vegetarian-georgian-food-vegan-guide
- https://tripmategeorgia.com/blog/bodbe-monastery-st-nino-spring-visit-guide
- https://tripmategeorgia.com/blog/tbilisi-to-mestia-train-minibus-flight-transfer
- https://tripmategeorgia.com/blog/kutaisi-airport-to-mestia-transfer-bus-guide
- https://tripmategeorgia.com/blog/gergeti-trinity-church-kazbegi-visit-guide

Source `src/app/sitemap.ts` maps post `_updatedAt ?? publishedAt`, tour/destination `_updatedAt`; the production response may be stale. One example mismatched at day precision: `georgia-itinerary-3-days-tbilisi-mtskheta-and-one-perfect-day-trip` Sanity `_updatedAt` 2026-12-17 vs sitemap `lastmod` 2026-12-05. Revalidation, CDN/build and deployment provenance still need investigation; this evidence does not establish the cause. Approved community itineraries in the sitemap must be distinguished from private/user-generated itinerary results before any indexability decision.

### Server HTML and structured data
The initial HTML contains text, H1, internal links and tour pricing, without requiring JavaScript for those elements. In the 140 sitemap responses, JSON-LD included BlogPosting on 104, TouristDestination on 10, TouristTrip on 19, BreadcrumbList on 121, and FAQPage on 123 pages; the homepage also contained TravelAgency, WebApplication and WebSite, and About contained AboutPage. A count by page can overlap page types. Markup presence is not validation for rich results or a guarantee of AI citations. The earlier assertion A18 that no JSON-LD exists is incorrect for this deployment.

### Errors, redirects, orphans, performance
All 140 sitemap URLs returned 200 and final responses were captured; not a historical reliability test, not a full redirect-hop trace. Deliberately nonexistent blog, tour and destination detail URLs returned HTTP 404. A limited inlink scan suggests `/trip-ideas/community` has zero inlinks from the inspected 151 pages; test manually and include non-sitemap links before calling it a true orphan. Redirect chains, server logs/5xx rates, mobile Core Web Vitals, and field-device data remain **NEEDS_HUMAN**. Do not infer a passing CWV grade from HTTP 200.

## Original audit A1–A20 compared with observed state

| ID | Status and evidence |
|---|---|
| A1 | Confirmed on live 3-day tour: from $129 and tier 8–15 $129/person; 2–3 $249/person. Whether these commercial terms are still correct is NEEDS_HUMAN. |
| A2 | Confirmed on live Kazbegi tour: from $79 for 8–15; 2–3 $129/person. Verify current commercial terms with owner. |
| A3 | NEEDS_HUMAN for current commercial policy. Owner previously instructed not to show prices for selected tours; lack of price alone is not authorization to invent or add one. |
| A4 | Confirmed in server HTML on 3-day tour: first FAQ is mismatched (question about weather followed by answer about private tour); accommodation answer duplicated. |
| A5 | Confirmed in server HTML: 18 maximum travelers; adult price tiers shown through 15. Price for 16–18 NEEDS_HUMAN. |
| A6 | Confirmed in server HTML for Kazbegi: reviews not yet published there; TripAdvisor link offered. Do not infer the external platform has no reviews. |
| A7 | Partially confirmed: About identifies Must See Georgia and local support, but named individual, verifiable credentials and legal information need owner verification. |
| A8 | NEEDS_HUMAN: Sanity's inspected author/authorName fields are null; distinguish a displayed organization label from verified personal authorship. |
| A9 | Confirmed: initial HTML og:url for `/tours` and `/trip-ideas` is homepage. |
| A10 | Confirmed in initial titles of `/tours` and `/about`: TripMate Georgia appears twice. |
| A11 | Confirmed inherited broad `keywords` metadata on `/tours`; relevance and removal are a later task. |
| A12 | Confirmed in inspected initial HTML: Kazbegi destination links to winter package, not the dedicated Kazbegi day tour. |
| A13 | Confirmed in inspected initial HTML: `/blog/georgia-travel-guide` has no destination-detail links; does contain tour links. |
| A14 | Partly confirmed: 7-day trip idea has no tour-detail link in inspected HTML. Source-wide visible text count is not a body-only word count; exact article length and intended pricing NEEDS_HUMAN. |
| A15 | Partly confirmed: 10 of 109 published blog documents lack `publishedAt`, not necessarily the original claim of 12 displayed missing dates. Need inspect cards and pagination rendering before concluding. Do not substitute `_createdAt` as a factual publication date without verification. |
| A16 | NEEDS_HUMAN: inspected page has both H2 and H3; section-specific hierarchy needs individual DOM/source comparison before asserting all main sections are H3. |
| A17 | Confirmed: homepage title and H1 do not literally say Georgia is a country; this does not alone prove visitor or search-engine confusion. |
| A18 | Contradicted: JSON-LD is present in initial HTML, as detailed above. |
| A19 | Partly checked: robots permits, sitemap has five omissions, firewall access is blocked. |
| A20 | NEEDS_HUMAN: field Core Web Vitals were not retrieved. |

## Measurement (T0.3)
The strategy asks for `whatsapp_click`, `booking_submit`, `planner_start`, `planner_complete`, `email_click`, `phone_click`, attribution and privacy-safe parameters verified once each in preview. No changes or live events were made in this baseline; existing code was inspected but a live GA4/preview verification was not completed. T0.3 therefore remains open; exact measurement gaps must be tested rather than assumed.

## Needs owner input / open questions
1. Restore Vercel connector access to active Firewall/Bot Protection or provide a screenshot/export of active rules and bot logs. This blocks completion of T0.1.
2. Provide Search Console access or a current 90-day export including per-page queries and indexing/CWV reports. The supplied December 17 export has page metrics but not page-to-query mappings and ends before the audit date. This blocks full attribution, indexability coverage and T0.2 completeness.
3. Confirm commercial group prices and whether to display them; three price-free tours were previously intentionally price-free. Do not update without explicit permission.
4. Confirm named authors, verifiable qualifications, legal business details and publication dates for records lacking them; do not invent them.
5. Provide GA4 access and a safe preview environment to verify T0.3 without recording personal data or inflating production conversion metrics.

## Risk / rollback
Read-only data gathering and documentation only. Revert or close the draft documentation PR(s); production has no changes to roll back. Do not mark T0 as ready while access, sitemap completeness, indexability, redirects, CWV and measurement remain unverified.
