import { Gift, Grid2x2, ShoppingBag } from 'lucide-react';
import { AppHeader } from '../components/app-header';
import { AppNavigation } from '../components/app-navigation';
import { DEMO_BENEFITS } from '../lib/mock-data';

function renderBenefitIcon(id: string) {
  if (id === 'ben-1') return <ShoppingBag className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" />;
  if (id === 'ben-2') return <Gift className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" />;
  return <Grid2x2 className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" />;
}

export function BenefitsPage() {
  return (
    <AppNavigation>
      <AppHeader pageSubtitle="Benefits" />

      <div className="space-y-6 px-4 pt-6 sm:px-6 lg:px-0">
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
    </AppNavigation>
  );
}
