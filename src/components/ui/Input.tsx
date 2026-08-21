import { type InputHTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-stone-700">
          {label}
          {props.required && <span className="ml-1 text-amber-500">*</span>}
        </label>
      )}
      <input
        ref={ref}
        className={clsx(
          'w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-400',
          'transition-colors focus:outline-none focus:ring-2 focus:ring-forest-500',
          error
            ? 'border-red-400 focus:ring-red-400'
            : 'border-stone-200 hover:border-stone-300',
          'disabled:bg-stone-50 disabled:cursor-not-allowed',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
);

Input.displayName = 'Input';
