import { useState, useEffect } from 'react';
import { AuditReport } from '@/types/index';

export function useAuditSummary(report: AuditReport) {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function fetchSummary() {
      try {
        const topRecs = report.results
          .filter(r => r.priority === 'high')
          .map(r => `${r.toolId}: ${r.recommendedAction} (saves $${r.savings}/mo)`)
          .join(', ');

        const res = await fetch('/api/summary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            teamSize: report.teamSize,
            useCase: report.useCase,
            totalMonthlySavings: report.totalMonthlySavings,
            totalAnnualSavings: report.totalAnnualSavings,
            topRecommendations: topRecs || 'General optimization',
            resultsCount: report.results.length,
          }),
        });

        if (!res.ok) throw new Error('Summary failed');

        const data = await res.json();
        if (mounted) {
          setSummary(data.summary);
          setLoading(false);
        }
      } catch (err) {
        console.error('Failed to fetch AI summary:', err);
        if (mounted) {
          setError(true);
          setLoading(false);
        }
      }
    }

    fetchSummary();

    return () => {
      mounted = false;
    };
  }, [report]);

  return { summary, loading, error };
}
