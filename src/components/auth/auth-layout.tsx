import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AzercellLogo } from '../azercell-logo';
import { ThemeToggle } from '../theme-toggle';
import { AuthArtwork } from './auth-artwork';
import { AuthBrandPanel } from './auth-brand-panel';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-dvh bg-[var(--bg-main)] text-[var(--text-primary)] lg:grid lg:grid-cols-2">
      {/* Desktop Left Visual Section (~50%) */}
      <AuthBrandPanel />

      {/* Mobile & Tablet Header + Compact Artwork Banner */}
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
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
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

      {/* Right Authentication Form Section (~50%) */}
      <div className="flex min-h-[calc(100dvh-14rem)] flex-col bg-[var(--bg-main)] px-4 pb-10 pt-7 pb-safe-lg sm:px-6 sm:pt-10 lg:min-h-dvh lg:px-10 lg:py-8">
        <div className="hidden items-center justify-end gap-2.5 lg:flex">
          <ThemeToggle variant="surface" className="h-10 w-10" />
          <Link
            to="/"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center lg:py-8">
          <div className="animate-fade-up">{children}</div>
        </main>

        <footer className="mx-auto mt-8 w-full max-w-[420px] text-center lg:mt-4">
          <p className="text-xs text-[var(--text-muted)]">
            Frontend demonstration only · No account data is stored or sent.
          </p>
        </footer>
      </div>
    </div>
  );
}
