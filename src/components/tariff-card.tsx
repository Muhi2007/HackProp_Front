import { Calendar, MessageSquare, PhoneCall, Wifi } from 'lucide-react';
import type { TariffOffer } from '../lib/types';
import { formatTariffPrice } from '../lib/utils';
import { SocialAppRow } from './social-app-icons';

interface TariffCardProps {
  tariff: TariffOffer;
  onSelect: (tariff: TariffOffer) => void;
}

export function TariffCard({ tariff, onSelect }: TariffCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-strong)]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)] break-words">
              {tariff.name}
            </h3>
            {tariff.validity && (
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-[var(--accent-icon)]" aria-hidden="true" />
                <span>{tariff.validity}</span>
              </p>
            )}
          </div>

          <div className="shrink-0 text-right">
            <p className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] tabular-nums whitespace-nowrap">
              {formatTariffPrice(tariff.price, tariff.currencySymbol)}
            </p>
          </div>
        </div>

        {tariff.socialApps && tariff.socialApps.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
              Social apps
            </p>
            <SocialAppRow apps={tariff.socialApps} size="sm" />
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] tabular-nums whitespace-nowrap">
            <Wifi className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
            <span>{tariff.internet}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] tabular-nums whitespace-nowrap">
            <PhoneCall className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
            <span>{tariff.calls}</span>
          </span>

          {tariff.sms && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] tabular-nums whitespace-nowrap">
              <MessageSquare className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
              <span>{tariff.sms} SMS</span>
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(tariff)}
        className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-glass-purple)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-text-strong)] transition-colors hover:bg-[var(--bg-glass-purple-hover)]"
      >
        View offer details
      </button>
    </article>
  );
}
