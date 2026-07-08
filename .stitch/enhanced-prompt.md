# SamCart — Enhanced Stitch Prompt Plan

Generate a premium, enterprise-grade e-commerce product ecosystem for **SamCart**, an original flagship commerce brand. The experience should feel modern, minimal, elegant, and highly polished, with a strong editorial retail sensibility and fast conversion-focused UX. The site must feel unique and production-ready, suitable for a startup-quality brand that can later connect to a scalable cloud backend, but the UI itself must remain customer-facing and brand-led.

Important prompt rule for Stitch generation: rely on the project design system for all colors, fonts, roundness, and theme tokens. Focus prompts on structure, layout, hierarchy, interaction, and content only.

## Global Generation Intent
- Platform: Web
- Device Priority: Desktop-first, fully mobile-friendly
- UX Goal: fast product discovery, premium browsing, low-friction checkout, trustworthy account experience, clean admin operations
- Design Character: editorial commerce, large product photography, intentional whitespace, smooth micro-interactions, strong hierarchy, premium merchandising

## Screen Generation Plan

### 1. Home
Create a premium e-commerce homepage for SamCart that combines brand storytelling with high-conversion merchandising.

**PLATFORM:** Web, Desktop-first

**PAGE STRUCTURE:**
1. **Sticky Header:** Brand mark, primary navigation, search trigger, wishlist, cart, account, and premium mega menu access
2. **Hero Section:** Asymmetric editorial hero with strong headline, supporting copy, primary CTA "Shop the Collection", and large premium product imagery
3. **Featured Collections:** Curated collection modules with mixed-size editorial cards
4. **New Arrivals Rail:** Product carousel with quick actions and strong product imagery
5. **Trending and Best Sellers:** Distinct product discovery sections with concise merchandising cues
6. **Featured Categories:** Editorial category navigation with image-led blocks
7. **Brand Story Block:** Split layout explaining SamCart’s product philosophy and premium positioning
8. **Seasonal or Limited-Time Offer Banner:** High-emphasis promotional section with clear CTA
9. **Customer Testimonials:** Premium review cards with strong quote hierarchy
10. **Newsletter Signup:** Refined subscription panel with concise value proposition
11. **Footer:** Rich footer with shopping links, help links, contact information, social links, and trust signals

### 2. Shop
Create a premium product discovery page optimized for browsing a large catalog.

**PLATFORM:** Web, Desktop-first

**PAGE STRUCTURE:**
1. **Header:** Persistent store navigation and search
2. **Search and Controls Bar:** Smart search input, active filter summary, sorting control, result count
3. **Sidebar Filters:** Category, brand, price range, rating, availability, and clear-all action
4. **Product Grid:** High-quality product cards with image, title, price, rating, variant cues, wishlist, and quick add interactions
5. **Pagination:** Clean pagination with clear current-state indication
6. **Optional Empty / No Results Slot:** Graceful fallback layout when filters narrow results too far

### 3. Category Page
Create a category landing page that helps users understand and browse a focused product group.

**PLATFORM:** Web, Desktop-first

**PAGE STRUCTURE:**
1. **Breadcrumbs:** Hierarchical path back to home and shop
2. **Category Hero:** Category title, concise descriptor, supporting image or editorial backdrop
3. **Filter and Sort Controls:** Dynamic filtering tools with clear active state visibility
4. **Product Listing:** Responsive product grid or mixed merchandising layout
5. **Related Categories:** Cross-navigation to adjacent categories

### 4. Product Details
Create a premium product detail page that maximizes product confidence and conversion.

**PLATFORM:** Web, Desktop-first

**PAGE STRUCTURE:**
1. **Breadcrumbs:** Context path to product
2. **Primary Product Section:** Large image gallery with zoom, thumbnail navigation, product title, price, options, trust cues, and sticky add-to-cart behavior
3. **Product Description:** Clear storytelling plus key benefits
4. **Specifications:** Structured technical details in a scan-friendly layout
5. **Frequently Bought Together:** Complementary product module with bundled add actions
6. **Customer Reviews:** Review summary, rating breakdown, and detailed testimonials
7. **Related Products:** Curated recommendation rail
8. **FAQ:** Product-specific answers and reassurance content

### 5. Shopping Cart
Create a premium shopping cart page focused on clarity, confidence, and momentum toward checkout.

**PLATFORM:** Web, Desktop-first

