'use client';

import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex flex-col items-center justify-center p-12 text-center bg-red-50 border-2 border-red-100 rounded-[2rem] space-y-4">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Something went wrong</h2>
          <p className="text-slate-500 max-w-md mx-auto">
            We encountered an unexpected error. This usually happens due to a connection issue or a temporary glitch.
          </p>
          <Button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="gap-2 font-bold"
          >
            <RotateCcw className="w-4 h-4" /> Try again
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
