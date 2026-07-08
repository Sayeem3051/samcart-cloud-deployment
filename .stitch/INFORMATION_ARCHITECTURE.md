# SamCart Information Architecture

This document defines the structural navigation model for SamCart across storefront, customer account, and admin surfaces.

## 1. Storefront Architecture

```mermaid
flowchart TD
    Home --> Shop
    Home --> Categories
    Home --> NewArrivals
    Home --> BestSellers
    Home --> ProductDetails
    Shop --> CategoryPage
    Shop --> ProductDetails
    CategoryPage --> ProductDetails
    ProductDetails --> Cart
    ProductDetails --> Wishlist
    Cart --> Checkout
    Checkout --> OrderConfirmation
    Home --> Login
    Login --> Register
    Login --> ForgotPassword
    Register --> EmailVerification
    Home --> Account
    Account --> OrderTracking
    Account --> Wishlist
```

## 2. Primary Customer Navigation
- Home
- Shop
- Categories
- New Arrivals
- Best Sellers
- Wishlist
- Cart
- Account

## 3. Storefront Page Model

### 3.1 Top-Level Pages
- Home
- Shop
- Category Page
- Product Details
- Cart
- Checkout
- Wishlist
- User Account
- Order Tracking

### 3.2 Authentication Pages
- Login
- Register
- Forgot Password
- Email Verification

### 3.3 Utility Pages
- 404 Page
- Empty Cart
- Empty Wishlist
- No Search Results
- Maintenance Page

## 4. Account Architecture

### Account Dashboard
Acts as the customer control center with links into:
- Profile
- Order History
- Saved Addresses
- Wishlist
- Settings
- Notifications

### Order Tracking
Should be reachable from:
- Account dashboard
- Order history item detail
- Order confirmation state

## 5. Admin Architecture

```mermaid
flowchart TD
    AdminDashboard --> ProductManagement
    AdminDashboard --> CategoryManagement
    AdminDashboard --> InventoryManagement
    AdminDashboard --> OrderManagement
    AdminDashboard --> CustomerManagement
    AdminDashboard --> SalesAnalytics
    AdminDashboard --> DiscountCouponManagement
    AdminDashboard --> ReviewModeration
    AdminDashboard --> Reports
```

### Admin Primary Modules
- Dashboard Overview
- Product Management
- Category Management
- Inventory Management
- Order Management
- Customer Management
- Sales Analytics
- Discount & Coupon Management
- Review Moderation
- Reports

## 6. Critical User Flows

### 6.1 Discovery to Purchase
1. Land on Home
2. Browse Shop or Category
3. Open Product Details
4. Add to Cart
5. Review Cart
6. Complete Checkout
7. See Confirmation

### 6.2 Save for Later
1. Discover product
2. Add to Wishlist
3. Review Wishlist
4. Move item to Cart
5. Proceed to Checkout

### 6.3 Returning Customer
1. Login
2. Open Account
3. Review Order History
4. Open Order Tracking or reorder path

### 6.4 Admin Catalog Operations
1. Open Admin Dashboard
2. Navigate to Product Management
3. Edit or create products
4. Adjust categories or inventory
5. Review analytics impact

## 7. Search and Filtering Logic
- Search should be globally accessible from the main navbar.
- Filtering should be prominent on Shop and Category pages.
- No-results experiences should always offer recovery paths.
- Discovery should support both direct search and editorial browsing.

## 8. Content Hierarchy Priorities

### Customer-Facing Priority Order
1. Product imagery
2. Product title and value proposition
3. Price and purchase actions
4. Supporting trust cues
5. Reviews and related discovery

### Admin Priority Order
1. Operational state
2. Search and filters
3. Table or data view
4. Actions and edit pathways
5. Secondary detail context

## 9. Responsive Considerations
- Desktop-first architecture with strong navigation persistence
- Mobile collapses to simpler stacked flows
- Account and admin areas should preserve orientation when navigation compresses
- Product discovery and checkout flows must remain low-friction on smaller screens

## 10. Future Implementation Notes
- Keep storefront and admin as clearly separated shells
- Reuse tokens, spacing, badge styles, feedback patterns, and table logic across the system
- Maintain one visual identity while allowing admin to be denser and more operational
