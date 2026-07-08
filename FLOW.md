# FLOW.md: SamCart Technical Blueprint & Engineering Documentation

**Version**: 0.1.0  
**Last Updated**: December 2024  
**Purpose**: Complete technical blueprint for the SamCart e-commerce platform

---

## 1. Project Summary

### What is SamCart?
SamCart is a premium modern e-commerce platform designed for flagship commerce experiences. It combines editorial design aesthetics with high-performance technical architecture to deliver a sophisticated online retail experience for premium brands.

### Business Purpose
- Create a flagship-quality e-commerce experience that rivals the best consumer brands
- Provide a scalable platform for premium product merchandising
- Support both consumer-facing commerce and comprehensive admin operations
- Serve as a modern alternative to generic e-commerce solutions

### Project Goals
- **Design Excellence**: Premium visual design that feels luxurious and trustworthy
- **Performance**: Fast, responsive experience across all device types
- **Scalability**: Architecture ready for high-traffic production deployment
- **Security**: Production-grade authentication and data protection
- **Maintainability**: Clean, well-structured codebase with clear separation of concerns

### Current Completion Status
**Overall Progress**: ~45% complete
- ✅ **Frontend Foundation**: Complete (100%)
- ✅ **Authentication System**: Production-ready (95%)  
- ✅ **User Interface**: Nearly complete (85%)
- ⚠️ **E-commerce Backend**: Partial (25%)
- ❌ **Payment Integration**: Not started (0%)
- ❌ **Admin CRUD Operations**: Shell only (15%)
- ❌ **Email Services**: Not configured (0%)

### Current Version
- Frontend: v0.1.0
- Backend: v0.1.0
- Database Schema: v1 (authentication complete, e-commerce pending)

### Technology Stack Overview
- **Frontend**: Next.js 15 + React 19 + TypeScript
- **Backend**: Python Flask + SQLAlchemy + JWT
- **Database**: MySQL (local) → Amazon RDS (production)
- **Styling**: Tailwind CSS + Custom Design System
- **Animation**: Framer Motion
- **Deployment Target**: AWS (EC2, RDS, S3, ALB, etc.)

### Overall Architecture

```mermaid
graph TB
    subgraph "Frontend (Next.js)"
        A[React Components] 
        B[Authentication Context]
        C[Cart/Wishlist State]
        D[Theme System]
    end
    
    subgraph "Backend (Flask)"
        E[Auth API Endpoints]
        F[User Management]
        G[Session Management]
        H[Future: Product API]
    end
    
    subgraph "Database (MySQL)"
        I[Users & Auth Tables]
        J[Future: Products & Orders]
    end
    
    subgraph "Future AWS"
        K[EC2 - Backend]
        L[RDS - Database]
        M[S3 - Images]
        N[ALB - Load Balancer]
    end
    
    A --> E
    E --> I
    B --> F
    F --> I
    
    style A fill:#e1f5fe
    style E fill:#fff3e0  
    style I fill:#e8f5e8
    style K fill:#fce4ec
```

---

## 2. Folder Structure

### Complete Project Tree
```
samcart/
├── .env.example                      # Environment variables template
├── .gitignore                        # Git ignore patterns
├── .next/                            # Next.js build output (auto-generated)
├── .stitch/                          # Design system and documentation
│   ├── COMPONENT_INVENTORY.md        # Component catalog
│   ├── DESIGN.md                     # Design system specification
│   ├── designs/                      # Design assets (empty)
│   ├── enhanced-prompt.md            # AI prompt enhancements
│   ├── EXECUTION_GUIDE.md           # Implementation guide
│   ├── INFORMATION_ARCHITECTURE.md  # Site structure planning
│   ├── metadata.json                # Stitch configuration
│   ├── prompts/                     # Screen generation prompts
│   │   ├── 01-home.md               # Home page prompt
│   │   ├── 02-shop.md               # Shop page prompt
│   │   ├── 03-category-page.md      # Category page prompt
│   │   ├── 04-product-details.md    # Product detail prompt
│   │   ├── 05-cart.md               # Shopping cart prompt
│   │   ├── 06-checkout.md           # Checkout flow prompt
│   │   ├── 07-user-account.md       # User account prompt
│   │   ├── 08-wishlist.md           # Wishlist prompt
│   │   ├── 09-order-tracking.md     # Order tracking prompt
│   │   ├── admin/                   # Admin interface prompts
│   │   │   ├── 14-admin-dashboard-overview.md
│   │   │   ├── 15-admin-product-management.md
│   │   │   └── ... (10 more admin prompts)
│   │   ├── auth/                    # Authentication prompts
│   │   │   ├── 10-login.md
│   │   │   ├── 11-register.md
│   │   │   ├── 12-forgot-password.md
│   │   │   └── 13-email-verification.md
│   │   └── utility/                 # Utility page prompts
│   │       ├── 24-404-page.md
│   │       ├── 25-empty-cart.md
│   │       ├── 26-empty-wishlist.md
│   │       ├── 27-no-search-results.md
│   │       └── 28-maintenance-page.md
│   └── SCREEN_REGISTRY.md           # Screen inventory tracking
├── backend/                         # Python Flask API
│   ├── .env                        # Backend environment (gitignored)
│   ├── .env.example                # Backend env template
│   ├── .venv/                      # Python virtual environment
│   ├── app/                        # Flask application package
│   │   ├── config/                 # Configuration management
│   │   │   ├── settings.py         # App configuration classes
│   │   │   └── __pycache__/        # Python cache
│   │   ├── middleware/             # Request/response middleware
│   │   │   ├── auth.py            # Authentication middleware
│   │   │   └── __pycache__/       
│   │   ├── models/                # SQLAlchemy database models
│   │   │   ├── base.py            # Base model with timestamps
│   │   │   ├── user.py            # User model
│   │   │   ├── address.py         # User address model
│   │   │   ├── role.py            # User role model
│   │   │   ├── refresh_session.py # JWT session tracking
│   │   │   ├── password_reset_token.py # Password recovery
│   │   │   ├── email_verification_token.py # Email verification
│   │   │   ├── __init__.py        # Model registration
│   │   │   └── __pycache__/
│   │   ├── routes/                # API endpoint definitions
│   │   │   ├── auth.py            # Authentication endpoints
│   │   │   └── __pycache__/
│   │   ├── services/              # Business logic layer
│   │   │   ├── auth_service.py    # Authentication business logic
│   │   │   ├── address_service.py # Address management logic
│   │   │   └── __pycache__/
│   │   ├── utils/                 # Utility functions
│   │   │   ├── email.py           # Email sending utilities
│   │   │   ├── responses.py       # API response formatters
│   │   │   ├── security.py        # Security/crypto utilities
│   │   │   ├── validators.py      # Input validation
│   │   │   └── __pycache__/
│   │   ├── extensions.py          # Flask extension initialization
│   │   ├── __init__.py            # Flask app factory
│   │   └── __pycache__/
│   ├── app.py                     # Application entry point
│   ├── requirements.txt           # Python dependencies
│   └── __pycache__/
├── data/                          # Static data files
│   └── admin-products.json        # Sample product data for development
├── src/                           # Next.js application source
│   ├── app/                       # App Router pages and layouts
│   │   ├── account/               # User account management pages
│   │   │   ├── addresses/         # Address management
│   │   │   ├── orders/            # Order history
│   │   │   ├── profile/           # Profile editing
│   │   │   ├── settings/          # Account settings
│   │   │   ├── layout.tsx         # Account layout component
│   │   │   └── page.tsx          # Account dashboard
│   │   ├── admin/                 # Admin interface pages
│   │   │   ├── analytics/         # Sales analytics
│   │   │   ├── categories/        # Category management
│   │   │   ├── customers/         # Customer management
│   │   │   ├── inventory/         # Inventory control
│   │   │   ├── orders/            # Order management
│   │   │   ├── products/          # Product management
│   │   │   ├── reports/           # Reporting interface
│   │   │   ├── reviews/           # Review moderation
│   │   │   ├── layout.tsx         # Admin layout
│   │   │   └── page.tsx          # Admin dashboard
│   │   ├── api/                   # API routes (currently empty)
│   │   ├── cart/                  # Shopping cart page
│   │   ├── category/              # Category browsing pages
│   │   │   └── [slug]/           # Dynamic category pages
│   │   ├── checkout/              # Checkout process pages
│   │   ├── forgot-password/       # Password recovery
│   │   ├── login/                 # User login
│   │   ├── order-tracking/        # Order status tracking
│   │   ├── product/               # Product detail pages
│   │   │   └── [slug]/           # Dynamic product pages
│   │   ├── register/              # User registration
│   │   ├── shop/                  # Product catalog
│   │   ├── verify-email/          # Email verification
│   │   ├── wishlist/              # User wishlist
│   │   ├── globals.css            # Global styles and CSS variables
│   │   ├── layout.tsx             # Root layout with providers
│   │   └── page.tsx              # Homepage
│   ├── components/                # Reusable React components
│   │   ├── account/                # Account-specific components
│   │   ├── admin/                 # Admin interface components
│   │   ├── auth/                  # Authentication forms
│   │   ├── cart/                  # Shopping cart components
│   │   ├── checkout/              # Checkout flow components
│   │   ├── home/                  # Homepage sections
│   │   ├── layout/                # Layout components (header, footer)
│   │   ├── motion/                # Animation components
│   │   ├── orders/                # Order-related components
│   │   ├── product/               # Product display components
│   │   ├── shop/                  # Shop/catalog components
│   │   ├── ui/                    # Basic UI components
│   │   ├── ThemeProvider.tsx      # Theme context provider
│   │   └── ThemeToggle.tsx        # Dark/light mode toggle
│   └── lib/                       # Utility libraries and contexts
│       ├── admin/                 # Admin-specific utilities
│       ├── auth/                  # Authentication context and types
│       ├── catalog/               # Catalog utilities (future)
│       ├── checkout/              # Checkout utilities
│       ├── wishlist/              # Wishlist context and management
│       ├── cart-context.tsx       # Shopping cart state management
│       ├── data.ts                # Sample data for development
│       ├── orders.ts              # Order utilities
│       ├── products.ts            # Product data and types
│       └── site-url.ts            # URL utilities
├── eslint.config.mjs              # ESLint configuration
├── next-env.d.ts                  # Next.js TypeScript declarations
├── next.config.ts                 # Next.js configuration
├── package.json                   # Frontend dependencies and scripts
├── postcss.config.mjs             # PostCSS configuration
├── tailwind.config.ts             # Tailwind CSS configuration
├── tsconfig.json                  # TypeScript configuration
└── FLOW.md                        # This documentation file
```

### Key Folder Explanations

**`.stitch/`**: Contains comprehensive design system documentation and AI prompts for generating consistent UI screens. This is a sophisticated approach to maintaining design consistency across a large application. Every planned screen has a detailed prompt file.

