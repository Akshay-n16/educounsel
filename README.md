# EduCounsel

AI education counselor platform for discovering, filtering, comparing, shortlisting, and getting guided recommendations for colleges in India and abroad.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS + shadcn/ui
- Prisma + PostgreSQL/Supabase-ready schema
- Deterministic local counselor scoring plus optional Anthropic Claude personalization
- Fuse.js search, Recharts charts, jsPDF exports

## Setup

```bash
npm install
copy .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Open `http://localhost:3000`.

If `DATABASE_URL` or `ANTHROPIC_API_KEY` are not set, the app still runs with deterministic representative seed data and a local AI-counselor fallback response. Connect Supabase/Postgres and Claude credentials to enable persistence and live model analysis.

## Data

The Prisma schema defines:

- `College`
- `Course`
- `StudentProfile`
- `Shortlist`
- `OutdatedReport`
- `User`

The in-app catalog currently indexes 500 colleges and 3,700+ course-college records across India, Singapore, USA, UK, Canada, Australia, Germany, and other priority countries. Search is course-first: each result represents one course at one college, with stream, degree, specialization, fee, placement, eligibility, scholarship, deadline, and source-quality fields.

## Data Verification

EduCounsel distinguishes `verified`, `partial`, and `representative` records. IIT Bombay and IIT Delhi are wired as the initial verified pilot using official fee/programme pages and NIRF submitted-data PDFs. Wikidata-backed catalog additions are marked partial, and generated placeholders are visibly representative until official pages, brochures, fee circulars, placement reports, or NIRF PDFs are attached.

```bash
npm run research:queue
```

This writes `research-source-queue.json`, a college-by-college checklist of searches and required evidence. See [docs/research-methodology.md](D:/educounsel/docs/research-methodology.md).

## Key Routes

- `/` landing page
- `/search` course-first smart search and filters
- `/college/[slug]` detail tabs
- `/counselor` AI questionnaire flow
- `/compare` side-by-side comparison
- `/shortlist` saved course-college pairs and PDF export
- `/research` catalog/source quality dashboard
- `/resources` static admissions guides

## API Routes

- `GET /api/colleges`
- `GET /api/colleges/[slug]`
- `GET /api/colleges/[slug]/courses`
- `GET /api/search?q=...`
- `GET /api/compare?ids=1,2,3`
- `POST /api/counselor/analyze`
- `GET|POST /api/shortlist`
- `GET /api/resources/exams`
- `POST /api/report-outdated`
