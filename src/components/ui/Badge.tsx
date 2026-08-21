import { clsx } from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'green' | 'amber' | 'red' | 'gray' | 'blue';
  className?: string;
}

const variants = {
  green: 'bg-forest-50 text-forest-700 ring-forest-200',
  amber: 'bg-gold-50 text-gold-700 ring-gold-200',
  red: 'bg-red-50 text-red-700 ring-red-200',
  gray: 'bg-stone-100 text-stone-600 ring-stone-200',
  blue: 'bg-sky-50 text-sky-700 ring-sky-200',
};

export function Badge({ children, variant = 'gray', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