**`backend/app/`**: Well-structured Flask application with clear separation of concerns:
- **config/**: Environment-based configuration management
- **models/**: SQLAlchemy ORM models with proper relationships
- **services/**: Business logic layer separated from routes
- **middleware/**: Authentication and request processing
- **utils/**: Reusable utility functions

**`src/app/`**: Next.js App Router structure with complete routing for all planned features, even those not yet fully implemented.

**`src/components/`**: Highly organized component library with feature-based grouping and reusable UI primitives.

**`src/lib/`**: Context providers, utilities, and business logic for the frontend application.

---

## 3. Tech Stack

### Complete Technology Inventory

| Category | Technology | Version | Purpose | Status |
|----------|------------|---------|---------|---------|
| **Frontend Framework** | Next.js | 15.3.4 | React framework with App Router | ✅ Implemented |
| **React** | React | 19.0.0 | UI library | ✅ Implemented |
| **TypeScript** | TypeScript | 5.7.2 | Type safety | ✅ Implemented |
| **Backend Framework** | Flask | 3.1.0 | Python web framework | ✅ Implemented |
| **Database ORM** | SQLAlchemy | 3.1.1 | Python ORM | ✅ Implemented |
| **Database** | MySQL | 8.0+ | Relational database | ✅ Local setup |
| **Authentication** | JWT + bcrypt | - | Secure auth flow | ✅ Production-ready |
| **Styling** | Tailwind CSS | 3.4.17 | Utility-first CSS | ✅ Implemented |
| **Animation** | Framer Motion | 11.15.0 | React animations | ✅ Implemented |
| **Theme System** | next-themes | 0.4.6 | Dark/light mode | ✅ Implemented |
| **Build Tools** | PostCSS | 8.4.49 | CSS processing | ✅ Implemented |
| **Code Quality** | ESLint | 9.17.0 | Code linting | ✅ Implemented |
| **Package Manager** | npm | - | Dependency management | ✅ Implemented |
| **Database Migration** | Flask-Migrate | 4.0.7 | Schema versioning | ✅ Implemented |
| **CORS** | Flask-CORS | 5.0.0 | Cross-origin requests | ✅ Implemented |
| **HTTP Client** | Fetch API | - | API communication | ✅ Implemented |
| **Image Handling** | Next.js Image | - | Optimized images | ✅ Implemented |
| **Environment Config** | python-dotenv | 1.0.1 | Env var management | ✅ Implemented |
| **Email Validation** | email-validator | 2.2.0 | Input validation | ✅ Implemented |
| **Cryptography** | cryptography | 45.0.5 | Security utilities | ✅ Implemented |

### Frontend Technology Details

**Next.js 15 with App Router**
- Server-side rendering (SSR) and static site generation (SSG) ready
- File-based routing with layout compositions
- Built-in optimization for images, fonts, and scripts
- TypeScript integration with strict type checking

**React 19**
- Latest React features including concurrent rendering
- Hooks-based state management with Context API
- Server components ready (though not yet utilized)

**Tailwind CSS + Custom Design System**
- Utility-first CSS framework
- Custom design tokens via CSS variables
- Responsive design with mobile-first approach
- Dark/light theme support built-in

**Framer Motion**
- Physics-based animations with spring configurations
- Gesture support and scroll-triggered animations
- Page transitions and micro-interactions

### Backend Technology Details

**Flask + SQLAlchemy Architecture**
- RESTful API design with clear endpoint structure
- ORM-based database interactions
- Environment-based configuration management
- Production-ready error handling and logging

**Authentication Stack**
- JWT access tokens (15-minute lifetime)
- JWT refresh tokens (30-day lifetime, stored in HttpOnly cookies)
- bcrypt password hashing with proper salt rounds
- Session management with token rotation
- Email verification and password reset workflows

**Database Design**
- MySQL with proper indexing and relationships
- Migration support for schema versioning
- Prepared for horizontal scaling with proper foreign key design

### Build & Development Tools

**TypeScript Configuration**
- Strict type checking enabled
- Path aliases configured for clean imports
- Next.js integration with automatic type detection

**ESLint + Next.js Rules**
- Code quality enforcement
- Next.js-specific optimizations and warnings
- Consistent code formatting standards

---

## 4. Application Architecture

### High-Level Architecture Overview

```mermaid
graph TB
    subgraph "Client Layer"
        A[Browser/Mobile App]
        B[Next.js Frontend]
        C[React Components]
        D[Context Providers]
    end
    
    subgraph "API Layer"
        E[Flask API Server]
        F[Authentication Middleware]
        G[Route Handlers]
        H[Service Layer]
    end
    
    subgraph "Data Layer"
        I[SQLAlchemy ORM]
        J[MySQL Database]
        K[Future: Redis Cache]
    end
    
    subgraph "Future AWS Infrastructure"
        L[Application Load Balancer]
        M[EC2 Auto Scaling Group]
        N[RDS MySQL Cluster]
        O[S3 Bucket - Images]
        P[CloudWatch - Monitoring]
    end
    
    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
    
    L --> M
    M --> E
    E --> N
    E --> O
    
    style A fill:#e3f2fd
    style E fill:#fff8e1
    style J fill:#e8f5e8
    style L fill:#fce4ec
```

### Frontend Architecture Pattern

**Provider Pattern with Context Composition**
```typescript
// Root layout composition
<ThemeProvider>
  <MotionProvider>
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          {children}
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  </MotionProvider>
</ThemeProvider>
```

**State Management Strategy**
- **Global State**: React Context for auth, cart, wishlist, theme
- **Server State**: Direct API calls with fetch (no additional state library)
- **Form State**: React useState for form management
- **Persistence**: localStorage for wishlist, HttpOnly cookies for auth tokens

### Backend Architecture Pattern

**Service Layer Architecture**
```
Routes (HTTP) → Services (Business Logic) → Models (Data Access) → Database
```

**Key Architectural Decisions**
- **No direct database access from routes** - all data operations go through services
- **Centralized authentication middleware** for protected endpoints
- **Standardized response format** for consistent API contracts
- **Environment-based configuration** for deployment flexibility
### Security Architecture

**Authentication Flow**
```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant A as Flask API
    participant D as Database
    
    U->>F: Login credentials
    F->>A: POST /api/auth/login
    A->>D: Verify user & password hash
    D-->>A: User data
    A-->>F: Access token + Refresh cookie
    F->>F: Store access token in memory
    
    Note over F,A: Subsequent requests
    F->>A: API request + Bearer token
    A->>A: Validate access token
    A-->>F: Protected resource
    
    Note over F,A: Token refresh flow
    F->>A: 401 Unauthorized
    F->>A: POST /api/auth/refresh (with cookie)
    A->>D: Validate & rotate refresh session
    A-->>F: New access token + New refresh cookie
    F->>A: Retry original request
```

**Security Layers**
1. **Transport Security**: HTTPS in production
2. **Authentication**: JWT with secure token handling
3. **Authorization**: Role-based access control (USER/ADMIN)
4. **Password Security**: bcrypt with proper salt rounds
5. **Session Security**: HttpOnly cookies with SameSite protection
6. **Input Validation**: Server-side validation for all inputs
7. **Database Security**: ORM prevents SQL injection
8. **CORS Protection**: Configured for specific origins

---

## 5. Complete Route Documentation

### Frontend Routes (Next.js App Router)

| Route | Purpose | Authentication | Role | Layout | Components | Data Source | Status |
|-------|---------|---------------|------|---------|------------|-------------|---------|
| `/` | Homepage | None | Any | Default | HeroSection, CollectionsSection | Static | ✅ Complete |
| `/shop` | Product catalog | None | Any | Default | ProductGrid, Filters | products.ts | ✅ Complete |
| `/category/[slug]` | Category browsing | None | Any | Default | CategoryHeader, ProductGrid | products.ts | ✅ Complete |
| `/product/[slug]` | Product details | None | Any | Default | ProductGallery, ProductInfo | products.ts | ✅ Complete |
| `/cart` | Shopping cart | None | Any | Default | CartItemRow, OrderSummary | CartContext | ✅ Complete |
| `/wishlist` | Saved products | Required | USER+ | Default | WishlistGrid | WishlistContext | ✅ Complete |
| `/checkout` | Purchase flow | Required | USER+ | Default | CheckoutSteps, PaymentForm | CartContext | 🟡 UI only |
| `/login` | User login | None | Any | Auth | LoginForm | AuthContext | ✅ Complete |
| `/register` | User signup | None | Any | Auth | RegisterForm | AuthContext | ✅ Complete |
| `/forgot-password` | Password recovery | None | Any | Auth | ForgotPasswordForm | AuthContext | ✅ Complete |
| `/verify-email` | Email verification | Required | USER+ | Auth | VerificationStatus | AuthContext | ✅ Complete |
| `/account` | Account dashboard | Required | USER+ | Account | AccountOverview | AuthContext | ✅ Complete |
| `/account/profile` | Profile management | Required | USER+ | Account | ProfileForm | AuthContext | ✅ Complete |
| `/account/addresses` | Address management | Required | USER+ | Account | AddressForm, AddressList | AuthContext | ✅ Complete |
| `/account/orders` | Order history | Required | USER+ | Account | OrderList | Future API | 🟡 UI shell |
| `/account/orders/[id]` | Order details | Required | USER+ | Account | OrderDetail | Future API | 🟡 UI shell |
| `/account/settings` | Account settings | Required | USER+ | Account | SettingsForm | AuthContext | ✅ Complete |
| `/order-tracking` | Order status | None | Any | Default | TrackingForm, OrderStatus | Future API | 🟡 UI shell |
| `/admin` | Admin dashboard | Required | ADMIN | Admin | DashboardMetrics | Mock data | 🟡 Shell only |
| `/admin/products` | Product management | Required | ADMIN | Admin | ProductTable, ProductForm | Future API | 🟡 UI shell |
| `/admin/categories` | Category management | Required | ADMIN | Admin | CategoryTable | Future API | 🟡 UI shell |
| `/admin/inventory` | Stock management | Required | ADMIN | Admin | InventoryTable | Future API | 🟡 UI shell |
| `/admin/orders` | Order management | Required | ADMIN | Admin | OrderManagement | Future API | 🟡 UI shell |
| `/admin/customers` | Customer management | Required | ADMIN | Admin | CustomerTable | Future API | 🟡 UI shell |
| `/admin/analytics` | Sales analytics | Required | ADMIN | Admin | AnalyticsDashboard | Future API | 🟡 UI shell |
| `/admin/reviews` | Review moderation | Required | ADMIN | Admin | ReviewModeration | Future API | 🟡 UI shell |
| `/admin/reports` | Reporting | Required | ADMIN | Admin | ReportsInterface | Future API | 🟡 UI shell |

### Backend API Routes (Flask)

| Method | URL | Purpose | Authentication | Input | Output | Status |
|--------|-----|---------|---------------|--------|--------|---------|
| **Authentication Routes** |
| POST | `/api/auth/register` | User registration | None | first_name, last_name, email, password | User + tokens | ✅ Complete |
| POST | `/api/auth/login` | User login | None | email, password | User + tokens | ✅ Complete |
| POST | `/api/auth/logout` | User logout | Required | None | Success message | ✅ Complete |
| POST | `/api/auth/refresh` | Token refresh | Cookie | None | New access token | ✅ Complete |
| GET | `/api/auth/me` | Current user | Required | None | User data | ✅ Complete |
| GET | `/api/auth/check` | Auth status | Required | None | Auth state | ✅ Complete |
| PUT | `/api/auth/profile` | Update profile | Required | Profile fields | Updated user | ✅ Complete |
| PUT | `/api/auth/password` | Change password | Required | old_password, new_password | Success | ✅ Complete |
| DELETE | `/api/auth/account` | Delete account | Required | password | Success | ✅ Complete |
| **Password Recovery** |
| POST | `/api/auth/forgot-password` | Request reset | None | email | Success | ✅ Complete |
| POST | `/api/auth/reset-password` | Reset password | None | token, new_password | Success | ✅ Complete |
| **Email Verification** |
| GET | `/api/auth/verify-email/<token>` | Verify email | None | token (URL param) | Success | ✅ Complete |
| POST | `/api/auth/verify-email/resend` | Resend verification | Required | None | Success | ✅ Complete |
| **Address Management** |
| GET | `/api/auth/addresses` | List addresses | Required | None | Address array | ✅ Complete |
| POST | `/api/auth/addresses` | Create address | Required | Address fields | New address | ✅ Complete |
| PUT | `/api/auth/addresses/<id>` | Update address | Required | Address fields | Updated address | ✅ Complete |
| DELETE | `/api/auth/addresses/<id>` | Delete address | Required | None | Success | ✅ Complete |
| **Future E-commerce Routes (Not Implemented)** |
| GET | `/api/products` | List products | None | filters, pagination | Product array | ❌ Missing |
| GET | `/api/products/<slug>` | Product details | None | None | Product data | ❌ Missing |
| GET | `/api/categories` | List categories | None | None | Category array | ❌ Missing |
| POST | `/api/orders` | Create order | Required | Cart data, shipping | Order data | ❌ Missing |
| GET | `/api/orders` | User orders | Required | None | Order array | ❌ Missing |
| GET | `/api/orders/<id>` | Order details | Required | None | Order data | ❌ Missing |

### Route Protection Implementation

**Frontend Route Guards**
```typescript
// Implemented in layout components
export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isInitializing } = useAuth();
  
  if (isInitializing) return <LoadingSpinner />;
  if (!isAuthenticated) redirect('/login');
  
  return <>{children}</>;
}
```

**Backend Route Protection**
```python
# Middleware decorator
@login_required
def protected_endpoint():
    user = g.current_user  # Set by middleware
    return success("Protected data", user=user.to_dict())
```

---

## 6. Authentication

### Complete Authentication Architecture

```mermaid
graph TB
    subgraph "Registration Flow"
        A1[User Registration Form]
        A2[Email/Password Validation]
        A3[bcrypt Password Hash]
        A4[Create User Record]
        A5[Generate Email Verification Token]
        A6[Return Access + Refresh Tokens]
        A7[Set HttpOnly Refresh Cookie]
        A8[Redirect to Email Verification]
        
        A1 --> A2 --> A3 --> A4 --> A5 --> A6 --> A7 --> A8
    end
    
    subgraph "Login Flow"
        B1[Login Form Submission]
        B2[Verify Email + Password]
        B3[Generate JWT Tokens]
        B4[Create Refresh Session]
        B5[Set Tokens in Response]
        B6[Redirect to Dashboard]
        
        B1 --> B2 --> B3 --> B4 --> B5 --> B6
    end
    
    subgraph "Token Refresh Flow"
        C1[API Request with Expired Token]
        C2[Receive 401 Unauthorized]
        C3[Auto-Refresh Token Request]
        C4[Validate Refresh Cookie]
        C5[Generate New Access Token]
        C6[Rotate Refresh Token]
        C7[Retry Original Request]
        
        C1 --> C2 --> C3 --> C4 --> C5 --> C6 --> C7
    end
```

### JWT Token Architecture
**Access Token Structure** (15-minute lifetime)
```json
{
  "sub": "user_id",
  "email": "user@example.com", 
  "role": "USER|ADMIN",
  "type": "access",
  "iat": 1234567890,
  "exp": 1234568790
}
```

**Refresh Token Structure** (30-day lifetime)
```json
{
  "sub": "user_id",
  "role": "USER|ADMIN", 
  "type": "refresh",
  "jti": "unique_session_id",
  "iat": 1234567890,
  "exp": 1237159890
}
```

### Session Management

**RefreshSession Database Model**
```python
class RefreshSession(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'))
    jti = db.Column(db.String(36), unique=True, nullable=False)  # JWT ID
    token_hash = db.Column(db.String(255), nullable=False)       # bcrypt hash
    expires_at = db.Column(db.DateTime, nullable=False)
    revoked_at = db.Column(db.DateTime, nullable=True)           # For logout
    ip_address = db.Column(db.String(45), nullable=True)
    user_agent = db.Column(db.String(255), nullable=True)
```

### Password Security

**Password Hashing Implementation**
```python
import bcrypt

def hash_password(password: str) -> str:
    """Hash password with bcrypt using recommended salt rounds."""
    return bcrypt.hashpw(
        password.encode('utf-8'), 
        bcrypt.gensalt(rounds=12)
    ).decode('utf-8')

def verify_password(password: str, password_hash: str) -> bool:
    """Verify password against bcrypt hash."""
    return bcrypt.checkpw(
        password.encode('utf-8'), 
        password_hash.encode('utf-8')
    )
```

### Role-Based Access Control

**User Roles Implementation**
```python
class Role(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(32), unique=True, nullable=False)  # USER, ADMIN
    description = db.Column(db.String(255), nullable=True)
```

**Permission Matrix**
| Feature | Guest | USER | ADMIN |
|---------|-------|------|-------|
| Browse products | ✅ | ✅ | ✅ |
| View product details | ✅ | ✅ | ✅ |
| Add to wishlist | ❌ | ✅ | ✅ |
| Purchase products | ❌ | ✅ | ✅ |
| Manage profile | ❌ | ✅ | ✅ |
| View order history | ❌ | ✅ | ✅ |
| Access admin panel | ❌ | ❌ | ✅ |
| Manage products | ❌ | ❌ | ✅ |
| View all orders | ❌ | ❌ | ✅ |
| Manage customers | ❌ | ❌ | ✅ |

### Email Verification System

**Email Verification Token Model**
```python
class EmailVerificationToken(TimestampMixin, db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'))
    token_hash = db.Column(db.String(255), nullable=False)
    expires_at = db.Column(db.DateTime, nullable=False)  # 24 hours
    used_at = db.Column(db.DateTime, nullable=True)
```

**Verification Flow**
1. User registers → Token generated and stored
2. Email sent with verification link (SMTP not configured yet)
3. User clicks link → `GET /api/auth/verify-email/<token>`
4. Token validated → User marked as email_verified=True
5. Token marked as used → Can't be reused

### Password Reset System

**Password Reset Token Model**
```python
class PasswordResetToken(TimestampMixin, db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'))
    token_hash = db.Column(db.String(255), nullable=False)
    expires_at = db.Column(db.DateTime, nullable=False)  # 30 minutes
    used_at = db.Column(db.DateTime, nullable=True)
```

**Reset Flow**
1. User submits email → `POST /api/auth/forgot-password`
2. If email exists → Reset token generated
3. Email sent with reset link (SMTP not configured yet)
4. User clicks link → Frontend form with token
5. User submits new password → `POST /api/auth/reset-password`
6. Token validated → Password updated with bcrypt
7. Token marked as used

### Frontend Authentication Context

**AuthContext Implementation**
```typescript
interface AuthContextValue {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isInitializing: boolean;
  error: string | null;
  
  // Core auth actions
  login: (payload: LoginPayload) => Promise<AuthResponse>;
  register: (payload: RegisterPayload) => Promise<AuthResponse>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<string | null>;
  
  // Profile management
  updateProfile: (payload: ProfilePayload) => Promise<AuthUser>;
  changePassword: (payload: PasswordPayload) => Promise<void>;
  
  // Address management  
  fetchAddresses: () => Promise<Address[]>;
  createAddress: (payload: AddressPayload) => Promise<Address>;
  updateAddress: (id: number, payload: AddressPayload) => Promise<Address>;
  deleteAddress: (id: number) => Promise<void>;
  
  // Utility
  authFetch: <T>(path: string, init?: RequestInit) => Promise<T>;
  clearError: () => void;
}
```

### Security Best Practices Implemented

**Token Security**
- Access tokens stored in memory only (not localStorage)
- Refresh tokens in HttpOnly cookies with SameSite protection
- Automatic token rotation on refresh
- Session tracking with revocation capability

**Password Security**
- bcrypt with 12 salt rounds (industry standard)
- Password strength validation on frontend and backend
- Secure password reset with time-limited tokens
- No password storage in plain text anywhere

**Request Security**
- CORS configured for specific origins only
- CSRF protection via SameSite cookies
- Input validation on all endpoints
- SQL injection prevention via ORM
- XSS prevention via React's built-in escaping

---

## 7. User Flow

### Complete User Journey Mapping

```mermaid
graph TB
    subgraph "Guest User Flow"
        A1[Homepage Visit]
        A2[Browse Products/Categories]
        A3[View Product Details]
        A4[Decision Point]
        A5[Add to Cart]
        A6[Checkout]
        A7[Login/Register Required]
        A8[Complete Purchase]
        
        A1 --> A2 --> A3 --> A4
        A4 --> A5 --> A6 --> A7 --> A8
        A4 --> A2
    end
    
    subgraph "Wishlist Flow"
        B1[Guest Discovers Product]
        B2[Wants to Save for Later]
        B3[Login/Register Prompt]
        B4[Add to Wishlist]
        B5[View Wishlist Later]
        B6[Move to Cart]
        B7[Checkout]
        
        B1 --> B2 --> B3 --> B4 --> B5 --> B6 --> B7
    end
    
    subgraph "Returning User Flow"
        C1[Login]
        C2[Account Dashboard]
        C3[Choose Activity]
        C4[Browse/Shop]
        C5[View Order History]
        C6[Manage Profile/Addresses]
        C7[Check Wishlist]
        
        C1 --> C2 --> C3
        C3 --> C4
        C3 --> C5  
        C3 --> C6
        C3 --> C7
        C7 --> C6
        C4 --> A8
    end
```

### Detailed User Journeys

**New Customer Acquisition Flow**
1. **Discovery**: Land on homepage via marketing/SEO
2. **Browse**: Explore featured collections and categories
3. **Product Interest**: Click on product from grid or recommendations
4. **Product Detail**: View images, specs, pricing, reviews
5. **Add to Cart**: Add desired quantity to shopping cart
6. **Cart Review**: Adjust quantities, see total, shipping info
7. **Checkout Initiation**: Click proceed to checkout
8. **Authentication Gate**: Login prompt if not authenticated
9. **Registration**: Quick account creation with email verification
10. **Address Entry**: Shipping and billing address collection
11. **Payment**: Payment method selection and processing
12. **Confirmation**: Order confirmation and tracking info
13. **Follow-up**: Email confirmation and account setup completion

**Save-for-Later (Wishlist) Flow**
1. **Product Discovery**: Browse or search for products
2. **Save Intent**: Want to remember/compare products
3. **Wishlist Add**: Click heart/save icon (requires authentication)
4. **Authentication**: Login or register if needed
5. **Wishlist Management**: View, organize, remove saved items
6. **Purchase Decision**: Ready to buy saved item
7. **Move to Cart**: Add from wishlist to cart
8. **Standard Checkout**: Continue with normal purchase flow

**Returning Customer Flow**
1. **Return Visit**: Come back to site (recognition via cookies)
2. **Quick Login**: Email/password or remember me
3. **Account Dashboard**: Overview of orders, wishlist, profile
4. **Activity Choice**: Shop more, check orders, or manage account
5. **Enhanced Experience**: Personalized recommendations based on history
6. **Express Checkout**: Saved addresses and payment methods
7. **Order Tracking**: Easy access to current order status

**Admin Management Flow**
1. **Admin Login**: Elevated authentication with admin role check
2. **Dashboard Overview**: Key metrics, recent activity, alerts
3. **Daily Tasks**: Check new orders, inventory alerts, customer issues
4. **Product Management**: Add/edit products, update inventory
5. **Order Processing**: Review and fulfill customer orders
6. **Customer Support**: Handle customer inquiries and issues
7. **Analytics Review**: Sales performance, trends, insights
8. **System Maintenance**: User management, content moderation

### User State Transitions

| User State | Available Actions | Next States |
|------------|------------------|-------------|
| **Anonymous** | Browse, search, view products | Authenticated, Cart holder |
| **Cart holder** | Modify cart, proceed to checkout | Anonymous, Authenticated |
| **Authenticated** | All features, save wishlist, purchase | Account holder, Admin (if role) |
| **Account holder** | Manage profile, view orders, reorder | Authenticated |
| **Admin** | All user features + admin panel | Account holder |

### Error & Edge Case Flows

**Authentication Failures**
- Invalid credentials → Clear error message + password reset link
- Expired session → Auto-redirect to login with return URL
- Email not verified → Verification prompt with resend option
- Account locked → Contact support message

**Cart & Checkout Issues**
- Empty cart at checkout → Redirect to shop with message
- Inventory changes during checkout → Update cart with notification
- Payment failures → Retry options with different methods
- Shipping issues → Alternative shipping options

**Network & System Errors**
- API timeouts → Retry mechanisms with user feedback
- Server errors → Friendly error pages with support contact
- Database connectivity → Graceful degradation where possible

---

## 8. Admin Flow

### Admin Interface Architecture

```mermaid
graph TB
    subgraph "Admin Authentication"
        A1[Admin Login]
        A2[Role Verification]
        A3[Admin Dashboard Access]
        
        A1 --> A2 --> A3
    end
    
    subgraph "Core Admin Modules"
        B1[Dashboard Overview]
        B2[Product Management]
        B3[Category Management] 
        B4[Inventory Control]
        B5[Order Management]
        B6[Customer Management]
        B7[Analytics & Reports]
        B8[Content Moderation]
        
        A3 --> B1
        B1 --> B2
        B1 --> B3
        B1 --> B4
        B1 --> B5
        B1 --> B6
        B1 --> B7
        B1 --> B8
    end
    
    subgraph "Admin Daily Workflow"
        C1[Morning Dashboard Check]
        C2[New Order Processing]
        C3[Inventory Alerts]
        C4[Customer Support Queue]
        C5[Product Updates]
        C6[Analytics Review]
        
        C1 --> C2 --> C3 --> C4 --> C5 --> C6
    end
```

### Admin Dashboard Components

**Dashboard Overview** (`/admin`)
- **Status**: 🟡 Shell implemented, needs real data
- **Current Implementation**: Mock metrics and placeholder charts
- **Key Metrics**:
  - Today's sales revenue
  - New orders count  
  - Active customers
  - Low stock alerts
  - Recent order activity
  - Top-selling products
- **Future Implementation**: Real-time data from analytics API

**Product Management** (`/admin/products`)
- **Status**: 🟡 UI shell complete, backend not implemented  
- **Current Features**:
  - Product listing table with search/filter
  - Add/edit product forms
  - Image upload interface (Dropzone component)
  - Bulk actions dropdown
- **Missing Features**:
  - Backend API for product CRUD operations
  - Image storage integration (S3)
  - Inventory tracking connection
  - Category assignment logic

**Category Management** (`/admin/categories`)
- **Status**: 🟡 UI shell complete
- **Current Features**:
  - Category tree visualization
  - Add/edit category forms
  - Category image management
- **Missing Features**:
  - Backend category API
  - Hierarchical category relationships
  - Product count per category

**Inventory Management** (`/admin/inventory`)
- **Status**: 🟡 UI shell only
- **Planned Features**:
  - Stock level monitoring
  - Low stock alerts
  - Inventory adjustment forms
  - Stock movement history
  - Supplier management integration

**Order Management** (`/admin/orders`)  
- **Status**: 🟡 UI shell only
- **Planned Features**:
  - Order listing with status filters
  - Order detail views
  - Fulfillment workflow
  - Shipping label generation
  - Customer communication tools

**Customer Management** (`/admin/customers`)
- **Status**: 🟡 UI shell only  
- **Planned Features**:
  - Customer listing and search
  - Customer profile views
  - Order history per customer
  - Customer support ticket integration
  - Marketing communication preferences

**Analytics & Reports** (`/admin/analytics`, `/admin/reports`)
- **Status**: 🟡 UI shell with mock data
- **Current Implementation**: 
  - Sales trend charts (static)
  - Product performance tables (mock data)
  - Export functionality shells
- **Planned Features**:
  - Real-time sales analytics
  - Product performance metrics
  - Customer behavior insights
  - Financial reporting
  - Custom report generation

**Review Moderation** (`/admin/reviews`)
- **Status**: ❌ Not implemented
- **Planned Features**:
  - Review approval workflow
  - Spam detection
  - Review response management
  - Review analytics

### Admin User Experience Design

**Navigation Pattern**
- Sticky sidebar with collapsible sections
- Breadcrumb navigation for deep pages
- Quick actions accessible from all pages
- Global search for orders/customers/products

**Data Management Philosophy** 
- Batch operations for efficiency
- Undo/redo capabilities for critical actions
- Auto-save drafts for forms
- Bulk import/export functionality
- Audit trails for all administrative actions

**Admin-Specific UI Components**

| Component | Purpose | Status | Files |
|-----------|---------|--------|-------|
| `AdminLayout` | Main admin layout with sidebar | ✅ Complete | `src/app/admin/layout.tsx` |
| `AdminSidebar` | Navigation sidebar | ✅ Complete | `src/components/admin/AdminSidebar.tsx` |
| `DashboardCard` | Metric display cards | ✅ Complete | `src/components/admin/DashboardCard.tsx` |
| `DataTable` | Sortable data tables | ✅ Complete | `src/components/admin/DataTable.tsx` |
| `ImageDropzone` | Image upload interface | ✅ Complete | `src/components/admin/ImageDropzone.tsx` |
| `ToastProvider` | Admin notifications | ✅ Complete | `src/components/admin/ToastProvider.tsx` |
| `SearchBar` | Global admin search | 🟡 Shell | `src/components/admin/SearchBar.tsx` |
| `BulkActions` | Multi-select actions | 🟡 Shell | - |
| `ExportButton` | Data export functionality | 🟡 Shell | - |

---

## 9. Component Documentation

### UI Component Library

**Base Components** (`src/components/ui/`)

| Component | Purpose | Props | Dependencies | Used In | Status |
|-----------|---------|-------|--------------|---------|---------|
| `Button` | Primary UI button | `variant`, `size`, `disabled`, `loading` | None | Throughout app | ✅ Complete |
| `Input` | Form input field | `type`, `placeholder`, `error`, `label` | None | All forms | ✅ Complete |
| `Card` | Content container | `padding`, `shadow`, `rounded` | None | Product cards, admin panels | ✅ Complete |
| `Modal` | Overlay dialog | `isOpen`, `onClose`, `title` | Portal | Confirmations, forms | ✅ Complete |
| `Toast` | Notification popup | `type`, `message`, `duration` | Framer Motion | Admin notifications | ✅ Complete |
| `Dropdown` | Selection dropdown | `options`, `value`, `onChange` | None | Filters, admin actions | ✅ Complete |
| `Tabs` | Tab navigation | `tabs`, `activeTab`, `onTabChange` | None | Account pages, admin sections | ✅ Complete |
| `Badge` | Status indicator | `variant`, `size` | None | Product availability, order status | ✅ Complete |
| `Spinner` | Loading indicator | `size`, `color` | None | Loading states | ✅ Complete |
| `Breadcrumbs` | Navigation trail | `items` | None | Product pages, admin | ✅ Complete |
**Product Components** (`src/components/product/`)

| Component | Purpose | Props | Dependencies | Status |
|-----------|---------|-------|--------------|---------|
| `ProductCard` | Product grid item | `product`, `onAddToCart`, `onAddToWishlist` | WishlistContext, CartContext | ✅ Complete |
| `ProductGallery` | Product image display | `images`, `alt` | Next.js Image | ✅ Complete |
| `ProductInfo` | Product details display | `product` | None | ✅ Complete |
| `ProductGrid` | Product listing grid | `products`, `loading` | ProductCard | ✅ Complete |
| `ProductFilters` | Category/price filtering | `filters`, `onFilterChange` | None | ✅ Complete |
| `ProductReviews` | Review display | `reviews`, `rating` | None | 🟡 UI shell |
| `RelatedProducts` | Product recommendations | `products` | ProductCard | ✅ Complete |
| `WishlistButton` | Save/unsave product | `product`, `isSaved` | WishlistContext | ✅ Complete |

**Authentication Components** (`src/components/auth/`)

| Component | Purpose | Props | Dependencies | Status |
|-----------|---------|-------|--------------|---------|
| `LoginForm` | User login form | `onSubmit`, `loading`, `error` | AuthContext | ✅ Complete |
| `RegisterForm` | User registration | `onSubmit`, `loading`, `error` | AuthContext | ✅ Complete |
| `ForgotPasswordForm` | Password recovery | `onSubmit`, `loading` | AuthContext | ✅ Complete |
| `ResetPasswordForm` | New password form | `token`, `onSubmit` | AuthContext | ✅ Complete |
| `EmailVerificationPrompt` | Verification reminder | `onResend` | AuthContext | ✅ Complete |

**Shopping Cart Components** (`src/components/cart/`)

| Component | Purpose | Props | Dependencies | Status |
|-----------|---------|-------|--------------|---------|
| `CartDrawer` | Slide-out cart | `isOpen`, `onClose` | CartContext | ✅ Complete |
| `CartItemRow` | Individual cart item | `item`, `onUpdateQuantity`, `onRemove` | CartContext | ✅ Complete |
| `OrderSummary` | Cart total display | `items`, `subtotal`, `tax`, `shipping` | CartContext | ✅ Complete |
| `CartIcon` | Header cart button | `itemCount` | CartContext | ✅ Complete |

**Layout Components** (`src/components/layout/`)

| Component | Purpose | Props | Dependencies | Status |
|-----------|---------|-------|--------------|---------|
| `Header` | Site navigation header | None | AuthContext, CartContext, WishlistContext | ✅ Complete |
| `Footer` | Site footer | None | None | ✅ Complete |
| `MobileMenu` | Mobile navigation | `isOpen`, `onClose` | None | ✅ Complete |
| `SearchBar` | Product search | `query`, `onSearch`, `suggestions` | None | 🟡 Basic implementation |
| `UserMenu` | Account dropdown | `user`, `onLogout` | AuthContext | ✅ Complete |

**Account Management Components** (`src/components/account/`)

| Component | Purpose | Props | Dependencies | Status |
|-----------|---------|-------|--------------|---------|
| `ProfileForm` | User profile editing | `user`, `onSubmit` | AuthContext | ✅ Complete |
| `AddressForm` | Address management | `address`, `onSubmit`, `onDelete` | AuthContext | ✅ Complete |
| `AddressList` | Address display | `addresses`, `onEdit`, `onDelete` | AuthContext | ✅ Complete |
| `OrderHistory` | Past orders list | `orders` | Future API | 🟡 UI shell |
| `AccountSidebar` | Account navigation | `currentPage` | None | ✅ Complete |

**Animation Components** (`src/components/motion/`)

| Component | Purpose | Props | Dependencies | Status |
|-----------|---------|-------|--------------|---------|
| `MotionProvider` | Animation context | `children` | Framer Motion | ✅ Complete |
| `Float` | Floating animation | `children`, `duration` | Framer Motion | ✅ Complete |
| `Reveal` | Scroll-triggered reveal | `children`, `direction` | Framer Motion | ✅ Complete |
| `HoverLift` | Hover elevation | `children`, `scale` | Framer Motion | ✅ Complete |
| `FadeIn` | Fade entrance | `children`, `delay` | Framer Motion | ✅ Complete |
| `SlideIn` | Slide entrance | `children`, `direction` | Framer Motion | ✅ Complete |

**Home Page Components** (`src/components/home/`)

| Component | Purpose | Props | Dependencies | Status |
|-----------|---------|-------|--------------|---------|
| `HeroSection` | Homepage hero | None | Motion components | ✅ Complete |
| `CollectionsSection` | Featured collections | None | Product data | ✅ Complete |
| `ArrivalsSection` | New products | None | Product data | ✅ Complete |
| `StorySection` | Brand story | None | None | ✅ Complete |
| `TestimonialsSection` | Customer reviews | None | Static data | ✅ Complete |
| `NewsletterSection` | Email signup | `onSubmit` | None | ✅ Complete |

### Component Architecture Patterns

**Composition Pattern**
```typescript
// Example: ProductCard with flexible actions
<ProductCard product={product}>
  <ProductCard.Image />
  <ProductCard.Info />
  <ProductCard.Actions>
    <WishlistButton product={product} />
    <AddToCartButton product={product} />
  </ProductCard.Actions>
</ProductCard>
```

**Context Integration Pattern**
```typescript
// Components automatically connect to relevant contexts
function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();           // Cart operations
  const { toggle, isSaved } = useWishlist(); // Wishlist operations
  const { isAuthenticated } = useAuth();    // Auth state
  
  // Component logic uses context data
}
```

**Error Boundary Pattern**
```typescript
// Every major section wrapped in error boundaries
<ErrorBoundary fallback={<ProductLoadError />}>
  <ProductGrid products={products} />
</ErrorBoundary>
```

---

## 10. State Management

### Context Architecture

```mermaid
graph TB
    subgraph "Provider Hierarchy"
        A[ThemeProvider - Light/Dark mode]
        B[MotionProvider - Animation preferences]
        C[AuthProvider - User authentication]
        D[WishlistProvider - Saved products]
        E[CartProvider - Shopping cart]
        F[App Components]
        
        A --> B --> C --> D --> E --> F
    end
    
    subgraph "State Flow"
        G[User Action]
        H[Component Event]
        I[Context Dispatcher]
        J[State Update]
        K[Re-render Subscribers]
        
        G --> H --> I --> J --> K
    end
```

### AuthContext Implementation

**State Structure**
```typescript
interface AuthState {
  user: AuthUser | null;           // Current user data
  accessToken: string | null;      // JWT access token (memory only)
  isAuthenticated: boolean;        // Computed auth status
  isAdmin: boolean;               // Computed admin status
  isInitializing: boolean;        // Loading state during app startup
  error: string | null;           // Auth error messages
}
```

**Key Features**
- **Automatic token refresh**: Handles 401 responses with seamless token renewal
- **Persistent login**: Uses HttpOnly cookies for refresh tokens
- **Role-based access**: Computed `isAdmin` property for authorization
- **Error handling**: Centralized auth error management
- **Loading states**: Prevents flash of unauthenticated content

**Critical Methods**
```typescript
// authFetch - Automatic token refresh on 401
const authFetch = async <T>(path: string, init?: RequestInit): Promise<T> => {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        ...init?.headers,
      },
    });
    
    if (response.status === 401) {
      // Attempt token refresh once
      const newToken = await refreshToken();
      if (newToken) {
        // Retry with new token
        return authFetch(path, init);
      }
      throw new Error('Authentication required');
    }
    
    return await response.json();
  } catch (error) {
    // Handle auth errors
  }
};
```

### CartContext Implementation

**State Structure**
```typescript
interface CartState {
  items: CartItem[];              // Array of cart items
  itemCount: number;             // Computed total quantity
  subtotal: number;              // Computed price total
}

interface CartItem {
  slug: string;                  // Product identifier
  title: string;                 // Product name
  price: number;                 // Unit price
  image: string;                 // Product image
  category: string;              // Product category
  quantity: number;              // Quantity in cart
}
```

**Key Operations**
- **addItem**: Add product to cart or increment quantity
- **removeItem**: Remove item completely from cart
- **updateQuantity**: Change item quantity (removes if 0)
- **clearCart**: Empty entire cart
- **Computed values**: Auto-calculated itemCount and subtotal

### WishlistContext Implementation

**Persistence Strategy**
```typescript
const STORAGE_KEY = "samcart:wishlist:v1";

// Hydration pattern to prevent SSR mismatches
useEffect(() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as WishlistItem[];
      if (Array.isArray(parsed)) setItems(parsed);
    }
  } catch {
    // Ignore localStorage errors
  } finally {
    setHydrated(true);
  }
}, []);

// Auto-persist after hydration
useEffect(() => {
  if (!hydrated) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors (private browsing, quota)
  }
}, [items, hydrated]);
```

**State Structure**
```typescript
interface WishlistState {
  items: WishlistItem[];         // Saved products
  count: number;                 // Item count (computed)
}

interface WishlistItem {
  slug: string;                  // Product identifier
  title: string;                 // Product name
  price: number;                 // Current price
  image: string;                 // Product image
  category: string;              // Product category
  brand: string;                 // Product brand
  availability: Availability;    // Stock status
}
```

### Theme Management

**ThemeProvider Integration**
```typescript
// Uses next-themes for system preference detection
<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
  <App />
</ThemeProvider>
```

**CSS Variable System**
```css
:root {
  --canvas: #fafaf8;      /* Page background */
  --surface: #ffffff;      /* Card backgrounds */
  --ink: #1e1e1e;         /* Primary text */
  --slate: #2f3a36;       /* Secondary text */
  --muted: #6f776f;       /* Muted text */
  --line: #e7e5df;        /* Borders */
}

