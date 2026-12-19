import { useId, useState, type InputHTMLAttributes } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'type'> {
  label: string;
  error?: string;
}

export function PasswordInput({
  label,
  error,
  className,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const inputId = useId();
  const errorId = `${inputId}-error`;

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
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'h-full w-full min-w-0 bg-transparent pl-3.5 pr-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/80 focus:outline-none',
            className
          )}
          {...props}
        />

        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-[var(--status-error-text)]">
          {error}
        </p>
      )}
    </div>
  );
}
