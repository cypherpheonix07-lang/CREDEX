'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

interface CredexCTAProps {
  monthlySavings: number;
}

export function CredexCTA({ monthlySavings }: CredexCTAProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl bg-slate-950 text-white p-8 md:p-12 shadow-2xl"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8">
        <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
          <Sparkles className="w-8 h-8 text-primary" />
        </div>
        <div className="flex-1 space-y-3">
          <div className="inline-block text-xs font-bold tracking-widest uppercase bg-primary/20 text-primary px-3 py-1 rounded-full">
            Unlock More Savings with Credex
          </div>
          <h3 className="text-2xl md:text-3xl font-black tracking-tight">
            You could save ${Math.round(monthlySavings * 0.15).toLocaleString()}+ more with AI credits
          </h3>
          <p className="text-slate-300 max-w-xl">
            Credex provides discounted AI infrastructure credits for Claude, ChatGPT Enterprise, and Cursor Business — helping high-usage startups cut API costs by 15–30% beyond standard plans.
          </p>
        </div>
        <div className="shrink-0">
          <a
            href="https://credex.rocks"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-bold px-8 h-14 rounded-2xl shadow-xl transition-colors"
          >
            Book Free Consultation <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