.dark {
  --canvas: #07080b;      /* Dark page background */
  --surface: #0f1116;     /* Dark card backgrounds */
  --ink: #f4f6fb;         /* Dark primary text */
  --slate: #c4cad6;       /* Dark secondary text */
  --muted: #8c93a3;       /* Dark muted text */
  --line: rgba(255, 255, 255, 0.08);  /* Dark borders */
}
```

### Global State Patterns

**No Redux/Zustand Needed**
The app uses React Context for all global state because:
- **Limited global state**: Only auth, cart, wishlist, theme
- **Simple state logic**: No complex reducers needed
- **Performance**: Context re-renders are manageable with proper optimization
- **Bundle size**: No additional state management libraries

**State Optimization Techniques**
1. **Memoized contexts**: `useMemo` for context values
2. **Granular contexts**: Separate contexts for different concerns
3. **Lazy initialization**: Auth state loaded async on app start
4. **Selective subscriptions**: Components only subscribe to needed data

### Future State Management Needs

**When App Grows**
If the application scales significantly, consider:
- **Zustand**: For more complex client state
- **React Query/SWR**: For server state management
- **Redux Toolkit**: If complex state logic emerges

**Current Architecture Benefits**
- **Simple**: Easy to understand and debug
- **Performant**: No unnecessary re-renders
- **Type-safe**: Full TypeScript integration
- **Testable**: Easy to mock contexts for testing

---

## 11. Authentication State

### Complete Authentication State Architecture

```mermaid
stateDiagram-v2
    [*] --> Initializing
    Initializing --> Unauthenticated : No valid tokens
    Initializing --> Authenticated : Valid access token
    
    Unauthenticated --> Authenticating : Login attempt
    Authenticating --> Authenticated : Success
    Authenticating --> Unauthenticated : Failure
    
    Authenticated --> TokenRefreshing : 401 response
    TokenRefreshing --> Authenticated : Refresh success
    TokenRefreshing --> Unauthenticated : Refresh failure
    
    Authenticated --> Unauthenticated : Logout
    Authenticated --> Unauthenticated : Token expiry
```

### AuthUser Data Model

**Complete User Interface**
```typescript
interface AuthUser {
  id: number;                    // Primary key
  first_name: string;           // First name
  last_name: string;            // Last name  
  email: string;                // Email address (unique)
  phone: string | null;         // Phone number (optional)
  role: 'USER' | 'ADMIN';      // User role
  avatar_url: string | null;    // Profile picture URL
  email_verified: boolean;      // Email verification status
  created_at: string;           // ISO date string
  updated_at: string;           // ISO date string
}
```

**Address Interface**
```typescript
interface Address {
  id: number;                   // Address ID
  user_id: number;             // User foreign key
  label: string;               // Address nickname (Home, Work, etc.)
  first_name: string;          // Recipient first name
  last_name: string;           // Recipient last name
  phone: string | null;        // Contact phone
  address_line_1: string;      // Street address
  address_line_2: string | null; // Apt/Suite (optional)
  city: string;                // City
  state: string;               // State/Province
  postal_code: string;         // ZIP/Postal code
  country: string;             // Country
  is_default: boolean;         // Default shipping address
  created_at: string;          // ISO date string
  updated_at: string;          // ISO date string
}
```
### Token Management

**Access Token Handling**
- **Storage**: In-memory only (never localStorage)
- **Lifetime**: 15 minutes (configurable via `ACCESS_TOKEN_EXPIRES_MINUTES`)
- **Usage**: Sent in Authorization header for all API requests
- **Renewal**: Automatic via refresh token when expired

**Refresh Token Handling**
- **Storage**: HttpOnly cookie set by server
- **Lifetime**: 30 days (configurable via `REFRESH_TOKEN_EXPIRES_DAYS`)
- **Security**: SameSite attribute, secure in production
- **Rotation**: New refresh token issued on each refresh

### Authentication Error States

**Error Types and Handling**
```typescript
interface AuthError {
  type: 'network' | 'validation' | 'auth' | 'server';
  message: string;
  field?: string;  // For validation errors
  code?: string;   // For specific error codes
}

