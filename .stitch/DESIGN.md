# Design System: SamCart

## 1. Visual Theme & Atmosphere
SamCart should feel like a premium retail flagship translated into a fast digital commerce experience: restrained, elegant, editorial, and highly intentional. The atmosphere is bright and airy with large blocks of negative space, oversized product imagery, disciplined asymmetry, and confident dark accents anchored by a single deep green brand note. The interface should feel modern and technologically refined without drifting into cold futurism. Every screen should communicate trust, speed, and product quality.

Density sits at a balanced 5/10: spacious enough to feel luxurious, structured enough to support enterprise-scale commerce. Variance sits at 7/10: layouts should avoid repetitive, symmetrical SaaS templates in favor of offset editorial compositions, staggered content bands, split layouts, and horizontally varied product storytelling modules. Motion sits at 6/10: smooth, premium, and tactile with subtle choreography, not flashy spectacle.

The design language should combine the product reverence of Apple, the graphic restraint of Nothing, the editorial calm of Aesop, the polish of Stripe, and the precision of Linear, while remaining wholly original to SamCart.

## 2. Color Palette & Roles
- **Warm Canvas** (#FAFAF8) — Primary page background; soft off-white base for all customer-facing screens
- **Pure Surface** (#FFFFFF) — Cards, drawers, modals, elevated panels, checkout containers
- **Charcoal Ink** (#1E1E1E) — Primary headings, navigation text, high-emphasis UI, dark contrast surfaces
- **Slate Text** (#2F3A36) — Primary paragraph text and core interface copy
- **Muted Stone** (#6F776F) — Secondary text, metadata, helper copy, disabled labels
- **Whisper Line** (#E7E5DF) — Borders, dividers, table separators, input outlines
- **Forest Accent** (#1F4D3A) — Primary brand accent for CTAs, active states, focus rings, selected filters, links in emphasis contexts
- **Soft Gold** (#C8A96A) — Reserved accent for premium highlights, limited-time offer badges, subtle hover details, editorial markers
- **Success Emerald** (#1F7A52) — Success banners, inventory available states, completed order states
- **Error Crimson** (#B54141) — Inline validation, destructive actions, failed payment states
- **Glass Tint** (rgba(255,255,255,0.6)) — Optional overlay for restrained glassmorphism in sticky headers or floating utility panels only
- **Shadow Wash** (rgba(30,30,30,0.08)) — Diffused shadow tone for elevated surfaces

Color rules:
- Forest Accent is the single dominant functional accent.
- Soft Gold is decorative and sparing, never a competing CTA color.
- No neon, no electric gradients, no purple-blue startup glow.
- Never use pure black (#000000); always use Charcoal Ink or similarly softened dark tones.
- Keep the palette warm-neutral and consistent across every screen.

## 3. Typography Rules
- **Display:** Geist — Tight tracking, assertive but controlled scale, used for hero headlines, section titles, and premium promotional statements
- **Body:** Satoshi — Neutral, highly readable, slightly softer than the display face; used for paragraphs, labels, and interface copy
- **Mono:** JetBrains Mono — Used for order IDs, SKU references, timestamps, analytics values, inventory counts, and admin dense data

Typography principles:
- Headlines should feel architectural, not loud. Use weight, spacing, and composition over extreme size.
- Body copy should use relaxed leading and stay within a readable measure of about 60–65 characters where possible.
- Commerce pricing should use clear, calm hierarchy. Avoid gimmicky superscripts or oversized decimals.
- Admin dashboard data density may increase, but hierarchy must remain clean and scan-friendly.
- All dense numerical data in admin and order tracking views should use the mono face.

Banned typography choices:
- No Inter
- No generic serif fonts
- No decorative script fonts
- No excessive gradient text or outlined headline gimmicks

## 4. Component Stylings

### Navigation
- Sticky top navigation with calm compression on scroll
- Warm Canvas or restrained Glass Tint background depending on context
- Fine bottom divider or ultra-soft shadow for separation
- Desktop navigation supports a premium mega menu for Shop and Categories
- Mobile navigation uses a full-height sheet with large tap targets and concise hierarchy

### Buttons
- Primary buttons use Forest Accent fill with white text
- Secondary buttons use Charcoal Ink or outline styles depending on context
- Tertiary buttons are text-first with subtle underline or icon treatment
- Corner radius should sit between 14px and 16px
- Active state uses a slight downward translate and pressure feel; hover uses mild lift and shadow refinement
- Ripple effects should be extremely subtle and clipped to the button shape
- No outer glows, no oversized shadows

### Cards
- Product cards are image-led with strong crop discipline, rounded 16px corners, quiet shadows, and restrained metadata
- Editorial cards should feel more like modular story panels than generic commerce tiles
- Review cards use soft surfaces, clear quotation hierarchy, and optional avatar/media anchors
- Feature cards should be used sparingly; avoid repetitive three-across equal-width layouts

### Product Modules
- Product grids must prioritize photography, title, price, variant cues, and fast actions without clutter
- Wishlist and quick-add affordances should appear with elegant hover/focus treatment
- Product carousels should feel premium and deliberate, with visible partial-next previews where useful
- Product gallery on PDP should support zoom and thumbnail or vertical rail navigation

### Forms
- Labels always sit above inputs
- Inputs use Pure Surface fills, Whisper Line borders, 14px to 16px radius, and clear Forest Accent focus states
- Helper text and validation text appear below the field
- Checkout inputs should feel calm, spacious, and conversion-oriented
- No floating labels

### Drawers, Modals, and Toasts
- Cart drawer uses premium spacing, quiet separators, and a firm order summary area
- Modals should use softened backdrops and clean exit paths
- Toasts should be compact, elegant, and informative rather than playful

### Tables, Analytics, and Admin UI
- Admin tables should feel clean and operational, with generous row spacing and strong scan lines
- Analytics cards must avoid tutorial-dashboard clichés; they should feel precise, restrained, and productized
- Charts should use the core palette sparingly with clear legends and strong contrast

### Loaders and Empty States
- Use skeleton loaders that mirror final layout geometry
- Empty states should include composed visual balance, clear next actions, and thoughtful copy
- No generic circular spinners as the primary loading pattern

## 5. Layout Principles
- Use a contained desktop layout system with a maximum content width around 1400px, centered with generous side padding
- Hero sections should avoid dead-center symmetry; favor split-screen layouts, offset copy blocks, editorial image anchoring, and controlled whitespace
- Use CSS Grid for major page architecture and asymmetrical storytelling sections
- Avoid the generic three-equal-card feature row; instead use zig-zag compositions, mixed-width editorial grids, product rails, or offset two-column systems
- Large product imagery should lead the page, supported by disciplined text rhythm
- Use breadcrumbs, section headers, and spacing to preserve orientation in dense commerce flows
- Use `min-h-[100dvh]` semantics for full-height sections rather than `h-screen`
- On mobile below 768px, all multi-column layouts collapse to a single column without horizontal overflow

Spacing system:
- Section spacing should feel premium and breathable, scaling with `clamp()`
- Component internals should favor consistent 8px-based rhythm with visibly larger macro-spacing
- Dense admin screens may tighten spacing, but not below accessible comfort thresholds

## 6. Motion & Interaction
- Motion should feel smooth, premium, and intentional using spring-based easing with a default feel around stiffness 100 and damping 20
- Page transitions should be subtle fades, slides, or shared-axis movement that never blocks shopping speed
- Hover states on cards and buttons should use transform and shadow refinement only
- Product image zoom should be smooth and precise, not dramatic
- Sticky Add-to-Cart on product pages should appear confidently without covering essential content
- Navigation, filter drawers, and checkout steppers should animate with clear directional logic
- Lazy-loaded images should fade in cleanly with stable aspect-ratio placeholders
- Skeletons should shimmer softly, matching the exact final component footprint
- Animate only transform and opacity for performance

## 7. Screen-Specific Guidance

### Customer-Facing Storefront
- The Home page should feel like a brand manifesto plus conversion engine: premium hero, curated collections, seasonal merchandising, editorial storytelling, customer trust, and polished footer depth
- Shop and Category pages should balance discovery and speed, with smart filters, visible sorting, and elegant product density
- Product Detail pages should make photography, materiality, and purchase confidence central
- Cart and Checkout should reduce friction and increase trust with calm hierarchy and obvious progress cues
- Account, Wishlist, and Order Tracking should feel premium and service-oriented rather than purely utilitarian

### Authentication
- Authentication screens should be minimal, elegant, and trust-forward with one strong focal panel and optional brand imagery or editorial side panel on desktop

### Admin Dashboard
- The admin area should remain visually connected to the brand but operate with a denser, more professional control-plane feel
- Use a left sidebar, strong content framing, refined analytics cards, responsive data tables, and mono-aligned operational data
- Avoid marketing-style flourish in admin screens; retain polish but prioritize clarity and control

## 8. Accessibility & Usability
- WCAG-conscious contrast across all text and controls
- Clear visible focus states using Forest Accent
- Minimum 44px touch targets for all interactive controls on mobile
- Form errors must be explicit, inline, and paired with helpful recovery guidance
- Filters, sorting, drawers, and steppers should be keyboard navigable
- Avoid motion that causes distraction; honor reduced-motion preferences where implemented

## 9. Content Direction
- Copy should feel concise, premium, and credible
- Avoid exaggerated hype language or generic startup clichés
- Promotional sections should feel editorial and brand-led, not discount-bazaar driven
- Use believable, non-generic product naming conventions
- If real metrics or counts are unavailable, use structured placeholders rather than fabricated numbers

## 10. Anti-Patterns (Banned)
- No emojis
- No Inter
- No generic serif fonts
- No pure black (#000000)
- No neon accents or outer-glow shadows
- No purple-blue AI gradients
- No overlapping elements
- No centered generic hero layouts for major landing screens
- No three-equal-card feature rows
- No fake system stats or invented metrics
- No placeholder brands like Acme or generic names like John Doe
- No AI marketing clichés such as "Elevate", "Unleash", or "Next-Gen"
- No oversized glassmorphism panels; use glass only as a restrained supporting treatment
- No cluttered filter bars or cramped checkout forms
- No circular spinner as the only loading state
- No clone-like resemblance to Amazon, Flipkart, Shopify, or tutorial storefronts
