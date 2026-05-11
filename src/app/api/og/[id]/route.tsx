import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { UuidSchema } from '@/lib/validators';

export const runtime = 'edge';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    if (!UuidSchema.safeParse(id).success) {
      return new Response('Invalid ID', { status: 400 });
    }

    const { data: audit } = await supabaseAdmin
      .from('audits')
      .select('total_monthly_savings, savings_level')
      .eq('id', id)
      .single();

    if (!audit) {
      return new Response('Audit not found', { status: 404 });
    }

    const savings = audit.total_monthly_savings.toLocaleString();
    const isHigh = audit.savings_level === 'high';

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#fff',
            backgroundImage: 'radial-gradient(circle at 50% 50%, #6366f110 0%, transparent 100%)',
            padding: '80px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#6366f1', display: 'flex', alignItems: 'center', justifyItems: 'center', color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>↓</div>
            <div style={{ fontSize: '32px', fontWeight: '900', letterSpacing: '-0.05em' }}>SpendSight</div>
          </div>
          
          <div style={{ fontSize: '64px', fontWeight: '900', textAlign: 'center', letterSpacing: '-0.05em', lineHeight: '1.1', marginBottom: '20px' }}>
            We found <span style={{ color: '#6366f1' }}>${savings}/mo</span> in AI tool savings
          </div>

          <div style={{ fontSize: '24px', color: '#64748b', fontWeight: '500' }}>
            {isHigh ? '🔥 High Savings Opportunity' : '✨ Potential Optimization Found'}
          </div>

          <div style={{ marginTop: 'auto', fontSize: '18px', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Run your free audit at spendsight.com
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (e) {
    console.error(e);
    return new Response('Failed to generate image', { status: 500 });
  }
}