// Common error scenarios
const AuthErrors = {
  INVALID_CREDENTIALS: 'Invalid email or password',
  EMAIL_NOT_VERIFIED: 'Please verify your email address',
  ACCOUNT_LOCKED: 'Account has been locked',
  TOKEN_EXPIRED: 'Session expired, please login again',
  NETWORK_ERROR: 'Unable to connect to server',
  VALIDATION_ERROR: 'Please check your input',
  SERVER_ERROR: 'Server error, please try again'
};
```

### Role-Based Access Implementation

**Frontend Role Checking**
```typescript
// AuthContext provides role-based booleans
const { user, isAuthenticated, isAdmin } = useAuth();

// Route protection based on roles
function AdminRoute({ children }: { children: React.ReactNode }) {
  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

// Component-level permission checks
function AdminPanel() {
  const { isAdmin } = useAuth();
  
  if (!isAdmin) {
    return <div>Access denied</div>;
  }
  
  return <AdminDashboard />;
}
```

**Backend Role Enforcement**
```python
# Middleware checks role from JWT claims
@admin_required
def admin_only_endpoint():
    # Only users with ADMIN role can access
    return success("Admin data")

def admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        user = g.current_user
        if user.role != 'ADMIN':
            return error("Insufficient permissions", code=403)
        return f(*args, **kwargs)
    return decorated_function
```

### Session Persistence Strategy

**Initialization Flow**
```typescript
// AuthProvider initialization
useEffect(() => {
  const initializeAuth = async () => {
    try {
      // Check if refresh cookie exists and validate
      const response = await fetch('/api/auth/check', {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        setAccessToken(data.access_token);
      }
    } catch {
      // No valid session
    } finally {
      setIsInitializing(false);
    }
  };
  
  initializeAuth();
}, []);
```

**Logout Cleanup**
```typescript
const logout = async () => {
  try {
    // Revoke refresh session on server
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include'
    });
  } catch {
    // Continue with cleanup even if server call fails
  } finally {
    // Clear all client-side state
    setUser(null);
    setAccessToken(null);
    setError(null);
    // Redirect to home or login page
    router.push('/');
  }
};
```

### Security Considerations

**Token Security Best Practices**
1. **No localStorage**: Access tokens never stored persistently
2. **HttpOnly cookies**: Refresh tokens inaccessible to JavaScript
3. **SameSite protection**: CSRF attack prevention
4. **Token rotation**: Refresh tokens replaced on each use
5. **Expiry management**: Short-lived access tokens
6. **Revocation support**: Server-side session invalidation

**XSS Protection**
- React's built-in XSS protection via JSX
- Input sanitization on server side
- Content Security Policy headers (future implementation)

**CSRF Protection**  
- SameSite cookie attribute
- Origin validation on server
- Stateless JWT design reduces CSRF surface area

### Future Authentication Enhancements

**Planned Security Improvements**
1. **Multi-factor authentication**: TOTP/SMS verification
2. **OAuth integration**: Google, Apple, GitHub login
3. **Device management**: Track and manage login devices
4. **Rate limiting**: Login attempt throttling
5. **Audit logging**: Track authentication events
6. **Password policies**: Enforce strong passwords
7. **Session management**: View and revoke active sessions

**Current Security Status**
- ✅ **Password hashing**: bcrypt with proper salt rounds
- ✅ **JWT implementation**: Secure token handling
- ✅ **Session management**: Refresh token rotation
- ✅ **Input validation**: Server-side validation
- ⚠️ **Email verification**: Implemented but SMTP not configured
- ⚠️ **Rate limiting**: Not implemented
- ⚠️ **HTTPS enforcement**: Development only
- ❌ **MFA**: Not implemented
- ❌ **OAuth**: Not implemented

---

## 12. API Documentation

### Complete API Endpoint Reference

**Base URL**: `http://localhost:5000` (development) → `https://api.samcart.com` (production)

### Authentication Endpoints (`/api/auth/*`)

| Endpoint | Method | Purpose | Authentication | Request Body | Response | Status |
|----------|--------|---------|---------------|--------------|----------|--------|
| `/api/auth/register` | POST | Create new user account | None | RegisterPayload | AuthResponse | ✅ Complete |
| `/api/auth/login` | POST | Authenticate user | None | LoginPayload | AuthResponse | ✅ Complete |
| `/api/auth/logout` | POST | End user session | Required | None | SuccessResponse | ✅ Complete |
| `/api/auth/refresh` | POST | Renew access token | Refresh Cookie | None | TokenResponse | ✅ Complete |
| `/api/auth/me` | GET | Get current user | Required | None | UserResponse | ✅ Complete |
| `/api/auth/check` | GET | Validate auth state | Required | None | AuthCheckResponse | ✅ Complete |

### Profile Management Endpoints

| Endpoint | Method | Purpose | Authentication | Request Body | Response | Status |
|----------|--------|---------|---------------|--------------|----------|--------|
| `/api/auth/profile` | PUT | Update user profile | Required | ProfilePayload | UserResponse | ✅ Complete |
| `/api/auth/password` | PUT | Change password | Required | PasswordPayload | SuccessResponse | ✅ Complete |
| `/api/auth/account` | DELETE | Delete user account | Required | DeleteAccountPayload | SuccessResponse | ✅ Complete |

### Password Recovery Endpoints

| Endpoint | Method | Purpose | Authentication | Request Body | Response | Status |
|----------|--------|---------|---------------|--------------|----------|--------|
| `/api/auth/forgot-password` | POST | Request password reset | None | ForgotPasswordPayload | SuccessResponse | ✅ Complete |
| `/api/auth/reset-password` | POST | Reset password with token | None | ResetPasswordPayload | SuccessResponse | ✅ Complete |

### Email Verification Endpoints

| Endpoint | Method | Purpose | Authentication | Request Body | Response | Status |
|----------|--------|---------|---------------|--------------|----------|--------|
| `/api/auth/verify-email/<token>` | GET | Verify email address | None | None (token in URL) | SuccessResponse | ✅ Complete |
| `/api/auth/verify-email/resend` | POST | Resend verification email | Required | None | SuccessResponse | ✅ Complete |

### Address Management Endpoints

| Endpoint | Method | Purpose | Authentication | Request Body | Response | Status |
|----------|--------|---------|---------------|--------------|----------|--------|
| `/api/auth/addresses` | GET | List user addresses | Required | None | AddressListResponse | ✅ Complete |
| `/api/auth/addresses` | POST | Create new address | Required | AddressPayload | AddressResponse | ✅ Complete |
| `/api/auth/addresses/<id>` | PUT | Update address | Required | AddressPayload | AddressResponse | ✅ Complete |
| `/api/auth/addresses/<id>` | DELETE | Delete address | Required | None | SuccessResponse | ✅ Complete |

### Request/Response Type Definitions

**RegisterPayload**
```typescript
interface RegisterPayload {
  first_name: string;        // Required, 2-50 characters
  last_name: string;         // Required, 2-50 characters
  email: string;             // Required, valid email format
  phone?: string;            // Optional, valid phone format
  password: string;          // Required, min 8 characters
  confirm_password: string;  // Must match password
}
```

**LoginPayload**
```typescript
interface LoginPayload {
  email: string;             // Required, valid email
  password: string;          // Required
}
```

**ProfilePayload**
```typescript
interface ProfilePayload {
  first_name?: string;       // Optional, 2-50 characters
  last_name?: string;        // Optional, 2-50 characters
  phone?: string;            // Optional, valid phone format
  avatar_url?: string;       // Optional, valid URL
}
```

**AddressPayload**
```typescript
interface AddressPayload {
  label: string;             // Required, e.g., "Home", "Work"
  first_name: string;        // Required
  last_name: string;         // Required
  phone?: string;            // Optional
  address_line_1: string;    // Required
  address_line_2?: string;   // Optional
  city: string;              // Required
  state: string;             // Required
  postal_code: string;       // Required
  country: string;           // Required
  is_default: boolean;       // Required
}
```

### Standard Response Format

**Success Response Structure**
```typescript
interface SuccessResponse<T = any> {
  success: true;
  message: string;
  data?: T;
  user?: AuthUser;           // Included in auth responses
  access_token?: string;     // Included in auth responses
}
```

**Error Response Structure**
```typescript
interface ErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string[]>;  // Validation errors
  code?: string;                      // Error code
}
```

### HTTP Status Codes Used

| Status | Meaning | Usage |
|--------|---------|-------|
| 200 | OK | Successful GET, PUT operations |
| 201 | Created | Successful POST operations |
| 400 | Bad Request | Invalid request data or validation errors |
| 401 | Unauthorized | Missing or invalid authentication |
| 403 | Forbidden | Valid auth but insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Duplicate email or constraint violation |
| 422 | Unprocessable Entity | Validation errors |
| 500 | Internal Server Error | Server-side errors |

### Authentication Header Format

**Access Token Usage**
```
Authorization: Bearer <access_token>
```

**Cookie Usage (Refresh Token)**
```
Cookie: samcart_refresh_token=<jwt_refresh_token>; HttpOnly; Secure; SameSite=Lax
```

### Future E-commerce API Endpoints (Not Yet Implemented)

**Product Catalog**
- `GET /api/products` - List products with filtering/pagination
- `GET /api/products/<slug>` - Get product details
- `GET /api/categories` - List product categories
- `GET /api/search` - Product search with suggestions

**Shopping & Orders**
- `POST /api/orders` - Create new order
- `GET /api/orders` - List user orders
- `GET /api/orders/<id>` - Get order details
- `PUT /api/orders/<id>/status` - Update order status (admin)

**Admin Operations**
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/<id>` - Update product
- `DELETE /api/admin/products/<id>` - Delete product
- `GET /api/admin/analytics` - Get sales analytics
- `GET /api/admin/customers` - List customers (admin)

---

## 13. Database Documentation

### Current Database Schema (MySQL)

The authentication system is fully implemented with production-ready database design. E-commerce tables are planned but not yet implemented.

### Implemented Tables

**users**
```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(80) NOT NULL,
    last_name VARCHAR(80) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(30) NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(32) NOT NULL DEFAULT 'USER',
    avatar_url VARCHAR(512) NULL,
    email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_created_at (created_at)
);
```

**addresses**
```sql
CREATE TABLE addresses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    label VARCHAR(50) NOT NULL,
    first_name VARCHAR(80) NOT NULL,
    last_name VARCHAR(80) NOT NULL,
    phone VARCHAR(30) NULL,
    address_line_1 VARCHAR(255) NOT NULL,
    address_line_2 VARCHAR(255) NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL,
    is_default BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_is_default (user_id, is_default)
);
```

**roles**
```sql
CREATE TABLE roles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(32) UNIQUE NOT NULL,
    description VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Seeded with default roles
INSERT INTO roles (name, description) VALUES 
('USER', 'Standard customer account'),
('ADMIN', 'Administrative access to all features');
```

**refresh_sessions**
```sql
CREATE TABLE refresh_sessions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    jti VARCHAR(36) UNIQUE NOT NULL,  -- JWT ID
    token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    revoked_at TIMESTAMP NULL,
    ip_address VARCHAR(45) NULL,      -- IPv6 support
    user_agent VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_jti (jti),
    INDEX idx_expires_at (expires_at)
);
```

**password_reset_tokens**
```sql
CREATE TABLE password_reset_tokens (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,    -- 30 minutes
    used_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_expires_at (expires_at)
);
```

**email_verification_tokens**
```sql
CREATE TABLE email_verification_tokens (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,    -- 24 hours
    used_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_expires_at (expires_at)
);
```
### Entity Relationship Diagram (Current Implementation)

```mermaid
erDiagram
    users ||--o{ addresses : "has many"
    users ||--o{ refresh_sessions : "has many"
    users ||--o{ password_reset_tokens : "has many"
    users ||--o{ email_verification_tokens : "has many"
    users }o--|| roles : "belongs to"
    
    users {
        int id PK
        varchar first_name
        varchar last_name
        varchar email UK
        varchar phone
        varchar password_hash
        varchar role
        varchar avatar_url
        boolean email_verified
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }
    
    addresses {
        int id PK
        int user_id FK
        varchar label
        varchar first_name
        varchar last_name
        varchar phone
        varchar address_line_1
        varchar address_line_2
        varchar city
        varchar state
        varchar postal_code
        varchar country
        boolean is_default
        timestamp created_at
        timestamp updated_at
    }
    
    roles {
        int id PK
        varchar name UK
        varchar description
        timestamp created_at
        timestamp updated_at
    }
    
    refresh_sessions {
        int id PK
        int user_id FK
        varchar jti UK
        varchar token_hash
        timestamp expires_at
        timestamp revoked_at
        varchar ip_address
        varchar user_agent
        timestamp created_at
        timestamp updated_at
    }
    
    password_reset_tokens {
        int id PK
        int user_id FK
        varchar token_hash
        timestamp expires_at
        timestamp used_at
        timestamp created_at
        timestamp updated_at
    }
    
    email_verification_tokens {
        int id PK
        int user_id FK
        varchar token_hash
        timestamp expires_at
        timestamp used_at
        timestamp created_at
        timestamp updated_at
    }
```

### Planned E-commerce Database Schema (Future Implementation)

**products**
```sql
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    slug VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    brand VARCHAR(100) NOT NULL,
    category_id INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    compare_at_price DECIMAL(10,2) NULL,
    cost_price DECIMAL(10,2) NULL,        -- For profit calculations
    sku VARCHAR(100) UNIQUE NOT NULL,
    barcode VARCHAR(50) NULL,
    weight DECIMAL(8,2) NULL,             -- In grams
    dimensions_length DECIMAL(8,2) NULL,  -- In cm
    dimensions_width DECIMAL(8,2) NULL,
    dimensions_height DECIMAL(8,2) NULL,
    requires_shipping BOOLEAN DEFAULT TRUE,
    is_active BOOLEAN DEFAULT TRUE,
    is_featured BOOLEAN DEFAULT FALSE,
    meta_title VARCHAR(255) NULL,
    meta_description TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (category_id) REFERENCES categories(id),
    INDEX idx_slug (slug),
    INDEX idx_category_id (category_id),
    INDEX idx_active (is_active),
    INDEX idx_featured (is_featured),
    INDEX idx_price (price),
    FULLTEXT idx_search (title, description)
);
```

**categories**
```sql
CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    slug VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    parent_id INT NULL,                   -- For hierarchical categories
    sort_order INT DEFAULT 0,
    image_url VARCHAR(512) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    meta_title VARCHAR(255) NULL,
    meta_description TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (parent_id) REFERENCES categories(id),
    INDEX idx_parent_id (parent_id),
    INDEX idx_slug (slug),
    INDEX idx_active (is_active)
);
```

**product_images**
```sql
CREATE TABLE product_images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    image_url VARCHAR(512) NOT NULL,
    alt_text VARCHAR(255) NULL,
    sort_order INT DEFAULT 0,
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_product_id (product_id),
    INDEX idx_primary (product_id, is_primary)
);
```

**inventory**
```sql
CREATE TABLE inventory (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    quantity_available INT NOT NULL DEFAULT 0,
    quantity_reserved INT NOT NULL DEFAULT 0,    -- For pending orders
    low_stock_threshold INT DEFAULT 5,
    track_inventory BOOLEAN DEFAULT TRUE,
    allow_backorders BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_product_id (product_id),
    INDEX idx_low_stock (quantity_available, low_stock_threshold)
);
```

**orders**
```sql
CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_number VARCHAR(50) UNIQUE NOT NULL,  -- e.g., "ORD-2024-001234"
    user_id INT NOT NULL,
    status ENUM('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded') DEFAULT 'pending',
    payment_status ENUM('pending', 'paid', 'failed', 'refunded') DEFAULT 'pending',
    fulfillment_status ENUM('unfulfilled', 'partial', 'fulfilled') DEFAULT 'unfulfilled',
    
    -- Financial totals
    subtotal DECIMAL(10,2) NOT NULL,
    tax_total DECIMAL(10,2) NOT NULL DEFAULT 0,
    shipping_total DECIMAL(10,2) NOT NULL DEFAULT 0,
    discount_total DECIMAL(10,2) NOT NULL DEFAULT 0,
    total DECIMAL(10,2) NOT NULL,
    
    -- Addresses (denormalized for historical record)
    shipping_first_name VARCHAR(80) NOT NULL,
    shipping_last_name VARCHAR(80) NOT NULL,
    shipping_address_line_1 VARCHAR(255) NOT NULL,
    shipping_address_line_2 VARCHAR(255) NULL,
    shipping_city VARCHAR(100) NOT NULL,
    shipping_state VARCHAR(100) NOT NULL,
    shipping_postal_code VARCHAR(20) NOT NULL,
    shipping_country VARCHAR(100) NOT NULL,
    shipping_phone VARCHAR(30) NULL,
    
    billing_first_name VARCHAR(80) NOT NULL,
    billing_last_name VARCHAR(80) NOT NULL,
    billing_address_line_1 VARCHAR(255) NOT NULL,
    billing_address_line_2 VARCHAR(255) NULL,
    billing_city VARCHAR(100) NOT NULL,
    billing_state VARCHAR(100) NOT NULL,
    billing_postal_code VARCHAR(20) NOT NULL,
    billing_country VARCHAR(100) NOT NULL,
    billing_phone VARCHAR(30) NULL,
    
    -- Tracking
    tracking_number VARCHAR(100) NULL,
    tracking_url VARCHAR(512) NULL,
    shipped_at TIMESTAMP NULL,
    delivered_at TIMESTAMP NULL,
    
    -- Metadata
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_user_id (user_id),
    INDEX idx_order_number (order_number),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
);
```

**order_items**
```sql
CREATE TABLE order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    
    -- Product snapshot (historical record)
    product_title VARCHAR(255) NOT NULL,
    product_sku VARCHAR(100) NOT NULL,
    product_image_url VARCHAR(512) NULL,
    
    -- Pricing (at time of order)
    unit_price DECIMAL(10,2) NOT NULL,
    quantity INT NOT NULL,
    line_total DECIMAL(10,2) NOT NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id),
    INDEX idx_order_id (order_id),
    INDEX idx_product_id (product_id)
);
```

### Database Performance Optimizations

**Indexing Strategy**
- **Primary keys**: Auto-increment integers for fast joins
- **Foreign keys**: Indexed for relationship queries
- **Search fields**: Email, slug, order_number indexed
- **Filter fields**: Status, active, created_at indexed
- **Fulltext search**: Products title and description

**Query Optimization**
- **Eager loading**: SQLAlchemy relationships with `selectin` loading
- **Pagination**: LIMIT/OFFSET for large result sets
- **Caching**: Plan for Redis caching of frequently accessed data
- **Read replicas**: Future scaling with read-only database replicas

**Data Integrity**
- **Foreign key constraints**: Proper referential integrity
- **Unique constraints**: Prevent duplicate emails, slugs, order numbers
- **Check constraints**: Ensure positive prices, valid statuses
- **Cascade deletes**: Proper cleanup of related records

### Migration Management

**Flask-Migrate Integration**
```bash
# Initialize migrations (already done)
flask db init

