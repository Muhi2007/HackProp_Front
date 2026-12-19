import { ArrowDownLeft, ArrowUpRight, CreditCard, History, Wallet } from 'lucide-react';
import { AppHeader } from '../components/app-header';
import { AppNavigation } from '../components/app-navigation';
import { DEMO_ACCOUNT, DEMO_TRANSACTIONS } from '../lib/mock-data';
import { formatCurrency } from '../lib/utils';

export function PaymentsPage() {
  return (
    <AppNavigation>
      <AppHeader pageSubtitle="Payments" />

      <div className="space-y-6 px-4 pt-6 sm:px-6 lg:px-0">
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
                <div className="flex items-center gap-3 min-w-0">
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
    </AppNavigation>
  );
}
