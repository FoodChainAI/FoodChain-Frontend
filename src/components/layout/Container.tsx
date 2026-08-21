import { clsx } from 'clsx';

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx('mx-auto w-full max-w-3xl px-4 pt-5', className)}>
      {children}
    </div>
  );
}