# Create new migration
flask db migrate -m "Add products table"

# Apply migrations
flask db upgrade

# Rollback migrations
flask db downgrade
```

**Migration Status**
- ✅ **Initial migration**: Users, addresses, auth tables
- ⚠️ **E-commerce migration**: Planned but not created
- ⚠️ **Production deployment**: Migration strategy needs definition

---

## 14. Data Models

### Frontend Data Models

**Product Model** (Currently static data in `src/lib/products.ts`)
```typescript
interface Product {
  slug: string;                     // URL identifier
  title: string;                    // Product name
  brand: string;                    // Manufacturer
  category: string;                 // Category name
  categorySlug: string;             // Category URL slug
  price: number;                    // Current price
  compareAtPrice?: number;          // Original/MSRP price
  rating: number;                   // Average rating (1-5)
  reviewCount: number;              // Number of reviews
  availability: Availability;       // Stock status
  isNewArrival?: boolean;          // Marketing flag
  isBestSeller?: boolean;          // Marketing flag
  image: string;                    // Primary image URL
  gallery: string[];               // Additional images
  description: string;              // Product description
  specs: ProductSpec[];            // Technical specifications
}

interface ProductSpec {
  label: string;                    // Spec name (e.g., "CPU")
  value: string;                    // Spec value (e.g., "Intel i7")
}

type Availability = "in-stock" | "low-stock" | "out-of-stock";
```

**Category Model**
```typescript
interface Category {
  slug: string;                     // URL identifier
  title: string;                    // Display name
  description: string;              // Category description
  image: string;                    // Category image URL
}
```
**Sample Product Data** (from static data file)
```json
{
  "slug": "ryzen-9-7950x",
  "title": "AMD Ryzen 9 7950X",
  "brand": "AMD",
  "category": "Processors",
  "categorySlug": "processors",
  "price": 599,
  "compareAtPrice": 699,
  "rating": 4.9,
  "reviewCount": 456,
  "availability": "in-stock",
  "isNewArrival": true,
  "isBestSeller": true,
  "image": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea",
  "gallery": ["https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea"],
  "description": "The ultimate processor for creators and gamers. With 16 cores and 32 threads.",
  "specs": [
    {"label": "Cores/Threads", "value": "16 / 32"},
    {"label": "Boost Clock", "value": "Up to 5.7 GHz"},
    {"label": "Socket", "value": "AM5"},
    {"label": "TDP", "value": "170W"}
  ]
}
```

**Backend User Model** (SQLAlchemy)
```python
class User(TimestampMixin, db.Model):
    __tablename__ = "users"
    
    id = db.Column(db.Integer, primary_key=True)
    first_name = db.Column(db.String(80), nullable=False)
    last_name = db.Column(db.String(80), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False, index=True)
    phone = db.Column(db.String(30), nullable=True)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(32), nullable=False, default="USER")
    avatar_url = db.Column(db.String(512), nullable=True)
    email_verified = db.Column(db.Boolean, nullable=False, default=False)
    is_active = db.Column(db.Boolean, nullable=False, default=True)
    
    # Relationships
    addresses = db.relationship("Address", back_populates="user", 
                               cascade="all, delete-orphan", lazy="selectin")
    refresh_sessions = db.relationship("RefreshSession", back_populates="user",
                                      cascade="all, delete-orphan", lazy="selectin")
```

### Cart and Wishlist Models

**Cart Item Interface**
```typescript
interface CartItem {
  slug: string;                     // Product identifier
  title: string;                    // Product name
  price: number;                    // Unit price at time added
  image: string;                    // Product image URL
  category: string;                 // Product category
  quantity: number;                 // Quantity in cart
}

// Example cart state
{
  "items": [
    {
      "slug": "ryzen-9-7950x",
      "title": "AMD Ryzen 9 7950X", 
      "price": 599,
      "image": "https://images.unsplash.com/...",
      "category": "Processors",
      "quantity": 1
    }
  ],
  "itemCount": 1,
  "subtotal": 599
}
```

**Wishlist Item Interface**
```typescript
interface WishlistItem {
  slug: string;                     // Product identifier
  title: string;                    // Product name
  price: number;                    // Current price
  image: string;                    // Product image URL
  category: string;                 // Product category
  brand: string;                    // Product brand
  availability: Availability;       // Current stock status
}
```

### Future E-commerce Models (Planned)

**Order Model Interface**
```typescript
interface Order {
  id: number;
  orderNumber: string;              // Human-readable order ID
  userId: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
  
  // Financial
  subtotal: number;
  taxTotal: number;
  shippingTotal: number;
  discountTotal: number;
  total: number;
  
  // Items
  items: OrderItem[];
  
  // Addresses
  shippingAddress: OrderAddress;
  billingAddress: OrderAddress;
  
  // Tracking
  trackingNumber?: string;
  trackingUrl?: string;
  shippedAt?: string;
  deliveredAt?: string;
  
  // Metadata
  createdAt: string;
  updatedAt: string;
}

type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
type FulfillmentStatus = 'unfulfilled' | 'partial' | 'fulfilled';
```

---

## 15. Storage

### Current Storage Implementation

**Image Storage Strategy**
- **Current**: External URLs (Unsplash for demo)
- **Production Plan**: Amazon S3 with CloudFront CDN
- **Local Development**: Public folder for uploaded images

**User-Generated Content**
- **Profile Pictures**: Stored as URLs in user.avatar_url
- **Not Implemented**: Image upload functionality
- **Future**: S3 integration with image processing pipeline

### Static Assets

**Current Static Files**
```
public/
├── favicon.ico                    # Site favicon
├── images/                        # Static images (none currently)
└── icons/                         # UI icons (none currently - using Lucide React)
```

**Image Optimization**
- **Next.js Image Component**: Automatic optimization and lazy loading
- **Remote Pattern Configuration**: Whitelist for external image domains
- **Future CDN**: CloudFront integration for global image delivery

### Persistent Data Storage

**Local Storage Usage**
- **Wishlist Data**: Persisted with versioned key `samcart:wishlist:v1`
- **Theme Preference**: Handled by next-themes
- **Cart Data**: In-memory only (session-based)

**Database Storage**
- **User Data**: MySQL with proper normalization
- **Session Data**: JWT refresh tokens in database with expiration
- **Future**: Product catalog, orders, inventory in database

### Future Storage Architecture (AWS)

**S3 Bucket Structure (Planned)**
```
samcart-assets/
├── products/
│   ├── images/
│   │   ├── original/              # Full-resolution images
│   │   ├── thumbnails/            # Grid view images  
│   │   └── variants/              # Different sizes/crops
│   └── documents/                 # Product manuals, specs
├── users/
│   ├── avatars/                   # Profile pictures
│   └── documents/                 # User-uploaded files
└── content/
    ├── categories/                # Category images
    ├── banners/                   # Marketing banners
    └── cms/                       # Content management images
```

**Image Processing Pipeline (Planned)**
1. **Upload**: Direct upload to S3 with presigned URLs
2. **Processing**: Lambda function for resizing and optimization
3. **CDN**: CloudFront distribution for global delivery
4. **Optimization**: WebP conversion, lazy loading, progressive images

**Database Storage Scaling**
- **Current**: Single MySQL instance
- **Production**: Amazon RDS with Multi-AZ deployment
- **Future**: Read replicas for scaling read operations
- **Caching**: Redis for session data and frequent queries

---

## 16. Local Storage

### Frontend Local Storage Usage

**Wishlist Persistence**
```typescript
// Storage key with versioning
const STORAGE_KEY = "samcart:wishlist:v1";

// Data structure stored
interface StoredWishlistData {
  items: WishlistItem[];
  version: string;
  lastUpdated: string;
}
```

**Theme Preference Storage**
```typescript
// Managed by next-themes library
// Key: "theme" 
// Values: "light" | "dark" | "system"
```

**Storage Keys Inventory**
| Key | Purpose | Data Type | Lifetime | Status |
|-----|---------|-----------|----------|---------|
| `samcart:wishlist:v1` | Wishlist items | WishlistItem[] | Persistent | ✅ Implemented |
| `theme` | Theme preference | string | Persistent | ✅ Implemented |
| `samcart:cart:v1` | Shopping cart | CartItem[] | Session | 🟡 Future consideration |
| `samcart:search:recent` | Recent searches | string[] | 30 days | ❌ Not implemented |
| `samcart:preferences` | User preferences | UserPreferences | Persistent | ❌ Not implemented |

### Storage Management Patterns

**Hydration Safety Pattern**
```typescript
// Prevent SSR/client mismatch
const [hydrated, setHydrated] = useState(false);

useEffect(() => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      setData(data);
    }
  } catch (error) {
    console.warn('Failed to load from localStorage:', error);
  } finally {
    setHydrated(true);
  }
}, []);

// Only persist after hydration
useEffect(() => {
  if (!hydrated) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Failed to save to localStorage:', error);
  }
}, [data, hydrated]);
```

**Error Handling Strategy**
- **Quota Exceeded**: Graceful degradation without breaking functionality
- **Private Browsing**: Storage operations wrapped in try/catch
- **Corrupt Data**: JSON parsing errors handled with fallback to empty state
- **Version Migration**: Future data format changes supported

### Cart Storage Strategy

**Current Implementation**: In-memory only
- **Pros**: Encourages quick checkout, no storage conflicts
- **Cons**: Lost on page refresh, not persistent across sessions

**Future Considerations**
```typescript
// Potential cart persistence
interface CartStorageOptions {
  strategy: 'memory' | 'localStorage' | 'sessionStorage' | 'indexedDB';
  expiration: number;              // Minutes before auto-clear
  syncWithServer: boolean;         // For authenticated users
}
```

### Data Migration Strategy

**Version Management**
```typescript
// Storage versioning for data migration
const CURRENT_VERSION = "v1";

function migrateWishlistData(stored: any): WishlistItem[] {
  if (!stored.version || stored.version !== CURRENT_VERSION) {
    // Perform migration logic
    return migrateFromPreviousVersion(stored);
  }
  return stored.items;
}
```

### Future Database Integration

**Planned User Preference Sync**
```typescript
// Sync local storage with user account
interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  currency: string;
  language: string;
  notifications: NotificationPreferences;
  privacy: PrivacyPreferences;
}

// Sync strategy: Local first, server backup
// - Save immediately to localStorage for performance
// - Sync to server in background for cross-device consistency
// - On login, merge server and local preferences
```

---

## 17. Environment Variables

### Frontend Environment Variables

| Variable | Purpose | Required | Default | Example | Future AWS |
|----------|---------|----------|---------|---------|------------|
| `NEXT_PUBLIC_API_BASE_URL` | Backend API URL | ✅ | `http://localhost:5000` | `https://api.samcart.com` | ALB URL |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe public key | ❌ | - | `pk_test_...` | Secrets Manager |
| `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` | GA tracking ID | ❌ | - | `G-XXXXXXXXXX` | Parameter Store |
| `NEXT_PUBLIC_SENTRY_DSN` | Error tracking | ❌ | - | `https://...@sentry.io/...` | Parameter Store |
### Backend Environment Variables

| Variable | Purpose | Required | Default | Example | Future AWS |
|----------|---------|----------|---------|---------|------------|
| `SECRET_KEY` | Flask app secret | ✅ | `change-me` | `super-secret-key-here` | Secrets Manager |
| `JWT_SECRET_KEY` | JWT signing key | ❌ | Uses SECRET_KEY | `jwt-specific-secret` | Secrets Manager |
| `DATABASE_URL` | MySQL connection | ✅ | `mysql+pymysql://root:password@localhost:3306/samcart` | `mysql://user:pass@rds-host:3306/samcart` | RDS connection string |
| `ACCESS_TOKEN_EXPIRES_MINUTES` | Token lifetime | ❌ | `15` | `30` | Parameter Store |
| `REFRESH_TOKEN_EXPIRES_DAYS` | Refresh lifetime | ❌ | `30` | `7` | Parameter Store |
| `PASSWORD_RESET_TOKEN_EXPIRES_MINUTES` | Reset token lifetime | ❌ | `30` | `60` | Parameter Store |
| `EMAIL_VERIFICATION_TOKEN_EXPIRES_HOURS` | Verification lifetime | ❌ | `24` | `48` | Parameter Store |
| `FRONTEND_ORIGIN` | CORS allowed origin | ❌ | `http://localhost:3000` | `https://samcart.com` | Parameter Store |
| `COOKIE_SECURE` | HTTPS cookie flag | ❌ | `false` | `true` | Parameter Store |
| `COOKIE_SAMESITE` | Cookie SameSite policy | ❌ | `Lax` | `None` | Parameter Store |
| `SHOW_DEV_TOKENS` | Debug token display | ❌ | `true` | `false` | Parameter Store |
| `APP_ENV` | Environment name | ❌ | `development` | `production` | Parameter Store |
| `SMTP_HOST` | Email server host | ❌ | - | `smtp.amazonaws.com` | SES configuration |
| `SMTP_PORT` | Email server port | ❌ | `587` | `587` | SES configuration |
| `SMTP_USERNAME` | Email auth user | ❌ | - | `AKIA...` | Secrets Manager |
| `SMTP_PASSWORD` | Email auth pass | ❌ | - | `secret-key` | Secrets Manager |
| `SMTP_FROM_EMAIL` | Sender email | ❌ | - | `noreply@samcart.com` | Parameter Store |

### Environment File Examples

**Frontend `.env.example`**
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
```

**Backend `.env.example`**
```env
# Application
SECRET_KEY=your-secret-key-here
DATABASE_URL=mysql+pymysql://root:password@localhost:3306/samcart

# JWT Configuration
JWT_SECRET_KEY=your-jwt-secret-here
ACCESS_TOKEN_EXPIRES_MINUTES=15
REFRESH_TOKEN_EXPIRES_DAYS=30

# Password Reset & Email Verification
PASSWORD_RESET_TOKEN_EXPIRES_MINUTES=30
EMAIL_VERIFICATION_TOKEN_EXPIRES_HOURS=24

# CORS & Security
FRONTEND_ORIGIN=http://localhost:3000
COOKIE_SECURE=false
COOKIE_SAMESITE=Lax

# Development
SHOW_DEV_TOKENS=true
APP_ENV=development

# Email (Optional - for production)
SMTP_HOST=
SMTP_PORT=587
SMTP_USERNAME=
SMTP_PASSWORD=
SMTP_FROM_EMAIL=noreply@samcart.com
```

### AWS Secrets Management Strategy

**Secrets Manager** (for sensitive data)
- Database passwords
- JWT signing keys
- API keys (Stripe, etc.)
- SMTP credentials

**Parameter Store** (for configuration)
- Feature flags
- Non-sensitive configuration
- Environment-specific settings
- Public API keys

**Environment Variable Loading**
```python
# Current loading in backend/app/config/settings.py
def _env(name: str, default: str) -> str:
    value = os.getenv(name)
    if value is None:
        return default
    
    cleaned = value.strip().strip('"').strip("'")
    if cleaned.startswith(f"{name}="):
        cleaned = cleaned.split("=", 1)[1].strip().strip('"').strip("'")
    return cleaned or default
```

### Security Best Practices

**Development Security**
- `.env` files in `.gitignore`
- Example files show format without real values
- No hardcoded secrets in source code

**Production Security**
- All secrets in AWS Secrets Manager
- IAM roles for service access
- Environment separation (dev/staging/prod)
- Secret rotation capability

---

## 18. Security

### Authentication Security

**Password Security** ✅ **Production Ready**
```python
# bcrypt implementation with 12 salt rounds
import bcrypt

def hash_password(password: str) -> str:
    return bcrypt.hashpw(
        password.encode('utf-8'), 
        bcrypt.gensalt(rounds=12)  # Industry standard
    ).decode('utf-8')

def verify_password(password: str, password_hash: str) -> bool:
    return bcrypt.checkpw(
        password.encode('utf-8'), 
        password_hash.encode('utf-8')
    )
```

**JWT Security** ✅ **Production Ready**
- **Access tokens**: Short-lived (15 minutes)
- **Refresh tokens**: HttpOnly cookies with SameSite protection
- **Token rotation**: New refresh token on each renewal
- **Session tracking**: Database-backed revocation support

### Transport Security

**HTTPS Configuration** 🟡 **Development Only**
- **Current**: HTTP in development
- **Production**: HTTPS enforced with proper certificates
- **Cookie Security**: `Secure` flag enabled in production
- **HSTS**: HTTP Strict Transport Security headers needed

### Input Validation Security

**Backend Validation** ✅ **Implemented**
```python
from email_validator import validate_email
from app.utils.validators import ValidationError

def validate_registration_data(data):
    errors = {}
    
    # Email validation
    try:
        valid = validate_email(data.get('email', ''))
        data['email'] = valid.email
    except:
        errors['email'] = ['Invalid email format']
    
    # Password validation  
    password = data.get('password', '')
    if len(password) < 8:
        errors['password'] = ['Password must be at least 8 characters']
    
    if errors:
        raise ValidationError(errors)
```

**Frontend Validation** ✅ **Implemented**
```typescript
// Client-side validation in forms
const validateEmail = (email: string): string | null => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  return null;
};
```

### CORS Security

**CORS Configuration** ✅ **Properly Configured**
```python
from flask_cors import CORS

