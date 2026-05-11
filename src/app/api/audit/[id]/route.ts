import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { UuidSchema } from '@/lib/validators';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // 1. Validate UUID
    if (!UuidSchema.safeParse(id).success) {
      return NextResponse.json({ error: 'Invalid audit ID' }, { status: 400 });
    }

    // 2. Fetch public fields only
    const { data, error } = await supabaseAdmin
      .from('audits')
      .select('id, results, total_monthly_savings, total_annual_savings, savings_level, team_size, use_case, created_at')
      .eq('id', id)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: 'Audit not found' }, { status: 404 });
    }

    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('[/api/audit/[id]] Internal error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
