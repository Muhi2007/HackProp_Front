import { ChevronRight, ExternalLink, Plus, PlusCircle } from 'lucide-react';
import { CURRENT_TARIFF, DEMO_ACCOUNT } from '../lib/mock-data';
import { formatCurrency } from '../lib/utils';

interface BalanceCardProps {
  onTopUpClick: () => void;
}

export function BalanceCard({ onTopUpClick }: BalanceCardProps) {
  return (
    <section
      aria-label="Main balance and current tariff"
      className="flex h-full flex-col justify-between rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)] sm:p-6 animate-fade-up"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[var(--text-secondary)]">Main balance</p>
          <p className="mt-1 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] tabular-nums sm:text-4xl">
            {formatCurrency(DEMO_ACCOUNT.mainBalance, DEMO_ACCOUNT.currencySymbol)}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onTopUpClick}
            aria-label="Add balance"
            title="Add balance"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass-purple)] text-[var(--accent-text-soft)] transition-colors hover:bg-[var(--bg-glass-purple-hover)] hover:text-[var(--accent-text-strong)]"
          >
            <PlusCircle className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onTopUpClick}
            className="az-primary-gradient inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-accent)] transition-transform active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Top Up</span>
          </button>
        </div>
      </div>

      <div className="mt-6 h-px bg-[var(--border-card)]" />

      <a
        href="/tariff"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${CURRENT_TARIFF.name} tariff details in a new tab`}
        className="group mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-muted)] p-4 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-muted-hover)]"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--text-secondary)]">
            <span>Current tariff</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[var(--accent-text)]">
              <span>Details</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-1 truncate text-lg font-bold tracking-tight text-[var(--text-primary)]">
            {CURRENT_TARIFF.name}
          </p>
          <p className="mt-0.5 text-xs text-[var(--text-muted)] tabular-nums">
            Renewal: {CURRENT_TARIFF.renewalSummary}
          </p>
        </div>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-control)] text-[var(--text-secondary)] transition-colors group-hover:bg-[var(--bg-glass-purple-hover)] group-hover:text-[var(--accent-text-strong)]">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}
