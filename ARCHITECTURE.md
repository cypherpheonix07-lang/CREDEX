# SpendSight Architecture

SpendSight is a high-performance, production-grade spend audit engine built for the modern startup ecosystem. It emphasizes deterministic accuracy over AI-based guesswork, while layering AI for executive-level synthesis.

## Data Flow

```mermaid
graph TD
    User((User)) -->|Form Input| Frontend[Next.js App Router]
    Frontend -->|POST /api/audit| API[Audit API Route]
    API -->|Validate| Zod[Zod Schema]
    API -->|Pure Computation| Engine[Audit Engine]
    API -->|Store JSONB| DB[(Supabase Postgres)]
    Frontend -->|ID| Results[Results Page]
    Results -->|Fetch| GET_API[GET /api/audit/id]
    GET_API -->|Public Fields| DB
    Results -->|Trigger| AI_Summary[Summary API]
    AI_Summary -->|Claude 3.5 Haiku| Anthropic[Anthropic API]
    Results -->|Share| OG[OG Image API]
    OG -->|Vercel OG| Social[Twitter/X/LinkedIn]
```

## System Rationale

### 1. Deterministic Audit Engine
We reject "AI-first" auditing. Calculations involving subscription tiers, seat counts, and plan overlaps are handled by a pure TypeScript function (`auditEngine.ts`). This ensures:
- **100% Accuracy**: No hallucinations in dollar amounts.
- **Explainability**: Every recommendation has a specific code-driven reasoning string.
- **Testability**: The engine is verified by a suite of Vitest unit tests.

### 2. Hybrid Persistence
- **Client-side**: `localStorage` preserves form state during configuration, ensuring no data loss on refresh.
- **Server-side**: Supabase stores finalized audit reports with UUIDs for public sharing and lead tracking.

### 3. Security & Integrity
- **Honeypot Protection**: Lead capture forms include a hidden field to discard bot submissions silently.
- **Rate Limiting**: In-memory rate limiting prevents API abuse and API key depletion.
- **RLS (Row Level Security)**: Supabase policies ensure that while audits are public (via ID), lead data is never exposed.

## Tech Stack
- **Framework**: Next.js 14/15/16 (App Router)
- **Language**: TypeScript (Strict mode)
- **Styling**: Tailwind CSS
- **Components**: @base-ui/react + Framer Motion
- **Database**: Supabase (PostgreSQL)
- **AI**: Anthropic (Claude 3.5 Haiku)
- **Email**: Resend
- **Validation**: Zod
- **Testing**: Vitest

## Scaling to 10k Users
1. **Rate Limiting**: Swap in-memory `Map` for Upstash Redis to handle multi-instance Vercel deployments.
2. **Caching**: Utilize Vercel's Data Cache for public audit reports.
3. **Database**: Implement indexes on `audits.created_at` and `leads.email`.
4. **AI Fallbacks**: Scale the fallback summary logic to handle higher Anthropic latency/rate limits.