**PAGE STRUCTURE:**
1. **Cart Header:** Clear title and item count
2. **Cart Items List:** Product rows with image, title, variant, quantity control, remove action, price, and subtotal
3. **Promo Code Area:** Input and apply action
4. **Delivery Estimate:** Shipping expectations and reassurance messaging
5. **Order Summary:** Cost breakdown and primary checkout CTA
6. **Cross-Sell Module:** Optional complementary products or recently viewed items

### 6. Checkout
Create a multi-step checkout flow that feels calm, premium, and conversion-oriented.

**PLATFORM:** Web, Desktop-first

**PAGE STRUCTURE:**
1. **Checkout Stepper:** Shipping, delivery, payment, review
2. **Shipping Information:** Contact and address form with clear hierarchy
3. **Delivery Options:** Selectable shipping methods with timing and cost labels
4. **Payment Method:** Clean payment UI block for card and alternate methods, UI only
5. **Billing Details:** Billing address and invoice controls
6. **Order Summary:** Persistent summary of items and totals
7. **Confirmation State:** Elegant success screen with order reference, next steps, and continue shopping CTA

### 7. User Account
Create a premium account area for post-purchase management and personalization.

**PLATFORM:** Web, Desktop-first

**PAGE STRUCTURE:**
1. **Account Navigation:** Sidebar or tabbed navigation for dashboard, profile, orders, addresses, wishlist, settings, notifications
2. **Dashboard Overview:** Welcome area, recent order summary, quick actions, saved items preview
3. **Order History:** Order cards or table with status, date, total, and detail action
4. **Saved Addresses:** Address management blocks
5. **Wishlist Preview:** Saved product section
6. **Settings and Notifications:** Preference controls in clean form layouts

### 8. Wishlist
Create a premium wishlist page that keeps saved products actionable.

**PLATFORM:** Web, Desktop-first

**PAGE STRUCTURE:**
1. **Header:** Wishlist title and saved count
2. **Saved Products Grid:** Image-led product cards with stock state, move to cart, and remove actions
3. **Recommendation Rail:** Suggested products based on saved items

### 9. Order Tracking
Create an order tracking page that feels trustworthy, precise, and easy to scan.

**PLATFORM:** Web, Desktop-first

**PAGE STRUCTURE:**
1. **Order Summary:** Order reference, date, total, shipping destination
2. **Shipment Status:** Prominent current status module
3. **Delivery Timeline:** Step-by-step shipment progress indicator
4. **Items in Shipment:** Product recap with quantities
5. **Support Area:** Help actions and delivery FAQ

### 10. Authentication
Create a family of authentication screens with premium minimal structure and strong trust cues.

**PLATFORM:** Web, Desktop-first

**SCREENS:**
- Login
- Register
- Forgot Password
- Email Verification

**SHARED STRUCTURE:**
1. **Branding Area:** Brand mark and concise reassurance copy
2. **Primary Form Panel:** Clear headline, labeled inputs, submission CTA, alternate auth links
3. **Secondary Support:** Terms, privacy, and account recovery links

### 11. Admin Dashboard
Create a polished internal admin dashboard for SamCart operations. It should feel precise, modern, and enterprise-ready, while remaining visually aligned with the SamCart brand.

**PLATFORM:** Web, Desktop-first

**SCREENS:**
- Dashboard Overview
- Product Management
- Category Management
- Inventory Management
- Order Management
- Customer Management
- Sales Analytics
- Discount and Coupon Management
- Review Moderation
- Reports

**SHARED STRUCTURE:**
1. **Left Sidebar Navigation:** Clear grouped navigation for operational modules
2. **Top Utility Bar:** Search, notifications, admin profile, optional quick actions
3. **Primary Content Area:** Modular analytics, tables, filters, and management panels depending on screen purpose
4. **Data Surfaces:** Responsive tables, side panels, action menus, and structured forms
5. **Analytics Visuals:** Clean charts and summary modules for overview and reports screens

### 12. Utility Pages
Create polished utility states that preserve brand quality even in edge cases.

**PLATFORM:** Web, Desktop-first

**SCREENS:**
- 404 Page
- Empty Cart
- Empty Wishlist
- No Search Results
- Maintenance Page

**SHARED PRINCIPLES:**
1. **Clear State Communication:** Immediate understanding of what happened
2. **Recovery Actions:** Strong route back into the main shopping journey
3. **Premium Empty-State Composition:** Balanced visual hierarchy rather than plain placeholder text

## Recommended Generation Order
1. Home
2. Shop
3. Category Page
4. Product Details
5. Cart
6. Checkout
7. Authentication Set
8. User Account
9. Wishlist
10. Order Tracking
11. Utility Pages
12. Admin Dashboard
