'use client';

import { motion } from 'framer-motion';
import { ToolInput, ToolId } from '@/types/index';

const TOOL_META: Record<ToolId, { label: string; emoji: string; plans: { value: string; label: string }[] }> = {
  cursor: {
    label: 'Cursor',
    emoji: '🖱️',
    plans: [
      { value: 'hobby', label: 'Hobby (Free)' },
      { value: 'pro', label: 'Pro ($20/user)' },
      { value: 'business', label: 'Business ($40/user)' },
    ],
  },
  github_copilot: {
    label: 'GitHub Copilot',
    emoji: '🐙',
    plans: [
      { value: 'individual', label: 'Individual ($10/mo)' },
      { value: 'business', label: 'Business ($19/user)' },
      { value: 'enterprise', label: 'Enterprise ($39/user)' },
    ],
  },
  claude: {
    label: 'Claude',
    emoji: '🤖',
    plans: [
      { value: 'free', label: 'Free' },
      { value: 'pro', label: 'Pro ($20/mo)' },
      { value: 'max', label: 'Max ($100/mo)' },
      { value: 'team', label: 'Team ($30/user, min 5)' },
      { value: 'enterprise', label: 'Enterprise (Custom)' },
    ],
  },
  chatgpt: {
    label: 'ChatGPT',
    emoji: '💬',
    plans: [
      { value: 'plus', label: 'Plus ($20/mo)' },
      { value: 'team', label: 'Team ($30/user, min 2)' },
      { value: 'enterprise', label: 'Enterprise (Custom)' },
    ],
  },
  anthropic_api: {
    label: 'Anthropic API',
    emoji: '⚡',
    plans: [{ value: 'direct', label: 'Pay-per-token (API)' }],
  },
  openai_api: {
    label: 'OpenAI API',
    emoji: '🔮',
    plans: [{ value: 'direct', label: 'Pay-per-token (API)' }],
  },
  gemini: {
    label: 'Gemini',
    emoji: '✨',
    plans: [
      { value: 'standard', label: 'Standard (Free)' },
      { value: 'advanced', label: 'Advanced ($19.99/mo)' },
      { value: 'api', label: 'API (Pay-per-token)' },
    ],
  },
  windsurf: {
    label: 'Windsurf',
    emoji: '🏄',
    plans: [
      { value: 'free', label: 'Free' },
      { value: 'pro', label: 'Pro ($15/user)' },
      { value: 'teams', label: 'Teams ($35/user)' },
    ],
  },
};

interface ToolRowProps {
  tool: ToolInput;
  onChange: (payload: Partial<ToolInput>) => void;
}

export function ToolRow({ tool, onChange }: ToolRowProps) {
  const meta = TOOL_META[tool.toolId];

  return (
    <motion.div
      layout
      className={`px-6 py-4 transition-colors ${tool.enabled ? 'bg-white' : 'bg-slate-50/50'}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        {/* Toggle + Label */}
        <div className="flex items-center gap-3 sm:w-44 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={tool.enabled}
            aria-label={`Toggle ${meta.label}`}
            onClick={() => onChange({ enabled: !tool.enabled })}
            className={`relative w-11 h-6 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${tool.enabled ? 'bg-primary' : 'bg-slate-200'}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${tool.enabled ? 'translate-x-5' : ''}`} />
          </button>
          <span className={`font-semibold flex items-center gap-1.5 ${tool.enabled ? 'text-slate-900' : 'text-slate-400'}`}>
            <span>{meta.emoji}</span> {meta.label}
          </span>
        </div>

        {/* Inputs — only rendered when enabled */}
        {tool.enabled && (
          <div className="flex flex-1 flex-col sm:flex-row gap-3">
            {/* Plan */}
            <select
              aria-label={`${meta.label} plan`}
              value={tool.plan}
              onChange={e => onChange({ plan: e.target.value })}
              className="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-700"
            >
              {meta.plans.map(p => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>

            {/* Monthly Spend */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">$</span>
              <input
                type="number"
                min={0}
                step={1}
                aria-label={`${meta.label} monthly spend in dollars`}
                value={tool.monthlySpend}
                onChange={e => onChange({ monthlySpend: Math.max(0, parseFloat(e.target.value) || 0) })}
                className="w-28 border border-slate-200 rounded-xl pl-7 pr-3 py-2 text-sm font-bold bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900"
                placeholder="0"
              />
            </div>

            {/* Seats */}
            {tool.toolId !== 'anthropic_api' && tool.toolId !== 'openai_api' && (
              <div className="relative">
                <input
                  type="number"
                  min={1}
                  step={1}
                  aria-label={`${meta.label} number of seats`}
                  value={tool.seats}
                  onChange={e => onChange({ seats: Math.max(1, parseInt(e.target.value) || 1) })}
                  className="w-24 border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900"
                  placeholder="Seats"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">seats</span>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
