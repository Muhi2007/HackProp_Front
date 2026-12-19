import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AuthSuccessStateProps {
  title: string;
  description: string;
  actionLabel: string;
  actionTo?: string;
  onReset?: () => void;
  resetLabel?: string;
}

export function AuthSuccessState({
  title,
  description,
  actionLabel,
  actionTo = '/',
  onReset,
  resetLabel,
}: AuthSuccessStateProps) {
  return (
    <div
      role="status"
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 text-center shadow-[var(--shadow-card)] animate-fade-up"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)]">
        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
      </div>

      <h1 className="mt-4 text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
        {title}
      </h1>

      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
        {description}
      </p>

      <div className="mt-6 space-y-2.5">
        <Link
          to={actionTo}
          className="az-primary-gradient inline-flex h-12 w-full items-center justify-center rounded-xl px-5 text-sm font-semibold text-white shadow-[var(--shadow-accent)] transition-transform active:scale-[0.99]"
        >
          {actionLabel}
        </Link>

        {onReset && resetLabel && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-control)] px-5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-control-hover)] hover:text-[var(--text-primary)]"
          >
            {resetLabel}
          </button>
        )}
      </div>
    </div>
  );
}
