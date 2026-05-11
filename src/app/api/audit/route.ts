import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
import { supabaseAdmin } from '@/lib/supabase';
import { auditEngine } from '@/lib/auditEngine';
import { AuditInputSchema } from '@/lib/validators';
import { rateLimit } from '@/lib/rateLimit';
import { AuditRecommendation } from '@/types/index';

export async function POST(req: NextRequest) {
  try {
    // 1. Rate Limiting
    const ip = req.headers.get('x-forwarded-for') ?? 'anonymous';
    const limiter = rateLimit('api-audit', ip, 10, 3600000); // 10 per hour

    if (!limiter.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again in an hour.' },
        { 
          status: 429,
          headers: {
            'X-RateLimit-Limit': limiter.limit.toString(),
            'X-RateLimit-Remaining': limiter.remaining.toString(),
            'X-RateLimit-Reset': limiter.reset.toString(),
          }
        }
      );
    }

    // 2. Validate Input
    const body = await req.json();
    const result = AuditInputSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: 'Invalid audit input' }, { status: 400 });
    }

    const { tools, teamSize, useCase } = result.data;

    // 3. Run Audit Engine
    const auditResults = auditEngine({ tools, teamSize, useCase });
    const totalMonthlySavings = auditResults.reduce((sum: number, r: AuditRecommendation) => sum + r.savings, 0);
    const totalAnnualSavings = totalMonthlySavings * 12;

    let savingsLevel: 'high' | 'moderate' | 'optimal' = 'optimal';
    if (totalMonthlySavings > 500) savingsLevel = 'high';
    else if (totalMonthlySavings > 0) savingsLevel = 'moderate';

    // 4. Save to Supabase
    const { data, error } = await supabaseAdmin
      .from('audits')
      .insert({
        results: auditResults,
        total_monthly_savings: totalMonthlySavings,
        total_annual_savings: totalAnnualSavings,
        savings_level: savingsLevel,
        team_size: teamSize,
        use_case: useCase,
        input: { tools, teamSize, useCase },
      })
      .select('id, created_at')
      .single();

    if (error || !data) {
      console.error('Supabase error:', error);
      throw new Error('Failed to save audit');
    }

    // 5. Return Result
    return NextResponse.json({
      id: data.id,
      results: auditResults,
      totalMonthlySavings,
      totalAnnualSavings,
      savingsLevel,
      teamSize,
      useCase,
      createdAt: data.created_at,
    });
  } catch (error) {
    console.error('[/api/audit] Internal error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  return new Response(null, { status: 405 });
}
