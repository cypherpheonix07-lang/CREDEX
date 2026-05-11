'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { AuditReport } from '@/types/index';

interface SavingsHeroProps {
  report: AuditReport;
}

function useCountUp(target: number, duration = 1500) {
  const [value, setValue] = useState(0);
  const startTime = useRef<number | null>(null);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const elapsed = timestamp - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setValue(Math.round(eased * target));
      if (progress < 1) raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [target, duration]);

  return value;
}

const LEVEL_CONFIG = {
  high: { label: 'High Savings Opportunity', color: 'text-red-500', bg: 'bg-red-50 border-red-200', icon: TrendingUp },
  moderate: { label: 'Moderate Savings Found', color: 'text-amber-500', bg: 'bg-amber-50 border-amber-200', icon: TrendingDown },
  optimal: { label: 'Already Optimized', color: 'text-green-500', bg: 'bg-green-50 border-green-200', icon: Minus },
};

export function SavingsHero({ report }: SavingsHeroProps) {
  const monthlySavings = useCountUp(report.totalMonthlySavings);
  const annualSavings = useCountUp(report.totalAnnualSavings);
  const level = LEVEL_CONFIG[report.savingsLevel];
  const Icon = level.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center space-y-6"
    >
      {/* Badge */}
      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border font-bold text-sm ${level.bg} ${level.color}`}>
        <Icon className="w-4 h-4" />
        {level.label}
      </div>

      {/* Big number */}
      <div>
        <div className="text-7xl md:text-9xl font-black tracking-tighter text-slate-950 tabular-nums">
          ${monthlySavings.toLocaleString()}
          <span className="text-3xl md:text-4xl text-slate-400 font-medium">/mo</span>
        </div>
        <div className="mt-3 text-xl text-slate-500 font-medium">
          That's <strong className="text-slate-800">${annualSavings.toLocaleString()}/year</strong> in potential savings
        </div>
      </div>

      {/* Context chips */}
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <div className="bg-slate-100 rounded-full px-4 py-1.5 text-sm font-semibold text-slate-600">
          {report.teamSize} team members
        </div>
        <div className="bg-slate-100 rounded-full px-4 py-1.5 text-sm font-semibold text-slate-600 capitalize">
          {report.useCase} use case
        </div>
        <div className="bg-slate-100 rounded-full px-4 py-1.5 text-sm font-semibold text-slate-600">
          {report.results.length} tools analyzed
        </div>
      </div>
    </motion.div>
  );
}
