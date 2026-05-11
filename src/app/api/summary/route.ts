import { NextRequest, NextResponse } from 'next/server';
import { generateSummaryWithFallback } from '@/lib/anthropic';
import { rateLimit } from '@/lib/rateLimit';
import { z } from 'zod';

const SummaryRequestSchema = z.object({
  teamSize: z.number().int().min(1),
  useCase: z.string(),
  totalMonthlySavings: z.number(),
  totalAnnualSavings: z.number(),
  topRecommendations: z.string(),
  resultsCount: z.number().int(),
});

export async function POST(req: NextRequest) {
  try {
    // 1. Rate Limiting
    const ip = req.headers.get('x-forwarded-for') ?? 'anonymous';
    const limiter = rateLimit('api-summary', ip, 10, 3600000); // 10 per hour

    if (!limiter.success) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    // 2. Validate Input
    const body = await req.json();
    const result = SummaryRequestSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: 'Invalid summary request' }, { status: 400 });
    }

    // 3. Generate Summary
    const summary = await generateSummaryWithFallback(result.data);

    return NextResponse.json({ summary });
  } catch (error) {
    console.error('[/api/summary] Internal error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  return new Response(null, { status: 405 });
}
