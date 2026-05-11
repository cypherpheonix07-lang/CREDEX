import { useEffect, useReducer } from 'react';
import { z } from 'zod';
import { AuditInputSchema } from '@/lib/validators';

const STORAGE_KEY = 'spendsight_form_v1';

export function usePersistedFormState<T extends z.infer<typeof AuditInputSchema>>(
  initialState: T,
  reducer: (state: T, action: any) => T
) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Initial load from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = AuditInputSchema.safeParse(JSON.parse(stored));
        if (parsed.success) {
          dispatch({ type: 'HYDRATE', payload: parsed.data });
        }
      }
    } catch (e) {
      console.warn('Failed to load form state from localStorage', e);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to save form state to localStorage', e);
    }
  }, [state]);

  return [state, dispatch] as const;
}
