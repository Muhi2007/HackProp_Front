import { useState } from 'react';
import {
  CreditCard,
  Gift,
  Grid2x2,
  Settings,
  ShoppingBag,
  Sparkles,
  Wallet,
  Wifi,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppHeader } from '../components/app-header';
import { AppNavigation } from '../components/app-navigation';
import { BalanceCard } from '../components/balance-card';
import { ModalDialog } from '../components/modal-dialog';
import { RemainingBalanceCard } from '../components/remaining-balance-card';
import { ThemeArtwork } from '../components/theme-artwork';
import { DEMO_ACCOUNT, PROMO_SHORTCUTS, QUICK_ACTIONS } from '../lib/mock-data';
import type { PromoShortcut, QuickActionItem } from '../lib/types';

function renderPromoIcon(id: string) {
  switch (id) {
    case 'gift-wheel':
      return <Gift className="h-5 w-5 text-white" aria-hidden="true" />;
    case 'especially-for-you':
      return <Sparkles className="h-5 w-5 text-white" aria-hidden="true" />;
    case 'applications':
      return <Grid2x2 className="h-5 w-5 text-white" aria-hidden="true" />;
    default:
      return <ShoppingBag className="h-5 w-5 text-white" aria-hidden="true" />;
  }
}

function renderQuickActionIcon(id: string) {
  switch (id) {
    case 'simkredit':
      return <Wallet className="h-5 w-5 text-[var(--quick-icon-color)]" aria-hidden="true" />;
    case 'buy-internet':
      return <Wifi className="h-5 w-5 text-[var(--quick-icon-color)]" aria-hidden="true" />;
    default:
      return <Settings className="h-5 w-5 text-[var(--quick-icon-color)]" aria-hidden="true" />;
  }
}

export function HomePage() {
  const navigate = useNavigate();
  const [activePromo, setActivePromo] = useState<PromoShortcut | null>(null);
  const [activeQuickAction, setActiveQuickAction] = useState<QuickActionItem | null>(null);
  const [topUpOpen, setTopUpOpen] = useState(false);
  const [quickBgFailed, setQuickBgFailed] = useState(false);

  const handlePromoClick = (promo: PromoShortcut) => {
    if (promo.route) {
      navigate(promo.route);
      return;
    }
    setActivePromo(promo);
  };

  return (
    <AppNavigation>
      <AppHeader showAssistantAvatar />

      <div className="space-y-5 px-4 pt-5 sm:px-6 lg:px-0 lg:pt-6">
        {/* Promotional shortcuts */}
        <section aria-label="Promotional shortcuts">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {PROMO_SHORTCUTS.map((promo, index) => (
              <button
                key={promo.id}
                type="button"
                onClick={() => handlePromoClick(promo)}
                className="group flex min-h-[104px] flex-col items-start justify-between rounded-[1.25rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 text-left transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)] sm:p-4 animate-fade-up"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl shadow-sm transition-transform group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${promo.accentFrom}, ${promo.accentTo})`,
                  }}
                >
                  {renderPromoIcon(promo.id)}
                </span>
                <div className="mt-3 w-full min-w-0">
                  <p className="truncate text-sm font-bold text-[var(--text-primary)]">{promo.title}</p>
                  <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                    {promo.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Quick actions panel reusing account header artwork with theme-appropriate overlay */}
        <section
          aria-label="Quick actions"
          className="relative overflow-hidden rounded-[1.25rem] border border-[var(--border-strong)]/60 bg-[var(--quick-bg)] p-2 shadow-[var(--shadow-card)]"
        >
          {/* Decorative flowing wave artwork (theme-matched reused asset) */}
          {!quickBgFailed && (
            <ThemeArtwork
              artworkKey="accountHeader"
              onErrorFallback={() => setQuickBgFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-bottom sm:object-center"
            />
          )}

          {/* Theme-specific readability overlay preserving flowing wave details */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: 'var(--quick-scrim-1)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: 'var(--quick-scrim-2)' }}
          />

          <div className="relative z-10 grid grid-cols-3 gap-2">
            {QUICK_ACTIONS.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={() => setActiveQuickAction(action)}
                className="flex min-h-[74px] flex-col items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-center transition-colors hover:bg-[var(--quick-hover)] active:scale-[0.98]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--quick-icon-border)] bg-[var(--quick-icon-bg)] backdrop-blur-xs">
                  {renderQuickActionIcon(action.id)}
                </span>
                <span className="text-xs font-semibold leading-tight text-[var(--quick-text)]">
                  {action.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Balance and remaining allowances grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7">
            <BalanceCard onTopUpClick={() => setTopUpOpen(true)} />
          </div>
          <div className="lg:col-span-5">
            <RemainingBalanceCard />
          </div>
        </div>
      </div>

      {/* Promo dialog */}
      <ModalDialog
        open={Boolean(activePromo)}
        onClose={() => setActivePromo(null)}
        title={activePromo?.dialogTitle ?? ''}
        description={activePromo?.dialogMessage}
      >
        <button
          type="button"
          onClick={() => setActivePromo(null)}
          className="az-primary-gradient inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
        >
          Got it
        </button>
      </ModalDialog>

      {/* Quick Action dialog */}
      <ModalDialog
        open={Boolean(activeQuickAction)}
        onClose={() => setActiveQuickAction(null)}
        title={activeQuickAction?.dialogTitle ?? ''}
        description={activeQuickAction?.description}
      >
        <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
          {activeQuickAction?.dialogDetails.map((detail) => (
            <li
              key={detail}
              className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] px-4 py-3 leading-relaxed"
            >
              {detail}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          {activeQuickAction?.id === 'buy-internet' && (
            <Link
              to="/products"
              onClick={() => setActiveQuickAction(null)}
              className="az-primary-gradient inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
            >
              Open Products
            </Link>
          )}
          <button
            type="button"
            onClick={() => setActiveQuickAction(null)}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-control-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-control-hover)]"
          >
            Close
          </button>
        </div>
      </ModalDialog>

      {/* Top Up dialog */}
      <ModalDialog
        open={topUpOpen}
        onClose={() => setTopUpOpen(false)}
        title="Top Up balance"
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
                {DEMO_ACCOUNT.mainBalance.toFixed(2)} {DEMO_ACCOUNT.currencySymbol}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
            Online card top-ups, promo vouchers, and saved payment methods will connect to a
            secure billing endpoint when backend integration is added.
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          <Link
            to="/payments"
            onClick={() => setTopUpOpen(false)}
            className="az-primary-gradient inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
          >
            Go to Payments
          </Link>
          <button
            type="button"
            onClick={() => setTopUpOpen(false)}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-control-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-control-hover)]"
          >
            Close
          </button>
        </div>
      </ModalDialog>
    </AppNavigation>
  );
}
