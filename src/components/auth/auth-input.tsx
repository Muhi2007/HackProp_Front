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
          'flex h-12 w-full items-center overflow-hidden rounded-xl border bg-[var(--bg-input)] transition-colors min-[1025px]:rounded-full',
          error
            ? 'border-[var(--status-error-border)] focus-within:border-[var(--status-error-bg)] focus-within:ring-2 focus-within:ring-[var(--status-error-bg)]/20'
            : 'border-[var(--border-input)] hover:border-[var(--border-input-hover)] focus-within:border-[var(--accent-primary)] focus-within:ring-2 focus-within:ring-[var(--accent-primary)]/20'
        )}
      >
        {prefixText && (
          <span className="flex h-full shrink-0 items-center border-r border-[var(--border-card)] bg-[var(--bg-input-prefix)] px-3 text-sm font-semibold text-[var(--text-primary)] tabular-nums select-none">
            {prefixText}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(
            'h-full w-full min-w-0 bg-transparent px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/80 focus:outline-none',
            className
          )}
          {...props}
        />
      </div>

      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-[var(--status-error-text)]">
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