cors.init_app(
    app,
    supports_credentials=True,  # For cookies
    resources={
        r"/api/*": {
            "origins": [app.config["FRONTEND_ORIGIN"]]  # Specific origin only
        }
    },
)
```

### SQL Injection Prevention

**ORM Protection** ✅ **Implemented**
- **SQLAlchemy**: Parameterized queries by default
- **No raw SQL**: All queries through ORM
- **Input sanitization**: Data validation before database operations

### XSS Prevention

**React Built-in Protection** ✅ **Implemented**
- **JSX Escaping**: Automatic escaping of user content
- **No dangerouslySetInnerHTML**: Avoided in user-generated content
- **Input sanitization**: Server-side validation and sanitization

### CSRF Protection

**SameSite Cookie Protection** ✅ **Implemented**
```python
# Cookie configuration
response.set_cookie(
    "samcart_refresh_token",
    refresh_token,
    httponly=True,                    # JavaScript inaccessible
    secure=app.config["COOKIE_SECURE"], # HTTPS only in production
    samesite=app.config["COOKIE_SAMESITE"], # CSRF protection
    path="/",
)
```

### Session Security

**Session Management** ✅ **Production Ready**
- **Refresh session tracking**: Database-backed with revocation
- **Session rotation**: New sessions on token refresh
- **Concurrent session limits**: Can be implemented per user
- **Session expiry**: Configurable lifetimes

### Data Security

**Sensitive Data Handling** ✅ **Implemented**
- **No password storage**: Only bcrypt hashes stored
- **Token hashing**: Refresh tokens hashed in database
- **PII protection**: Personal data properly secured

### Security Headers (Future Implementation)

**Recommended Headers** ❌ **Not Implemented**
```typescript
// Future security headers
const securityHeaders = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' https:; script-src 'self'",
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin'
};
```

### Rate Limiting (Future Implementation)

**Planned Rate Limiting** ❌ **Not Implemented**
- **Login attempts**: 5 attempts per 15 minutes
- **Registration**: 3 attempts per hour per IP
- **API requests**: 100 requests per minute per user
- **Password reset**: 3 requests per hour per email

### Security Audit Status

| Security Aspect | Status | Production Ready | Notes |
|-----------------|--------|------------------|-------|
| Password Hashing | ✅ Complete | ✅ Yes | bcrypt with 12 rounds |
| JWT Implementation | ✅ Complete | ✅ Yes | Secure token handling |
| Input Validation | ✅ Complete | ✅ Yes | Server & client validation |
| SQL Injection Prevention | ✅ Complete | ✅ Yes | ORM-based queries |
| XSS Prevention | ✅ Complete | ✅ Yes | React built-in protection |
| CSRF Protection | ✅ Complete | ✅ Yes | SameSite cookies |
| CORS Configuration | ✅ Complete | ✅ Yes | Specific origin allowed |
| HTTPS Enforcement | 🟡 Dev only | ❌ No | Needs production setup |
| Security Headers | ❌ Missing | ❌ No | CSP, HSTS, etc. needed |
| Rate Limiting | ❌ Missing | ❌ No | DoS protection needed |
| Session Management | ✅ Complete | ✅ Yes | Database-backed sessions |
| Error Handling | ✅ Complete | ✅ Yes | No sensitive data leaked |

### Security Recommendations for Production

**High Priority**
1. **HTTPS enforcement** with proper SSL certificates
2. **Security headers** implementation (CSP, HSTS, etc.)
3. **Rate limiting** for authentication endpoints
4. **Monitoring** for suspicious activity

**Medium Priority**
1. **Multi-factor authentication** for admin accounts
2. **IP allowlisting** for admin panel access
3. **Audit logging** for administrative actions
4. **Automated security scanning** in CI/CD

**Low Priority**
1. **OAuth integration** for third-party login
2. **Device management** for user sessions
3. **Advanced threat detection**
4. **Penetration testing**

---

## 19. Error Handling

### Frontend Error Handling Architecture

**Error Boundary Implementation**
```typescript
// Global error boundary for React component errors
class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Future: Send to error tracking service (Sentry)
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

**API Error Handling**
```typescript
// Centralized API error handling in AuthContext
const authFetch = async <T>(path: string, init?: RequestInit): Promise<T> => {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        'Authorization': accessToken ? `Bearer ${accessToken}` : undefined,
        'Content-Type': 'application/json',
        ...init?.headers,
      },
    });

    if (response.status === 401 && accessToken) {
      // Automatic token refresh on 401
      const newToken = await refreshToken();
      if (newToken) {
        return authFetch(path, init); // Retry once
      }
    }

    if (!response.ok) {
      const errorData = await response.json();
      throw new APIError(errorData.message || 'Request failed', response.status);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof APIError) throw error;
    throw new APIError('Network error', 0);
  }
};
```

### Error Types and Classification

**Custom Error Classes**
```typescript
class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
    public field?: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

class ValidationError extends Error {
  constructor(
    message: string,
    public errors: Record<string, string[]>
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

class AuthenticationError extends Error {
  constructor(message: string = 'Authentication required') {
    super(message);
    this.name = 'AuthenticationError';
  }
}
```

### HTTP Status Code Handling

| Status Code | Error Type | User Message | Action |
|-------------|------------|--------------|--------|
| **400** | Bad Request | "Please check your input and try again" | Show validation errors |
| **401** | Unauthorized | "Please log in to continue" | Redirect to login |
| **403** | Forbidden | "You don't have permission to access this" | Show access denied |
| **404** | Not Found | "The requested page was not found" | Show 404 page |
| **409** | Conflict | "This email address is already in use" | Show field error |
| **422** | Validation Error | "Please fix the errors below" | Highlight fields |
| **429** | Rate Limited | "Too many requests, please try again later" | Show rate limit notice |
| **500** | Server Error | "Something went wrong, please try again" | Show generic error |
| **503** | Service Unavailable | "Service temporarily unavailable" | Show maintenance page |

### Backend Error Handling

**Standardized Error Responses**
```python
# Standard error response format
def error(message: str, code: int = 400, errors: dict = None) -> Response:
    response_data = {
        "success": False,
        "message": message
    }
    
    if errors:
        response_data["errors"] = errors
        
    return jsonify(response_data), code

# Usage in routes
@auth_bp.route("/register", methods=["POST"])
def register():
    try:
        data = request.get_json()
        user = register_user(data)
        return success("Registration successful", user=user.to_dict())
    except ValidationError as e:
        return error("Validation failed", code=422, errors=e.errors)
    except ServiceError as e:
        return error(str(e), code=409)
    except Exception as e:
        current_app.logger.error(f"Registration error: {e}")
        return error("Registration failed", code=500)
```

**Exception Hierarchy**
```python
class ServiceError(Exception):
    """Base exception for business logic errors"""
    pass

class ValidationError(ServiceError):
    def __init__(self, errors: dict):
        self.errors = errors
        super().__init__("Validation failed")

class DuplicateEmailError(ServiceError):
    def __init__(self, email: str):
        super().__init__(f"Email {email} is already registered")

class InvalidCredentialsError(ServiceError):
    def __init__(self):
        super().__init__("Invalid email or password")

class TokenExpiredError(ServiceError):
    def __init__(self):
        super().__init__("Token has expired")
```

### User-Facing Error Messages

**Form Validation Errors**
```typescript
interface FieldError {
  field: string;
  message: string;
}

const ErrorMessages = {
  REQUIRED_FIELD: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
  PASSWORD_MISMATCH: 'Passwords do not match',
  INVALID_PHONE: 'Please enter a valid phone number',
  EMAIL_ALREADY_EXISTS: 'This email address is already registered',
  INVALID_CREDENTIALS: 'Invalid email or password',
  ACCOUNT_NOT_VERIFIED: 'Please verify your email address before logging in'
};
```

**Toast Notification System**
```typescript
// Toast notification for user feedback
interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
}

const useToast = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  
  const showError = (message: string, title: string = 'Error') => {
    const toast: Toast = {
      id: Date.now().toString(),
      type: 'error',
      title,
      message,
      duration: 5000
    };
    setToasts(prev => [...prev, toast]);
  };
  
  // Auto-remove toasts after duration
  useEffect(() => {
    const timers = toasts.map(toast => {
      if (toast.duration) {
        return setTimeout(() => {
          setToasts(prev => prev.filter(t => t.id !== toast.id));
        }, toast.duration);
      }
    });
    
    return () => timers.forEach(timer => timer && clearTimeout(timer));
  }, [toasts]);
  
  return { toasts, showError, showSuccess, showWarning };
};
```
### Error Recovery Strategies

**Network Error Recovery**
```typescript
// Automatic retry with exponential backoff
const retryRequest = async (
  fn: () => Promise<any>, 
  maxRetries: number = 3, 
  delay: number = 1000
): Promise<any> => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
    }
  }
};
```

**Fallback UI Components**
```typescript
// Fallback components for different error states
const ErrorFallback = ({ error, resetError }: ErrorFallbackProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2>Something went wrong</h2>
        <p className="text-muted">We apologize for the inconvenience</p>
        <Button onClick={resetError} variant="primary">
          Try Again
        </Button>
      </div>
    </div>
  );
};

const NotFoundPage = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <h1 className="text-6xl font-bold text-muted">404</h1>
      <h2>Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <Button as={Link} to="/" variant="primary">
        Return Home
      </Button>
    </div>
  </div>
);
```

### Production Error Monitoring

**Future Error Tracking Integration**
```typescript
// Sentry integration (planned)
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 0.1,
});

// Custom error reporting
const reportError = (error: Error, context?: Record<string, any>) => {
  Sentry.captureException(error, {
    tags: context,
    level: 'error'
  });
};
```

---

## 20. Business Logic

### Shopping Cart Logic

**Cart State Management** ✅ **Complete**
```typescript
// Add item to cart with quantity management
const addItem = (product: Product, quantity = 1) => {
  setItems(current => {
    const existing = current.find(item => item.slug === product.slug);
    if (existing) {
      // Update quantity if item already exists
      return current.map(item =>
        item.slug === product.slug
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    }
    // Add new item
    return [...current, {
      slug: product.slug,
      title: product.title,
      price: product.price,
      image: product.image,
      category: product.category,
      quantity,
    }];
  });
};

// Calculate totals
const subtotal = useMemo(
  () => items.reduce((total, item) => total + (item.price * item.quantity), 0),
  [items]
);

const itemCount = useMemo(
  () => items.reduce((total, item) => total + item.quantity, 0),
  [items]
);
```

### Wishlist Logic

**Wishlist Management** ✅ **Complete**
```typescript
// Toggle wishlist item with persistence
const toggle = (product: Product) => {
  setItems(current => {
    const exists = current.some(item => item.slug === product.slug);
    if (exists) {
      // Remove from wishlist
      return current.filter(item => item.slug !== product.slug);
    }
    // Add to wishlist
    return [toWishlistItem(product), ...current];
  });
};

// Automatic localStorage persistence
useEffect(() => {
  if (!hydrated) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Handle storage errors gracefully
  }
}, [items, hydrated]);
```

### Checkout Logic

**Checkout Flow** 🟡 **UI Complete, Backend Missing**
```typescript
// Current checkout steps (UI only)
enum CheckoutStep {
  SHIPPING = 'shipping',
  PAYMENT = 'payment', 
  REVIEW = 'review',
  CONFIRMATION = 'confirmation'
}

// Future order creation logic (not implemented)
const createOrder = async (orderData: OrderPayload): Promise<Order> => {
  // This will integrate with:
  // 1. Inventory checking
  // 2. Payment processing (Stripe)
  // 3. Order creation in database
  // 4. Email confirmation
  // 5. Inventory reduction
};
```

### Inventory Logic (Future Implementation)

**Stock Management** ❌ **Not Implemented**
```typescript
// Planned inventory business logic
interface InventoryService {
  checkAvailability(productId: string, quantity: number): Promise<boolean>;
  reserveStock(productId: string, quantity: number): Promise<ReservationId>;
  releaseReservation(reservationId: ReservationId): Promise<void>;
  updateStock(productId: string, quantity: number): Promise<void>;
  getStockLevel(productId: string): Promise<number>;
}

// Stock reservation during checkout
const reserveCartItems = async (cartItems: CartItem[]): Promise<Reservation[]> => {
  const reservations = [];
  for (const item of cartItems) {
    const available = await checkAvailability(item.slug, item.quantity);
    if (!available) {
      throw new Error(`${item.title} is not available in the requested quantity`);
    }
    const reservation = await reserveStock(item.slug, item.quantity);
    reservations.push(reservation);
  }
  return reservations;
};
```

### Product Filtering Logic

**Filter Implementation** ✅ **Basic Version Complete**
```typescript
// Product filtering (currently client-side)
interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  availability?: Availability[];
  brands?: string[];
  rating?: number;
  sortBy?: 'price_asc' | 'price_desc' | 'rating' | 'newest';
}

const filterProducts = (products: Product[], filters: ProductFilters): Product[] => {
  return products.filter(product => {
    // Category filter
    if (filters.category && product.categorySlug !== filters.category) {
      return false;
    }
    
    // Price range filter
    if (filters.minPrice && product.price < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice && product.price > filters.maxPrice) {
      return false;
    }
    
    // Availability filter
    if (filters.availability && !filters.availability.includes(product.availability)) {
      return false;
    }
    
    // Brand filter
    if (filters.brands && !filters.brands.includes(product.brand)) {
      return false;
    }
    
    // Rating filter
    if (filters.rating && product.rating < filters.rating) {
      return false;
    }
    
    return true;
  }).sort(applySorting(filters.sortBy));
};
```

### User Account Logic

**Profile Management** ✅ **Complete**
```typescript
// Address management business logic
const setDefaultAddress = async (addressId: number): Promise<void> => {
  // 1. Unset current default for user
  // 2. Set new address as default
  // 3. Update UI state
  
  const addresses = await authFetch<Address[]>('/api/auth/addresses');
  const updatedAddresses = addresses.map(addr => ({
    ...addr,
    is_default: addr.id === addressId
  }));
  
  // Update backend
  await authFetch(`/api/auth/addresses/${addressId}`, {
    method: 'PUT',
    body: JSON.stringify({ is_default: true })
  });
};
```

### Order Processing Logic (Future Implementation)

**Order Workflow** ❌ **Not Implemented**
```typescript
// Future order processing workflow
enum OrderStatus {
  DRAFT = 'draft',
  PENDING = 'pending', 
  CONFIRMED = 'confirmed',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded'
}

const processOrder = async (order: Order): Promise<void> => {
  // Order lifecycle management
  switch (order.status) {
    case OrderStatus.PENDING:
      await confirmPayment(order);
      await updateOrderStatus(order.id, OrderStatus.CONFIRMED);
      break;
      
    case OrderStatus.CONFIRMED:
      await allocateInventory(order);
      await updateOrderStatus(order.id, OrderStatus.PROCESSING);
      break;
      
    case OrderStatus.PROCESSING:
      await createShipment(order);
      await updateOrderStatus(order.id, OrderStatus.SHIPPED);
      break;
  }
};
```

### Payment Processing Logic (Future Implementation)

**Stripe Integration** ❌ **Not Implemented**
```typescript
// Planned Stripe payment processing
const processPayment = async (paymentIntent: string, orderData: OrderData): Promise<PaymentResult> => {
  try {
    // 1. Confirm payment with Stripe
    const result = await stripe.confirmCardPayment(paymentIntent);
    
    if (result.error) {
      throw new PaymentError(result.error.message);
    }
    
    // 2. Create order in database
    const order = await createOrder({
      ...orderData,
      paymentIntentId: result.paymentIntent.id,
      status: 'confirmed'
    });
    
    // 3. Reduce inventory
    await updateInventory(orderData.items);
    
    // 4. Send confirmation email
    await sendOrderConfirmation(order);
    
    return { success: true, order };
    
  } catch (error) {
    // Handle payment failures
    await handlePaymentError(error, orderData);
    throw error;
  }
};
```

### Business Rules

**Current Business Logic Status**
- ✅ **Cart Management**: Add, remove, update quantities
- ✅ **Wishlist Management**: Save, remove, persist across sessions  
- ✅ **User Authentication**: Registration, login, profile management
- ✅ **Address Management**: CRUD operations for shipping addresses
- 🟡 **Product Browsing**: Static data, filtering, search (basic)
- ❌ **Inventory Management**: Stock tracking, reservations
- ❌ **Order Processing**: Creation, payment, fulfillment
- ❌ **Payment Processing**: Stripe integration
- ❌ **Email Notifications**: SMTP not configured
- ❌ **Product Reviews**: Rating and review system
- ❌ **Discount System**: Coupons and promotions

**Key Business Rules to Implement**
1. **Inventory Constraints**: Prevent overselling
2. **Pricing Rules**: Handle discounts, taxes, shipping
3. **Order Limits**: Minimum/maximum order quantities
4. **Customer Segmentation**: Different pricing for customer types
5. **Geographic Restrictions**: Shipping limitations by region
6. **Return Policy**: Order modification and cancellation rules

---

## 21. Assets

### Current Asset Management

**Static Assets Location**
```
public/
├── favicon.ico                    # Site favicon (default Next.js)
├── next.svg                       # Next.js logo (unused)
└── vercel.svg                     # Vercel logo (unused)
```

**Image Sources**
- **Product Images**: Unsplash via remote URLs
- **Category Images**: Unsplash via remote URLs  
- **Hero Images**: Unsplash via remote URLs
- **Brand Assets**: None currently

### Image Configuration

**Next.js Image Optimization**
```typescript
// next.config.ts
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https", 
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "www.lapcare.com",
      },
    ],
  },
};
```

**Image Usage Pattern**
```typescript
// Optimized image component usage
import Image from 'next/image';

<Image
  src={product.image}
  alt={product.title}
  width={400}
  height={300}
  className="rounded-lg object-cover"
  priority={false}  // Lazy loading by default
  placeholder="blur" // Future: Add blur data URLs
/>
```

### Font Assets

**Typography Stack**
```css
/* Custom fonts loaded via CSS */
body {
  font-family: Geist, Satoshi, system-ui, sans-serif;
}

/* Font loading strategy */
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Satoshi:wght@400;500;600;700&display=swap');
```

**Future Font Optimization**
- **Self-hosted fonts**: Move to local font files
- **Font display**: Implement `font-display: swap`
- **Preload fonts**: Critical font preloading
- **Variable fonts**: Consider variable font versions

### Icon System

**Icon Library**
- **Current**: Lucide React icons
- **Usage**: Consistent icon set across all components
- **Customization**: Size and color via Tailwind classes

```typescript
// Icon usage example
import { ShoppingCart, Heart, User, Search } from 'lucide-react';

<ShoppingCart className="w-5 h-5 text-ink" />
<Heart className="w-4 h-4 text-muted hover:text-forest" />
```

