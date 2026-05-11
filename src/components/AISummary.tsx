'use client';

import { motion } from 'framer-motion';
import { Sparkles, AlertCircle } from 'lucide-react';
import { AuditReport } from '@/types/index';
import { useAuditSummary } from '@/hooks/useAuditSummary';
import { AISummarySkeleton } from './LoadingSkeleton';

interface Props {
  report: AuditReport;
}

export function AISummary({ report }: Props) {
  const { summary, loading, error } = useAuditSummary(report);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-10 shadow-sm relative overflow-hidden group"
    >
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />

      <div className="flex items-center gap-2 mb-6">
        <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
          <Sparkles className="w-5 h-5" />
        </div>
        <h2 className="text-xl font-black tracking-tight text-slate-900">AI Spend Analysis</h2>
      </div>

      <div className="relative z-10">
        {loading ? (
          <AISummarySkeleton />
        ) : error ? (
          <div className="flex items-center gap-3 text-slate-500 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <AlertCircle className="w-5 h-5 text-slate-400" />
            <p className="text-sm font-medium">
              We couldn&apos;t generate a custom summary right now, but your data-driven results are ready below.
            </p>
          </div>
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-lg text-slate-600 leading-relaxed font-medium"
          >
            {summary}
          </motion.p>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
        <div className="text-[10px] font-black uppercase tracking-widest text-slate-300">
          Powered by Claude 3.5 Haiku
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Audit Insight Live
          </span>
        </div>
      </div>
    </motion.div>
  );
}
