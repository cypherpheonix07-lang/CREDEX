'use client';

import { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuditReport } from '@/types/index';
import { SavingsHero } from '@/components/SavingsHero';
import { AuditResultCard } from '@/components/AuditResultCard';
import { CredexCTA } from '@/components/CredexCTA';
import { AISummary } from '@/components/AISummary';
import { ShareButton } from '@/components/ShareButton';
import { LeadCaptureModal } from '@/components/LeadCaptureModal';

interface Props {
  report: AuditReport;
}

export function AuditResultsClient({ report }: Props) {
  const [modalOpen, setModalOpen] = useState(false);

  const isHighSavings = report.savingsLevel === 'high';
  const isOptimal = report.savingsLevel === 'optimal';

  return (
    <div className="space-y-10">
      {/* Hero savings */}
      <SavingsHero report={report} />

      {/* Action bar */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <Button
          id="get-report-btn"
          size="lg"
          className="h-12 px-8 font-bold gap-2"
          onClick={() => setModalOpen(true)}
        >
          <Mail className="w-4 h-4" /> Get Full Report by Email
        </Button>
        <ShareButton auditId={report.id} />
      </div>

      {/* High savings Credex CTA */}
      {isHighSavings && <CredexCTA monthlySavings={report.totalMonthlySavings} />}

      {/* AI Summary */}
      <AISummary report={report} />

      {/* Per-tool breakdown */}
      <div className="space-y-4">
        <h2 className="text-2xl font-black tracking-tight">Per-tool breakdown</h2>
        {report.results.map((rec, i) => (
          <AuditResultCard key={rec.toolId} recommendation={rec} index={i} />
        ))}
      </div>

      {/* Optimal / spending-well state */}
      {isOptimal && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
          <h3 className="text-2xl font-black text-green-900">You&apos;re spending well!</h3>
          <p className="text-green-700 max-w-md mx-auto">
            Your stack is already well-optimized. We&apos;ll flag new savings as tools and pricing evolve.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <input
              type="email"
              placeholder="you@company.com"
              className="border border-green-300 bg-white rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              aria-label="Email to receive future optimization alerts"
            />
            <Button
              size="sm"
              variant="outline"
              className="border-green-500 text-green-700 hover:bg-green-50"
              onClick={() => setModalOpen(true)}
            >
              Notify me
            </Button>
          </div>
        </div>
      )}

      {/* Lead capture modal */}
      <LeadCaptureModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        auditId={report.id}
      />
    </div>
  );
}
