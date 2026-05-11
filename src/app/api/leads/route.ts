import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
import { supabaseAdmin } from '@/lib/supabase';
import { LeadSchema } from '@/lib/validators';
import { rateLimit } from '@/lib/rateLimit';
import { sendLeadEmail } from '@/lib/resend';

export async function POST(req: NextRequest) {
  try {
    // 1. Rate Limiting by Email
    const body = await req.json();
    const email = body.email || 'anonymous';
    const limiter = rateLimit('api-leads', email, 3, 86400000); // 3 per day

    if (!limiter.success) {
      return NextResponse.json(
        { error: 'Too many submissions for this email. Please try again tomorrow.' },
        { status: 429 }
      );
    }

    // 2. Validate Input
    const result = LeadSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: 'Invalid lead data' }, { status: 400 });
    }

    const { auditId, email: validatedEmail, companyName, role, honeypot } = result.data;

    // 3. Honeypot check (Silent fail)
    if (honeypot) {
      console.warn('Bot detected via honeypot');
      return NextResponse.json({ success: true });
    }

    // 4. Fetch audit data for the email
    const { data: audit, error: auditError } = await supabaseAdmin
      .from('audits')
      .select('total_monthly_savings, savings_level')
      .eq('id', auditId)
      .single();

    if (auditError || !audit) {
      return NextResponse.json({ error: 'Audit not found' }, { status: 404 });
    }

    // 5. Save to Supabase
    const { error: leadError } = await supabaseAdmin
      .from('leads')
      .insert({
        email: validatedEmail,
        company_name: companyName,
        role,
        audit_id: auditId,
        high_value: audit.savings_level === 'high',
      });

    if (leadError) {
      console.error('Supabase lead error:', leadError);
      throw new Error('Failed to save lead');
    }

    // 6. Send Email
    await sendLeadEmail(validatedEmail, auditId, audit.total_monthly_savings);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[/api/leads] Internal error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  return new Response(null, { status: 405 });
}
