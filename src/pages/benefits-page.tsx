import { useState } from 'react';
import { ChevronRight, Gift, Grid2x2, ShoppingBag, Sparkles } from 'lucide-react';
import { AppHeader } from '../components/app-header';
import { AppNavigation } from '../components/app-navigation';
import { DesktopBreadcrumb, DesktopSectionHeader } from '../components/desktop/kabinetim-ui';
import { ModalDialog } from '../components/modal-dialog';
import { DEMO_BENEFITS, KABINETIM_ARTWORK } from '../lib/mock-data';
import type { BenefitOffer } from '../lib/types';

function renderBenefitIcon(id: string) {
  if (id === 'ben-1') return <ShoppingBag className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" />;
  if (id === 'ben-2') return <Gift className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" />;
  return <Grid2x2 className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" />;
}

function renderDesktopBenefitTile(id: string) {
  if (id === 'ben-1') {
    return (
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-white"
        style={{ background: 'linear-gradient(135deg, #009DE0, #5B6BF0)' }}
      >
        <ShoppingBag className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
      </span>
    );
  }
  if (id === 'ben-2') {
    return (
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-white"
        style={{ background: 'linear-gradient(135deg, #7C3FE4, #A855F7)' }}
      >
        <Gift className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
      </span>
    );
  }
  return (
    <span
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-white"
      style={{ background: 'linear-gradient(135deg, #4B2AA8, #6A9FE6)' }}
    >
      <Grid2x2 className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
    </span>
  );
}

export function BenefitsPage() {
  const [selectedBenefit, setSelectedBenefit] = useState<BenefitOffer | null>(null);
  const wheelBenefit = DEMO_BENEFITS.find((b) => b.id === 'ben-2') ?? DEMO_BENEFITS[0];

  return (
    <AppNavigation desktopTitle="Benefits" desktopSubtitle="Partner Perks">
      <AppHeader pageSubtitle="Benefits" />

      {/* Mobile & Tablet (< 1025px) — Preserved pixel-identical */}
      <div className="space-y-6 px-4 pt-6 sm:px-6 lg:px-0 min-[1025px]:hidden">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            Benefits
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Partner perks and reward programs preview.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {DEMO_BENEFITS.map((benefit) => (
            <article
              key={benefit.id}
              className="rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)]">
                {renderBenefitIcon(benefit.id)}
              </span>
              <p className="mt-4 text-xs font-medium text-[var(--accent-text)]">{benefit.category}</p>
              <h2 className="mt-1 text-base font-bold text-[var(--text-primary)]">{benefit.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Desktop (>= 1025px) — Kabinetim Benefits */}
      <div className="hidden min-[1025px]:block">
        {/* Full-bleed hero (~290px, vertical gradient #2B1A86 -> #3F8FE0) */}
        <section
          aria-label="Benefits hero"
          className="relative h-[290px] overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, var(--bg-header) 0%, #3F8FE0 100%)',
          }}
        >
          <div className="kab-container relative z-10 flex h-full flex-col justify-between pt-2 pb-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <DesktopBreadcrumb current="Benefits" />
                <h1 className="mt-3 text-[28px] font-bold tracking-tight text-white">Benefits</h1>
                <p className="mt-1 text-[14px] text-white/85">
                  Daily reward spins and exclusive partner offers.
                </p>
              </div>
            </div>

            <div className="relative z-20 flex justify-center">
              <button
                type="button"
                onClick={() => setSelectedBenefit(wheelBenefit)}
                className="inline-flex h-[42px] items-center gap-2 rounded-full bg-[#D9CCFF]/95 px-6 text-[14px] font-semibold text-[#4B2AA8] shadow-[0_8px_24px_rgba(20,10,60,0.28)] hover:bg-[#EDE6FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Gift className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Spin the wheel today</span>
              </button>
            </div>
          </div>

          <img
            src={KABINETIM_ARTWORK.wheel}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 h-[320px] w-auto -translate-x-1/2 select-none object-contain"
          />
        </section>

        <div className="kab-container space-y-8 pb-16 pt-8">
          <section aria-labelledby="kab-campaigns-heading">
            <DesktopSectionHeader id="kab-campaigns-heading" title="Campaigns" />
            <div className="kab-card overflow-hidden">
              <div className="divide-y divide-[var(--border-subtle-kab)]">
                {DEMO_BENEFITS.map((benefit) => (
                  <button
                    key={benefit.id}
                    type="button"
                    onClick={() => setSelectedBenefit(benefit)}
                    className="kab-list-row flex w-full items-center justify-between gap-4 px-[22px] py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      {renderDesktopBenefitTile(benefit.id)}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-[16px] font-semibold text-[var(--kab-text-primary)]">
                            {benefit.title}
                          </p>
                          <span className="inline-flex items-center rounded-full bg-[var(--badge-bg)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--badge-text)]">
                            {benefit.badgeText}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-[13px] text-[var(--kab-text-secondary)]">
                          {benefit.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="text-[12px] font-medium text-[var(--kab-text-muted)]">
                        {benefit.category}
                      </span>
                      <ChevronRight className="h-4 w-4 text-[var(--kab-text-muted)]" aria-hidden="true" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section aria-label="Upcoming rewards" className="py-6 text-center">
            <div className="inline-flex items-center justify-center gap-2 text-[20px] font-bold tracking-tight text-[var(--kab-text-primary)]">
              <span>Coming soon</span>
              <Sparkles className="h-5 w-5 text-[var(--brand-purple-2)]" strokeWidth={2} aria-hidden="true" />
            </div>
            <p className="mx-auto mt-2 max-w-md text-[14px] text-[var(--kab-text-muted)]">
              New seasonal cashback campaigns and digital partner rewards will appear here soon.
            </p>
          </section>
        </div>
      </div>

      <ModalDialog
        open={Boolean(selectedBenefit)}
        onClose={() => setSelectedBenefit(null)}
        title={selectedBenefit?.title ?? ''}
        description={selectedBenefit?.category}
      >
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {selectedBenefit?.description} This preview demonstrates how partner benefits open from
          the desktop catalog.
        </p>
        <button
          type="button"
          onClick={() => setSelectedBenefit(null)}
          className="az-primary-gradient mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-white"
        >
          Close
        </button>
      </ModalDialog>
    </AppNavigation>
  );
}
