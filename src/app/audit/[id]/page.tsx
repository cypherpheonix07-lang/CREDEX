import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';
import { supabaseAdmin } from '@/lib/supabase';
import { AuditReport } from '@/types/index';
import { AuditResultsClient } from '@/components/AuditResultsClient';

interface Props {
  params: Promise<{ id: string }>;
}

async function getAuditReport(id: string): Promise<AuditReport | null> {
  const { data, error } = await supabaseAdmin
    .from('audits')
    .select('id, results, total_monthly_savings, total_annual_savings, savings_level, team_size, use_case, created_at')
    .eq('id', id)
    .single();

  if (error || !data) return null;

  return {
    id: data.id,
    results: data.results,
    totalMonthlySavings: data.total_monthly_savings,
    totalAnnualSavings: data.total_annual_savings,
    savingsLevel: data.savings_level,
    teamSize: data.team_size,
    useCase: data.use_case,
    createdAt: data.created_at,
  };
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const report = await getAuditReport(id);
  const savings = report?.totalMonthlySavings ?? 0;
  const title = savings > 0
    ? `AI Spend Audit — $${savings.toLocaleString()}/mo in savings found`
    : 'AI Spend Audit — SpendSight';
  const description = `This team found $${savings}/month in AI tool savings. Run your free audit in 2 minutes.`;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

  return {
    title,
    description,
    openGraph: { title, description, type: 'website', images: [{ url: `${appUrl}/api/og/${id}`, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description, images: [`${appUrl}/api/og/${id}`] },
  };
}

export default async function AuditPage({ params }: Props) {
  const { id } = await params;
  const report = await getAuditReport(id);
  if (!report) notFound();

  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900 pb-24">
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/">
            <span className="flex items-center gap-2">
              <span className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow shadow-primary/30 text-white text-lg font-black">↓</span>
              <span className="text-xl font-black tracking-tight">SpendSight</span>
            </span>
          </Link>
          <Link href="/" className="text-sm font-semibold text-primary hover:underline">
            Run your own audit →
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 pt-14 space-y-14">
        <AuditResultsClient report={report!} />

        <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center shadow-sm">
          <h3 className="text-2xl font-black mb-2">Know someone who could save on AI tools?</h3>
          <p className="text-slate-500 mb-6">Share SpendSight — it&apos;s free for every team.</p>
          <Link href="/">
            <span className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-3 rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors cursor-pointer">
              Start a new audit →
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}
