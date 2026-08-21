import { clsx } from 'clsx';

export function Skeleton({ className }: { className?: string }) {
  return <div className={clsx('shimmer rounded-xl', className)} />;
}

export function OfferCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-forest-950/[0.06] bg-white shadow-card">
      <Skeleton className="h-28 w-full rounded-none" />
      <div className="p-4">
        <Skeleton className="mb-3 h-4 w-2/3" />
        <Skeleton className="mb-2 h-3 w-1/3" />
        <Skeleton className="mb-4 h-3 w-1/2" />
        <div className="flex justify-between">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-9 w-24 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
