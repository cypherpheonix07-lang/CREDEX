'use client';

import { UseCase } from '@/types/index';

interface UseCaseSelectorProps {
  value: UseCase;
  onChange: (value: UseCase) => void;
}

const USE_CASES: { value: UseCase; label: string; icon: string }[] = [
  { value: 'coding', label: 'Coding', icon: '💻' },
  { value: 'writing', label: 'Writing', icon: '✍️' },
  { value: 'data', label: 'Data', icon: '📊' },
  { value: 'research', label: 'Research', icon: '🔍' },
  { value: 'mixed', label: 'Mixed', icon: '🌈' },
];

export function UseCaseSelector({ value, onChange }: UseCaseSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
      {USE_CASES.map(uc => (
        <button
          key={uc.value}
          type="button"
          onClick={() => onChange(uc.value)}
          className={`px-4 py-3 rounded-2xl border-2 transition-all text-sm font-bold flex flex-col items-center gap-1 ${
            value === uc.value
              ? 'border-primary bg-primary/5 text-primary shadow-sm'
              : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'
          }`}
        >
          <span className="text-xl">{uc.icon}</span>
          {uc.label}
        </button>
      ))}
    </div>
  );
}
