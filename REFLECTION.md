# Reflection

## What Went Well

### 1. Rule-based Engine Was the Right Call
Choosing a deterministic, zero-AI audit engine was the best decision. It means:
- Every number is explainable and traceable
- Tests are simple and reliable
- Users trust the output (math doesn't hallucinate)

### 2. Server/Client Component Split
The Server Component for `/audit/[id]` + a `AuditResultsClient` sub-tree gave us the best of both worlds — dynamic OG metadata (server), fast initial render, and full interactivity (client). This is the correct Next.js App Router pattern.

### 3. localStorage Persistence
The `useReducer` + `useEffect` pattern for localStorage meant zero form data loss on accidental refresh. Small UX detail, huge trust builder.

## What Was Harder Than Expected

### 1. Type Refactoring Across the Codebase
Migrating from the original `AuditFormData`/`Recommendation` types to the spec-defined `AuditInput`/`AuditRecommendation` required touching every file. Lesson: nail the types before writing any feature code.

### 2. Rate Limiting Without Redis
The in-memory Map approach works for single-instance (Vercel Hobby), but won't survive multi-instance deployments. A production version must use Upstash Redis or Vercel KV. Documented this as a known limitation.

### 3. OG Image with @vercel/og
The `ImageResponse` API requires `runtime: 'edge'` and doesn't support all CSS properties. Required simplifying the design vs. what was originally envisioned.

## What I'd Do Differently

- Start with the Supabase schema migrations before any API route code
- Use a monorepo with shared types instead of a single `types/index.ts` as the project grows
- Add Playwright E2E tests from day one to cover the full form → audit → results flow
- Consider using `sonner` toast library for a better "Link copied" notification UX

## Biggest Learning

Building a production tool forces you to think about **every failure mode**. The Anthropic API can fail. Supabase can be slow. The form can be submitted by bots. Every happy path has 3 sad paths. Designing graceful degradation (fallback summary, local result on Supabase failure, honeypot) was as much work as the features themselves.
