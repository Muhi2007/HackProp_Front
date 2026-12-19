import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AzercellLogo } from '../azercell-logo';
import { DesktopFooter } from '../desktop/desktop-footer';
import { DesktopHeader } from '../desktop/desktop-header';
import { ThemeToggle } from '../theme-toggle';
import { AuthArtwork } from './auth-artwork';
import { AuthBrandPanel } from './auth-brand-panel';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-dvh bg-[var(--bg-main)] text-[var(--text-primary)] lg:max-[1024px]:grid lg:max-[1024px]:grid-cols-2 min-[1025px]:flex min-[1025px]:flex-col min-[1025px]:bg-[var(--bg-page)] min-[1025px]:text-[var(--kab-text-primary)]">
      {/* Desktop (>= 1025px) Minimal Kabinetim Auth Header: Logo left + theme pill right */}
      <DesktopHeader variant="auth" />

      {/* Tablet-only (1024px) Left Visual Section */}
      <div className="hidden lg:max-[1024px]:block">
        <AuthBrandPanel />
      </div>

      {/* Mobile & Tablet (< 1024px) Header + Compact Artwork Banner */}
      <div className="lg:hidden">
        <header className="flex items-center justify-between gap-2 border-b border-[var(--border-card)] bg-[var(--bg-main)] px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="inline-flex min-h-[40px] items-center gap-2.5 text-[var(--text-primary)]"
          >
            <AzercellLogo size="sm" />
            <span className="text-lg font-extrabold tracking-tight">Azercell</span>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle variant="surface" className="h-10 w-10" />
            <Link
              to="/"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </header>

        <div className="relative h-40 w-full overflow-hidden border-b border-[var(--border-card)] sm:h-52">
          <AuthArtwork className="h-full w-full" />
          <div className="absolute inset-x-0 bottom-0 px-4 pb-4 sm:px-6 sm:pb-5">
            <p className="text-lg font-bold tracking-tight text-[var(--auth-overlay-text)] sm:text-xl">
              Stay connected. Stay closer.
            </p>
            <p className="mt-0.5 text-xs text-[var(--auth-overlay-subtext)] sm:text-sm">
              Your digital world, all in one place.
            </p>
          </div>
        </div>
      </div>

      {/* Form Wrapper — centered single-column 440px Kabinetim card on desktop (>=1025px), display:contents preserves <1025px identically */}
      <div className="contents min-[1025px]:flex min-[1025px]:flex-1 min-[1025px]:items-center min-[1025px]:justify-center min-[1025px]:px-6 min-[1025px]:py-12">
        <div className="flex min-h-[calc(100dvh-14rem)] flex-col bg-[var(--bg-main)] px-4 pb-10 pt-7 pb-safe-lg sm:px-6 sm:pt-10 lg:max-[1024px]:min-h-dvh lg:max-[1024px]:px-10 lg:max-[1024px]:py-8 min-[1025px]:block min-[1025px]:min-h-0 min-[1025px]:w-full min-[1025px]:max-w-[440px] min-[1025px]:rounded-[16px] min-[1025px]:border min-[1025px]:border-[var(--border-subtle-kab)] min-[1025px]:bg-[var(--surface-card)] min-[1025px]:p-8 min-[1025px]:!pb-8 min-[1025px]:shadow-[var(--kab-shadow-card)]">
          <div className="flex flex-1 flex-col">
            <div className="hidden items-center justify-end gap-2.5 lg:max-[1024px]:flex">
              <ThemeToggle variant="surface" className="h-10 w-10" />
              <Link
                to="/"
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </div>

            <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center lg:max-[1024px]:py-8 min-[1025px]:max-w-none min-[1025px]:flex-none min-[1025px]:py-0">
              <div className="animate-fade-up">{children}</div>
            </main>

            <footer className="mx-auto mt-8 w-full max-w-[420px] text-center lg:max-[1024px]:mt-4 min-[1025px]:mt-6 min-[1025px]:max-w-none">
              <p className="text-xs text-[var(--text-muted)] min-[1025px]:text-[var(--kab-text-muted)]">
                Frontend demonstration only · No account data is stored or sent.
              </p>
            </footer>
          </div>
        </div>
      </div>

      {/* Desktop (>= 1025px) Kabinetim Footer */}
      <DesktopFooter />
    </div>
  );
}
