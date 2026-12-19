import { useState } from 'react';
import { Calendar, MessageSquare, PhoneCall, Wifi } from 'lucide-react';
import { AppHeader } from '../components/app-header';
import { AppNavigation } from '../components/app-navigation';
import { ModalDialog } from '../components/modal-dialog';
import { SocialAppRow } from '../components/social-app-icons';
import { TariffCard } from '../components/tariff-card';
import { TARIFF_OFFERS } from '../lib/mock-data';
import type { TariffOffer } from '../lib/types';
import { formatTariffPrice } from '../lib/utils';

export function ProductsPage() {
  const [selectedTariff, setSelectedTariff] = useState<TariffOffer | null>(null);
  const [showAllInfo, setShowAllInfo] = useState(false);

  return (
    <AppNavigation>
      <AppHeader pageSubtitle="Products" />

      <div className="space-y-6 px-4 pt-6 sm:px-6 lg:px-0">
        <div>
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              Hot offers on tariffs
            </h1>

            <button
              type="button"
              onClick={() => setShowAllInfo((prev) => !prev)}
              className="inline-flex min-h-[38px] items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-text)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-text-strong)] whitespace-nowrap shrink-0"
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
              className="az-primary-gradient inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
            >
              Close preview
            </button>
          </div>
        )}
      </ModalDialog>
    </AppNavigation>
  );
}
