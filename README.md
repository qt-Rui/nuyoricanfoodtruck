# 🚚 NuyoRican Food Truck

A full-stack web application built for **The NuyoRican Food Truck** — replacing a preset GoDaddy site with a modern, dynamic, and fully manageable web experience. The site serves authentic Puerto Rican street food with a bold red, white, and blue (Puerto Rican flag) theme.

> Built with Next.js 15, TypeScript, Tailwind CSS v4, Prisma, and NextAuth — deployed on Vercel.

---

## Overview

This project was developed for a client who wanted a more flexible and interactive website for their food truck business. It provides:

- A dynamic, database-driven menu that the client can update without any technical knowledge.
- A secure admin dashboard with full **CRUD** (Create, Read, Update, Delete) for menu items and images.
- A modern, responsive marketing site with hours, location, catering, and online-ordering links.

---

## ✨ Features

### Customer-facing site
- **Modern restaurant UI** — sticky scroll-aware navbar, full-bleed hero, animated flag-stripe marquee, "Our Story" features band, catering call-to-action, and a rich footer.
- **Dynamic menu** loaded directly from the database, grouped into Main Dishes, Sides, Desserts, Catering, and Other Items, with live search.
- **Find Us** section with an embedded Google Map and business details.
- **Order online** via a configurable DoorDash link, plus optional Instagram link.
- **Fully responsive** across mobile, tablet, and desktop, with `prefers-reduced-motion` support.

### Admin dashboard (`/admin`)
- Secure credential-based login.
- Add, edit, and delete menu items with multi-category tagging.
- Upload images directly to Cloudinary.
- Edit business hours, open days, and the DoorDash URL — all reflected live on the homepage.

### Security
- HTTP security headers including a tuned **Content-Security-Policy**, **HSTS**, `X-Frame-Options`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
- Image upload validation (MIME-type allowlist + size cap) before any data is buffered.
- Constant-time admin credential comparison and same-origin redirect validation on sign-in.
- Authorization re-checked server-side on every mutating API route, with middleware gating the admin area.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4 |
| Backend | Next.js API Routes |
| Auth | NextAuth (Auth.js v5, Credentials provider, JWT sessions) |
| Database | PostgreSQL (Neon) with Prisma ORM |
| Image storage | Cloudinary |
| Deployment | Vercel |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.18+ (or 20+)
- A PostgreSQL database (e.g., [Neon](https://neon.tech))
- A [Cloudinary](https://cloudinary.com) account (for image uploads)

### Installation

```bash
git clone https://github.com/qt-Rui/nuyoricanfoodtruck.git
cd nuyoricanfoodtruck
npm install
```

### Environment variables

Create a `.env` file in the project root (this file is git-ignored — never commit secrets):

```bash
# Database
DATABASE_URL="postgresql://user:password@host/db?sslmode=require"

# Auth
NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="use-a-long-random-password"

# Cloudinary (image uploads)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
NEXT_PUBLIC_CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Site content (optional — sensible defaults exist)
FOOD_TRUCK_OPEN_DATE="Friday - Sunday"
FOOD_TRUCK_OPEN_HOURS="11:00 AM - 8:00 PM"
FOOD_TRUCK_DOORDASH_URL="https://www.doordash.com/"

# Optional
NEXT_PUBLIC_INSTAGRAM_URL="https://instagram.com/yourhandle"
```

> ⚠️ `NEXT_PUBLIC_*` values are exposed to the browser. Keep `CLOUDINARY_API_SECRET`, `NEXTAUTH_SECRET`, `ADMIN_PASSWORD`, and `DATABASE_URL` server-only (no `NEXT_PUBLIC_` prefix).

### Database setup

```bash
npx prisma generate
npx prisma db push   # or: npx prisma migrate dev
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The admin dashboard lives at `/admin` (sign in at `/auth/signin`).

### Build for production

```bash
npm run build
npm start
```

---

## 📂 Project Structure

```
src/
  app/
    page.tsx                 # Homepage (hero, marquee, menu, find us, catering)
    layout.tsx               # Root layout, fonts, metadata
    globals.css              # Theme tokens, fonts, animations
    components/
      Navbar.tsx             # Sticky scroll-aware navigation
      MenuSection.tsx        # Searchable, categorized menu grid
    admin/page.tsx           # Admin dashboard (CRUD + settings)
    auth/signin/page.tsx     # Admin sign-in
    api/
      auth/[...nextauth]/    # NextAuth handlers
      foods/                 # Menu item CRUD
      settings/hours/        # Hours / DoorDash settings
      upload/                # Cloudinary image upload
lib/
  prisma.ts                  # Prisma client singleton
  siteSettings.ts            # Hours / DoorDash persistence
  auth.ts                    # Auth helpers
auth.ts                      # NextAuth configuration
middleware.ts                # Route protection
```

---

## 👤 My Role

I designed, developed, and deployed the entire application — from the database and authentication system to the responsive front-end layout, modern UI redesign, and admin dashboard.

## 🗺 Roadmap

- Online ordering with deeper DoorDash integration
- Customer-facing order tracking
