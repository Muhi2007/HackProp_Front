import { Bot, ChevronRight, FileText, HelpCircle, Layers, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppHeader } from '../components/app-header';
import { AppNavigation } from '../components/app-navigation';
import { DesktopBreadcrumb, DesktopSectionHeader } from '../components/desktop/kabinetim-ui';

export function MorePage() {
  return (
    <AppNavigation desktopTitle="More" desktopSubtitle="Account Tools & Support">
      <AppHeader pageSubtitle="More" />

      {/* Mobile & Tablet (< 1025px) — Preserved pixel-identical */}
      <div className="space-y-6 px-4 pt-6 sm:px-6 lg:px-0 min-[1025px]:hidden">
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
            <div className="flex min-w-0 items-center gap-3">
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
            <div className="flex min-w-0 items-center gap-3">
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
            <div className="flex min-w-0 items-center gap-3">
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

      {/* Desktop (>= 1025px) — Kabinetim More */}
      <div className="hidden min-[1025px]:block">
        <div className="bg-[var(--bg-header)] pb-6 pt-2">
          <div className="kab-container">
            <DesktopBreadcrumb current="More" />
            <h1 className="mt-3 text-[28px] font-bold tracking-tight text-white">More</h1>
            <p className="mt-1 text-[14px] text-white/80">
              Account tools, tariff management, privacy, and support.
            </p>
          </div>
        </div>

        <div className="kab-container space-y-6 pb-14 pt-6">
          <section aria-labelledby="kab-account-tools-heading">
            <DesktopSectionHeader id="kab-account-tools-heading" title="Account tools" />
            <div className="kab-card overflow-hidden">
              <div className="divide-y divide-[var(--border-subtle-kab)]">
                <Link
                  to="/tariff"
                  className="kab-list-row flex min-h-[70px] items-center justify-between gap-4 px-[22px] py-3.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--kab-tx-icon-bg)] text-[var(--kab-tx-icon-fg)]">
                      <FileText className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-[var(--kab-text-primary)]">
                        Current tariff details
                      </p>
                      <p className="text-[13px] text-[var(--kab-text-muted)]">
                        View Gencol8 allowances and renewal dates
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--kab-text-muted)]" aria-hidden="true" />
                </Link>

                <Link
                  to="/assistant"
                  className="kab-list-row flex min-h-[70px] items-center justify-between gap-4 px-[22px] py-3.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--kab-tx-icon-bg)] text-[var(--kab-tx-icon-fg)]">
                      <Bot className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-[var(--kab-text-primary)]">
                        AI Assistant
                      </p>
                      <p className="text-[13px] text-[var(--kab-text-muted)]">
                        Open the interactive chat demo
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--kab-text-muted)]" aria-hidden="true" />
                </Link>

                <Link
                  to="/products"
                  className="kab-list-row flex min-h-[70px] items-center justify-between gap-4 px-[22px] py-3.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--kab-tx-icon-bg)] text-[var(--kab-tx-icon-fg)]">
                      <Layers className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-[var(--kab-text-primary)]">
                        Tariff offers
                      </p>
                      <p className="text-[13px] text-[var(--kab-text-muted)]">
                        Compare DigiMax and Premium+ plans
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--kab-text-muted)]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>

          <section aria-labelledby="kab-info-support-heading">
            <DesktopSectionHeader id="kab-info-support-heading" title="Privacy & Support" />
            <div className="grid grid-cols-2 gap-5">
              <div className="kab-card p-[22px]">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--kab-tx-icon-bg)] text-[var(--kab-tx-icon-fg)]">
                    <Shield className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <h3 className="text-[15px] font-bold text-[var(--kab-text-primary)]">
                    Privacy & Security
                  </h3>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-[var(--kab-text-secondary)]">
                  This frontend preview uses masked demonstration data with no authentication tokens
                  or stored personal credentials.
                </p>
              </div>

              <div className="kab-card p-[22px]">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--kab-tx-icon-bg)] text-[var(--kab-tx-icon-fg)]">
                    <HelpCircle className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <h3 className="text-[15px] font-bold text-[var(--kab-text-primary)]">Support</h3>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-[var(--kab-text-secondary)]">
                  Try the AI Assistant chat interface for simulated help with balances, internet
                  usage, and tariff comparisons.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </AppNavigation>
  );
}
