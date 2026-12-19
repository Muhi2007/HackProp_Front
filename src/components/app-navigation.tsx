import type { ReactNode } from 'react';
import { cn } from '../lib/utils';
import { BottomNavigation } from './bottom-navigation';
import { DesktopFloatingAiButton } from './desktop/desktop-floating-ai-button';
import { DesktopFooter } from './desktop/desktop-footer';
import { DesktopHeader } from './desktop/desktop-header';

interface AppNavigationProps {
  children: ReactNode;
  /** Optional legacy props accepted cleanly so pages stay concise during refactor */
  desktopTitle?: string;
  desktopSubtitle?: string;
  /** Full-bleed desktop shell without inner container wrapper (pages own their indigo band + .kab-container) */
  desktopFullHeight?: boolean;
  /** Keeps full-screen mobile routes like /assistant identical without mobile bottom navigation */
  hideMobileBottomNav?: boolean;
}

/**
 * Shared responsive shell:
 * - Mobile & Tablet (< 1025px): fixed BottomNavigation, exact prior markup & padding untouched.
 * - Desktop (>= 1025px): Kabinetim single-column shell with solid indigo header, footer, and floating AI button.
 */
export function AppNavigation({
  children,
  hideMobileBottomNav = false,
}: AppNavigationProps) {
  return (
    <>
      <div className="min-h-dvh bg-[var(--bg-main)] text-[var(--text-primary)] min-[1025px]:flex min-[1025px]:flex-col min-[1025px]:bg-[var(--bg-page)] min-[1025px]:text-[var(--kab-text-primary)]">
        <a href="#main-content" className="kab-skip-link hidden min-[1025px]:block">
          Skip to main content
        </a>

        <DesktopHeader />

        <main
          id="main-content"
          className={cn(
            'min-w-0 w-full flex-1',
            hideMobileBottomNav
              ? 'pb-0'
              : 'pb-[calc(5.75rem+env(safe-area-inset-bottom))] min-[1025px]:pb-0'
          )}
        >
          {children}
        </main>

        <DesktopFooter />
      </div>

      {/* Mobile & Tablet Fixed Bottom Navigation (<= 1024px) */}
      {!hideMobileBottomNav && <BottomNavigation />}

      {/* Desktop Floating AI Assistant Button (>= 1025px, hidden on /assistant) */}
      <DesktopFloatingAiButton />
    </>
  );
}
