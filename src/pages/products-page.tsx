import { useState } from 'react';
import {
  Calendar,
  ChevronRight,
  Clock,
  Cloud,
  Grid2x2,
  Layers,
  MessageSquare,
  Music2,
  PhoneCall,
  ShoppingBag,
  Wifi,
} from 'lucide-react';
import { AppHeader } from '../components/app-header';
import { AppNavigation } from '../components/app-navigation';
import {
  DesktopBreadcrumb,
  DesktopHotOffersList,
  DesktopSectionHeader,
} from '../components/desktop/kabinetim-ui';
import { ModalDialog } from '../components/modal-dialog';
import { SocialAppRow } from '../components/social-app-icons';
import { TariffCard } from '../components/tariff-card';
import {
  KABINETIM_ARTWORK,
  KABINETIM_DIGITAL_APPS,
  KABINETIM_INTERNET_PACKAGES,
  TARIFF_OFFERS,
} from '../lib/mock-data';
import type { DigitalAppItem, InternetPackageItem, TariffOffer } from '../lib/types';
import { formatTariffPrice } from '../lib/utils';

function renderAppIcon(glyph: DigitalAppItem['glyph']) {
  if (glyph === 'delivery') return <ShoppingBag className="h-5 w-5 text-white" aria-hidden="true" />;
  if (glyph === 'cloud') return <Cloud className="h-5 w-5 text-white" aria-hidden="true" />;
  return <Music2 className="h-5 w-5 text-white" aria-hidden="true" />;
}

const PRODUCT_CATEGORY_TILES = [
  { id: 'internet', label: 'Internet', targetId: 'kab-products-internet', icon: Wifi },
  { id: 'tariffs', label: 'Tariffs', targetId: 'kab-products-tariffs', icon: Layers },
  { id: 'apps', label: 'Apps', targetId: 'kab-products-apps', icon: Grid2x2 },
] as const;

