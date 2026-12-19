import { useId, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface AuthInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  label: string;
  error?: string;
  prefixText?: string;
  hint?: string;
}

export function AuthInput({
  label,
  error,
  prefixText,
  hint,
  className,
  ...props
}: AuthInputProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-[13px] font-medium text-[var(--text-secondary)]"
      >
        {label}
      </label>

      <div
        className={cn(
          'flex h-12 w-full items-center overflow-hidden rounded-xl border bg-[#14111C] transition-colors',
          error
            ? 'border-rose-400/75 focus-within:border-rose-400 focus-within:ring-2 focus-within:ring-rose-400/20'
            : 'border-white/12 hover:border-white/22 focus-within:border-[#8039E8] focus-within:ring-2 focus-within:ring-[#8039E8]/25'
        )}
      >
        {prefixText && (
          <span className="flex h-full shrink-0 items-center border-r border-white/10 bg-white/[0.03] px-3 text-sm font-semibold text-white tabular-nums select-none">
            {prefixText}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(
            'h-full w-full min-w-0 bg-transparent px-3.5 text-sm text-white placeholder:text-[var(--text-muted)]/75 focus:outline-none',
            className
          )}
          {...props}
        />
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-rose-300">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-[var(--text-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