**Icon Inventory**
| Icon | Purpose | Component Usage |
|------|---------|-----------------|
| ShoppingCart | Cart indicator | Header, Cart buttons |
| Heart | Wishlist toggle | Product cards, Wishlist |
| User | User menu | Header, Account |
| Search | Search functionality | Header, Shop |
| Menu | Mobile navigation | Header |
| X | Close actions | Modals, Mobile menu |
| ChevronDown | Dropdowns | Filters, Menus |
| Star | Product ratings | Product cards |
| Truck | Shipping info | Cart, Checkout |
| CreditCard | Payment | Checkout |

### Future Asset Management Strategy

**AWS S3 Integration (Planned)**
```
samcart-assets-bucket/
├── products/
│   ├── images/
│   │   ├── thumbnails/           # 300x300 grid images
│   │   ├── medium/               # 600x600 product pages
│   │   ├── large/                # 1200x1200 detail views
│   │   └── original/             # Full resolution
│   └── videos/                   # Product demo videos
├── categories/
│   ├── banners/                  # Category page headers
│   └── thumbnails/               # Category grid images
├── content/
│   ├── hero/                     # Homepage hero images
│   ├── about/                    # Brand story images
│   └── marketing/                # Promotional banners
└── user-generated/
    ├── avatars/                  # Profile pictures
    └── reviews/                  # Review images
```

**Image Processing Pipeline (Planned)**
1. **Upload**: Direct S3 upload with presigned URLs
2. **Processing**: AWS Lambda for automatic resizing
3. **Optimization**: WebP conversion, compression
4. **CDN**: CloudFront distribution for global delivery
5. **Backup**: Cross-region replication

**Content Delivery Network**
- **CloudFront**: Global CDN for fast asset delivery
- **Edge Locations**: Reduced latency worldwide
- **Caching Strategy**: Long cache times for assets
- **Compression**: Automatic Gzip/Brotli compression

### Brand Asset Requirements (Missing)

**Logo Assets Needed**
- **Primary Logo**: Main brand logo (SVG + PNG)
- **Icon Logo**: Favicon and app icons
- **Wordmark**: Text-only logo variant
- **White Logo**: Version for dark backgrounds

**Brand Colors**
- **Forest Accent**: #1F4D3A (primary brand color)
- **Soft Gold**: #C8A96A (premium accent)
- **Warm Canvas**: #FAFAF8 (background)
- **Charcoal Ink**: #1E1E1E (text)

**Marketing Assets Needed**
- **Hero Images**: Homepage banner images
- **Category Banners**: Category page headers
- **Email Templates**: Transactional email designs
- **Social Media**: Profile images, cover photos

### Performance Considerations

**Image Optimization Strategy**
- **Next.js Image**: Automatic optimization and lazy loading
- **WebP Format**: Modern format with fallbacks
- **Responsive Images**: Multiple sizes for different viewports
- **Placeholder Strategy**: Blur-up loading effect

**Asset Loading Performance**
- **Critical Assets**: Preload above-the-fold images
- **Lazy Loading**: Below-the-fold image lazy loading
- **Progressive Loading**: Incremental image quality
- **Caching Strategy**: Long cache times with versioning

**Future Performance Metrics**
- **Largest Contentful Paint (LCP)**: Target < 2.5s
- **First Input Delay (FID)**: Target < 100ms  
- **Cumulative Layout Shift (CLS)**: Target < 0.1

---

## 22. Performance

### Current Performance Status

**Next.js Optimization Features** ✅ **Implemented**
- **Automatic Code Splitting**: Route-based splitting
- **Image Optimization**: Next.js Image component with lazy loading
- **Font Optimization**: Google Fonts optimization
- **Static Generation**: Build-time pre-rendering where possible
- **Tree Shaking**: Unused code elimination

### Rendering Strategies

**Current Rendering Patterns**
```typescript
// Static generation for product pages (ready for implementation)
export async function generateStaticParams() {
  const products = await getProducts(); // Future API call
  return products.map(product => ({
    slug: product.slug
  }));
}

// Server-side rendering for dynamic content (ready)
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);
  return {
    title: product.title,
    description: product.description
  };
}
```

**Rendering Strategy by Route**
| Route | Strategy | Reasoning | Status |
|-------|----------|-----------|--------|
| `/` | Static (ISR) | Homepage content changes infrequently | 🟡 Ready |
| `/shop` | ISR | Product catalog with periodic updates | 🟡 Ready |
| `/category/[slug]` | Static | Category pages are stable | 🟡 Ready |
| `/product/[slug]` | ISR | Product details with inventory updates | 🟡 Ready |
| `/cart` | Client-side | Dynamic user-specific content | ✅ Current |
| `/checkout` | Client-side | Sensitive user data | ✅ Current |
| `/account/*` | Client-side | Private user data | ✅ Current |
| `/admin/*` | Client-side | Real-time admin data | ✅ Current |

### Frontend Performance Optimizations

**Code Splitting Implementation**
```typescript
// Dynamic imports for large components
const AdminDashboard = dynamic(() => import('@/components/admin/AdminDashboard'), {
  loading: () => <DashboardSkeleton />,
  ssr: false // Admin panel doesn't need SSR
});

const CheckoutForm = dynamic(() => import('@/components/checkout/CheckoutForm'), {
  loading: () => <CheckoutSkeleton />
});
```

**Bundle Analysis** (Future Implementation)
```json
// package.json scripts for bundle analysis
{
  "scripts": {
    "analyze": "ANALYZE=true next build",
    "build:analyze": "npm run build && npm run analyze"
  }
}
```

### Image Performance

**Optimization Strategy** ✅ **Implemented**
```typescript
// Optimized image loading with Next.js Image
<Image
  src={product.image}
  alt={product.title}
  width={400}
  height={300}
  priority={isAboveFold}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..." // Future: Generate blur data
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
/>
```

**Future Image Optimizations**
- **WebP Format**: Automatic format selection based on browser support
- **Blur Placeholders**: Generate blur data URLs for smooth loading
- **Responsive Images**: Multiple sizes for different screen sizes
- **CDN Integration**: CloudFront for global image delivery

### Caching Strategy

**Client-Side Caching** ✅ **Basic Implementation**
```typescript
// Service worker for asset caching (future implementation)
const CACHE_NAME = 'samcart-v1';
const STATIC_ASSETS = ['/favicon.ico', '/manifest.json'];

// API response caching (future implementation with React Query)
const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 30 * 60 * 1000, // 30 minutes
  });
};
```

**Server-Side Caching Strategy** (Future Implementation)
```python
# Redis caching for Flask API
import redis
from functools import wraps

redis_client = redis.Redis(host='localhost', port=6379, decode_responses=True)

def cache_result(expiration=300):  # 5 minutes default
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            cache_key = f"{func.__name__}:{hash(str(args) + str(kwargs))}"
            
            # Try to get from cache
            cached = redis_client.get(cache_key)
            if cached:
                return json.loads(cached)
            
            # Execute function and cache result
            result = func(*args, **kwargs)
            redis_client.setex(cache_key, expiration, json.dumps(result))
            return result
        return wrapper
    return decorator

@cache_result(600)  # 10 minutes
def get_product_catalog():
    # Expensive database query
    return query_products()
```

### Database Performance

**Current Optimizations** ✅ **Implemented**
- **Indexed Columns**: Email, foreign keys, frequently queried fields
- **Eager Loading**: SQLAlchemy `selectin` loading for relationships
- **Connection Pooling**: SQLAlchemy connection pool management

**Future Database Optimizations**
```sql
-- Additional indexes for e-commerce queries
CREATE INDEX idx_products_category_active ON products(category_id, is_active);
CREATE INDEX idx_products_price_range ON products(price, is_active);
CREATE INDEX idx_orders_user_status ON orders(user_id, status, created_at);
CREATE INDEX idx_order_items_product ON order_items(product_id, created_at);

-- Full-text search index
CREATE FULLTEXT INDEX idx_products_search ON products(title, description);
```

**Query Optimization Strategy**
```python
# Optimized queries with select_related/prefetch_related equivalent
def get_user_with_addresses(user_id: int):
    return db.session.query(User)\
        .options(selectinload(User.addresses))\
        .filter(User.id == user_id)\
        .first()

# Pagination for large result sets
def get_products_paginated(page: int = 1, per_page: int = 20):
    return db.session.query(Product)\
        .filter(Product.is_active == True)\
        .offset((page - 1) * per_page)\
        .limit(per_page)\
        .all()
```

### API Performance

**Response Optimization** ✅ **Basic Implementation**
```python
# Consistent response format with minimal data transfer
def success(message: str, data=None, **kwargs):
    response_data = {
        "success": True,
        "message": message
    }
    
    if data is not None:
        response_data["data"] = data
        
    response_data.update(kwargs)
    return jsonify(response_data)

# Only include necessary fields in API responses
class UserSchema:
    def to_dict(self, include_sensitive=False):
        data = {
            "id": self.id,
            "first_name": self.first_name,
            "last_name": self.last_name,
            "email": self.email if include_sensitive else None,
            "role": self.role,
            "email_verified": self.email_verified
        }
        return {k: v for k, v in data.items() if v is not None}
```

**Future API Optimizations**
- **Response Compression**: Gzip compression for API responses
- **Rate Limiting**: Prevent API abuse and improve stability
- **Request Batching**: Multiple operations in single request
- **GraphQL**: More efficient data fetching for complex queries

### Performance Monitoring

**Current Metrics** (Manual Testing)
- **Page Load Time**: Manual browser testing
- **Bundle Size**: Basic Next.js build analysis
- **Image Loading**: Visual inspection

**Future Performance Monitoring**
```typescript
// Web Vitals monitoring
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

function sendToAnalytics({ name, delta, id }) {
  // Send to Google Analytics or other service
  gtag('event', name, {
    event_category: 'Web Vitals',
    value: Math.round(name === 'CLS' ? delta * 1000 : delta),
    event_label: id,
  });
}

getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getLCP(sendToAnalytics);
getTTFB(sendToAnalytics);
```

**Performance Targets**
| Metric | Target | Current | Status |
|--------|--------|---------|--------|
| **LCP** | < 2.5s | Unknown | 🟡 Needs measurement |
| **FID** | < 100ms | Good | ✅ Likely meeting |
| **CLS** | < 0.1 | Unknown | 🟡 Needs measurement |
| **TTFB** | < 600ms | Unknown | 🟡 Needs measurement |
| **Bundle Size** | < 200KB | ~150KB | ✅ Meeting target |

### Production Performance Plan

**CDN Strategy**
- **CloudFront**: Global content delivery
- **Edge Caching**: Static assets with long cache times
- **Dynamic Content**: Short cache times for API responses

**Server-Side Optimizations**
- **Application Load Balancer**: Distribute traffic across instances
- **Auto Scaling**: Scale based on traffic demands  
- **Database Read Replicas**: Separate read and write operations
- **Caching Layer**: Redis for session data and frequent queries

**Monitoring and Alerting**
- **CloudWatch**: Server and database metrics
- **Application Insights**: Client-side performance monitoring
- **Uptime Monitoring**: Service availability alerts
- **Performance Budgets**: Automated performance regression detection

---

## 23. Current Features

### Feature Implementation Status

**✅ Authentication & User Management** (95% Complete)
- [x] User registration with email verification
- [x] User login with JWT tokens
- [x] Password reset functionality
- [x] Profile management (name, email, phone)
- [x] Address management (multiple addresses per user)
- [x] Role-based access control (USER/ADMIN)
- [x] Session management with refresh tokens
- [x] Account deletion
- [ ] Email SMTP configuration (pending)
**✅ Frontend User Interface** (85% Complete)
- [x] Responsive design (mobile-first)
- [x] Homepage with hero, collections, testimonials
- [x] Product catalog with categories
- [x] Product detail pages with gallery
- [x] Shopping cart with quantity management
- [x] Wishlist with localStorage persistence
- [x] User account dashboard
- [x] Admin interface shell
- [x] Dark/light theme switching
- [x] Premium design system with animations

**✅ Shopping Experience** (70% Complete)
- [x] Product browsing and filtering
- [x] Add to cart functionality
- [x] Wishlist save/remove
- [x] Cart management (add, remove, update)
- [x] Basic checkout UI
- [ ] Payment processing integration
- [ ] Order confirmation and tracking
- [ ] Inventory management

**⚠️ Admin Panel** (25% Complete)
- [x] Admin dashboard layout
- [x] Basic metrics display (mock data)
- [x] Product management UI shell
- [x] Order management UI shell
- [ ] Product CRUD operations backend
- [ ] Inventory tracking
- [ ] Customer management backend
- [ ] Sales analytics backend

**❌ E-commerce Backend** (15% Complete)
- [ ] Product catalog database
- [ ] Inventory management system
- [ ] Order processing system
- [ ] Payment integration (Stripe/PayPal)
- [ ] Email notification system
- [ ] Search and filtering backend

### Feature Checklist by Priority

**P0 - Critical for MVP**
- ✅ User authentication
- ✅ Product browsing
- ✅ Shopping cart
- ❌ Payment processing
- ❌ Order management
- ❌ Email confirmations

**P1 - Important for Launch**
- ✅ Wishlist functionality
- ✅ User profiles
- ❌ Admin product management
- ❌ Inventory tracking
- ❌ Order fulfillment

**P2 - Post-Launch Enhancements**
- ❌ Product reviews
- ❌ Advanced search
- ❌ Marketing tools
- ❌ Analytics dashboard
- ❌ Multi-language support

---

## 24. Missing Features

### Critical Missing Features (Block Production)

**Payment Processing System** ❌
- Stripe integration for credit card processing
- PayPal integration
- Payment method management
- Secure payment form handling
- Payment failure recovery

**E-commerce Database Models** ❌
- Product catalog tables (products, categories, inventory)
- Order processing tables (orders, order_items)
- Customer data (beyond authentication)

**Order Management System** ❌
- Order creation and processing
- Order status tracking
- Fulfillment workflow
- Shipping integration

**Email Service Configuration** ❌
- SMTP service setup (AWS SES)
- Email templates (order confirmation, shipping, etc.)
- Email verification delivery
- Password reset email delivery

### Important Missing Features (Impact User Experience)

**Product Management Backend** ❌
- Admin CRUD for products
- Category management
- Image upload system
- Bulk product operations

**Search and Filtering** ❌
- Full-text product search
- Advanced filtering options
- Search suggestions and autocomplete
- Filter by multiple attributes

**Inventory Management** ❌
- Stock level tracking
- Low stock alerts
- Reserved inventory during checkout
- Automatic stock updates

**Customer Support Features** ❌
- Contact form
- Support ticket system
- FAQ system
- Live chat integration

### Recommended Missing Features (Enhance Functionality)

**Product Review System** ❌
- Customer reviews and ratings
- Review moderation
- Review helpful voting
- Review photos

**Marketing Tools** ❌
- Discount codes and coupons
- Promotional banners
- Email marketing integration
- Abandoned cart recovery

**Analytics and Reporting** ❌
- Sales analytics
- Customer behavior tracking
- Inventory reports
- Financial reporting

**Advanced Features** ❌
- Multi-language support
- Multi-currency support
- Advanced shipping options
- Subscription/recurring orders

### Optional Features (Future Considerations)

**Social Features** ❌
- Social media login
- Product sharing
- Social proof integration

**Mobile App** ❌
- React Native mobile app
- Push notifications
- Mobile-specific features

**Advanced Admin Features** ❌
- Role-based admin permissions
- Audit logs
- Bulk operations
- Advanced reporting

---

## 25. Deployment Requirements

### System Requirements

**Production Environment**
- **Node.js**: Version 18+ (for Next.js 15)
- **Python**: Version 3.9+ (for Flask backend)
- **MySQL**: Version 8.0+ (for database)
- **Redis**: Version 6+ (for caching, future)

**Development Environment**
- **Node.js**: 18+
- **npm**: 9+
- **Python**: 3.9+
- **MySQL**: 8.0+
- **Git**: Latest

### Build Requirements

**Frontend Build**
```bash
# Dependencies
npm install

# Build for production
npm run build

# Start production server
npm run start
```

**Backend Setup**
```bash
# Create virtual environment
python -m venv backend/.venv
source backend/.venv/bin/activate  # Linux/Mac
# backend\.venv\Scripts\activate  # Windows

# Install dependencies
pip install -r backend/requirements.txt

# Initialize database
flask db upgrade

# Seed roles
flask init-db

# Run production server
gunicorn --bind 0.0.0.0:5000 app:app
```

### Environment Configuration

**Production Environment Variables**
```env
# Frontend (.env.production)
NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com

# Backend (.env)
APP_ENV=production
SECRET_KEY=your-production-secret-key
JWT_SECRET_KEY=your-jwt-secret-key
DATABASE_URL=mysql+pymysql://username:password@rds-host:3306/samcart
FRONTEND_ORIGIN=https://yourdomain.com
COOKIE_SECURE=true
COOKIE_SAMESITE=None
SHOW_DEV_TOKENS=false
```

### Port Configuration

**Default Ports**
- **Frontend**: 3000 (development), 3000 (production)
- **Backend**: 5000 (development), 5000 (production)
- **Database**: 3306 (MySQL)
- **Redis**: 6379 (future caching)

### Dependencies Summary

**Frontend Dependencies**
```json
{
  "next": "15.3.4",
  "react": "19.0.0", 
  "react-dom": "19.0.0",
  "framer-motion": "^11.15.0",
  "next-themes": "^0.4.6",
  "tailwindcss": "3.4.17",
  "typescript": "5.7.2"
}
```

**Backend Dependencies**
```txt
Flask==3.1.0
Flask-SQLAlchemy==3.1.1
Flask-Migrate==4.0.7
Flask-Cors==5.0.0
PyMySQL==1.1.1
PyJWT==2.10.1
bcrypt==4.2.1
cryptography==45.0.5
python-dotenv==1.0.1
email-validator==2.2.0
```

---

## 26. AWS Deployment Mapping

### Current to AWS Service Mapping

| Current Component | AWS Service | Purpose | Dependencies |
|------------------|-------------|---------|--------------|
| **Next.js Frontend** | EC2 + ALB | Host React application | Node.js 18+ |
| **Flask Backend** | EC2 + ALB | API server | Python 3.9+, Gunicorn |
| **MySQL Database** | RDS MySQL | Persistent data storage | Multi-AZ deployment |
| **Static Images** | S3 + CloudFront | Image storage and CDN | Lambda for processing |
| **Environment Variables** | Secrets Manager + Parameter Store | Configuration management | IAM roles |
| **Domain & SSL** | Route 53 + ACM | DNS and certificates | Domain registration |
| **Monitoring** | CloudWatch | Application monitoring | CloudWatch agent |
| **Email Service** | SES | Transactional emails | SMTP configuration |
| **Load Balancing** | Application Load Balancer | Traffic distribution | Target groups |
| **Auto Scaling** | Auto Scaling Groups | Handle traffic spikes | Launch templates |

