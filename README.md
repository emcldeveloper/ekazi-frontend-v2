# eKazi Frontend (v2)

eKazi is a Tanzanian jobs platform. This repository is the web client: a single-page app that serves the public website (job listings, employers, articles, pricing, CV builder, salary calculator) and the authenticated job-seeker portal (profile, applications, CVs, cover letters, correspondence, subscriptions).

The backend is a separate REST API. This app talks to it over HTTP using the URLs configured in `.env`.

## Tech stack

| Area          | Tools                                                                  |
| ------------- | ---------------------------------------------------------------------- |
| Framework     | React 19, TypeScript, Vite 8                                           |
| Routing       | React Router 7                                                         |
| Data fetching | TanStack Query 5, Axios                                                |
| UI            | shadcn/ui (`base-vega` style, Base UI primitives), Tailwind CSS v4     |
| Forms         | React Hook Form                                                        |
| Rich text     | Tiptap                                                                 |
| PDF / CV      | `@react-pdf/renderer`, `html2pdf.js`                                   |
| Charts        | Recharts                                                               |
| Other         | Sonner (toasts), next-themes (dark mode), react-helmet-async (SEO tags) |

## Getting started

### Prerequisites

- Node.js 20 or later
- npm

### Install and run

```bash
npm install
cp .env.example .env   # then fill in the values
npm run dev
```

The dev server runs at <http://localhost:3000>. The port is fixed (`strictPort: true`), so the server will not start if port 3000 is already in use.

On Windows PowerShell, use `npm.cmd` if the execution policy blocks `npm.ps1`.

### Environment variables

Copy `.env.example` to `.env` in the project root and fill in the values. `.env` is git-ignored.

| Variable            | Purpose                                         |
| ------------------- | ----------------------------------------------- |
| `VITE_FRONTEND_URL` | Public URL of this frontend                     |
| `VITE_BASE_URL`     | Base URL of the backend (assets, links)         |
| `VITE_API_URL`      | Main REST API, used by `src/lib/axios.ts`       |
| `VITE_OLD_API_URL`  | Legacy API, used by `src/lib/axios-old.ts`      |

These values are read in `src/config/index.ts`.

## Scripts

| Command           | What it does                                                         |
| ----------------- | -------------------------------------------------------------------- |
| `npm run dev`     | Starts the Vite dev server on port 3000                              |
| `npm run build`   | Type-checks with `tsc -b`, then builds to `dist/`                    |
| `npm run preview` | Serves the production build from `dist/`                             |
| `npm run lint`    | Runs ESLint. It currently fails because no ESLint config file exists |

There is no test suite. Use `npm run build` to check types and bundling, then test the affected pages by hand.

## Features

### Public website

| Route                | Page                                    |
| -------------------- | --------------------------------------- |
| `/`                  | Home                                    |
| `/jobs`              | Job search and listings                 |
| `/jobs/email`        | Apply to a job by email                 |
| `/employers`         | Employer directory                      |
| `/employers/request-demo` | Request a demo (for employers)     |
| `/candidates`        | Candidate directory                     |
| `/pricing`           | Pricing plans                           |
| `/articles`, `/articles/:id` | Career articles                 |
| `/cv-builder`        | CV builder landing page                 |
| `/salary-calculator` | Salary calculator                       |

### Authentication

`/register`, `/verify`, `/login`, `/forgot-password`, `/reset-password`, `/not-verified`.

### Job-seeker portal (`/app/*`, sign-in required)

- **Dashboard**: `/app/dashboard`
- **Profile**: `/app/profile`, with sections for experience, education, trainings and more
- **Jobs**: browse, saved and matched jobs, and in-app applications
- **Applications**: in-app and external (including email) applications
- **CV builder**: choose a template, edit, preview and download; saved templates at `/app/templates`
- **Cover letters**: list and create
- **Other files**: upload supporting documents
- **Correspondence**: messages with employers
- **Notifications**, **articles**, **salary calculator**
- **Settings** and **subscription** (current plan and available plans)

Protected routes are wrapped in `ProtectedRoutes`, which checks `token` and `verified` in localStorage and loads the current user before rendering `AppLayout`.

## Project structure

```
src/
├── @types/         Shared request and response types
├── components/     Shared components
│   └── ui/         shadcn/ui primitives
├── config/         Environment-backed URLs
├── context/        CV template state
├── hooks/<domain>/ TanStack Query hooks, exported through index.ts
├── layouts/        HomeLayout, AppLayout, ProtectedRoutes
├── lib/            Axios clients and utilities
├── pages/
│   ├── website/    Public pages
│   ├── auth/       Sign-in and sign-up screens
│   ├── app/        Authenticated job-seeker pages
│   └── shared/     Views used in more than one area (candidate profiles)
├── services/       API calls, one file per domain (*.service.ts)
├── utils/          Error, file and image helpers
├── App.tsx         Routes, query client, toasts
├── main.tsx        Entry point, theme and Helmet providers
└── index.css       Tailwind theme and global styles
public/assets/      Static images and files
postman/            API collections
```

## How the code is organised

Data flows **service → hook → page**:

1. `src/services/jobs.service.ts` makes the HTTP call with the right Axios client.
2. `src/hooks/jobs/useJobs.ts` wraps it in a TanStack Query hook. Query keys are arrays that include the query parameters.
3. `src/pages/website/jobs/JobsPage.tsx` uses the hook.

Conventions:

- Import from `src/` with the `@/` alias.
- Use `import type` for type-only imports.
- After a mutation, invalidate the queries it affects. Profile section changes invalidate `["applicant-profile"]`.
- Profile sections split display, create/update/delete dialogs and a shared form. See `src/pages/app/profile/components/trainings/` for the pattern.
- Use shadcn/ui components from `src/components/ui/` with their built-in `variant` and `size` props, and theme tokens (`bg-background`, `text-foreground`, `bg-Blue`, `text-Orange`) instead of fixed colours. Check changes in both light and dark mode.

See [AGENTS.md](AGENTS.md) for the full contributor guide.

## Adding a page

1. Create the page under the matching folder in `src/pages/`.
2. Add the route in `src/App.tsx`: under `HomeLayout` for public pages, or under `ProtectedRoutes` and `AppLayout` for signed-in pages.
3. For a public page that should appear in the sitemap, add its path to `staticRoutes` in `vite.config.ts`.

## Build and deployment

`npm run build` writes a static bundle to `dist/` and generates `sitemap.xml` for `https://www.ekazi.co.tz` from the `staticRoutes` list in `vite.config.ts`. Serve `dist/` from any static host, with all unknown paths rewritten to `index.html` so client-side routing works.