export function ProductsPage() {
  const [selectedTariff, setSelectedTariff] = useState<TariffOffer | null>(null);
  const [selectedInternet, setSelectedInternet] = useState<InternetPackageItem | null>(null);
  const [showAllInfo, setShowAllInfo] = useState(false);

  const scrollToSection = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <AppNavigation desktopTitle="Products" desktopSubtitle="Tariffs & Packages">
      <AppHeader pageSubtitle="Products" />

      {/* Mobile & Tablet (< 1025px) — Preserved pixel-identical */}
      <div className="space-y-6 px-4 pt-6 sm:px-6 lg:px-0 min-[1025px]:hidden">
        <div>
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              Hot offers on tariffs
            </h1>

            <button
              type="button"
              onClick={() => setShowAllInfo((prev) => !prev)}
              className="inline-flex min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-text)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-text-strong)]"
            >
              {showAllInfo ? 'Showing all' : 'See all'}
            </button>
          </div>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Compare available monthly packages for your prepaid line.
          </p>
        </div>

        {showAllInfo && (
          <div
            role="status"
            className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-glass-purple)] px-4 py-3 text-sm text-[var(--accent-text-strong)]"
          >
            Showing all {TARIFF_OFFERS.length} demonstration tariff offers currently available in
            this preview.
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {TARIFF_OFFERS.map((tariff) => (
            <TariffCard key={tariff.id} tariff={tariff} onSelect={setSelectedTariff} />
          ))}
        </div>
      </div>

      {/* Desktop (>= 1025px) — Kabinetim Products Page */}
      <div className="hidden min-[1025px]:block">
        {/* Indigo band with breadcrumb, lavender hero banner, and category tiles */}
        <div className="bg-[var(--bg-header)] pb-7 pt-2">
          <div className="kab-container space-y-5">
            <DesktopBreadcrumb current="Products" />

            <section
              aria-label="Products hero"
              className="relative flex min-h-[180px] items-center overflow-hidden rounded-[16px] px-8 py-7"
              style={{ background: 'var(--banner-lavender)' }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(43,26,134,0.34) 0%, rgba(43,26,134,0.08) 55%, rgba(43,26,134,0) 100%)',
                }}
              />

              <img
                src={KABINETIM_ARTWORK.productsHero}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-[108%] w-auto select-none object-contain"
                draggable={false}
              />

              <div className="relative z-10 max-w-[460px]">
                <h1 className="text-[30px] font-bold leading-tight tracking-tight text-white">
                  Always online, day and night
                </h1>
                <button
                  type="button"
                  onClick={() => scrollToSection('kab-products-internet')}
                  className="mt-4 inline-flex h-9 items-center rounded-full bg-white/25 px-5 text-[13px] font-semibold text-white backdrop-blur-xs hover:bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Details
                </button>
              </div>
            </section>

            {/* Category tiles (only tiles matching real sections rendered below) */}
            <div className="flex flex-wrap items-center gap-3">
              {PRODUCT_CATEGORY_TILES.map(({ id, label, targetId, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollToSection(targetId)}
                  className="flex h-[68px] min-w-[116px] flex-col items-center justify-center gap-1.5 rounded-[14px] bg-[var(--surface-quick-panel)] px-4 text-white transition-colors duration-120 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Icon className="h-6 w-6 text-[#DDD6FE]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-[13px] font-medium leading-none">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Single-column body sections */}
        <div className="kab-container space-y-8 py-8 pb-12">
          {/* TOP internet packages */}
          <section id="kab-products-internet" aria-labelledby="kab-internet-heading" className="scroll-mt-24">
            <DesktopSectionHeader
              id="kab-internet-heading"
              title="TOP internet packages"
              actionLabel="See all"
              onActionClick={() => setSelectedInternet(KABINETIM_INTERNET_PACKAGES[0])}
            />
            <div className="kab-card overflow-hidden px-[22px]">
              <div className="divide-y divide-[var(--border-subtle-kab)]">
                {KABINETIM_INTERNET_PACKAGES.map((pack) => (
                  <div
                    key={pack.id}
                    className="kab-list-row -mx-[22px] flex items-center justify-between gap-4 px-[22px] py-4"
                  >
                    <div>
                      <p className="text-[17px] font-normal text-[var(--kab-text-primary)]">
                        {pack.title}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-[14px] text-[var(--kab-text-muted)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{pack.validity}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedInternet(pack)}
                      className="kab-btn-gradient inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap px-4 text-[13px] font-bold tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
                    >
                      Buy {formatTariffPrice(pack.price, pack.currencySymbol)}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Hot offers on tariffs */}
          <section id="kab-products-tariffs" aria-labelledby="kab-prod-tariffs-heading" className="scroll-mt-24">
            <DesktopSectionHeader
              id="kab-prod-tariffs-heading"
              title="Hot offers on tariffs"
              actionLabel={showAllInfo ? 'Showing all' : 'See all'}
              onActionClick={() => setShowAllInfo((prev) => !prev)}
            />
            {showAllInfo && (
              <div
                role="status"
                className="mb-3 rounded-[14px] border border-[var(--brand-purple)]/40 bg-[var(--surface-card)] px-4 py-3 text-[14px] text-[var(--kab-text-secondary)]"
              >
                Showing all {TARIFF_OFFERS.length} demonstration tariff offers currently available.
              </div>
            )}
            <DesktopHotOffersList offers={TARIFF_OFFERS} onSelectOffer={setSelectedTariff} />
          </section>

          {/* Apps */}
          <section id="kab-products-apps" aria-labelledby="kab-prod-apps-heading" className="scroll-mt-24">
            <DesktopSectionHeader
              id="kab-prod-apps-heading"
              title="Apps"
              actionLabel="See all"
              actionTo="/benefits"
            />
            <div className="kab-card overflow-hidden px-[22px]">
              <div className="divide-y divide-[var(--border-subtle-kab)]">
                {KABINETIM_DIGITAL_APPS.map((app) => (
                  <div
                    key={app.id}
                    className="kab-list-row -mx-[22px] flex items-center justify-between gap-4 px-[22px] py-4"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                        style={{
                          background: `linear-gradient(135deg, ${app.accentFrom}, ${app.accentTo})`,
                        }}
                      >
                        {renderAppIcon(app.glyph)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[17px] font-medium text-[var(--kab-text-primary)]">
                          {app.title}
                        </p>
                        <p className="truncate text-[14px] text-[var(--kab-text-muted)]">
                          {app.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 text-right">
                      <div>
                        <p className="text-[12px] text-[var(--kab-text-muted)]">Starting from</p>
                        <p className="text-[15px] font-bold text-[var(--kab-link)] tabular-nums">
                          {app.startingPrice}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[var(--kab-text-muted)]" aria-hidden="true" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Tariff offer preview modal */}
      <ModalDialog
        open={Boolean(selectedTariff)}
        onClose={() => setSelectedTariff(null)}
        title={selectedTariff?.name ?? ''}
        description="Offer summary (demonstration preview — no plan switch occurs)."
      >
        {selectedTariff && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] p-4">
              <span className="text-sm font-medium text-[var(--text-secondary)]">Price</span>
              <span className="text-2xl font-extrabold text-[var(--text-primary)] tabular-nums">
                {formatTariffPrice(selectedTariff.price, selectedTariff.currencySymbol)}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedTariff.validity && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-control)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]">
                  <Calendar className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                  <span>{selectedTariff.validity}</span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <Wifi className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                <span>{selectedTariff.internet}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <PhoneCall className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                <span>{selectedTariff.calls}</span>
              </span>
              {selectedTariff.sms && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]">
                  <MessageSquare className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                  <span>{selectedTariff.sms} SMS</span>
                </span>
              )}
            </div>

            {selectedTariff.socialApps && selectedTariff.socialApps.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-medium text-[var(--text-secondary)]">
                  Associated applications
                </p>
                <SocialAppRow apps={selectedTariff.socialApps} size="md" showLabels />
              </div>
            )}

            <button
              type="button"
              onClick={() => setSelectedTariff(null)}
              className="az-primary-gradient inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-white"
            >
              Close preview
            </button>
          </div>
        )}
      </ModalDialog>

      {/* Internet pack preview modal */}
      <ModalDialog
        open={Boolean(selectedInternet)}
        onClose={() => setSelectedInternet(null)}
        title={selectedInternet?.title ?? ''}
        description="Internet package preview (demonstration only — no charge occurs)."
      >
        {selectedInternet && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] p-4">
              <span className="text-sm font-medium text-[var(--text-secondary)]">Price</span>
              <span className="text-2xl font-extrabold text-[var(--text-primary)] tabular-nums">
                {formatTariffPrice(selectedInternet.price, selectedInternet.currencySymbol)}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedInternet.description}
            </p>
            <button
              type="button"
              onClick={() => setSelectedInternet(null)}
              className="az-primary-gradient inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-white"
            >
              Close preview
            </button>
          </div>
        )}
      </ModalDialog>
    </AppNavigation>
  );
}
