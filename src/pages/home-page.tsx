import { useState } from 'react';
import {
  Bot,
  ChevronRight,
  CreditCard,
  Gift,
  Grid2x2,
  Info,
  MessageSquare,
  Phone,
  PhoneCall,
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
import {
  DesktopHotOffersList,
  DesktopSectionHeader,
} from '../components/desktop/kabinetim-ui';
import { ModalDialog } from '../components/modal-dialog';
import { RemainingBalanceCard } from '../components/remaining-balance-card';
import { ThemeArtwork } from '../components/theme-artwork';
import {
  CURRENT_TARIFF,
  DEMO_ACCOUNT,
  KABINETIM_ARTWORK,
  KABINETIM_TOP_UP_MONTH,
  KABINETIM_TRANSACTIONS,
  PROMO_SHORTCUTS,
  QUICK_ACTIONS,
  TARIFF_OFFERS,
} from '../lib/mock-data';
import type { PromoShortcut, QuickActionItem, TariffOffer } from '../lib/types';
import {
  calculateRemaining,
  calculateRemainingPercentage,
  formatTariffPrice,
} from '../lib/utils';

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

function renderDesktopQuickIcon(id: string) {
  switch (id) {
    case 'simkredit':
      return <Wallet className="h-[22px] w-[22px] text-[#DDD6FE]" strokeWidth={1.8} aria-hidden="true" />;
    case 'buy-internet':
      return <Wifi className="h-[22px] w-[22px] text-[#DDD6FE]" strokeWidth={1.8} aria-hidden="true" />;
    default:
      return <Settings className="h-[22px] w-[22px] text-[#DDD6FE]" strokeWidth={1.8} aria-hidden="true" />;
  }
}

export function HomePage() {
  const navigate = useNavigate();
  const [activePromo, setActivePromo] = useState<PromoShortcut | null>(null);
  const [activeQuickAction, setActiveQuickAction] = useState<QuickActionItem | null>(null);
  const [activePackage, setActivePackage] = useState<TariffOffer | null>(null);
  const [topUpOpen, setTopUpOpen] = useState(false);
  const [quickBgFailed, setQuickBgFailed] = useState(false);

  const handlePromoClick = (promo: PromoShortcut) => {
    if (promo.route) {
      navigate(promo.route);
      return;
    }
    setActivePromo(promo);
  };

  const { internet, calls, sms } = CURRENT_TARIFF.usage;
  const giftWheelShortcut = PROMO_SHORTCUTS.find((p) => p.id === 'gift-wheel');
  const moreForYouShortcuts = PROMO_SHORTCUTS.filter((p) => p.id !== 'gift-wheel');

  const balanceStr = DEMO_ACCOUNT.mainBalance.toFixed(2);
  const [balanceWhole, balanceDecimals] = balanceStr.split('.');

  const desktopUsageColumns = [
    {
      id: internet.id,
      label: 'Internet',
      remaining: calculateRemaining(internet.used, internet.total),
      total: internet.total,
      unit: internet.unit,
      percent: calculateRemainingPercentage(internet.used, internet.total),
      barBg: 'var(--bar-internet)',
      icon: <Wifi className="h-5 w-5 text-[var(--brand-purple-2)]" strokeWidth={1.8} aria-hidden="true" />,
      caption:
        internet.total > 0
          ? `${calculateRemainingPercentage(internet.used, internet.total)}% of package`
          : `0 ${internet.unit} included`,
    },
    {
      id: calls.id,
      label: 'Calls',
      remaining: calculateRemaining(calls.used, calls.total),
      total: calls.total,
      unit: 'MIN',
      percent: calculateRemainingPercentage(calls.used, calls.total),
      barBg: 'var(--bar-calls)',
      icon: <PhoneCall className="h-5 w-5 text-[var(--brand-purple-2)]" strokeWidth={1.8} aria-hidden="true" />,
      caption:
        calls.total > 0
          ? `${calculateRemainingPercentage(calls.used, calls.total)}% of package`
          : '0 min included',
    },
    {
      id: sms.id,
      label: 'SMS',
      remaining: calculateRemaining(sms.used, sms.total),
      total: sms.total,
      unit: 'SMS',
      percent: calculateRemainingPercentage(sms.used, sms.total),
      barBg: 'var(--bar-calls)',
      icon: <MessageSquare className="h-5 w-5 text-[var(--brand-purple-2)]" strokeWidth={1.8} aria-hidden="true" />,
      caption:
        sms.total > 0
          ? `${calculateRemainingPercentage(sms.used, sms.total)}% of package`
          : '0 SMS included',
    },
  ];

  return (
    <AppNavigation desktopTitle="Home" desktopSubtitle={CURRENT_TARIFF.name}>
      {/* Mobile & Tablet (< 1025px) — Preserved pixel-identical */}
      <div className="min-[1025px]:hidden">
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
            {!quickBgFailed && (
              <ThemeArtwork
                artworkKey="accountHeader"
                onErrorFallback={() => setQuickBgFailed(true)}
                className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-bottom sm:object-center"
              />
            )}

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
      </div>

      {/* Desktop (>= 1025px) — Kabinetim single-column Home */}
      <div className="hidden min-[1025px]:block">
        {/* 6.1 Indigo band + 72px translucent Quick Actions panel (no artwork behind) */}
        <section
          aria-label="Quick actions"
          className="bg-[var(--bg-header)] pb-6 pt-2"
        >
          <div className="kab-container">
            <div className="grid h-[72px] grid-cols-3 items-center rounded-[14px] bg-[var(--surface-quick-panel)] px-2">
              {QUICK_ACTIONS.map((action) => (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => setActiveQuickAction(action)}
                  className="flex h-[56px] flex-col items-center justify-center gap-1 rounded-[10px] px-3 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
                >
                  {renderDesktopQuickIcon(action.id)}
                  <span className="text-[12px] font-medium leading-tight text-white/95">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Body sections on --bg-page */}
        <div className="kab-container space-y-6 pb-14 pt-6">
          {/* 6.2 Main balance card */}
          <section aria-labelledby="kab-main-balance-heading" className="kab-card overflow-hidden p-[22px]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2
                  id="kab-main-balance-heading"
                  className="text-[13px] font-medium text-[var(--kab-text-secondary)]"
                >
                  Main balance
                </h2>
                <p className="mt-1 leading-none text-[var(--kab-text-primary)] tabular-nums">
                  <span className="text-[40px] font-bold tracking-tight">{balanceWhole}</span>
                  <span className="text-[24px] font-bold">
                    .{balanceDecimals} {DEMO_ACCOUNT.currencySymbol}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setTopUpOpen(true)}
                className="kab-btn-gradient inline-flex h-[42px] items-center justify-center px-6 text-[14px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
              >
                Top Up
              </button>
            </div>

            <div className="my-5 h-px bg-[var(--border-subtle-kab)]" />

            <Link
              to="/tariff"
              className="kab-list-row -mx-[22px] -mb-[22px] flex items-center justify-between gap-4 px-[22px] py-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[18px] font-semibold text-[var(--kab-text-primary)]">
                    {CURRENT_TARIFF.name}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[var(--badge-bg)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--badge-text)]">
                    MY TARIFF
                  </span>
                </div>
                <p className="mt-1 text-[13px] text-[var(--kab-text-muted)] tabular-nums">
                  Renews {CURRENT_TARIFF.renewalSummary}
                </p>
              </div>

              <ChevronRight className="h-5 w-5 shrink-0 text-[var(--kab-text-muted)]" aria-hidden="true" />
            </Link>
          </section>

          {/* 6.3 Remaining balance card */}
          <section aria-labelledby="kab-remaining-balance-heading" className="kab-card p-[22px]">
            <Link
              to="/tariff"
              className="group mb-5 flex items-center justify-between gap-4 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
            >
              <div className="flex items-center gap-2">
                <h2
                  id="kab-remaining-balance-heading"
                  className="text-[16px] font-bold tracking-tight text-[var(--kab-text-primary)]"
                >
                  Remaining balance
                </h2>
                <Info className="h-4 w-4 text-[var(--kab-text-muted)]" aria-hidden="true" />
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-[var(--kab-text-muted)] group-hover:text-[var(--kab-text-primary)]" aria-hidden="true" />
            </Link>

            <div className="grid grid-cols-3 gap-6">
              {desktopUsageColumns.map((col) => (
                <div key={col.id} className="min-w-0">
                  <div className="flex items-center gap-2">
                    {col.icon}
                    <span className="text-[13px] font-medium text-[var(--kab-text-secondary)]">
                      {col.label}
                    </span>
                  </div>

                  <p className="mt-2.5 flex items-baseline gap-1.5 text-[var(--kab-text-primary)] tabular-nums">
                    <span className="text-[28px] font-semibold leading-none tracking-tight">
                      {col.total > 0 ? col.remaining : 0}
                    </span>
                    <span className="text-[13px] font-semibold uppercase text-[var(--kab-text-secondary)]">
                      {col.unit}
                    </span>
                  </p>

                  <div
                    role="progressbar"
                    aria-label={`${col.label} remaining`}
                    aria-valuenow={col.total > 0 ? col.remaining : 0}
                    aria-valuemin={0}
                    aria-valuemax={col.total > 0 ? col.total : 0}
                    aria-valuetext={col.caption}
                    className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-[var(--kab-track)]"
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: col.total > 0 ? `${col.percent}%` : '0%',
                        background: col.barBg,
                      }}
                    />
                  </div>

                  <p className="mt-2 text-[12px] text-[var(--kab-text-muted)] tabular-nums">
                    {col.total > 0 ? `of ${col.total} ${col.unit}` : col.caption}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 6.4 AI Assistant tan promo banner */}
          <section
            aria-label="AI Assistant promo"
            className="relative flex min-h-[190px] items-center overflow-hidden rounded-[16px] shadow-[var(--kab-shadow-card)]"
            style={{ background: 'var(--banner-tan)' }}
          >
            {/* Subtle dark scrim on left for WCAG AA contrast on white heading */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(24, 18, 12, 0.42) 0%, rgba(24, 18, 12, 0.22) 52%, rgba(24, 18, 12, 0) 80%)',
              }}
            />

            <img
              src={KABINETIM_ARTWORK.aiPromo}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 right-6 h-[196px] w-auto select-none object-contain"
            />

            <div className="relative z-10 max-w-[56%] p-7">
              <h2 className="text-[28px] font-bold leading-[1.18] tracking-tight text-white [text-wrap:balance]">
                Meet your Azercell AI Assistant
              </h2>
              <p className="mt-2 text-[14px] text-white/90">
                Check your balance, compare tariffs, and get instant demo help.
              </p>
              <Link
                to="/assistant"
                className="mt-5 inline-flex h-[42px] items-center gap-2 rounded-full bg-black px-5 text-[14px] font-semibold text-white hover:bg-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Bot className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Open AI Assistant</span>
              </Link>
            </div>
          </section>

          {/* 6.5 Gift Wheel banner */}
          {giftWheelShortcut && (
            <section
              aria-label="Gift Wheel promo"
              className="relative flex min-h-[180px] items-center overflow-hidden rounded-[16px] shadow-[var(--kab-shadow-card)]"
              style={{ background: 'var(--banner-wheel)' }}
            >
              <img
                src={KABINETIM_ARTWORK.wheel}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 right-8 h-[240px] w-auto select-none object-contain"
              />

              <div className="relative z-10 max-w-[56%] p-7">
                <h2 className="text-[22px] font-medium leading-snug text-white">
                  Spin the Gift Wheel!
                </h2>
                <button
                  type="button"
                  onClick={() => handlePromoClick(giftWheelShortcut)}
                  className="mt-4 inline-flex h-[40px] items-center rounded-full bg-[#D9CCFF] px-5 text-[14px] font-semibold text-[#4B2AA8] hover:bg-[#E6DCFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Win a surprise gift
                </button>
              </div>
            </section>
          )}

          {/* 6.6 More for you */}
          <section aria-labelledby="kab-more-for-you-heading">
            <DesktopSectionHeader
              id="kab-more-for-you-heading"
              title="More for you"
              actionLabel="See all"
              actionTo="/benefits"
            />
            <div className="kab-card overflow-hidden">
              <div className="divide-y divide-[var(--border-subtle-kab)]">
                {moreForYouShortcuts.map((promo) => (
                  <button
                    key={promo.id}
                    type="button"
                    onClick={() => handlePromoClick(promo)}
                    className="kab-list-row flex min-h-[68px] w-full items-center justify-between gap-4 px-[22px] py-3.5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]"
                        style={{
                          background: `linear-gradient(135deg, ${promo.accentFrom}, ${promo.accentTo})`,
                        }}
                      >
                        {renderPromoIcon(promo.id)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[15px] font-semibold text-[var(--kab-text-primary)]">
                          {promo.title}
                        </p>
                        <p className="truncate text-[13px] text-[var(--kab-text-muted)]">
                          {promo.subtitle}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[var(--kab-text-muted)]" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 6.7 Hot offers on tariffs */}
          <section aria-labelledby="kab-hot-offers-heading">
            <DesktopSectionHeader
              id="kab-hot-offers-heading"
              title="Hot offers on tariffs"
              actionLabel="See all"
              actionTo="/products"
            />
            <DesktopHotOffersList offers={TARIFF_OFFERS} onSelectOffer={setActivePackage} />
          </section>

          {/* 6.8 Recent activity */}
          <section aria-labelledby="kab-recent-activity-heading" className="kab-card overflow-hidden p-[22px]">
            <Link
              to="/payments"
              className="kab-list-row -mx-[22px] -mt-[22px] flex items-center justify-between gap-4 px-[22px] py-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
            >
              <div>
                <h2
                  id="kab-recent-activity-heading"
                  className="text-[13px] font-medium text-[var(--kab-text-secondary)]"
                >
                  {KABINETIM_TOP_UP_MONTH.label}
                </h2>
                <p className="mt-1 text-[24px] font-bold leading-none text-[var(--kab-text-primary)] tabular-nums">
                  {KABINETIM_TOP_UP_MONTH.amount}
                </p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-[var(--kab-text-muted)]" aria-hidden="true" />
            </Link>

            <div className="my-1 h-px bg-[var(--border-subtle-kab)]" />

            <p className="mt-4 mb-2 text-[14px] font-semibold text-[var(--kab-text-primary)]">
              Recent transactions
            </p>

            <div className="divide-y divide-[var(--border-subtle-kab)]">
              {KABINETIM_TRANSACTIONS.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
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
          </section>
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

      {/* Desktop package activation preview dialog */}
      <ModalDialog
        open={Boolean(activePackage)}
        onClose={() => setActivePackage(null)}
        title={activePackage?.name ?? ''}
        description="Package preview (demonstration only — no plan activation or charge occurs)."
      >
        {activePackage && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] p-4">
              <span className="text-sm font-medium text-[var(--text-secondary)]">Price</span>
              <span className="text-2xl font-extrabold text-[var(--text-primary)] tabular-nums">
                {formatTariffPrice(activePackage.price, activePackage.currencySymbol)}
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              Includes {activePackage.internet}, {activePackage.calls}
              {activePackage.sms ? `, and ${activePackage.sms} SMS` : ''}
              {activePackage.validity ? ` valid for ${activePackage.validity}` : ''}.
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Link
                to="/products"
                onClick={() => setActivePackage(null)}
                className="az-primary-gradient inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-white"
              >
                Compare in Products
              </Link>
              <button
                type="button"
                onClick={() => setActivePackage(null)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-control-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-control-hover)]"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </ModalDialog>

      {/* Top Up dialog (used by mobile BalanceCard) */}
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
