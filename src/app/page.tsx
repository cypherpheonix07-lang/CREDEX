'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  TrendingDown, Zap, ShieldCheck, Users, BarChart3,
  ArrowRight, Building2, Search, Banknote, HelpCircle,
} from 'lucide-react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { SpendForm } from '@/components/SpendForm';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-primary/20">
      {/* ─── Nav ─── */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow shadow-primary/30">
              <TrendingDown className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-black tracking-tight">SpendSight</span>
          </div>
          <Link href="#audit-form">
            <span className="hidden sm:inline-flex items-center gap-1 font-semibold text-sm text-primary hover:underline cursor-pointer">
              Start Audit →
            </span>
          </Link>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-sm border border-primary/20">
            <Zap className="w-3.5 h-3.5" /> Free · No login · Instant results
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] text-slate-950">
            Find out if your team is{' '}
            <span className="text-primary italic underline decoration-wavy decoration-primary/30">
              overpaying
            </span>{' '}
            for AI
          </h1>

          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto">
            Free 2-minute audit. See exactly where you&apos;re overspending on Cursor, Claude,
            ChatGPT, and more — and how much you could save.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="#audit-form">
              <span className="inline-flex items-center gap-2 h-14 px-10 text-lg font-bold rounded-2xl shadow-2xl shadow-primary/30 bg-primary text-white hover:bg-primary/90 transition-colors cursor-pointer">
                Start your free audit <ArrowRight className="w-5 h-5" />
              </span>
            </Link>
            <p className="text-sm text-slate-400 font-medium">
              No login required · Takes 2 minutes · 100% free
            </p>
          </div>
        </motion.div>

        {/* Social Proof Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-16 max-w-3xl mx-auto"
        >
          {[
            { icon: BarChart3, value: '$340/mo', label: 'Avg. Savings Found' },
            { icon: ShieldCheck, value: '100% Free', label: 'No Credit Card' },
            { icon: Users, value: '2 Minutes', label: 'Instant Audit' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
              <Icon className="w-7 h-7 text-primary mx-auto mb-2" />
              <div className="text-2xl font-black">{value}</div>
              <div className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-0.5">{label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ─── Logo Cloud ─── */}
      <section className="py-12 border-y border-slate-100 bg-white">
        <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-7">
          Trusted by forward-thinking teams
        </p>
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 grayscale opacity-40 hover:opacity-60 transition-opacity duration-500 px-8">
          {['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Soylent Co.'].map(name => (
            <div key={name} className="flex items-center gap-2 text-lg font-bold text-slate-600">
              <Building2 className="w-5 h-5" /> {name}
            </div>
          ))}
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-3">How it works</h2>
          <p className="text-lg text-slate-500 font-medium">Three steps. Zero integrations required.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Search, step: '01', title: 'Tell us your stack', desc: 'Select the AI tools and plans your team currently uses — no account access needed.' },
            { icon: Zap, step: '02', title: 'We find the waste', desc: 'Our rule-based engine spots overlapping tools, overpriced tiers, and redundant subscriptions.' },
            { icon: Banknote, step: '03', title: 'See your savings', desc: 'Get a personalized report with exact dollar savings and an AI-generated executive summary.' },
          ].map(({ icon: Icon, step, title, desc }) => (
            <div
              key={step}
              className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm group hover:border-primary/40 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
              </div>
              <div className="text-xs font-black text-slate-300 tracking-widest mb-2">{step}</div>
              <h3 className="text-xl font-bold mb-2">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Audit Form ─── */}
      <section id="audit-form" className="max-w-5xl mx-auto px-6 pb-24 scroll-mt-24">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black tracking-tight mb-2">Configure your stack</h2>
          <p className="text-slate-500 font-medium">Enable the tools your team uses and enter your monthly spend.</p>
        </div>
        <SpendForm />
      </section>

      {/* ─── FAQ ─── */}
      <section className="bg-white border-t border-slate-100 py-24">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-10">
            <HelpCircle className="w-10 h-10 text-primary/20 mx-auto mb-3" />
            <h2 className="text-4xl font-black tracking-tight">FAQ</h2>
          </div>
          <Accordion className="space-y-2">
            {[
              { q: 'Is this really free?', a: 'Yes, SpendSight is a free tool by Credex to help founders optimize their AI stacks. No credit card, ever.' },
              { q: 'Do you need access to my billing accounts?', a: "Never. Just tell us what plans you're on — we do the math from public pricing data." },
              { q: 'How accurate is the pricing data?', a: 'We verify pricing against official vendor pages weekly. Every number is citable in PRICING_DATA.md.' },
              { q: 'What is Credex?', a: 'Credex provides discounted AI infrastructure credits that help startups scale AI usage for less.' },
              { q: 'Is my data safe?', a: 'We only store anonymized tool/plan data. We never share your email with third parties.' },
            ].map(({ q, a }, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-slate-50 rounded-2xl border-0 px-5">
                <AccordionTrigger className="text-base font-bold hover:no-underline hover:text-primary data-[state=open]:text-primary py-4">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-sm leading-relaxed pb-5">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ─── Bottom CTA ─── */}
      <section className="max-w-4xl mx-auto px-6 py-24">
        <div className="bg-slate-950 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_70%)]" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">
              Stop guessing.<br />Start optimizing.
            </h2>
            <p className="text-slate-400 text-lg max-w-md mx-auto">
              Takes 2 minutes. No login. Find out exactly how much your team is overpaying today.
            </p>
            <Link href="#audit-form">
              <span className="inline-flex items-center gap-2 h-14 px-10 text-lg font-bold rounded-2xl shadow-xl bg-primary text-white hover:bg-primary/90 transition-colors cursor-pointer">
                Audit My AI Spend <ArrowRight className="w-5 h-5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-slate-200 py-10 text-center">
        <p className="text-slate-400 text-sm">
          © 2026 SpendSight · Built for the{' '}
          <a href="https://credex.rocks" className="text-primary font-semibold hover:underline">Credex</a>{' '}
          Internship
        </p>
      </footer>
    </main>
  );
}
