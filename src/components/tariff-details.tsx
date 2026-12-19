import { useState } from 'react';
import { ArrowLeft, CalendarClock, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CURRENT_TARIFF } from '../lib/mock-data';
import { ManageTariffDialog } from './manage-tariff-dialog';
import { UsageProgress } from './usage-progress';

export function TariffDetails() {
  const [manageOpen, setManageOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-[var(--bg-main)] text-[var(--text-primary)]">
      <div className="mx-auto w-full max-w-5xl pb-32 lg:px-8 lg:py-8 lg:pb-12">
        <header className="az-header-gradient relative overflow-hidden rounded-b-[1.75rem] px-4 pb-7 pt-5 sm:px-6 lg:rounded-[1.75rem] lg:px-8 lg:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/12 blur-2xl"
          />

          <div className="relative">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/22"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-white/30 bg-white/18 px-3 py-1 text-[11px] font-bold tracking-wide text-white">
                {CURRENT_TARIFF.statusLabel}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/25 bg-[#09080C]/25 px-3 py-1 text-[11px] font-bold tracking-wide text-white/95">
                {CURRENT_TARIFF.accountBadge}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {CURRENT_TARIFF.name}
            </h1>

            <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-white/90 tabular-nums">
              <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Renewal: {CURRENT_TARIFF.renewalSummary}</span>
            </p>
          </div>
        </header>

        <div className="mt-6 grid gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-0">
          <section aria-labelledby="usage-heading" className="space-y-4 lg:col-span-7">
            <h2 id="usage-heading" className="text-lg font-bold tracking-tight text-white">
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
                className="mb-4 text-lg font-bold tracking-tight text-white"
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
                    <dd className="font-semibold text-white tabular-nums">{item.value}</dd>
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

      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--border-subtle)] bg-[#09080C]/92 px-4 pt-3 pb-safe-lg backdrop-blur-md lg:hidden">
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
