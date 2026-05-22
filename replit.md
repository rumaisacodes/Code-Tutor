# CodeLearn

A professional dark-theme coding learning web app with an Instagram-style memes/reels feed, coding journal, skill assessments, and structured curricula across 5 programming languages.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000/8080)
- `pnpm --filter @workspace/codelearn run dev` — run the frontend (port 24044)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET` — session signing

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, shadcn/ui, Wouter routing, TanStack Query
- API: Express 5
- DB: PostgreSQL + Drizzle ORM (memes, journal_entries, progress tables)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — source of truth for all API contracts
- `lib/api-client-react/src/generated/` — generated React Query hooks (do not edit)
- `lib/api-zod/src/generated/` — generated Zod schemas (do not edit)
- `artifacts/api-server/src/lib/curriculum.ts` — static curriculum data for all 5 languages
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/api-server/src/db/schema.ts` — Drizzle DB schema
- `artifacts/codelearn/src/pages/` — all frontend page components
- `artifacts/codelearn/src/components/layout/Shell.tsx` — sidebar + bottom nav layout

## Architecture decisions

- Static curriculum data (Python/JS/Java/C/C++) lives in `curriculum.ts` — no DB needed for content
- Only dynamic data uses the DB: memes (seeded), journal entries, and progress tracking
- Single-user anonymous mode — progress tracked by `languageId` as primary key
- Contract-first API: OpenAPI spec → Orval codegen → typed hooks used on frontend
- Dark theme only (electric green `#3fb950` primary, electric purple accent)

## Product

- **Home**: streak stats, in-progress languages, quick links
- **Languages**: choose from Python, JavaScript, Java, C, C++ — see progress
- **Language Detail**: hero card, Start Learning / Take Assessment CTAs, curriculum preview
- **Curriculum**: full lesson list by Beginner / Intermediate / Advanced levels
- **Lesson**: markdown-rendered content, code examples, book & video recommendations, mark complete
- **Assessment**: 4-question quiz per language → recommends a skill level
- **Reels**: TikTok/Instagram-style swipeable coding memes feed (20 seeded)
- **Journal**: create/edit/delete notes, todos, reflections, goals with language tags

## User preferences

- Dark theme only, no light mode toggle
- Professional monospace font for headings (`font-mono`)
- Electric green (#3fb950) as primary, purple as accent
- Fully responsive: sidebar on desktop, bottom nav on mobile

## Gotchas

- Python f-strings inside TypeScript template literals need `\${` escaping (esbuild parses `${` as JS template expressions)
- `pnpm run dev` at workspace root does NOT work — use individual workflow restarts
- Meme image URLs are from external sources; fallback to placehold.co on load error
- `pnpm --filter @workspace/db run push` must be run after any schema changes before restarting the API server

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- See `lib/api-spec/openapi.yaml` to understand all API endpoints before adding new ones
