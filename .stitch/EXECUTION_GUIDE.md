# SamCart Stitch Execution Guide

This guide turns the local SamCart design handoff into an efficient Stitch generation workflow.

## 1. Goal
Generate a complete premium e-commerce design system and screen set for SamCart in Stitch using the local source-of-truth files in `.stitch/`.

## 2. Source Files
- `e-commerce/.stitch/DESIGN.md` — master design language
- `e-commerce/.stitch/enhanced-prompt.md` — overall generation strategy
- `e-commerce/.stitch/metadata.json` — project and screen tracking
- `e-commerce/.stitch/prompts/` — per-screen generation prompts

## 3. Recommended Workflow

### Step 1 — Create or identify the Stitch project
Create a Stitch project named **SamCart** or use an existing one dedicated to this design effort.

Recommended project title:
- `SamCart`

Recommended description:
- `Premium enterprise-grade e-commerce design system and screen set`

### Step 2 — Upload the design system
Use `e-commerce/.stitch/DESIGN.md` as the project-level design source.

After upload, create the design system in Stitch immediately.

Record these values back into `metadata.json`:
- `project.projectId`
- `designSystem.assetId`
- `designSystem.sourceScreen`
- `designSystem.screenInstanceId`
- `designSystem.status` → `created`

### Step 3 — Generate screens in priority order
Generate screens in this order so the visual language stabilizes early:

#### Phase A — Core storefront
1. `prompts/01-home.md`
2. `prompts/02-shop.md`
3. `prompts/03-category-page.md`
4. `prompts/04-product-details.md`
5. `prompts/05-cart.md`
6. `prompts/06-checkout.md`

#### Phase B — User journey support
7. `prompts/auth/10-login.md`
8. `prompts/auth/11-register.md`
9. `prompts/auth/12-forgot-password.md`
10. `prompts/auth/13-email-verification.md`
11. `prompts/07-user-account.md`
12. `prompts/08-wishlist.md`
13. `prompts/09-order-tracking.md`

#### Phase C — Utility states
14. `prompts/utility/24-404-page.md`
15. `prompts/utility/25-empty-cart.md`
16. `prompts/utility/26-empty-wishlist.md`
17. `prompts/utility/27-no-search-results.md`
18. `prompts/utility/28-maintenance-page.md`

#### Phase D — Admin system
19. `prompts/admin/14-admin-dashboard-overview.md`
20. `prompts/admin/15-admin-product-management.md`
21. `prompts/admin/16-admin-category-management.md`
22. `prompts/admin/17-admin-inventory-management.md`
23. `prompts/admin/18-admin-order-management.md`
24. `prompts/admin/19-admin-customer-management.md`
25. `prompts/admin/20-admin-sales-analytics.md`
26. `prompts/admin/21-admin-discount-coupon-management.md`
27. `prompts/admin/22-admin-review-moderation.md`
28. `prompts/admin/23-admin-reports.md`

### Step 4 — Save artifacts locally
For each generated screen, store:
- screen title
- Stitch screen ID
- screenshot URL or local export
- HTML output URL or local export
- device type
- last updated timestamp

Update `metadata.json` after each successful generation.

### Step 5 — Refine selectively
Do not regenerate everything if a screen is close.
Use targeted edits for:
- weak hierarchy
- generic section composition
- overly symmetric layouts
- cluttered filters
- underdeveloped admin density
- utility states lacking brand depth

## 4. Quality Bar
Every generated screen should meet these standards:
- feels original, not like a marketplace clone
- uses editorial layout rhythm rather than tutorial patterns
- product imagery leads key commerce screens
- checkout feels calm and conversion-oriented
- admin feels productized and operational
- utility and empty states still feel premium
- no invented stats or fake enterprise metrics

## 5. Review Checklist Per Screen
Before accepting a screen, verify:
- Is the hierarchy immediately clear?
- Does the layout avoid generic centered symmetry?
- Are CTAs obvious but restrained?
- Does the screen preserve sufficient whitespace?
- Are commerce actions easy to scan?
- Does it feel consistent with SamCart’s premium identity?
- Would this still look credible in a portfolio or production demo?

## 6. Specific Notes by Area

### Home
- Hero must feel memorable and flagship-grade.
- Storytelling blocks should not look like generic feature cards.

### Shop / Category
- Filtering must feel elegant, not cramped.
- Product density should remain breathable.

### Product Details
- Photography, zoom, and trust cues should dominate.
- Related products should feel curated.

### Cart / Checkout
- Keep cognitive load low.
- Prioritize clarity over decoration.

### Auth / Account
- Keep these screens premium and minimal.
- Avoid making auth screens feel like generic SaaS templates.

### Admin
- Use denser information design, but keep it refined.
- Charts and tables must feel operational rather than flashy.

## 7. What to Update After Generation
After each screen is created, update `metadata.json`:
- `status` from `planned` to `generated`
- `screenId`
- optional `screenTitle` if Stitch differs from planned title
- optional local export filenames if you save them

## 8. Final Deliverables Goal
A complete SamCart design package should include:
- project-level design system
- all planned desktop screens
- optional mobile refinements for key customer flows
- stored local prompt files
- updated metadata with project and screen identifiers

## 9. Suggested Next Moves After Generation
Once initial screens exist, prioritize edits for:
1. Home hero and storytelling refinement
2. Product detail conversion polish
3. Checkout simplification and trust cues
4. Shop filter and search refinement
5. Admin dashboard data density polish

## 10. Supporting Build Documents
Use these local files to keep design and implementation aligned:
- `.stitch/COMPONENT_INVENTORY.md` — reusable UI module definitions
- `.stitch/INFORMATION_ARCHITECTURE.md` — sitemap and core flow model
- `.stitch/SCREEN_REGISTRY.md` — manual progress tracker for screen generation
- `.stitch/metadata.json` — structured project and screen ID registry
