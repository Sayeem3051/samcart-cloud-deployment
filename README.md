# SamCart

SamCart is a premium e-commerce application with a **Next.js frontend** and a **Flask backend** for production-style authentication and authorization.

## Stack

### Frontend
- Next.js App Router
- React
- TypeScript
- Tailwind CSS

### Backend
- Flask
- SQLAlchemy ORM
- JWT access + refresh token flow
- bcrypt password hashing

### Database
- MySQL for local development
- Amazon RDS MySQL after deployment

## Architecture

```text
Next.js frontend
  -> REST API
Flask backend
  -> SQLAlchemy
MySQL / Amazon RDS
```

## Authentication Highlights

- Real registration and login via Flask
- bcrypt password hashing
- JWT access tokens
- refresh-token cookie flow
- protected Next.js account, wishlist, checkout, and admin routes
- admin-only authorization for `/admin/*`
- profile and address management endpoints
- forgot-password and email-verification backend flows

See [`FLOW.md`](./FLOW.md) for the complete auth and token lifecycle.

## Project Structure

### Frontend
- `src/app` — Next.js routes
- `src/components` — UI components
- `src/lib/auth` — frontend auth provider, types, and server-side route guards

### Backend
- `backend/app/config` — configuration
- `backend/app/models` — SQLAlchemy models
- `backend/app/routes` — Flask route handlers
- `backend/app/services` — auth and address business logic
- `backend/app/middleware` — auth decorators / token helpers
- `backend/app/utils` — validators, security helpers, response helpers
- `backend/app/extensions.py` — SQLAlchemy / Migrate / CORS
- `backend/app.py` — Flask entrypoint

## Environment Variables

### Frontend (`.env.local`)
Use `.env.example` as a starting point:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
```

### Backend (`backend/.env`)
Use `backend/.env.example` as a starting point:

```bash
FLASK_APP=app.py
APP_ENV=development
SECRET_KEY=replace-me
JWT_SECRET_KEY=replace-me-too
DATABASE_URL=mysql+pymysql://root:password@localhost:3306/samcart
FRONTEND_ORIGIN=http://localhost:3000
ACCESS_TOKEN_EXPIRES_MINUTES=15
REFRESH_TOKEN_EXPIRES_DAYS=30
COOKIE_SECURE=false
COOKIE_SAMESITE=Lax
SHOW_DEV_TOKENS=true
```

## Local Setup

## 1) Frontend
From the repo root:

```bash
npm install
npm run dev
```

## 2) Backend
Create and activate a Python virtual environment inside `backend/`, then install dependencies:

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

If your MySQL user uses the default MySQL 8 authentication plugin (`caching_sha2_password`), `cryptography` is required and is already included in `backend/requirements.txt`.

If PowerShell blocks activation, run this once for the current shell:

```bash
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

## 3) Create the database tables
Configure MySQL first, then initialize the backend database:

```bash
python -m flask --app app.py init-db
```

## 4) Run Flask

```bash
python -m flask --app app.py run
```

Typical local URLs:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

## Notes

- The auth system is implemented as a real backend architecture, not mock auth.
- The frontend never talks directly to the database.
- Product admin/catalog persistence is still file-backed in the Next app and should be migrated to a real backend data store before full production deployment.
- Image uploads in the Next app are still local-dev oriented; for AWS production, S3 should be used.
