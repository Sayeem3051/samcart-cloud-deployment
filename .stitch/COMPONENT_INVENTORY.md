# SamCart Component Inventory

This document defines the implementation-facing UI inventory for SamCart so the design system, generated screens, and future frontend build remain aligned.

## 1. Global Shell Components

### 1.1 Navbar
**Purpose:** Primary site navigation and persistent shopping actions.

**Variants:**
- Default desktop navbar
- Compressed sticky navbar
- Mobile sheet navigation
- Mega menu expanded state

**Includes:**
- Brand mark
- Primary nav links
- Search trigger or inline search
- Wishlist icon
- Cart icon
- Account access
- Mega menu panels for Shop and Categories

**Behavior:**
- Sticky on scroll
- Condenses with subtle visual compression
- Keyboard navigable
- Mobile opens full-height sheet or drawer

### 1.2 Footer
**Purpose:** Secondary navigation, trust, and support.

**Includes:**
- Shop links
- Help links
- Contact block
- Policy links
- Newsletter slot
- Social links
- Copyright and legal

## 2. Commerce Discovery Components

### 2.1 Hero Banner
**Purpose:** Flagship merchandising and brand storytelling.

**Variants:**
- Editorial split hero
- Seasonal campaign hero
- Collection launch hero

**Includes:**
- Headline
- Supporting copy
- Primary CTA
- Optional secondary label or collection tag
- Large product or editorial imagery

### 2.2 Mega Menu
**Purpose:** Rich category and collection navigation.

**Includes:**
- Category groups
- Featured collections
- Promotional tile
- Featured image or campaign slot

### 2.3 Product Card
**Purpose:** Reusable catalog and recommendation tile.

**Variants:**
- Standard grid card
- Compact card
- Carousel card
- Wishlist card

**Includes:**
- Product image
- Product title
- Price
- Optional original price
- Rating
- Variant cue
- Wishlist action
- Quick add or quick view action
- Stock state if relevant

### 2.4 Product Carousel
**Purpose:** Surface curated sets of products.

**Variants:**
- New arrivals
- Best sellers
- Related products
- Frequently bought together

**Behavior:**
- Pointer, keyboard, and touch support
- Partial next-card preview when useful
- Lazy loading for performance

### 2.5 Category Card
**Purpose:** Visual navigation into category pages.

**Includes:**
- Category image
- Label
- Short descriptor
- CTA affordance

### 2.6 Search Experience
**Purpose:** Support fast product discovery.

**Variants:**
- Search trigger in navbar
- Search overlay or modal
- Search bar on shop page
- No-results state

**Includes:**
- Query input
- Recent or suggested terms
- Category shortcuts
- Result grouping if needed

## 3. Product Detail Components

### 3.1 Product Gallery
**Purpose:** Showcase product imagery with confidence.

**Variants:**
- Horizontal gallery
- Vertical thumbnail rail
- Fullscreen zoom modal

**Includes:**
- Main image
- Thumbnail navigation
- Zoom interaction
- Optional media indicators

### 3.2 Purchase Panel
**Purpose:** Central conversion module on the product page.

**Includes:**
- Product name
- Pricing block
- Variant selectors
- Quantity selector
- Add-to-cart button
- Wishlist action
- Share action
- Trust cues
- Delivery estimate

### 3.3 Product Specifications
**Purpose:** Present technical information cleanly.

**Variants:**
- Table layout
- Definition-list layout
- Accordion for smaller screens

### 3.4 Reviews Module
**Purpose:** Provide trust and post-purchase proof.

**Includes:**
- Rating summary
- Breakdown bars
- Review cards
- Sorting or filtering if needed
- Write-review CTA placeholder

### 3.5 FAQ Accordion
**Purpose:** Reassurance and support before purchase.

## 4. Cart and Checkout Components

### 4.1 Cart Drawer
**Purpose:** Fast mini-cart review from any page.

**Includes:**
- Added items summary
- Quantity controls
- Remove action
- Subtotal
- Primary checkout CTA

### 4.2 Cart Item Row
**Purpose:** Reusable row for cart page and mini cart.

**Includes:**
- Thumbnail
- Title
- Variant
- Quantity controls
- Remove action
- Price
- Subtotal

