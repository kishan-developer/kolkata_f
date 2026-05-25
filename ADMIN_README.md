# Media FleetBlue — Admin Dashboard

Full-stack admin panel mounted at `/admin`, built on Next.js (App Router) + MongoDB (Mongoose) + JWT auth.

## Quick start

1. **Install** (already done if you ran the project):
   ```bash
   npm install
   ```

2. **Configure env** — copy `env.example.txt` to `.env.local`:
   ```bash
   cp env.example.txt .env.local
   ```
   Fill at minimum:
   - `MONGODB_URI` — your MongoDB connection string (Atlas or local).
   - `JWT_SECRET` — long random string. Generate with: `openssl rand -base64 48`.
   - `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` — first super-admin credentials.

3. **Start MongoDB** locally (or use Atlas).

4. **Seed the first admin**:
   ```bash
   npm run seed
   ```

5. **Run the app**:
   ```bash
   npm run dev
   ```

6. Open <http://localhost:3000/admin/login> and sign in.

## Architecture

```
app/
├── api/
│   ├── admin/            # Protected by middleware.ts (JWT cookie)
│   │   ├── auth/         # login, logout, me
│   │   ├── stats/        # dashboard aggregations
│   │   ├── queries/      # user query CRUD + CSV export
│   │   ├── blogs/        # blog CRUD
│   │   ├── comments/     # comment moderation
│   │   ├── services/     # service CRUD + reorder
│   │   ├── courses/      # course CRUD
│   │   ├── users/        # admin user/role management
│   │   ├── notifications/
│   │   └── analytics/    # pages + sessions
│   ├── contact/          # PUBLIC: contact form → creates a Query
│   ├── comments/         # PUBLIC: submit a comment (pending review)
│   └── track/            # PUBLIC: receives events from Tracker SDK
├── admin/                # All UI is `use client` overlay
│   ├── layout.tsx
│   ├── login/
│   ├── page.tsx              # Dashboard
│   ├── queries/, queries/[id]/
│   ├── blogs/, blogs/[id]/
│   ├── comments/
│   ├── services/
│   ├── courses/
│   ├── analytics/, analytics/sessions/
│   ├── users/
│   ├── notifications/
│   └── settings/
├── components/
│   └── Tracker.tsx       # injected into root layout, posts events to /api/track
lib/
├── db.ts                 # cached Mongoose connection
├── auth.ts               # JWT sign/verify (jose), cookie helpers
├── api.ts                # ok/fail helpers, requireAuth/requirePermission
├── permissions.ts        # role → module permission matrix
└── mail.ts               # nodemailer transport
models/                   # Mongoose models
middleware.ts             # Protects /admin/* and /api/admin/*
scripts/seed.ts           # Bootstraps first super_admin
```

## Roles

Defined in `lib/permissions.ts`:

| Role               | Modules allowed                                                  |
|--------------------|------------------------------------------------------------------|
| `super_admin`      | everything                                                       |
| `content_manager`  | dashboard, queries, blogs, services, courses, analytics, comments|
| `blog_editor`      | dashboard, blogs, comments                                       |
| `marketing_analyst`| dashboard, queries, analytics                                    |
| `course_manager`   | dashboard, courses                                               |

The middleware enforces auth. The `requirePermission(req, module)` helper enforces fine-grained access on API routes — currently wired only to `users` endpoints. Extend to other routes as needed.

## Wiring the public Contact form

POST `application/json` to `/api/contact`:
```json
{ "name": "...", "email": "...", "phone": "...", "message": "...", "pageOrigin": "/contact" }
```
This creates a `Query` (status `new`), broadcasts a notification to admins, and (if SMTP configured) sends a confirmation email.

## Tracking

`app/components/Tracker.tsx` is auto-injected into `app/layout.tsx`. It emits:
- `page_view` on every route change
- `page_leave` with time spent + max scroll depth on unload / route change
- `click` for any element with `data-track="label"` attribute

Server aggregates these in `Event` and `VisitSession` collections; the dashboard and analytics pages read from them.

## Deploying to Hostinger VPS

1. Provision Node.js + MongoDB on the VPS.
2. Build:
   ```bash
   npm run build
   ```
3. Start with PM2:
   ```bash
   pm2 start "npm start" --name mfb
   pm2 save
   ```
4. Front with Nginx + Let's Encrypt (proxy to localhost:3000).

## What's intentionally minimal (extend later)

- **Course curriculum builder** — modules/lessons/files editor (model is ready; only top-level CRUD wired in UI).
- **Enrollment flow + payments** — `Enrollment` model exists; no UI yet.
- **Notification email triggers** — only `new_query` currently fires; add daily summary cron, scheduled-publish cron, low-perf alerts.
- **Heatmap** — left as integration point with Hotjar/Microsoft Clarity.
- **Geo enrichment** — `track/route.ts` reads `cf-ipcountry` / `x-vercel-ip-*` headers; behind Hostinger you'll want MaxMind GeoLite2.
- **Real-time live monitoring** — currently polls; upgrade to Socket.IO / SSE for live counts.
- **GA4 / GTM** — add to `app/layout.tsx` with `NEXT_PUBLIC_GA_ID`.
