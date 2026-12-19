import { Bot, ChevronRight, FileText, HelpCircle, Layers, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppHeader } from '../components/app-header';
import { AppNavigation } from '../components/app-navigation';

export function MorePage() {
  return (
    <AppNavigation>
      <AppHeader pageSubtitle="More" />

      <div className="space-y-6 px-4 pt-6 sm:px-6 lg:px-0">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            More
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Quick navigation to account tools, tariff details, and assistant support.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-card)] rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--shadow-card)]">
          <a
            href="/tariff"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[64px] items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[var(--bg-card-hover)]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="h-5 w-5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)]">Current tariff details</p>
                <p className="text-xs text-[var(--text-muted)]">Opens Gencol8 in a new tab</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
          </a>

          <a
            href="/assistant"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[64px] items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[var(--bg-card-hover)]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Bot className="h-5 w-5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)]">AI Assistant</p>
                <p className="text-xs text-[var(--text-muted)]">Opens chat demo in a new tab</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
          </a>

          <Link
            to="/products"
            className="flex min-h-[64px] items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[var(--bg-card-hover)]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Layers className="h-5 w-5 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)]">Tariff offers</p>
                <p className="text-xs text-[var(--text-muted)]">Compare DigiMax and Premium+ plans</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 text-[var(--text-primary)]">
              <Shield className="h-5 w-5 text-[var(--accent-icon)]" aria-hidden="true" />
              <h2 className="text-sm font-bold">Privacy & Security</h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              This frontend preview uses masked demonstration data with no authentication tokens or
              stored personal credentials.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 text-[var(--text-primary)]">
              <HelpCircle className="h-5 w-5 text-[var(--accent-icon)]" aria-hidden="true" />
              <h2 className="text-sm font-bold">Support</h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              Try the AI Assistant chat interface for simulated help with balances, internet usage,
              and tariff comparisons.
            </p>
          </div>
        </div>
      </div>
    </AppNavigation>
  );
}
