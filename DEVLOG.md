# Dev Log

## Day 1 — 2026-05-04
- **Hours worked**: 4
- **What I did**: Initialized Next.js project, configured Tailwind and shadcn/ui. Set up core types for the audit engine.
- **Learned**: Next.js 16 breaking changes with async params require careful typing.
- **Blockers**: None.

## Day 2 — 2026-05-05
- **Hours worked**: 6
- **What I did**: Built the deterministic audit engine (`auditEngine.ts`) and verified with 10 Vitest tests.
- **Learned**: Deterministic logic is much easier to test and more trustworthy for financial tools than LLM generation.
- **Blockers**: Finding accurate pricing for all tool tiers required deep research into official docs.

## Day 3 — 2026-05-06
- **Hours worked**: 5
- **What I did**: Set up Supabase schema and integrated `POST /api/audit`. Implemented client-side persistence with `localStorage`.
- **Learned**: Using `useReducer` for complex form state makes synchronization with `localStorage` much cleaner.
- **Blockers**: Supabase RLS policies were initially too strict for public ID lookups.

## Day 4 — 2026-05-07
- **Hours worked**: 7
- **What I did**: Built the full landing page and results client. Added `framer-motion` for smooth transitions and high-premium feel.
- **Learned**: Staggered animations significantly improve the perceived quality of a results breakdown.
- **Blockers**: OG image generation with `@vercel/og` had issues with custom font loading.

## Day 5 — 2026-05-08
- **Hours worked**: 5
- **What I did**: Implemented Lead Capture flow with Resend and honeypot protection. Added rate limiting to all API routes.
- **Learned**: Silent failure on honeypot is better than erroring, as it doesn't give bots feedback.
- **Blockers**: Resend API key activation took a few hours to propagate.

## Day 6 — 2026-05-09
- **Hours worked**: 4
- **What I did**: Integrated Anthropic Claude 3.5 Haiku for summary generation. Built robust fallback templates for API failures.
- **Learned**: Promise.race is essential for capping LLM latency in a fast-paced UX.
- **Blockers**: None.

## Day 7 — 2026-05-10
- **Hours worked**: 6
- **What I did**: Final alignment audit. Refactored files to canonical structure. Synced Zod schemas with TypeScript types.
- **Learned**: A strict folder structure and naming convention are force multipliers for maintainability.
- **Blockers**: Type mismatches between react-hook-form and Zod required a schema refactor.
