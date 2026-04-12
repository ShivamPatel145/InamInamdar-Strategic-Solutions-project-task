# LexOS

LexOS is a full-stack legal practice management platform built for modern law firms. It combines a polished, client-facing marketing website with a fully authenticated internal dashboard that covers the complete operational lifecycle of a legal practice — from client intake and case management through billing, AI-assisted document drafting, and firm analytics.

**Live Application:** https://lex-os-pi.vercel.app  
**Repository:** https://github.com/ShivamPatel145/LexOS

---

## Table of Contents

- [Live Demo](#live-demo)
- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Local Development (Standard)](#local-development-standard)
  - [Local Development (Docker)](#local-development-docker)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Authentication and Access Control](#authentication-and-access-control)
- [Dashboard Modules](#dashboard-modules)
- [AI Integration](#ai-integration)
- [Testing](#testing)
- [Deployment](#deployment)
- [Design Decisions](#design-decisions)

---

## Live Demo

| | |
|---|---|
| Production URL | https://lex-os-pi.vercel.app |
| Public Website | https://lex-os-pi.vercel.app |
| Firm Portal Login | https://lex-os-pi.vercel.app/auth/firm-login |

The production deployment is hosted on Vercel and connected to a live Supabase project. The public-facing marketing pages are accessible without authentication. All `/portal` routes require a valid firm account.

---

## Overview

LexOS is structured as two distinct but connected surfaces:

**Public Website** — A responsive marketing site targeting prospective clients. It includes practice area pages, attorney profiles, a legal resource blog, consultation booking, an FAQ, and SEO-optimized static content. Traffic analytics are captured automatically via Vercel Analytics.

**Firm Portal (Dashboard)** — A protected, role-gated internal workspace. Authenticated users access a feature-rich dashboard for managing cases, client relationships, hearings, invoices, documents, and AI-assisted legal drafting. Unauthenticated requests to any `/portal` route are intercepted by Next.js edge middleware and redirected to the firm login page.

---

## Features

**Public Website**

- Conversion-optimized landing page with animated hero and call-to-action sections
- Full practice areas listing with individual detail pages
- Attorney profiles and biography pages
- Legal resource blog with structured content
- Consultation and free case evaluation booking forms
- Accessible, keyboard-navigable layout meeting WCAG guidelines
- On-page SEO with structured metadata, Open Graph tags, and canonical URLs
- Integrated Vercel Analytics for real-time web traffic tracking

**Firm Portal**

- Magic link and email/password authentication via Supabase Auth
- Role-based access control with four distinct roles: Admin, Lawyer, Junior Lawyer, and Client
- Case Management with full CRUD operations, status tracking, and file notes
- Client CRM with contact records, case history, and activity timeline
- Hearing Hub with calendar scheduling and deadline management
- Billing module with invoice creation, line-item editing, status management, and PDF export
- AI Legal Assistant powered by Google Gemini for document drafting, summarization, and research
- Knowledge Base for storing firm-managed legal reference materials
- Document management with upload and retrieval capabilities
- Analytics dashboard displaying case volume, billing trends, and firm KPIs
- Settings panel for profile management and firm configuration
- Secure server-side PDF generation for invoices via the `/print` route

---

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5.7 |
| Backend and Database | Supabase (PostgreSQL, Auth, Storage) |
| Styling | Tailwind CSS v4 |
| UI Primitives | Radix UI |
| Animations | Framer Motion |
| AI SDK | Vercel AI SDK with Google Gemini |
| Data Fetching | SWR |
| PDF Generation | jsPDF |
| Analytics | Vercel Analytics |
| Testing | Vitest with coverage via V8 |
| Containerisation | Docker with Docker Compose |
| Deployment | Vercel |

---

## Architecture

The application is organized using Next.js App Router route groups to cleanly separate the two surfaces:

- `(marketing)` — All public pages. These routes share a shared marketing layout (header, footer, SEO wrapper) and require no authentication.
- `portal` — All dashboard pages. Protected by Next.js edge middleware. Any request without a valid Supabase session is redirected to `/auth/firm-login`.
- `auth` — Authentication routes covering login, sign-up, password recovery, OAuth callback, and sign-out.
- `api` — Server-side API route handlers for AI chat streaming and invoice generation. All API routes validate the Supabase session server-side before executing.

Data access follows a `SECURITY DEFINER` pattern at the database level. Supabase Row Level Security (RLS) policies ensure each user's queries are scoped to their own firm's data. The server-side Supabase client (used in Server Components and API routes) never exposes the service role key to the browser.

---

## Getting Started

### Prerequisites

- Node.js v20 or later
- npm v10 or later
- A Supabase project with the required schema applied
- A Google AI Studio API key (Gemini)

### Local Development (Standard)

**1. Clone the repository**

```bash
git clone https://github.com/ShivamPatel145/LexOS.git
cd lexos
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env.local` file in the project root. See the [Environment Variables](#environment-variables) section for all required values.

**4. Start the development server**

```bash
npm run dev
```

The application runs at `http://localhost:3000`.

### Local Development (Docker)

LexOS ships with a multi-stage Dockerfile and a Docker Compose configuration for a zero-dependency local setup.

**Build and start the container**

```bash
docker compose up --build
```

Docker Compose automatically reads environment variables from `.env.local`. The application will be available at `http://localhost:3000`.

> The Docker image uses a multi-stage build (`deps` → `builder` → `runner`) to produce a minimal production-ready image based on `node:22-alpine`.

---

## Environment Variables

Create a `.env.local` file in the project root with the following keys. None of these values should ever be committed to source control.

```env
# Supabase
# Your Supabase project URL from the project API settings.
NEXT_PUBLIC_SUPABASE_URL=

# Your Supabase anon (public) key. Safe for browser exposure.
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Google Gemini
# Server-side only key for the AI Legal Assistant.
# Never prefix with NEXT_PUBLIC_.
GEMINI_API_KEY=
```

**Security note:** `GEMINI_API_KEY` is consumed exclusively by server-side API route handlers. It is never bundled into client-side JavaScript. Any key that must remain confidential must not use the `NEXT_PUBLIC_` prefix.

---

## Project Structure

```
lexos/
├── app/
│   ├── (marketing)/          # Public website pages
│   │   ├── about/
│   │   ├── attorneys/
│   │   ├── blog/
│   │   ├── consultation/
│   │   ├── faq/
│   │   ├── practice-areas/
│   │   └── ...
│   ├── api/
│   │   ├── ai/               # AI streaming endpoint
│   │   └── invoices/         # Invoice generation endpoint
│   ├── auth/                 # Login, sign-up, OAuth callback, password reset
│   ├── portal/               # Protected dashboard (requires authentication)
│   │   ├── analytics/
│   │   ├── billing/
│   │   ├── calendar/
│   │   ├── cases/
│   │   ├── crm/
│   │   ├── documents/
│   │   ├── drafting/
│   │   ├── intake/
│   │   ├── knowledge/
│   │   ├── messages/
│   │   └── settings/
│   └── print/                # Server-side printable invoice view
├── components/
│   ├── ai/                   # AI chat interface components
│   ├── marketing/            # Public website section components
│   ├── portal/               # Dashboard UI components
│   └── ui/                   # Shared Radix-based design system components
├── hooks/                    # Shared React hooks
├── lib/
│   ├── supabase/             # Supabase client factory (server, client, proxy)
│   ├── actions.ts            # Server Actions for form mutations
│   ├── rbac.ts               # Role resolution and access control utilities
│   ├── invoice.ts            # Invoice calculation utilities
│   ├── invoice.test.ts       # Unit tests for invoice logic
│   └── data.ts               # Static and seed data helpers
├── scripts/                  # Database seed and migration helper scripts
├── middleware.ts             # Edge middleware for session management
├── Dockerfile
└── docker-compose.yml
```

---

## Authentication and Access Control

Authentication is handled entirely by Supabase Auth. The supported methods are:

- Email and password login
- Magic link (passwordless email)
- Password reset via email

**Session management** is implemented using `@supabase/ssr`. The edge middleware (`middleware.ts`) intercepts every incoming request, validates the session cookie by calling `updateSession`, and redirects unauthenticated users away from protected routes. This runs at the edge before any page rendering occurs.

**Role-based access control** is enforced at the application layer via `lib/rbac.ts`. On each protected Server Component render, `getUserRole()` fetches the authenticated user's role from the `profiles` table. The four roles are:

| Role | Access Level |
|---|---|
| `admin` | Full access to all portal modules including firm settings |
| `lawyer` | Full access to cases, billing, CRM, and calendar |
| `junior_lawyer` | Scoped access to cases and drafting tools |
| `client` | Read-only access to their own cases and invoices |

The `requireRole(allowedRoles)` utility throws an `Unauthorized access` error, which Next.js propagates to the nearest `error.tsx` boundary, preventing partial rendering of restricted content.

---

## Dashboard Modules

**Cases** — Full CRUD module. Users can create case files with associated client, matter type, status, and responsible attorney. Cases can be updated, closed, and searched across all fields.

**CRM** — Client relationship management with contact records, communication history, and linkage to open cases.

**Billing** — Invoice management with line-item editing, tax calculation, and status tracking (draft, sent, paid, overdue). Invoices can be exported as PDFs via the server-rendered print view.

**Hearing Hub (Calendar)** — Scheduling interface for court dates, deadlines, and internal meetings.

**Documents** — File upload and management for case-related documents.

**AI Drafting** — AI-assisted legal document drafting powered by Google Gemini. Uses the Vercel AI SDK's streaming response model for real-time output.

**Knowledge Base** — Internal repository for firm policies, legal precedents, and reference materials.

**Analytics** — Visual dashboards showing case intake trends, billing collected vs. outstanding, and firm-level KPIs.

---

## AI Integration

The AI Legal Assistant is built using the Vercel AI SDK (`ai` and `@ai-sdk/google`) integrated with Google Gemini.

The API route at `app/api/ai/` streams completions back to the client using the SDK's `streamText` function. The model is invoked server-side only. The `GEMINI_API_KEY` is accessed exclusively within this route handler and is never exposed to the browser.

On the client, the `useChat` hook from `@ai-sdk/react` manages the message state and streaming lifecycle, providing a responsive, real-time chat experience within the Drafting and Knowledge modules.

---

## Testing

Unit tests are written with Vitest and cover critical business logic in isolation.

```bash
# Run tests in interactive watch mode
npm run test

# Run tests once (for CI environments)
npm run test:run
```

**Current test coverage includes:**

- `lib/invoice.test.ts` — Tests for invoice total calculation, negative value protection, and money sanitization for edge cases including `NaN` and `Infinity` inputs.

Coverage reports are generated using `@vitest/coverage-v8` and can be produced by appending `--coverage` to the test command.

---

## Deployment

The live application is deployed at **https://lex-os-pi.vercel.app**. Every push to the `main` branch triggers an automatic production deployment via Vercel's GitHub integration.

**Steps to deploy a fork:**

1. Push the repository to GitHub.
2. Import the project in the [Vercel dashboard](https://vercel.com/new).
3. Under **Environment Variables**, add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `GEMINI_API_KEY`.
4. Set the **Framework Preset** to Next.js. No custom build command is required.
5. Click Deploy.

Vercel Analytics is automatically activated when the `@vercel/analytics` package is present and the `<Analytics />` component is included in the root layout. Traffic data is visible in the Vercel project dashboard under the Analytics tab.

---

## Design Decisions

**App Router over Pages Router** — The App Router enables co-located Server Components, Server Actions, and edge middleware in a unified model, which significantly reduces the amount of API surface area needed for data mutations.

**Supabase SSR client pattern** — Rather than using a single shared Supabase client, three distinct clients are instantiated depending on context: a server client for Server Components, a browser client for Client Components, and a proxy client for middleware. This prevents session token leakage across request boundaries.

**`SECURITY DEFINER` functions for sensitive queries** — To avoid infinite RLS policy recursion when querying the `profiles` table (which itself stores the role used to evaluate RLS), a `SECURITY DEFINER` PostgreSQL function is used to bypass RLS for internal role resolution only. All other data access remains fully RLS-gated.

**Server Actions for mutations** — Form submissions and data mutations use Next.js Server Actions (`lib/actions.ts`) rather than fetch calls to custom API routes, reducing roundtrips and keeping mutation logic in a single, type-safe location.

**PDF generation via a dedicated print route** — Invoice PDFs are generated by rendering a server-side React component at `/print/[invoiceId]` stripped of navigation and UI chrome, then captured by `jsPDF` on the client. This approach keeps PDF output semantically consistent with the application's data model without requiring a headless browser or a separate rendering service.
