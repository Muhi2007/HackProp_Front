import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  ChevronRight,
  CreditCard,
  History,
  Phone,
  Plus,
  Wallet,
} from 'lucide-react';
import { AppHeader } from '../components/app-header';
import { AppNavigation } from '../components/app-navigation';
import { DesktopBreadcrumb, DesktopSectionHeader } from '../components/desktop/kabinetim-ui';
import { ModalDialog } from '../components/modal-dialog';
import {
  DEMO_ACCOUNT,
  DEMO_TRANSACTIONS,
  KABINETIM_TOP_UP_MONTH,
  KABINETIM_TRANSACTIONS,
  QUICK_ACTIONS,
} from '../lib/mock-data';
import { formatCurrency } from '../lib/utils';

export function PaymentsPage() {
  const [topUpOpen, setTopUpOpen] = useState(false);
  const [simKreditOpen, setSimKreditOpen] = useState(false);
  const [bankCardOpen, setBankCardOpen] = useState(false);

  const simKreditAction = QUICK_ACTIONS.find((a) => a.id === 'simkredit');
  const balanceStr = DEMO_ACCOUNT.mainBalance.toFixed(2);
  const [balanceWhole, balanceDecimals] = balanceStr.split('.');

  return (
    <AppNavigation desktopTitle="Payments" desktopSubtitle="Balance & History">
      <AppHeader pageSubtitle="Payments" />

      {/* Mobile & Tablet (< 1025px) — Preserved pixel-identical */}
      <div className="space-y-6 px-4 pt-6 sm:px-6 lg:px-0 min-[1025px]:hidden">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            Payments
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Lightweight preview for balance top-ups and transaction history.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <section className="rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <Wallet className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-medium text-[var(--text-secondary)]">Current balance</p>
                <p className="text-2xl font-extrabold text-[var(--text-primary)] tabular-nums">
                  {formatCurrency(DEMO_ACCOUNT.mainBalance, DEMO_ACCOUNT.currencySymbol)}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              Card top-ups, saved bank cards, and automated billing controls are scheduled for a
              future backend release.
            </p>
          </section>

          <section className="rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 text-[var(--text-primary)]">
              <CreditCard className="h-5 w-5 text-[var(--accent-icon)]" aria-hidden="true" />
              <h2 className="text-base font-bold">Payment methods</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              No payment instruments are stored in this frontend demonstration.
            </p>
          </section>
        </div>

        <section className="rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2 text-[var(--text-primary)]">
            <History className="h-5 w-5 text-[var(--accent-icon)]" aria-hidden="true" />
            <h2 className="text-base font-bold">Recent activity (demo)</h2>
          </div>
          <div className="mt-4 divide-y divide-[var(--border-card)]">
            {DEMO_TRANSACTIONS.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between gap-3 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--bg-control)] text-[var(--accent-text)]">
                    {tx.type === 'credit' ? (
                      <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--text-primary)]">{tx.title}</p>
                    <p className="text-xs text-[var(--text-muted)] tabular-nums">{tx.date}</p>
                  </div>
                </div>
                <span className="shrink-0 text-sm font-bold text-[var(--text-primary)] tabular-nums">
                  {tx.amount}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Desktop (>= 1025px) — Kabinetim Payments */}
      <div className="hidden min-[1025px]:block">
        <div className="bg-[var(--bg-header)] pb-6 pt-2">
          <div className="kab-container">
            <DesktopBreadcrumb current="Payments" />
            <h1 className="mt-3 text-[28px] font-bold tracking-tight text-white">Payments</h1>
            <p className="mt-1 text-[14px] text-white/80">
              Manage balance top-ups, SimKredit preview, and recent activity.
            </p>
          </div>
        </div>

        <div className="kab-container space-y-6 pb-14 pt-6">
          {/* Balance & Top Up */}
          <section aria-labelledby="kab-pay-balance-heading" className="kab-card p-[22px]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2
                  id="kab-pay-balance-heading"
                  className="text-[13px] font-medium text-[var(--kab-text-secondary)]"
                >
                  Current balance
                </h2>
                <p className="mt-1 leading-none text-[var(--kab-text-primary)] tabular-nums">
                  <span className="text-[40px] font-bold tracking-tight">{balanceWhole}</span>
                  <span className="text-[24px] font-bold">
                    .{balanceDecimals} {DEMO_ACCOUNT.currencySymbol}
                  </span>
                </p>
                <p className="mt-2 text-[13px] text-[var(--kab-text-muted)] tabular-nums">
                  {KABINETIM_TOP_UP_MONTH.label}: {KABINETIM_TOP_UP_MONTH.amount}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setTopUpOpen(true)}
                className="kab-btn-gradient inline-flex h-[42px] items-center justify-center gap-2 px-6 text-[14px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
              >
                <Plus className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                <span>Top Up</span>
              </button>
            </div>
          </section>

          {/* Payment actions & methods list card */}
          <section aria-labelledby="kab-pay-methods-heading">
            <DesktopSectionHeader id="kab-pay-methods-heading" title="Payment methods & actions" />
            <div className="kab-card overflow-hidden">
              <div className="divide-y divide-[var(--border-subtle-kab)]">
                <button
                  type="button"
                  onClick={() => setTopUpOpen(true)}
                  className="kab-list-row flex min-h-[68px] w-full items-center justify-between gap-4 px-[22px] py-3.5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--kab-tx-icon-bg)] text-[var(--kab-tx-icon-fg)]">
                      <Plus className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-[var(--kab-text-primary)]">
                        Top up balance
                      </p>
                      <p className="text-[13px] text-[var(--kab-text-muted)]">
                        Preview instant card top-up for {DEMO_ACCOUNT.maskedPhoneNumber}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--kab-text-muted)]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setSimKreditOpen(true)}
                  className="kab-list-row flex min-h-[68px] w-full items-center justify-between gap-4 px-[22px] py-3.5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--kab-tx-icon-bg)] text-[var(--kab-tx-icon-fg)]">
                      <Wallet className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-[var(--kab-text-primary)]">
                        SimKredit
                      </p>
                      <p className="text-[13px] text-[var(--kab-text-muted)]">
                        {DEMO_ACCOUNT.creditHintLabel}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--kab-text-muted)]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setBankCardOpen(true)}
                  className="kab-list-row flex min-h-[68px] w-full items-center justify-between gap-4 px-[22px] py-3.5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--kab-tx-icon-bg)] text-[var(--kab-tx-icon-fg)]">
                      <CreditCard className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-[var(--kab-text-primary)]">
                        Bank card
                      </p>
                      <p className="text-[13px] text-[var(--kab-text-muted)]">
                        No cards saved in this frontend demonstration
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--kab-text-muted)]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          {/* Recent activity card */}
          <section aria-labelledby="kab-pay-history-heading">
            <DesktopSectionHeader id="kab-pay-history-heading" title="Recent activity" />
            <div className="kab-card overflow-hidden px-[22px]">
              <div className="divide-y divide-[var(--border-subtle-kab)]">
                {KABINETIM_TRANSACTIONS.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between gap-4 py-4">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--kab-tx-icon-bg)] text-[var(--kab-tx-icon-fg)]">
                        <Phone className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[15px] font-semibold text-[var(--kab-text-primary)]">
                          {tx.title}
                        </p>
                        <p className="text-[12px] text-[var(--kab-text-muted)] tabular-nums">
                          {tx.date}
                        </p>
                      </div>
                    </div>
                    <span
                      className={
                        tx.type === 'credit'
                          ? 'shrink-0 text-[15px] font-bold text-[var(--positive)] tabular-nums'
                          : 'shrink-0 text-[15px] font-bold text-[var(--kab-text-primary)] tabular-nums'
                      }
                    >
                      {tx.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Desktop preview modals */}
      <ModalDialog
        open={topUpOpen}
        onClose={() => setTopUpOpen(false)}
        title="Top up balance"
        description={`Demonstration preview for ${DEMO_ACCOUNT.maskedPhoneNumber}. No real payment is processed.`}
      >
        <div className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
              <CreditCard className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">Current balance</p>
              <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                {formatCurrency(DEMO_ACCOUNT.mainBalance, DEMO_ACCOUNT.currencySymbol)}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
            Online card top-ups, promo vouchers, and saved payment methods will connect to a
            secure billing endpoint when backend integration is added.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setTopUpOpen(false)}
          className="az-primary-gradient mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-white"
        >
          Close
        </button>
      </ModalDialog>

      <ModalDialog
        open={simKreditOpen}
        onClose={() => setSimKreditOpen(false)}
        title={simKreditAction?.dialogTitle ?? 'SimKredit (Preview)'}
        description={simKreditAction?.description}
      >
        <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
          {(simKreditAction?.dialogDetails ?? []).map((detail) => (
            <li
              key={detail}
              className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] px-4 py-3 leading-relaxed"
            >
              {detail}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setSimKreditOpen(false)}
          className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-control-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
        >
          Close
        </button>
      </ModalDialog>

      <ModalDialog
        open={bankCardOpen}
        onClose={() => setBankCardOpen(false)}
        title="Bank cards (Preview)"
        description="No payment instruments are stored in this frontend demonstration."
      >
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          Saved Visa and Mastercard billing tokens and recurring auto-pay settings will be
          enabled once connected to a secure backend gateway.
        </p>
        <button
          type="button"
          onClick={() => setBankCardOpen(false)}
          className="az-primary-gradient mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-white"
        >
          Got it
        </button>
      </ModalDialog>
    </AppNavigation>
  );
}
