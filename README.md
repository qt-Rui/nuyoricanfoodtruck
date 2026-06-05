# NuyoRican Food Truck — Support & Operations Guide

Web application and admin portal for **The NuyoRican Food Truck**. This document is the support/runbook reference for operating, configuring, troubleshooting, and maintaining the system. For day-to-day content changes (menu, hours, links), see **[Routine Operations](#routine-operations-admin-tasks)**.

| | |
|---|---|
| **System owner** | `<owner / business contact>` |
| **Technical contact** | `<developer / IT contact>` |
| **Production URL** | `https://<your-vercel-domain>` |
| **Admin portal** | `https://<your-vercel-domain>/admin` |
| **Repository** | https://github.com/qt-Rui/nuyoricanfoodtruck |
| **Hosting** | Vercel (production deploys from the `master` branch) |

---

## System Overview

A customer-facing marketing/menu site plus a secure admin portal that lets non-technical staff manage content without code changes. Menu items, business hours, and the DoorDash link are stored in a database and rendered live on the homepage.

**Primary user groups**
- **Public visitors** — browse the menu, hours, location, and ordering links.
- **Admin staff** — sign in to manage menu items, images, hours, and the DoorDash URL.
- **IT/support** — operate, deploy, monitor, and troubleshoot the system.

---

## Architecture & Dependencies

| Component | Technology | Notes |
|-----------|-----------|-------|
| Web app | Next.js 15 (App Router), React 19, TypeScript | Single deployable on Vercel |
| Styling | Tailwind CSS v4 | — |
| Authentication | NextAuth / Auth.js v5 (Credentials, JWT sessions) | Single admin account via env vars |
| Database | PostgreSQL (Neon) + Prisma ORM | Stores menu items and site settings |
| Image storage | Cloudinary | Admin image uploads |
| Hosting / CI/CD | Vercel | Auto-deploys on push to `master` |

**External services that must be available for full functionality:** Neon (database), Cloudinary (images), Vercel (hosting). An outage in any of these will degrade the corresponding feature (see [Troubleshooting](#troubleshooting)).

---

## Access & Accounts

| Access type | How it works | Where it lives |
|-------------|-------------|----------------|
| Admin login | Email + password validated against environment variables | `ADMIN_EMAIL`, `ADMIN_PASSWORD` |
| Session | JWT cookie issued by NextAuth | Signed with `NEXTAUTH_SECRET` |
| Database | Connection string | `DATABASE_URL` (Neon) |
| Image uploads | Cloudinary API credentials | `CLOUDINARY_*` |

**Important:**
- There is a **single admin account**, defined entirely by environment variables. To change the admin login, update `ADMIN_EMAIL` / `ADMIN_PASSWORD` in Vercel and redeploy. The next successful login re-syncs the stored record automatically.
- Secrets are managed in **Vercel → Project → Settings → Environment Variables**, not in the repository. The local `.env` file is git-ignored and must never be committed.

---

## Configuration (Environment Variables)

Set these in Vercel for production and in a local `.env` file for development.

| Variable | Required | Exposed to browser | Purpose |
|----------|:--------:|:------------------:|---------|
| `DATABASE_URL` | ✅ | No | PostgreSQL (Neon) connection string |
| `NEXTAUTH_SECRET` | ✅ | No | Signs session tokens (`openssl rand -base64 32`) |
| `ADMIN_EMAIL` | ✅ | No | Admin login email |
| `ADMIN_PASSWORD` | ✅ | No | Admin login password (use a long, random value) |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | ✅ | Yes | Cloudinary account/cloud name |
| `NEXT_PUBLIC_CLOUDINARY_API_KEY` | ✅ | Yes | Cloudinary public API key |
| `CLOUDINARY_API_SECRET` | ✅ | **No** | Cloudinary secret — keep server-only |
| `FOOD_TRUCK_OPEN_DATE` | ⬜ | No | Default open days (fallback only) |
| `FOOD_TRUCK_OPEN_HOURS` | ⬜ | No | Default hours (fallback only) |
| `FOOD_TRUCK_DOORDASH_URL` | ⬜ | No | Default DoorDash link (fallback only) |
| `NEXT_PUBLIC_INSTAGRAM_URL` | ⬜ | Yes | Optional Instagram link |

> ⚠️ Any variable prefixed `NEXT_PUBLIC_` is shipped to the browser. Never put a secret behind that prefix. After changing variables in Vercel, **redeploy** for them to take effect.

---

## Routine Operations (Admin Tasks)

These are the common requests staff will make. All are self-service through the admin portal — no deploy required.

**Sign in:** Go to `/admin` (or `/auth/signin`) and enter the admin email and password.

| Task | Steps |
|------|-------|
| Add a menu item | Admin → *Add New Item* → fill name, price, categories → optionally *Choose File* to upload an image → **Add Item** |
| Edit an item | Admin → find the item in the list → **Edit** → change fields → **Update Item** |
| Delete an item | Admin → find the item → **Delete** → confirm |
| Update hours / open days | Admin → *Business Hours and DoorDash* → edit fields → **Save Hours** |
| Change the DoorDash link | Admin → *Business Hours and DoorDash* → update DoorDash URL → **Save Hours** |
| Replace an item photo | Edit the item → *Choose File* → upload new image → **Update Item** |

Changes appear on the public site immediately (the homepage renders live data).

---

## Local Setup (Development / Support)

```bash
git clone https://github.com/qt-Rui/nuyoricanfoodtruck.git
cd nuyoricanfoodtruck
npm install
# create .env with the variables above (git-ignored)
npx prisma generate
npx prisma db push        # sync schema to the database
npm run dev               # http://localhost:3000
```

Useful commands:

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start local dev server |
| `npm run build` | Production build (runs `prisma generate`) |
| `npm start` | Run the production build locally |
| `npm run lint` | Lint the codebase |
| `npx prisma studio` | Inspect/edit database records in a browser |

---

## Deployment & Rollback

**Deploy (production):** Merge to `master` (or push to `master`). Vercel builds and deploys automatically.

**Preview deploys:** Every branch / pull request gets its own Vercel preview URL — verify changes there before merging.

**Rollback:** Vercel → Project → **Deployments** → select the last known-good deployment → **Promote to Production** (instant, no rebuild). Alternatively, `git revert` the offending commit and push to `master`.

**Post-deploy check:** Load the homepage, confirm the menu renders, sign in to `/admin`, and confirm `/api/auth/session` returns JSON (`200`).

---

## Troubleshooting

| Symptom | Likely cause | Resolution |
|---------|-------------|------------|
| Console: `ClientFetchError` / `Unexpected token '<' … is not valid JSON` | An auth endpoint returned an HTML error page instead of JSON — usually a **stale local dev server** on a reused port, or a server-side exception | Stop all `node`/`next` processes and restart `npm run dev`. Verify `/api/auth/session` returns `200` JSON. In production, check Vercel logs and that `NEXTAUTH_SECRET` is set |
| Admin login fails for correct credentials | `ADMIN_EMAIL` / `ADMIN_PASSWORD` not set or changed without redeploy | Verify the env vars in Vercel and redeploy |
| Redirected to sign-in repeatedly | `NEXTAUTH_SECRET` missing/changed (invalidates sessions) | Set a stable `NEXTAUTH_SECRET`; users sign in again |
| Image upload fails | Cloudinary creds missing, or file rejected | Check `CLOUDINARY_*` vars. Uploads must be an image (JPEG/PNG/WEBP/GIF/AVIF) ≤ 8 MB |
| Menu is empty / 500 on load | Database unreachable or `DATABASE_URL` wrong | Check Neon status and the connection string; confirm the DB is awake |
| Images don't display | Cloudinary host not allowed / broken URL | Confirm the image URL is on `res.cloudinary.com` (allowed in `next.config.ts`) |
| Map doesn't load | Content-Security-Policy `frame-src` | The CSP allows `www.google.com`; update `next.config.ts` if the embed source changes |
| Local env changes not applied | Dev server caches env at startup | Restart `npm run dev` |

**Where to look:** Vercel → Deployments → (deployment) → **Logs** for runtime/build errors; Neon dashboard for database health; Cloudinary dashboard for upload/media issues.

---

## Security

- **HTTP security headers** are set in `next.config.ts`: Content-Security-Policy, HSTS, `X-Frame-Options`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
- **Uploads** are validated by MIME type and size before processing; only image types are accepted.
- **Authentication** uses constant-time credential comparison and rejects off-site (`open redirect`) callback URLs on sign-in.
- **Authorization** is re-checked server-side on every data-changing API route; middleware protects the admin area.
- **Secrets** live only in Vercel/`.env`, never in the repo. Rotate `ADMIN_PASSWORD` and `NEXTAUTH_SECRET` if exposure is suspected, then redeploy.

> Known residual item: there is no login rate-limiting/lockout. Mitigate with a strong `ADMIN_PASSWORD`; consider a rate-limiter (e.g., Upstash) if abuse is observed.

---

## Backup & Recovery

| Asset | Backup method | Recovery |
|-------|--------------|----------|
| Database (menu, settings) | Neon automated backups / point-in-time restore | Restore via the Neon dashboard |
| Images | Stored in Cloudinary (source of truth) | Re-link via admin if a record is lost |
| Code | GitHub repository | Re-deploy from `master`; roll back via Vercel |
| Configuration | Environment variables in Vercel | Re-enter from the secure password store |

---

## Maintenance

- **Dependencies:** review and update periodically (`npm outdated`); test on a preview deploy before merging.
- **Database schema:** changes go through Prisma (`schema.prisma` → `npx prisma db push` / `migrate`). Always test against a non-production database first.
- **Secret rotation:** update in Vercel and redeploy; rotating `NEXTAUTH_SECRET` signs everyone out.

---

## Support & Escalation

1. **Tier 1 (content/admin):** business/admin staff handle menu, hours, and image updates via `/admin`.
2. **Tier 2 (app issues):** technical contact reviews Vercel logs and the [Troubleshooting](#troubleshooting) table.
3. **Tier 3 (vendor):** escalate to the relevant provider — **Vercel** (hosting/deploys), **Neon** (database), **Cloudinary** (images).

| Service | Status / dashboard |
|---------|--------------------|
| Vercel | https://vercel.com/dashboard · https://www.vercel-status.com |
| Neon | https://console.neon.tech · https://neonstatus.com |
| Cloudinary | https://console.cloudinary.com · https://status.cloudinary.com |
