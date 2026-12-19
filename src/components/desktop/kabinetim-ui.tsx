import { ChevronRight, Clock, MessageSquare, PhoneCall, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SOCIAL_APP_META } from '../../lib/mock-data';
import type { SocialAppId, TariffOffer } from '../../lib/types';
import { formatTariffPrice } from '../../lib/utils';
import { SocialAppBadge } from '../social-app-icons';

interface DesktopBreadcrumbProps {
  current: string;
}

/**
 * Breadcrumb row placed inside the indigo band on inner desktop pages.
 */
export function DesktopBreadcrumb({ current }: DesktopBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-white/85">
      <Link
        to="/"
        className="hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Home
      </Link>
      <ChevronRight className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
      <span aria-current="page" className="font-semibold text-white">
        {current}
      </span>
    </nav>
  );
}

interface DesktopSectionHeaderProps {
  title: string;
  actionLabel?: string;
  actionTo?: string;
  onActionClick?: () => void;
  id?: string;
}

/**
 * Kabinetim section header: 16px bold heading left, optional --kab-link "See all" right.
 */
export function DesktopSectionHeader({
  title,
  actionLabel,
  actionTo,
  onActionClick,
  id,
}: DesktopSectionHeaderProps) {
  return (
    <div className="mb-3 flex items-center justify-between gap-4">
      <h2 id={id} className="text-[16px] font-bold tracking-tight text-[var(--kab-text-primary)]">
        {title}
      </h2>

      {actionLabel && actionTo ? (
        <Link
          to={actionTo}
          className="text-[14px] font-medium text-[var(--kab-link)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
        >
          {actionLabel}
        </Link>
      ) : actionLabel && onActionClick ? (
        <button
          type="button"
          onClick={onActionClick}
          className="text-[14px] font-medium text-[var(--kab-link)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

function OverlappedAppIcons({ apps }: { apps: SocialAppId[] }) {
  return (
    <div className="flex items-center" aria-label={`Includes ${apps.map((a) => SOCIAL_APP_META[a].name).join(', ')}`}>
      {apps.slice(0, 5).map((appId, idx) => (
        <span
          key={appId}
          className={idx === 0 ? 'relative z-10' : 'relative -ml-2'}
          style={{ zIndex: 10 - idx }}
        >
          <span className="inline-flex rounded-full ring-2 ring-[var(--surface-card)]">
            <SocialAppBadge appId={appId} size="sm" />
          </span>
        </span>
      ))}
    </div>
  );
}

interface DesktopHotOffersListProps {
  offers: TariffOffer[];
  onSelectOffer: (offer: TariffOffer) => void;
}

/**
 * Shared Kabinetim list card for "Hot offers on tariffs" used on Home (6.7) and Products.
 * Replaces the glossy promo cards with structured list rows: title + validity, overlapped app icons + outlined chips, bold price + Activate pill + chevron.
 */
export function DesktopHotOffersList({ offers, onSelectOffer }: DesktopHotOffersListProps) {
  return (
    <div className="kab-card overflow-hidden px-[22px]">
      <div className="divide-y divide-[var(--border-subtle-kab)]">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="kab-list-row -mx-[22px] flex items-center justify-between gap-4 px-[22px] py-4"
          >
            {/* Clickable body opening tariff details preview */}
            <button
              type="button"
              onClick={() => onSelectOffer(offer)}
              className="flex min-w-0 flex-1 items-center gap-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)] rounded-xl"
            >
              <div className="min-w-[175px] shrink-0">
                <p className="truncate text-[17px] font-medium text-[var(--kab-text-primary)]">
                  {offer.name}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-[var(--kab-text-muted)]">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                  <span>{offer.validity ?? '30 days'}</span>
                </p>
              </div>

              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                {offer.socialApps && offer.socialApps.length > 0 && (
                  <div className="mr-1 shrink-0">
                    <OverlappedAppIcons apps={offer.socialApps} />
                  </div>
                )}

                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-outline)] px-2.5 py-1 text-[12px] font-medium text-[var(--kab-text-primary)] tabular-nums">
                  <Wifi className="h-3 w-3 text-[var(--brand-purple-2)]" aria-hidden="true" />
                  <span>{offer.internet}</span>
                </span>

                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-outline)] px-2.5 py-1 text-[12px] font-medium text-[var(--kab-text-primary)] tabular-nums">
                  <PhoneCall className="h-3 w-3 text-[var(--brand-purple-2)]" aria-hidden="true" />
                  <span>{offer.calls.replace(' minutes', ' min')}</span>
                </span>

                {offer.sms && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-outline)] px-2.5 py-1 text-[12px] font-medium text-[var(--kab-text-primary)] tabular-nums">
                    <MessageSquare className="h-3 w-3 text-[var(--brand-purple-2)]" aria-hidden="true" />
                    <span>{offer.sms} SMS</span>
                  </span>
                )}
              </div>
            </button>

            {/* Right: bold price + Activate pill + chevron */}
            <div className="flex shrink-0 items-center gap-3.5">
              <span className="whitespace-nowrap text-[17px] font-bold text-[var(--kab-text-primary)] tabular-nums">
                {formatTariffPrice(offer.price, offer.currencySymbol)}
              </span>

              <button
                type="button"
                onClick={() => onSelectOffer(offer)}
                className="kab-btn-gradient inline-flex h-9 items-center justify-center whitespace-nowrap px-4 text-[13px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
              >
                Activate
              </button>

              <button
                type="button"
                aria-label={`View ${offer.name} details`}
                onClick={() => onSelectOffer(offer)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--kab-text-muted)] hover:text-[var(--kab-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
