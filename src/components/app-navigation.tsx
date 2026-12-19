import { useState, type FocusEvent, type ReactNode } from 'react';
import {
  Bot,
  ChevronLeft,
  ChevronRight,
  FileText,
  Gift,
  Home,
  LayoutGrid,
  MoreHorizontal,
  Plus,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { DEMO_ACCOUNT } from '../lib/mock-data';
import { cn } from '../lib/utils';
import { AzercellLogo } from './azercell-logo';
import { BottomNavigation } from './bottom-navigation';

const SIDEBAR_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/products', label: 'Products', icon: LayoutGrid, end: false },
  { to: '/payments', label: 'Payments', icon: Plus, end: false },
  { to: '/benefits', label: 'Benefits', icon: Gift, end: false },
  { to: '/more', label: 'More', icon: MoreHorizontal, end: false },
];

interface AppNavigationProps {
  children: ReactNode;
}

export function AppNavigation({ children }: AppNavigationProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinnedExpanded, setPinnedExpanded] = useState(false);

  const isExpanded = pinnedExpanded || hovered || focused;

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocused(false);
    }
  };

  return (
    <>
      <div className="min-h-dvh bg-[var(--bg-main)] text-[var(--text-primary)] min-[1025px]:flex">
        <div className="flex min-h-dvh flex-1 flex-col min-[1025px]:pl-[72px]">
          <main className="mx-auto w-full max-w-6xl flex-1 pb-[calc(5.75rem+env(safe-area-inset-bottom))] min-[1025px]:px-8 min-[1025px]:py-7 min-[1025px]:pb-12">
            {children}
          </main>
        </div>
      </div>

      {/* Desktop Animated Expandable Left-Side Icon Rail (viewport-fixed, >1024px) */}
      <aside
        aria-label="Desktop navigation rail"
        data-expanded={isExpanded ? 'true' : 'false'}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={handleBlur}
        className={cn(
          'az-rail-transition hidden min-[1025px]:fixed min-[1025px]:top-0 min-[1025px]:bottom-0 min-[1025px]:left-0 min-[1025px]:right-auto min-[1025px]:z-40 min-[1025px]:flex min-[1025px]:flex-col min-[1025px]:overflow-hidden min-[1025px]:border-r min-[1025px]:border-[var(--border-card)] min-[1025px]:py-5',
          isExpanded
            ? 'min-[1025px]:w-[244px] min-[1025px]:bg-[var(--bg-sidebar-expanded)] min-[1025px]:backdrop-blur-md min-[1025px]:shadow-[var(--shadow-rail-expanded)]'
            : 'min-[1025px]:w-[72px] min-[1025px]:bg-[var(--bg-sidebar)]'
        )}
      >
        {/* Top Official Logo + Toggle Button */}
        <div className="flex items-center justify-between gap-2 px-4">
          <NavLink
            to="/"
            aria-label="Azercell Home"
            title="Azercell"
            className="flex min-w-0 items-center gap-3 rounded-xl py-1 transition-opacity hover:opacity-90"
          >
            <AzercellLogo size="md" />
            <span
              className={cn(
                'az-rail-label whitespace-nowrap text-lg font-extrabold tracking-tight text-[var(--text-primary)]',
                isExpanded
                  ? 'translate-x-0 opacity-100'
                  : 'pointer-events-none -translate-x-1.5 opacity-0'
              )}
            >
              Azercell
            </span>
          </NavLink>
        </div>

        <nav
          aria-label="Primary desktop navigation"
          className="mt-7 flex flex-1 flex-col gap-1.5 px-3"
        >
          {SIDEBAR_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              aria-label={label}
              title={!isExpanded ? label : undefined}
              className={({ isActive }) =>
                cn(
                  'group flex min-h-[46px] items-center rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors overflow-hidden',
                  isActive
                    ? 'border-[var(--border-strong)] bg-[var(--bg-glass-purple)] text-[var(--accent-text-strong)]'
                    : 'border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]'
                )
              }
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span
                className={cn(
                  'az-rail-label ml-3.5 whitespace-nowrap',
                  isExpanded
                    ? 'translate-x-0 opacity-100'
                    : 'pointer-events-none translate-x-2 opacity-0'
                )}
              >
                {label}
              </span>
            </NavLink>
          ))}

          <div className="my-3.5 h-px bg-[var(--border-card)]" />

          <a
            href="/tariff"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Gencol8 tariff details (opens in new tab)"
            title={!isExpanded ? 'Gencol8 details' : undefined}
            className="flex min-h-[46px] items-center rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] overflow-hidden"
          >
            <FileText className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span
              className={cn(
                'az-rail-label ml-3.5 flex-1 whitespace-nowrap truncate',
                isExpanded
                  ? 'translate-x-0 opacity-100'
                  : 'pointer-events-none translate-x-2 opacity-0'
              )}
            >
              Gencol8 details
            </span>
          </a>

          <a
            href="/assistant"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="AI Assistant (opens in new tab)"
            title={!isExpanded ? 'AI Assistant' : undefined}
            className="az-ai-glow mt-1 flex min-h-[46px] items-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-glass-purple)] px-3 py-2.5 text-sm font-semibold text-[var(--accent-text-strong)] hover:bg-[var(--bg-glass-purple-hover)] overflow-hidden"
          >
            <Bot className="h-5 w-5 shrink-0 text-[var(--accent-icon)]" aria-hidden="true" />
            <span
              className={cn(
                'az-rail-label ml-3.5 whitespace-nowrap',
                isExpanded
                  ? 'translate-x-0 opacity-100'
                  : 'pointer-events-none translate-x-2 opacity-0'
              )}
            >
              AI Assistant
            </span>
          </a>
        </nav>

        {/* Bottom Controls: Account preview (when expanded) + Explicit Expand/Collapse Toggle */}
        <div className="mt-auto space-y-2.5 px-3 pt-4">
          <div
            className={cn(
              'az-rail-label overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] px-3.5 py-3',
              isExpanded
                ? 'max-h-24 translate-x-0 opacity-100'
                : 'pointer-events-none max-h-0 border-transparent py-0 opacity-0'
            )}
            aria-hidden={!isExpanded}
          >
            <p className="whitespace-nowrap text-xs font-medium text-[var(--text-muted)]">
              {DEMO_ACCOUNT.accountType} line
            </p>
            <p className="mt-0.5 whitespace-nowrap text-sm font-semibold text-[var(--text-primary)] tabular-nums">
              {DEMO_ACCOUNT.maskedPhoneNumber}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPinnedExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-label={pinnedExpanded ? 'Collapse navigation sidebar' : 'Expand navigation sidebar'}
            title={pinnedExpanded ? 'Collapse navigation' : 'Expand navigation'}
            className="flex min-h-[44px] w-full items-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-control)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-control-hover)] hover:text-[var(--text-primary)] overflow-hidden"
          >
            {pinnedExpanded ? (
              <ChevronLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <span
              className={cn(
                'az-rail-label ml-3.5 whitespace-nowrap',
                isExpanded
                  ? 'translate-x-0 opacity-100'
                  : 'pointer-events-none translate-x-2 opacity-0'
              )}
            >
              {pinnedExpanded ? 'Collapse rail' : 'Keep expanded'}
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile & Tablet Fixed Bottom Navigation (<=1024px) */}
      <BottomNavigation />
    </>
  );
}
