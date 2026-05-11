# SpendSight — AI Spend Audit for Startups

SpendSight is a free, production-grade web app that helps startup founders and engineering managers audit their AI tool spending, find optimizations, and get a personalized savings report — in under 2 minutes.

## Live Demo
[Deployed URL Placeholder]

## Quick Start

### Prerequisites
- Node.js 20+
- A Supabase project
- An Anthropic API key
- A Resend API key

### Installation
```bash
npm install
```

### Environment Variables
Create a `.env.local` file:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
ANTHROPIC_API_KEY=your_anthropic_key
RESEND_API_KEY=your_resend_key
RESEND_FROM_EMAIL=audit@yourdomain.com
```

### Development
```bash
npm run dev
```

### Tests
```bash
npx vitest run
```

### CI
Pushed to GitHub → GitHub Actions runs lint + typecheck + vitest automatically.

## Key Design Decisions

1. **Rule-based Audit Engine**: Deterministic logic in `auditEngine.ts` ensures audits are accurate, auditable, and fully testable — no AI hallucinations on the numbers.
2. **AI Summary as a Layer**: Claude is used only for the 100-word narrative paragraph, never for calculations. Includes a robust deterministic fallback.
3. **No Auth Required**: Email is captured post-value via the LeadCaptureModal to reduce friction.
4. **Server + Client Split**: Results page is a Server Component (for SEO/OG) with a `AuditResultsClient` sub-tree for interactive elements.
5. **In-memory Rate Limiting**: Simple `Map`-based rate limiter for immediate protection; swap to Upstash for multi-instance deployments.