### 4.3 Order Summary Panel
**Purpose:** Persistent commercial summary during cart and checkout.

**Includes:**
- Item total
- Discounts
- Shipping line
- Tax line
- Grand total
- Promo code input if contextually appropriate

### 4.4 Checkout Stepper
**Purpose:** Progress indication through multi-step checkout.

**Steps:**
- Shipping
- Delivery
- Payment
- Review
- Confirmation

### 4.5 Checkout Forms
**Purpose:** Structured capture of shipping, billing, and payment details.

**Patterns:**
- Labels above fields
- Inline validation
- Optional address autocomplete slot for future implementation
- Payment UI only for design stage

## 5. Account and Post-Purchase Components

### 5.1 Account Navigation
**Purpose:** Organize account subsections.

**Variants:**
- Sidebar navigation
- Tabbed mobile navigation

### 5.2 Order History Table or Cards
**Purpose:** Summarize past purchases.

**Includes:**
- Order reference
- Date
- Status
- Total
- View details action

### 5.3 Address Card
**Purpose:** Saved address management.

### 5.4 Wishlist Grid
**Purpose:** Saved product management and move-to-cart flow.

### 5.5 Order Timeline
**Purpose:** Shipment visibility and delivery progress.

**Includes:**
- Milestones
- Current status highlight
- Delivery estimate
- Support links

## 6. Authentication Components

### 6.1 Auth Form Panel
**Purpose:** Unified shell for login, register, password recovery, and email verification.

**Includes:**
- Title
- Supporting copy
- Form area
- Secondary links
- Terms/privacy links

### 6.2 Verification State Block
**Purpose:** Email verification and confirmation feedback.

## 7. Feedback and Utility Components

### 7.1 Toast Notification
**Purpose:** Lightweight status and feedback.

**Variants:**
- Success
- Error
- Info
- Added to cart

### 7.2 Skeleton Loader
**Purpose:** Layout-matched loading placeholder.

**Variants:**
- Product grid skeleton
- PDP skeleton
- Cart skeleton
- Table skeleton
- Analytics card skeleton

### 7.3 Empty State
**Purpose:** Maintain product quality in sparse or failed states.

**Variants:**
- Empty cart
- Empty wishlist
- No search results
- No orders
- 404
- Maintenance

### 7.4 Breadcrumbs
**Purpose:** Maintain location awareness.

### 7.5 Pagination
**Purpose:** Catalog and data navigation.

### 7.6 Modal Dialog
**Purpose:** Focused confirmation or secondary task flow.

## 8. Admin Components

### 8.1 Admin Sidebar
**Purpose:** Primary navigation across admin modules.

### 8.2 Admin Top Bar
**Purpose:** Search, notification, profile, and quick actions.

### 8.3 Analytics Card
**Purpose:** Refined summary of operational data.

**Includes:**
- Label
- Value
- Trend indicator
- Context note

### 8.4 Responsive Data Table
**Purpose:** Productized tabular management interface.

**Features:**
- Search
- Filter controls
- Sort states
- Bulk select
- Row actions
- Empty state
- Pagination

### 8.5 Chart Panel
**Purpose:** Visual reporting and trend analysis.

**Variants:**
- Line chart
- Bar chart
- Area chart
- Donut or composition chart if needed

### 8.6 Filter Bar
**Purpose:** Fast narrowing of operational data.

### 8.7 Side Detail Panel
**Purpose:** Inspect and edit selected entity without losing context.

### 8.8 Status Badge
**Purpose:** Consistent inventory, order, review, and account state labeling.

## 9. Shared Interaction Rules
- All interactive targets should meet mobile touch size standards where applicable.
- Hover states should use transform, opacity, border, or shadow refinement rather than glow.
- Focus states should be strong, visible, and keyboard accessible.
- Loading states should mirror final structure instead of using generic spinners.
- Confirmation and destructive actions should be explicit.

## 10. Future Build Recommendations
When implementing SamCart, build components in this order:
1. Layout shell components
2. Product card and catalog primitives
3. Product detail modules
4. Cart and checkout primitives
5. Auth and account patterns
6. Admin table and analytics primitives
7. Empty states and feedback system
