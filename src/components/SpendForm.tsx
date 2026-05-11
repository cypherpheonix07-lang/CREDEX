'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, ArrowRight } from 'lucide-react';
import { AuditInput, ToolInput, UseCase } from '@/types/index';
import { usePersistedFormState } from '@/hooks/usePersistedFormState';
import { ToolRow } from './ToolRow';
import { UseCaseSelector } from './UseCaseSelector';

const INITIAL_TOOLS: ToolInput[] = [
  { toolId: 'cursor', enabled: true, plan: 'pro', monthlySpend: 20, seats: 1 },
  { toolId: 'github_copilot', enabled: false, plan: 'individual', monthlySpend: 10, seats: 1 },
  { toolId: 'claude', enabled: true, plan: 'pro', monthlySpend: 20, seats: 1 },
  { toolId: 'chatgpt', enabled: false, plan: 'plus', monthlySpend: 20, seats: 1 },
  { toolId: 'anthropic_api', enabled: false, plan: 'direct', monthlySpend: 50, seats: 1 },
  { toolId: 'openai_api', enabled: false, plan: 'direct', monthlySpend: 50, seats: 1 },
  { toolId: 'gemini', enabled: false, plan: 'advanced', monthlySpend: 19.99, seats: 1 },
  { toolId: 'windsurf', enabled: false, plan: 'pro', monthlySpend: 15, seats: 1 },
];

type State = {
  tools: ToolInput[];
  teamSize: number;
  useCase: UseCase;
};

type Action =
  | { type: 'UPDATE_TOOL'; payload: { toolId: string; updates: Partial<ToolInput> } }
  | { type: 'UPDATE_TEAM_SIZE'; payload: number }
  | { type: 'UPDATE_USE_CASE'; payload: UseCase }
  | { type: 'HYDRATE'; payload: State };

function formReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'UPDATE_TOOL':
      return {
        ...state,
        tools: state.tools.map(t =>
          t.toolId === action.payload.toolId ? { ...t, ...action.payload.updates } : t
        ),
      };
    case 'UPDATE_TEAM_SIZE':
      return { ...state, teamSize: action.payload };
    case 'UPDATE_USE_CASE':
      return { ...state, useCase: action.payload };
    case 'HYDRATE':
      return action.payload;
    default:
      return state;
  }
}

export function SpendForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [state, dispatch] = usePersistedFormState<State>(
    { tools: INITIAL_TOOLS, teamSize: 5, useCase: 'coding' },
    formReducer
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const enabledTools = state.tools.filter(t => t.enabled);
    if (enabledTools.length === 0) {
      setError('Please select at least one tool to audit.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tools: enabledTools.map(({ enabled, ...rest }) => rest),
          teamSize: state.teamSize,
          useCase: state.useCase,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to run audit');

      router.push(`/audit/${data.id}`);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
      <form onSubmit={handleSubmit}>
        {/* Tool List */}
        <div className="divide-y divide-slate-100">
          {state.tools.map(tool => (
            <ToolRow
              key={tool.toolId}
              tool={tool}
              onChange={updates => dispatch({ type: 'UPDATE_TOOL', payload: { toolId: tool.toolId, updates } })}
            />
          ))}
        </div>

        {/* Team Info */}
        <div className="p-8 bg-slate-50 border-t border-slate-100 space-y-8">
          <div className="space-y-4">
            <label className="text-sm font-black uppercase tracking-widest text-slate-400">
              How large is your team?
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="1"
                max="100"
                value={state.teamSize}
                onChange={e => dispatch({ type: 'UPDATE_TEAM_SIZE', payload: parseInt(e.target.value) })}
                className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="w-16 h-12 bg-white border border-slate-200 rounded-xl flex items-center justify-center font-black text-xl text-primary">
                {state.teamSize}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-black uppercase tracking-widest text-slate-400">
              Primary AI Use Case
            </label>
            <UseCaseSelector
              value={state.useCase}
              onChange={val => dispatch({ type: 'UPDATE_USE_CASE', payload: val })}
            />
          </div>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-bold text-center"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-16 bg-primary text-white rounded-2xl font-black text-xl shadow-2xl shadow-primary/30 hover:bg-primary/90 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" /> Analyzing stack...
              </>
            ) : (
              <>
                Run AI Audit <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