### Infrastructure Architecture

```mermaid
graph TB
    subgraph "AWS Cloud"
        subgraph "Public Subnets"
            ALB[Application Load Balancer]
            NAT[NAT Gateway]
        end
        
        subgraph "Private Subnets AZ-A"
            EC2A[EC2 Instance - Frontend]
            EC2B[EC2 Instance - Backend]
        end
        
        subgraph "Private Subnets AZ-B"
            EC2C[EC2 Instance - Frontend]
            EC2D[EC2 Instance - Backend]
        end
        
        subgraph "Database Subnet"
            RDS[RDS MySQL Multi-AZ]
        end
        
        subgraph "Global Services"
            CF[CloudFront CDN]
            S3[S3 Bucket]
            R53[Route 53]
            ACM[Certificate Manager]
        end
    end
    
    Internet[Internet] --> R53
    R53 --> CF
    CF --> ALB
    ALB --> EC2A
    ALB --> EC2C
    EC2A --> EC2B
    EC2C --> EC2D
    EC2B --> RDS
    EC2D --> RDS
    EC2A --> S3
    EC2C --> S3
    
    style ALB fill:#ff9999
    style RDS fill:#99ccff
    style CF fill:#99ff99
```

---

## 27. Terraform Mapping

### Terraform Resource Mapping

| AWS Resource | Terraform Resource | Purpose | Dependencies |
|--------------|-------------------|---------|--------------|
| **VPC** | `aws_vpc` | Network foundation | - |
| **Subnets** | `aws_subnet` | Network segmentation | VPC |
| **Internet Gateway** | `aws_internet_gateway` | Internet access | VPC |
| **Route Tables** | `aws_route_table` | Traffic routing | Subnets, IGW |
| **Security Groups** | `aws_security_group` | Firewall rules | VPC |
| **EC2 Instances** | `aws_instance` | Application servers | Subnets, Security Groups |
| **RDS Instance** | `aws_db_instance` | Database server | DB subnet group, Security Group |
| **ALB** | `aws_lb` | Load balancer | Subnets, Security Groups |
| **Target Groups** | `aws_lb_target_group` | ALB targets | VPC |
| **S3 Bucket** | `aws_s3_bucket` | File storage | - |
| **CloudFront** | `aws_cloudfront_distribution` | CDN | S3 bucket |
| **Route 53** | `aws_route53_zone`, `aws_route53_record` | DNS | Domain |
| **ACM Certificate** | `aws_acm_certificate` | SSL/TLS | Domain |
| **Secrets Manager** | `aws_secretsmanager_secret` | Sensitive config | - |
| **Parameter Store** | `aws_ssm_parameter` | Application config | - |
| **IAM Roles** | `aws_iam_role` | Service permissions | - |

### Terraform Module Structure

```hcl
# modules/vpc/main.tf
resource "aws_vpc" "main" {
  cidr_block           = var.vpc_cidr
  enable_dns_hostnames = true
  enable_dns_support   = true
  
  tags = {
    Name        = "${var.project_name}-vpc"
    Environment = var.environment
  }
}

# modules/database/main.tf  
resource "aws_db_instance" "mysql" {
  identifier             = "${var.project_name}-mysql"
  engine                = "mysql"
  engine_version        = "8.0"
  instance_class        = var.db_instance_class
  allocated_storage     = var.db_allocated_storage
  storage_type          = "gp2"
  
  db_name  = var.db_name
  username = var.db_username
  password = var.db_password
  
  vpc_security_group_ids = [aws_security_group.database.id]
  db_subnet_group_name   = aws_db_subnet_group.database.name
  
  backup_retention_period = 7
  backup_window          = "03:00-04:00"
  maintenance_window     = "sun:04:00-sun:05:00"
  
  skip_final_snapshot = false
  final_snapshot_identifier = "${var.project_name}-mysql-final-snapshot"
  
  tags = {
    Name        = "${var.project_name}-mysql"
    Environment = var.environment
  }
}
```

---

## 28. Deployment Plan

### Step-by-Step Deployment Order

**Phase 1: Infrastructure Setup**
1. **AWS Account Setup**
   - Create AWS account and IAM users
   - Configure AWS CLI and Terraform
   - Set up billing alerts

2. **Network Infrastructure**
   - Deploy VPC with public/private subnets
   - Configure Internet Gateway and NAT Gateway
   - Set up Route Tables and Security Groups

3. **Database Deployment**
   - Deploy RDS MySQL instance
   - Configure database security groups
   - Run initial database migrations

**Phase 2: Application Deployment**
4. **Backend API Deployment**
   - Deploy EC2 instances for Flask API
   - Configure Load Balancer and Target Groups
   - Set up Auto Scaling Groups
   - Configure Secrets Manager for database credentials

5. **Frontend Deployment**
   - Deploy EC2 instances for Next.js app
   - Configure reverse proxy (Nginx)
   - Set up SSL certificates with ACM

6. **Static Asset Management**
   - Configure S3 bucket for images
   - Set up CloudFront distribution
   - Configure DNS with Route 53

**Phase 3: Production Configuration**
7. **Monitoring and Logging**
   - Configure CloudWatch monitoring
   - Set up log aggregation
   - Create alerting rules

8. **Security Hardening**
   - Enable HTTPS enforcement
   - Configure security headers
   - Set up WAF rules (optional)

9. **Performance Optimization**
   - Configure caching strategies
   - Optimize database performance
   - Set up CDN caching rules

### Deployment Dependencies

```mermaid
graph TD
    A[AWS Account Setup] --> B[VPC & Networking]
    B --> C[Security Groups]
    B --> D[RDS Database]
    C --> E[EC2 Backend]
    C --> F[EC2 Frontend] 
    D --> E
    E --> G[Load Balancer]
    F --> G
    G --> H[Domain & SSL]
    A --> I[S3 & CloudFront]
    H --> J[Production Ready]
    I --> J
    
    style A fill:#ffcc99
    style J fill:#99ff99
```

### Critical Configuration Steps

**Database Migration**
```bash
# After RDS is deployed
export DATABASE_URL="mysql+pymysql://user:pass@rds-host:3306/samcart"
flask db upgrade
flask init-db
```

**Environment Variables**
```bash
# Store in AWS Secrets Manager
aws secretsmanager create-secret --name "samcart/production/database" \
  --secret-string '{"username":"admin","password":"secure-password"}'

# Store in Parameter Store  
aws ssm put-parameter --name "/samcart/production/frontend-origin" \
  --value "https://samcart.com" --type "String"
```

**SSL Certificate Validation**
```bash
# Validate ACM certificate via DNS
aws acm describe-certificate --certificate-arn arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012
```

### Rollback Strategy

**Database Rollback**
- Database snapshots before migrations
- Migration rollback scripts
- Point-in-time recovery capability

**Application Rollback**
- Blue/green deployment strategy
- Previous version AMI snapshots
- Load balancer target group switching

**DNS Rollback**
- Route 53 weighted routing for gradual rollout
- Immediate DNS record updates for emergency rollback

---

## 29. Production Readiness Audit

### Frontend Assessment ✅ **85% Ready**
- ✅ **Responsive Design**: Mobile-first implementation
- ✅ **Performance**: Optimized images, code splitting
- ✅ **SEO**: Meta tags, semantic HTML structure
- ✅ **Accessibility**: Proper ARIA labels, keyboard navigation
- ✅ **Error Handling**: Error boundaries, fallback UI
- ⚠️ **Monitoring**: Needs production analytics setup
- ❌ **Progressive Web App**: Service worker not implemented

### Authentication System ✅ **95% Ready**
- ✅ **Security**: bcrypt passwords, JWT tokens, HttpOnly cookies
- ✅ **Session Management**: Refresh token rotation, session tracking
- ✅ **Validation**: Comprehensive input validation
- ✅ **Error Handling**: Proper error messages and recovery
- ⚠️ **Email Delivery**: SMTP not configured
- ❌ **Rate Limiting**: Not implemented
- ❌ **MFA**: Not available

### Backend API ⚠️ **70% Ready**
- ✅ **Authentication Endpoints**: Complete and tested
- ✅ **Error Handling**: Standardized responses
- ✅ **Database Models**: Production-ready schema
- ✅ **Security**: Input validation, CORS configuration
- ❌ **E-commerce Endpoints**: Product/order APIs missing
- ❌ **Caching**: No Redis implementation
- ❌ **Rate Limiting**: No protection against abuse

### Database ✅ **90% Ready**
- ✅ **Schema Design**: Properly normalized, indexed
- ✅ **Migrations**: Flask-Migrate setup
- ✅ **Security**: Proper foreign keys, constraints
- ✅ **Backup Strategy**: Ready for automated backups
- ⚠️ **E-commerce Schema**: Product/order tables needed
- ❌ **Read Replicas**: Not configured for scaling

### Security 🟡 **75% Ready**
- ✅ **Authentication**: Production-grade implementation  
- ✅ **Data Protection**: Encrypted passwords, secure sessions
- ✅ **Input Validation**: Server-side validation
- ✅ **CORS**: Properly configured
- ⚠️ **HTTPS**: Development only
- ❌ **Security Headers**: CSP, HSTS not implemented
- ❌ **WAF**: No web application firewall

### Monitoring & Observability ❌ **20% Ready**
- ❌ **Application Monitoring**: No APM solution
- ❌ **Error Tracking**: No error reporting service
- ❌ **Performance Monitoring**: No real user monitoring
- ❌ **Log Aggregation**: Basic logging only
- ❌ **Alerting**: No automated alerts
- ⚠️ **Health Checks**: Basic endpoint available

### Deployment & Infrastructure ❌ **30% Ready**
- ⚠️ **Containerization**: Docker-ready but not configured
- ❌ **CI/CD Pipeline**: No automated deployment
- ❌ **Infrastructure as Code**: Terraform not implemented
- ❌ **Scaling**: No auto-scaling configuration
- ❌ **Load Balancing**: Single instance deployment
- ❌ **CDN**: No content delivery network

### Performance ⚠️ **60% Ready**
- ✅ **Frontend Optimization**: Next.js optimizations enabled
- ✅ **Image Optimization**: Next.js Image component
- ⚠️ **Caching**: Basic browser caching only
- ❌ **Database Optimization**: No query optimization
- ❌ **CDN**: No global content delivery
- ❌ **Compression**: No response compression

### Accessibility ✅ **80% Ready**
- ✅ **Semantic HTML**: Proper heading structure
- ✅ **ARIA Labels**: Screen reader support
- ✅ **Keyboard Navigation**: Full keyboard access
- ✅ **Color Contrast**: WCAG compliant colors
- ⚠️ **Focus Management**: Good but needs improvement
- ❌ **Screen Reader Testing**: Not thoroughly tested

### Overall Production Readiness: 🟡 **65% Ready**

**Blocking Issues for Production**
1. **Payment Processing**: No payment integration
2. **E-commerce Backend**: Product/order management missing
3. **Email Service**: SMTP not configured
4. **Production Infrastructure**: AWS deployment needed
5. **Monitoring**: No error tracking or performance monitoring

**High Priority Issues**
1. **Security Headers**: HTTPS, CSP, HSTS needed
2. **Rate Limiting**: API protection required
3. **Automated Testing**: Test coverage insufficient
4. **CI/CD Pipeline**: Automated deployment needed
5. **Backup Strategy**: Database backup automation

**Ready for Production**
1. **Authentication System**: Fully functional and secure
2. **Frontend Application**: Complete user interface
3. **Database Schema**: Proper design for user management
4. **Security Implementation**: Core security features working

---

## 30. AI Agent Notes

### Project Architecture Summary for AI Agents

**This is SamCart** - a premium e-commerce platform built with Next.js frontend and Flask backend. The project demonstrates sophisticated technical implementation with a production-ready authentication system and premium UI design.

### Current Implementation Status

**✅ What's Working (Can build upon immediately)**
- Complete authentication system with JWT tokens and session management
- Full frontend application with responsive design and premium aesthetics
- Shopping cart and wishlist functionality with context-based state management
- User account management with profile and address CRUD operations
- Admin interface shell with component library ready for backend integration
- Database schema and models for user management and authentication
- Comprehensive error handling and validation systems

**⚠️ What's Partial (Needs completion)**
- Checkout flow has complete UI but lacks payment backend integration
- Admin panels have full UI components but missing CRUD API endpoints
- Product catalog uses static data - needs database integration
- Search and filtering work client-side only

**❌ What's Missing (Build from scratch)**
- Payment processing integration (Stripe/PayPal)
- E-commerce database models (products, orders, inventory)
- Email service configuration and templates
- Production deployment infrastructure

### Key Technical Decisions

**Frontend Architecture**
- **Next.js 15** with App Router for file-based routing
- **React Context API** for state management (no Redux needed due to focused scope)
- **Tailwind CSS** with comprehensive custom design system using CSS variables
- **Framer Motion** for premium animations and micro-interactions
- **TypeScript** throughout for type safety

**Backend Architecture**
- **Flask** with blueprint-based route organization
- **SQLAlchemy ORM** with proper relationship mapping and eager loading
- **Service layer pattern** - routes call services, services interact with models
- **JWT authentication** with access/refresh token rotation
- **Environment-based configuration** for deployment flexibility

**Database Design**
- **MySQL** with proper indexing and foreign key constraints
- **Authentication tables** fully implemented and production-ready
- **Migration system** using Flask-Migrate for schema versioning
- **Future e-commerce tables** designed but not implemented

### Code Organization Patterns

**Context Providers Pattern**
```typescript
// Hierarchical context composition for global state
<ThemeProvider>
  <MotionProvider>
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          {children}
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  </MotionProvider>
</ThemeProvider>
```

**API Integration Pattern**
```typescript
// Centralized API handling with automatic token refresh
const authFetch = async <T>(path: string, init?: RequestInit): Promise<T> => {
  // Handles 401 responses with automatic token refresh
  // Provides consistent error handling across the application
};
```

**Component Composition Pattern**
```typescript
// Flexible component composition for reusability
<ProductCard product={product}>
  <ProductCard.Image />
  <ProductCard.Info />
  <ProductCard.Actions>
    <WishlistButton />
    <AddToCartButton />
  </ProductCard.Actions>
</ProductCard>
```

### Critical Files and Their Purposes

**Essential Configuration**
- `src/app/layout.tsx` - Root layout with all context providers
- `backend/app/config/settings.py` - Environment-based configuration
- `backend/app/__init__.py` - Flask application factory
- `tailwind.config.ts` - Design system configuration

**Core Business Logic**
- `src/lib/auth/auth-context.tsx` - Authentication state and API integration
- `src/lib/cart-context.tsx` - Shopping cart state management  
- `src/lib/wishlist/wishlist-context.tsx` - Wishlist with localStorage persistence
- `backend/app/services/auth_service.py` - Authentication business logic

**Database Models**
- `backend/app/models/user.py` - User model with relationships
- `backend/app/models/address.py` - Address management
- `backend/app/models/refresh_session.py` - Session tracking for JWT

**API Routes**
- `backend/app/routes/auth.py` - All authentication endpoints
- Future: Product, order, admin routes need implementation

### Things That Must Never Be Changed

**Security Implementations**
- JWT token handling with HttpOnly cookies for refresh tokens
- bcrypt password hashing with 12 salt rounds
- CORS configuration restricting to specific origins
- Input validation on all API endpoints

**Database Schema Integrity**
- User authentication tables and relationships
- Migration system setup and existing migrations
- Foreign key constraints and indexing strategy

**Core Design System**
- CSS variable-based theming system in `globals.css`
- Color palette and typography hierarchy
- Component naming conventions and file organization

### Safe Refactoring Areas

**Static Data Migration**
- Convert `src/lib/products.ts` static data to database models
- Move category data from static arrays to database tables
- Replace mock admin data with real API endpoints

**UI Enhancement**
- Add new components to existing component library structure
- Extend current animation system with additional Framer Motion components
- Add new pages following existing routing patterns

**Feature Extensions**
- Build on existing cart/wishlist patterns for order management
- Extend current form patterns for additional user interactions
- Use existing error handling patterns for new API endpoints

### Deployment Assumptions

**AWS Infrastructure**
- Frontend and backend will deploy to separate EC2 instances behind ALB
- RDS MySQL for production database with Multi-AZ deployment
- S3 + CloudFront for static asset delivery
- Secrets Manager for sensitive configuration

**Environment Separation**
- Development uses local MySQL and HTTP
- Production requires HTTPS, secure cookies, and email service
- All configuration through environment variables

### Known Technical Debt

**Performance**
- No caching layer implemented (Redis planned)
- No CDN integration for current static assets
- Limited database query optimization

**Testing**
- No automated test suite
- No integration tests for authentication flow
- Manual testing only for UI components

**Monitoring**
- No error tracking service integration
- No performance monitoring
- Basic logging only

### Future Development Priorities

**Immediate (Blocking Production)**
1. Implement e-commerce database models and API endpoints
2. Integrate payment processing (Stripe recommended)
3. Configure email service for confirmations
4. Set up production AWS infrastructure

**Short-term (First Month)**
1. Add automated testing for critical flows
2. Implement proper caching strategy
3. Add error tracking and monitoring
4. Security hardening (rate limiting, security headers)

**Long-term (Growth Features)**
1. Advanced search and filtering
2. Product review system
3. Marketing and promotions system
4. Mobile application (React Native)

### Working with This Codebase

**Start Here for New Features**
1. Check existing patterns in similar components
2. Follow established file naming and organization
3. Use existing context providers for state management
4. Maintain TypeScript types for all new code

**When Adding Backend Features**
1. Follow service layer pattern (routes → services → models)
2. Use established error handling and response patterns
3. Maintain database relationship integrity
4. Follow existing authentication patterns

**When Adding Frontend Features**
1. Use existing component library patterns
2. Integrate with appropriate context providers
3. Follow responsive design patterns
4. Maintain accessibility standards

This codebase represents a sophisticated e-commerce foundation with production-ready authentication and premium user experience. The architecture supports rapid development of remaining features while maintaining quality and security standards.