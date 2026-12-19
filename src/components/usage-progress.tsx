import { MessageCircle, PhoneCall, Wifi } from 'lucide-react';
import type { UsageMetric } from '../lib/types';
import { calculatePercentage, cn } from '../lib/utils';
import { SocialAppRow } from './social-app-icons';

interface UsageProgressProps {
  metric: UsageMetric;
  tone?: 'violet' | 'indigo' | 'orchid';
}

export function UsageProgress({ metric, tone = 'violet' }: UsageProgressProps) {
  const percentage = calculatePercentage(metric.used, metric.total);

  const barGradient = {
    violet: 'from-[#8039E8] to-[#A855F7]',
    indigo: 'from-[#5265E8] to-[#8039E8]',
    orchid: 'from-[#9333EA] to-[#6366F1]',
  }[tone];

  const renderIcon = () => {
    if (metric.id === 'social') {
      return <MessageCircle className="h-5 w-5 text-[var(--status-success-icon)]" aria-hidden="true" />;
    }
    if (metric.id === 'internet') {
      return <Wifi className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" />;
    }
    return <PhoneCall className="h-5 w-5 text-[var(--accent-icon-indigo)]" aria-hidden="true" />;
  };

  return (
    <div className="rounded-[1.35rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-[var(--shadow-card)] sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-control)]">
            {renderIcon()}
          </span>
          <div className="min-w-0">
            <h3 className="text-base font-bold text-[var(--text-primary)]">{metric.label}</h3>
            {metric.associatedApps && metric.associatedApps.length > 0 && (
              <div className="mt-1.5">
                <SocialAppRow apps={metric.associatedApps} size="sm" showLabels />
              </div>
            )}
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className="text-lg font-extrabold text-[var(--text-primary)] tabular-nums whitespace-nowrap">
            {metric.used} {metric.unit}
          </p>
          <p className="text-xs font-medium text-[var(--text-muted)] tabular-nums whitespace-nowrap">
            of {metric.total} {metric.unit}
          </p>
        </div>
      </div>

      <div
        role="progressbar"
        aria-label={`${metric.label} usage`}
        aria-valuenow={metric.used}
        aria-valuemin={0}
        aria-valuemax={metric.total}
        className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[var(--bg-progress-track)]"
      >
        <div
          className={cn('h-full rounded-full bg-gradient-to-r animate-bar-grow', barGradient)}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)] tabular-nums">
        <span>Used: {percentage}%</span>
        <span>
          Total: {metric.total} {metric.unit}
        </span>
      </div>
    </div>
  );
}
