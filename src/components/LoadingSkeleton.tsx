import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function LoadingSkeleton({ className }: SkeletonProps) {
  return (
    <div className={cn('animate-pulse rounded-md bg-slate-200', className)} />
  );
}

export function AISummarySkeleton() {
  return (
    <div className="space-y-3">
      <LoadingSkeleton className="h-4 w-3/4" />
      <LoadingSkeleton className="h-4 w-full" />
      <LoadingSkeleton className="h-4 w-5/6" />
      <LoadingSkeleton className="h-4 w-2/3" />
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4">
      <div className="flex items-center gap-4">
        <LoadingSkeleton className="h-12 w-12 rounded-xl" />
        <div className="space-y-2">
          <LoadingSkeleton className="h-4 w-32" />
          <LoadingSkeleton className="h-3 w-24" />
        </div>
      </div>
      <LoadingSkeleton className="h-10 w-full rounded-xl" />
    </div>
  );
}
