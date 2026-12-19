import { useState } from 'react';
import { ArrowLeft, CalendarClock, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CURRENT_TARIFF } from '../lib/mock-data';
import { ManageTariffDialog } from './manage-tariff-dialog';
import { ThemeArtwork } from './theme-artwork';
import { ThemeToggle } from './theme-toggle';
import { UsageProgress } from './usage-progress';

export function TariffDetails() {
  const [manageOpen, setManageOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-[var(--bg-main)] text-[var(--text-primary)]">
      <div className="mx-auto w-full max-w-5xl pb-32 lg:px-8 lg:py-8 lg:pb-12">
        <header className="az-header-gradient relative overflow-hidden rounded-b-[1.75rem] border-b border-[var(--header-border)] px-4 pb-7 pt-5 sm:px-6 lg:rounded-[1.75rem] lg:border lg:px-8 lg:py-8">
          <ThemeArtwork
            artworkKey="accountHeader"
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-right opacity-75 sm:object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: 'var(--header-scrim-1)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: 'var(--header-scrim-2)' }}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3">
              <Link
                to="/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--header-btn-border)] bg-[var(--header-btn-bg)] px-4 py-2 text-sm font-medium text-[var(--header-text)] backdrop-blur-xs transition-colors hover:bg-[var(--header-btn-hover)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>

              <ThemeToggle variant="header" />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-[var(--header-btn-border)] bg-[var(--header-btn-bg)] px-3 py-1 text-[11px] font-bold tracking-wide text-[var(--header-text)] backdrop-blur-xs">
                {CURRENT_TARIFF.statusLabel}
              </span>
              <span className="inline-flex items-center rounded-full border border-[var(--header-badge-border)] bg-[var(--header-badge-bg)] px-3 py-1 text-[11px] font-bold tracking-wide text-[var(--header-text)] backdrop-blur-xs">
                {CURRENT_TARIFF.accountBadge}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--header-text)] sm:text-4xl">
              {CURRENT_TARIFF.name}
            </h1>

            <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[var(--header-text-muted)] tabular-nums">
              <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Renewal: {CURRENT_TARIFF.renewalSummary}</span>
            </p>
          </div>
        </header>

        <div className="mt-6 grid gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-0">
          <section aria-labelledby="usage-heading" className="space-y-4 lg:col-span-7">
            <h2 id="usage-heading" className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
              Usage overview
            </h2>

            <UsageProgress metric={CURRENT_TARIFF.usage.socialMedia} tone="violet" />
            <UsageProgress metric={CURRENT_TARIFF.usage.internet} tone="indigo" />
            <UsageProgress metric={CURRENT_TARIFF.usage.calls} tone="orchid" />
          </section>

          <section aria-labelledby="payment-details-heading" className="flex flex-col gap-5 lg:col-span-5">
            <div>
              <h2
                id="payment-details-heading"
                className="mb-4 text-lg font-bold tracking-tight text-[var(--text-primary)]"
              >
                Payment details
              </h2>

              <dl className="divide-y divide-[var(--border-card)] rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--shadow-card)]">
                {CURRENT_TARIFF.paymentDetails.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 text-sm"
                  >
                    <dt className="text-[var(--text-secondary)]">{item.label}</dt>
                    <dd className="font-semibold text-[var(--text-primary)] tabular-nums">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="hidden lg:block">
              <button
                type="button"
                onClick={() => setManageOpen(true)}
                className="az-primary-gradient inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white shadow-[var(--shadow-accent)] transition-transform active:scale-[0.98]"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Manage tariff</span>
              </button>
              <p className="mt-2.5 text-center text-xs text-[var(--text-muted)]">
                Preview options only — billing is not modified.
              </p>
            </div>
          </section>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-sticky-bar)] px-4 pt-3 pb-safe-lg backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => setManageOpen(true)}
          className="az-primary-gradient inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white shadow-[var(--shadow-accent)] transition-transform active:scale-[0.98]"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>Manage tariff</span>
        </button>
      </div>

      <ManageTariffDialog open={manageOpen} onClose={() => setManageOpen(false)} />
    </div>
  );
}
