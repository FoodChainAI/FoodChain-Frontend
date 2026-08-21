import { clsx } from 'clsx';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  hint?: string;
  accent?: 'forest' | 'gold' | 'sky' | 'red';
}

const accents = {
  forest: 'bg-forest-50 text-forest-700',
  gold: 'bg-gold-50 text-gold-700',
  sky: 'bg-sky-50 text-sky-700',
  red: 'bg-red-50 text-red-600',
};

export function StatCard({ label, value, icon, hint, accent = 'forest' }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-forest-950/[0.06] bg-white p-4 shadow-card">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-stone-400">{label}</p>
          <p className="mt-1 font-heading text-2xl font-extrabold text-forest-950">{value}</p>
          {hint && <p className="mt-0.5 truncate text-xs text-stone-500">{hint}</p>}
        </div>
        <span className={clsx('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', accents[accent])}>
          {icon}
        </span>
      </div>
    </div>
  );
}
