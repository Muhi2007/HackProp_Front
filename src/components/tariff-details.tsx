import { useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  MessageCircle,
  MessageSquare,
  PhoneCall,
  SlidersHorizontal,
  Wifi,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CURRENT_TARIFF, DEMO_ACCOUNT } from '../lib/mock-data';
import { calculateRemaining, calculateRemainingPercentage, formatTariffPrice } from '../lib/utils';
import { AppNavigation } from './app-navigation';
import { DesktopBreadcrumb, DesktopSectionHeader } from './desktop/kabinetim-ui';
import { ManageTariffDialog } from './manage-tariff-dialog';
import { ThemeArtwork } from './theme-artwork';
import { ThemeToggle } from './theme-toggle';
import { UsageProgress } from './usage-progress';

export function TariffDetails() {
  const [manageOpen, setManageOpen] = useState(false);

  const { internet, socialMedia, calls, sms } = CURRENT_TARIFF.usage;
  const desktopUsageItems = [
    {
      id: internet.id,
      label: internet.label,
      remaining: calculateRemaining(internet.used, internet.total),
      total: internet.total,
      unit: internet.unit,
      percent: calculateRemainingPercentage(internet.used, internet.total),
      barBg: 'var(--bar-internet)',
      icon: <Wifi className="h-5 w-5 text-[var(--brand-purple-2)]" strokeWidth={1.8} aria-hidden="true" />,
      caption:
        internet.total > 0
          ? `of ${internet.total} ${internet.unit} · ${internet.used} used`
          : `0 ${internet.unit} included`,
    },
    {
      id: socialMedia.id,
      label: `${socialMedia.label} (WhatsApp)`,
      remaining: calculateRemaining(socialMedia.used, socialMedia.total),
      total: socialMedia.total,
      unit: socialMedia.unit,
      percent: calculateRemainingPercentage(socialMedia.used, socialMedia.total),
      barBg: 'var(--bar-internet)',
      icon: <MessageCircle className="h-5 w-5 text-[var(--brand-purple-2)]" strokeWidth={1.8} aria-hidden="true" />,
      caption:
        socialMedia.total > 0
          ? `of ${socialMedia.total} ${socialMedia.unit} · ${socialMedia.used} used`
          : `0 ${socialMedia.unit} included`,
    },
    {
      id: calls.id,
      label: calls.label,
      remaining: calculateRemaining(calls.used, calls.total),
      total: calls.total,
      unit: 'MIN',
      percent: calculateRemainingPercentage(calls.used, calls.total),
      barBg: 'var(--bar-calls)',
      icon: <PhoneCall className="h-5 w-5 text-[var(--brand-purple-2)]" strokeWidth={1.8} aria-hidden="true" />,
      caption:
        calls.total > 0
          ? `of ${calls.total} min · ${calls.used} used`
          : '0 min included',
    },
    {
      id: sms.id,
      label: sms.label,
      remaining: calculateRemaining(sms.used, sms.total),
      total: sms.total,
      unit: 'SMS',
      percent: calculateRemainingPercentage(sms.used, sms.total),
      barBg: 'var(--bar-calls)',
      icon: <MessageSquare className="h-5 w-5 text-[var(--brand-purple-2)]" strokeWidth={1.8} aria-hidden="true" />,
      caption:
        sms.total > 0
          ? `of ${sms.total} SMS · ${sms.used} used`
          : '0 SMS included',
    },
  ];

  return (
    <div className="min-h-dvh bg-[var(--bg-main)] text-[var(--text-primary)] min-[1025px]:bg-[var(--bg-page)]">
      {/* Mobile & Tablet (< 1025px) — Preserved pixel-identical */}
      <div className="min-[1025px]:hidden">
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
      </div>

      {/* Desktop (>= 1025px) — Kabinetim Tariff Details */}
      <div className="hidden min-[1025px]:block">
        <AppNavigation desktopTitle={CURRENT_TARIFF.name} desktopSubtitle="Current tariff">
          <div className="bg-[var(--bg-header)] pb-6 pt-2">
            <div className="kab-container">
              <DesktopBreadcrumb current="Tariff details" />
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <h1 className="text-[28px] font-bold tracking-tight text-white">
                  {CURRENT_TARIFF.name}
                </h1>
                <span className="inline-flex items-center rounded-full bg-[var(--badge-bg)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--badge-text)]">
                  MY TARIFF
                </span>
              </div>
              <p className="mt-1 text-[14px] text-white/80 tabular-nums">
                Renewal: {CURRENT_TARIFF.renewalSummary}
              </p>
            </div>
          </div>

          <div className="kab-container space-y-6 pb-14 pt-6">
            {/* Tariff summary card */}
            <section aria-label="Current tariff summary" className="kab-card p-[22px]">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-[var(--badge-bg)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--badge-text)]">
                      MY TARIFF
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[var(--border-outline)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--kab-text-secondary)]">
                      {CURRENT_TARIFF.accountBadge}
                    </span>
                  </div>
                  <h2 className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-[var(--kab-text-primary)]">
                    {CURRENT_TARIFF.name}
                  </h2>
                  <p className="mt-1.5 text-[13px] text-[var(--kab-text-muted)] tabular-nums">
                    Activated {CURRENT_TARIFF.activationSummary ?? CURRENT_TARIFF.paymentDetails[1]?.value} · Renews {CURRENT_TARIFF.renewalSummary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <div className="text-right tabular-nums">
                    <p className="text-[12px] font-medium text-[var(--kab-text-muted)]">Price per period</p>
                    <p className="text-[28px] font-bold leading-tight text-[var(--kab-text-primary)]">
                      {formatTariffPrice(
                        CURRENT_TARIFF.price ?? 0,
                        CURRENT_TARIFF.currencySymbol ?? DEMO_ACCOUNT.currencySymbol
                      )}
                      {CURRENT_TARIFF.periodLabel && (
                        <span className="ml-1.5 text-[13px] font-medium text-[var(--kab-text-muted)]">
                          / {CURRENT_TARIFF.periodLabel}
                        </span>
                      )}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setManageOpen(true)}
                    className="kab-btn-gradient inline-flex h-[42px] items-center justify-center gap-2 whitespace-nowrap px-6 text-[14px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
                  >
                    <SlidersHorizontal className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Manage tariff</span>
                  </button>
                </div>
              </div>

              <div
                aria-label="Current billing cycle progress"
                className="mt-5 h-[4px] w-full overflow-hidden rounded-full bg-[var(--kab-track)]"
              >
                <div
                  className="h-full rounded-full"
                  style={{ width: '62%', background: 'var(--gradient-brand)' }}
                />
              </div>
              <p className="mt-2.5 text-[12px] text-[var(--kab-text-muted)]">
                Preview options only — billing is not modified.
              </p>
            </section>

            {/* Remaining usage card (Home 6.3 3px bar pattern) */}
            <section aria-labelledby="kab-tariff-usage-heading">
              <DesktopSectionHeader id="kab-tariff-usage-heading" title="Usage overview" />
              <div className="kab-card p-[22px]">
                <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                  {desktopUsageItems.map((col) => (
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
                        {col.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Payment details card */}
            <section aria-labelledby="kab-payment-details-heading">
              <DesktopSectionHeader id="kab-payment-details-heading" title="Payment details" />
              <div className="kab-card overflow-hidden">
                <dl className="divide-y divide-[var(--border-subtle-kab)]">
                  {CURRENT_TARIFF.paymentDetails.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-4 px-[22px] py-4 text-[14px]"
                    >
                      <dt className="text-[var(--kab-text-secondary)]">{item.label}</dt>
                      <dd className="font-semibold text-[var(--kab-text-primary)] tabular-nums">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          </div>
        </AppNavigation>
      </div>

      <ManageTariffDialog open={manageOpen} onClose={() => setManageOpen(false)} />
    </div>
  );
}
