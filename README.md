# LexOS++ | Full-Stack Law Firm Website + Dashboard

LexOS++ is a full-stack Next.js + Supabase application that combines:

- a public-facing legal marketing website, and
- an authenticated client/firm dashboard.

It is built to showcase a practical take-home assignment implementation with strong UI, auth, RBAC, AI tooling, and production-minded architecture.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Backend & DB:** Supabase (Postgres + Auth + RLS)
- **Styling/UI:** Tailwind CSS v4 + Radix UI + custom component library
- **AI:** Vercel AI SDK + Google Gemini
- **Analytics:** Vercel Analytics
- **Deployment Target:** Vercel

---

## Features

### Public Website
- Marketing pages under `app/(marketing)`
- Practice areas and content pages
- SEO metadata on key pages
- Mobile-first responsive UI

### Authenticated Dashboard
- Authentication flows:
	- Sign up
	- Login
	- Forgot password
	- Auth callback handling
- Role-aware portal shell (`admin`, `lawyer`, `junior_lawyer`, `client`)
- Modules:
	- Cases
	- Billing/Invoices
	- Calendar/Hearings
	- Documents
	- Messages
	- Settings

### Backend / Data
- Supabase server/browser clients (`lib/supabase`)
- Protected API routes and server actions
- SQL schema + seed scripts in `scripts/`
- Row Level Security (RLS) policies included in schema script

### AI Integrations
- Case assistant (`app/api/ai/case-assistant/route.ts`)
- Research copilot (`app/api/ai/research/route.ts`)
- Legal document generator (`app/api/ai/document-generator/route.ts`)

---

## Assignment Compliance Checklist

This section maps directly to the Inamdar Strategic Solutions assignment requirements.

### Mandatory Requirements

1. **Public website + authenticated dashboard** → ✅ Implemented
2. **Next.js framework** → ✅ Implemented
3. **Supabase backend/database** → ✅ Implemented
4. **User authentication** → ✅ Implemented (Supabase Auth)
5. **At least one fully functional CRUD module** → ⚠️ **Partially complete**
	 - ✅ Implemented end-to-end in **Billing / Invoices**:
		 - **Create:** `CreateInvoiceDialog`
		 - **Read:** Invoice ledger list + printable detail page
		 - **Update:** Edit dialog in `components/portal/invoice-ledger.tsx`
		 - **Delete:** Delete confirmation dialog in `components/portal/invoice-ledger.tsx`
	 - Backed by authenticated server actions and Supabase persistence.
6. **Fully responsive website/dashboard** → ✅ Implemented (responsive classes across pages/components)
7. **Deploy on Vercel with public live link** → ✅ Implemented
	- Live URL: `https://lex-os-pi.vercel.app`
8. **Public GitHub repo + clear README** → ✅ Implemented
	- Repository: `https://github.com/ShivamPatel145/LexOS`
9. **Email live + repo links to recruiter** → ⏳ Pending manual step

### Bonus Points Status

- **Analytics integration** → ✅ Implemented (`@vercel/analytics`)
- **AI model API integration** → ✅ Implemented (Gemini-powered endpoints)
- **Role-based access control** → ✅ Implemented (`lib/rbac.ts` + role-aware portal)
- **Docker setup** → ✅ Implemented (`Dockerfile`, `.dockerignore`, `docker-compose.yml`)
- **Tests (unit/integration/e2e)** → ✅ Implemented (Vitest unit tests for invoice utilities)
- **SEO best practices** → ✅ Implemented (metadata in multiple routes)
- **Extra standout features** → ✅ Implemented (AI workflows + legal portal modules)

---

## Quick Start

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment variables

Create `.env.local` in project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
# Optional alternative key name accepted by code:
# NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...

# Optional for auth redirect during local dev:
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/auth/callback

# AI (either one works):
GEMINI_API_KEY=...
# or
GOOGLE_GENERATIVE_AI_API_KEY=...
```

### 3) Setup Supabase schema

Run SQL scripts in your Supabase SQL editor:

1. `scripts/master-schema-and-seed.sql`
2. `scripts/add-pgvector-rag.sql` (if using research/embedding flow)

### 4) Run locally

```bash
npm run dev
```

Open: `http://localhost:3000`

---

## Project Structure (high-level)

- `app/(marketing)` → public pages
- `app/auth` → authentication flows
- `app/portal` → protected dashboard area
- `app/api` → API routes (AI, invoices, etc.)
- `components/portal` → dashboard components
- `lib/supabase` → Supabase clients/session proxy
- `lib/actions.ts` → server actions
- `lib/data.ts` → data fetchers
- `scripts/` → SQL schema/seed/migrations

---

## Scripts

- `npm run dev` → start local dev server
- `npm run build` → production build
- `npm run start` → run production build
- `npm run lint` → run ESLint
- `npm run test` → run tests in watch mode
- `npm run test:run` → run tests once (CI style)

---

## Docker

Build and run via Docker Compose:

```bash
docker compose up --build
```

App runs on `http://localhost:3000`.

---

## Submission Checklist (What to finish now)

Before sending to recruiter, complete these items:

- [ ] Add visible dashboard UI for **full CRUD** in one module (recommended: Invoices or Cases)
- [x] Add visible dashboard UI for **full CRUD** in one module (Invoices)
- [x] Deploy to Vercel and verify public homepage access
- [x] Ensure repository is publicly accessible on GitHub
- [ ] Add screenshots/GIFs of public pages + dashboard in this README
- [ ] Email both links to `support@inamdarlegal.com` with subject:
			`Developer Assignment | <Your Full Name>`

---

## Notes

- This project already includes a strong baseline for the assignment and most bonus criteria.
- The highest-impact improvements now are:
	1) deployment + public verification, and
	2) submission delivery steps (repo link + live URL + recruiter email).

### Account-Level Steps Still Required (Manual)

These cannot be fully completed from this environment without your authenticated accounts:

1. **Vercel deploy (#7)**
	- Live deployment already available: `https://lex-os-pi.vercel.app`
	- Optional re-deploy flow: `npm i -g vercel` → `vercel login` → `vercel --prod`

2. **Public GitHub verification (#8)**
	- Remote is configured as: `https://github.com/ShivamPatel145/LexOS.git`
	- Visibility verified as **Public**.
	- Push latest local changes from your machine.

3. **Submission email (#9)**
	- Send to: `support@inamdarlegal.com`
	- Subject: `Developer Assignment | <Your Full Name>`
	- Include:
		- public GitHub repository URL
		- live Vercel URL
