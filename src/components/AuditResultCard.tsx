'use client';

import { motion } from 'framer-motion';
import { AuditRecommendation, ToolId } from '@/types/index';

const TOOL_LABELS: Record<ToolId, { label: string; emoji: string }> = {
  cursor: { label: 'Cursor', emoji: '🖱️' },
  github_copilot: { label: 'GitHub Copilot', emoji: '🐙' },
  claude: { label: 'Claude', emoji: '🤖' },
  chatgpt: { label: 'ChatGPT', emoji: '💬' },
  anthropic_api: { label: 'Anthropic API', emoji: '⚡' },
  openai_api: { label: 'OpenAI API', emoji: '🔮' },
  gemini: { label: 'Gemini', emoji: '✨' },
  windsurf: { label: 'Windsurf', emoji: '🏄' },
};

const PRIORITY_STYLE: Record<string, { border: string; badge: string }> = {
  high: { border: 'border-l-red-500', badge: 'bg-red-100 text-red-700' },
  medium: { border: 'border-l-amber-500', badge: 'bg-amber-100 text-amber-700' },
  low: { border: 'border-l-blue-500', badge: 'bg-blue-100 text-blue-700' },
  optimal: { border: 'border-l-green-500', badge: 'bg-green-100 text-green-700' },
};

interface AuditResultCardProps {
  recommendation: AuditRecommendation;
  index: number;
}

export function AuditResultCard({ recommendation: rec, index }: AuditResultCardProps) {
  const tool = TOOL_LABELS[rec.toolId];
  const style = PRIORITY_STYLE[rec.priority];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      className={`bg-white rounded-2xl border border-slate-200 border-l-4 ${style.border} shadow-sm p-5 flex flex-col sm:flex-row sm:items-center gap-4`}
    >
      {/* Tool Info */}
      <div className="sm:w-44 shrink-0">
        <div className="text-2xl mb-1">{tool.emoji}</div>
        <div className="font-bold text-slate-900">{tool.label}</div>
      </div>

      {/* Action */}
      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${style.badge}`}>
            {rec.priority === 'optimal' ? 'Optimal' : rec.priority.charAt(0).toUpperCase() + rec.priority.slice(1) + ' Priority'}
          </span>
          {rec.credexRelevant && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700">
              Credex eligible
            </span>
          )}
        </div>
        <p className="font-semibold text-slate-900">{rec.recommendedAction}</p>
        <p className="text-sm text-slate-500 leading-relaxed">{rec.reasoning}</p>
      </div>

      {/* Savings */}
      <div className="sm:text-right shrink-0">
        {rec.savings > 0 ? (
          <>
            <div className="text-2xl font-black text-green-600">+${rec.savings}</div>
            <div className="text-xs text-slate-400 font-medium">saved/mo</div>
          </>
        ) : (
          <>
            <div className="text-2xl font-black text-slate-300">—</div>
            <div className="text-xs text-slate-400 font-medium">already optimal</div>
          </>
        )}
      </div>
    </motion.div>
  );
}
