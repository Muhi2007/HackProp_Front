import { PhoneCall, Wifi } from 'lucide-react';
import { CURRENT_TARIFF } from '../lib/mock-data';
import { calculatePercentage } from '../lib/utils';

export function RemainingBalanceCard() {
  const { internet, calls } = CURRENT_TARIFF.usage;
  const internetPercent = calculatePercentage(internet.used, internet.total);
  const callsPercent = calculatePercentage(calls.used, calls.total);

  return (
    <section
      aria-label="Remaining balance"
      className="flex h-full flex-col justify-between rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)] sm:p-6 animate-fade-up"
      style={{ animationDelay: '70ms' }}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-bold tracking-tight text-[var(--text-primary)]">Remaining balance</h2>
        <span className="text-xs font-medium text-[var(--text-muted)]">{CURRENT_TARIFF.name}</span>
      </div>

      <div className="mt-5 space-y-5">
        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <Wifi className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="truncate text-sm font-medium text-[var(--text-secondary)]">
                Internet
              </span>
            </div>
            <div className="text-right shrink-0">
              <span className="text-base font-bold text-[var(--text-primary)] tabular-nums">
                {internet.used} {internet.unit}
              </span>
              <span className="ml-1.5 text-xs text-[var(--text-muted)] tabular-nums">
                / {internet.total} {internet.unit}
              </span>
            </div>
          </div>

          <div
            role="progressbar"
            aria-label="Internet usage"
            aria-valuenow={internet.used}
            aria-valuemin={0}
            aria-valuemax={internet.total}
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-progress-track)]"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] animate-bar-grow"
              style={{ width: `${internetPercent}%` }}
            />
          </div>
          <p className="mt-1.5 text-right text-xs text-[var(--text-muted)] tabular-nums">
            {internetPercent}% of package
          </p>
        </div>

        <div className="h-px bg-[var(--border-card)]" />

        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft-alt)] text-[var(--accent-icon-indigo)]">
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="truncate text-sm font-medium text-[var(--text-secondary)]">
                Calls
              </span>
            </div>
            <div className="text-right shrink-0">
              <span className="text-base font-bold text-[var(--text-primary)] tabular-nums">
                {calls.used} {calls.unit}
              </span>
              <span className="ml-1.5 text-xs text-[var(--text-muted)] tabular-nums">
                / {calls.total} {calls.unit}
              </span>
            </div>
          </div>

          <div
            role="progressbar"
            aria-label="Calls usage"
            aria-valuenow={calls.used}
            aria-valuemin={0}
            aria-valuemax={calls.total}
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-progress-track)]"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--accent-secondary)] to-[#9D72E4] animate-bar-grow"
              style={{ width: `${callsPercent}%` }}
            />
          </div>
          <p className="mt-1.5 text-right text-xs text-[var(--text-muted)] tabular-nums">
            {callsPercent}% of package
          </p>
        </div>
      </div>
    </section>
  );
}
