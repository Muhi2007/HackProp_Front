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
    <div className="min-h-dvh bg-[var(--bg-main)] text-[var(--text-primary)] lg:flex">
      <div className="flex min-h-dvh flex-1 flex-col lg:pr-[72px]">
        <main className="mx-auto w-full max-w-6xl flex-1 pb-24 lg:px-8 lg:py-7 lg:pb-12">
          {children}
        </main>
      </div>

      {/* Desktop Animated Expandable Right-Side Icon Rail */}
      <aside
        aria-label="Desktop navigation rail"
        data-expanded={isExpanded ? 'true' : 'false'}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={handleBlur}
        className={cn(
          'az-rail-transition hidden lg:fixed lg:inset-y-0 lg:right-0 lg:z-40 lg:flex lg:flex-col lg:overflow-hidden lg:border-l lg:border-[var(--border-card)] lg:py-5',
          isExpanded
            ? 'lg:w-[244px] lg:bg-[#120F1A]/96 lg:backdrop-blur-md lg:shadow-[-18px_0_42px_rgba(0,0,0,0.52)]'
            : 'lg:w-[72px] lg:bg-[var(--bg-sidebar)]'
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
                'az-rail-label whitespace-nowrap text-lg font-extrabold tracking-tight text-white',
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
                    ? 'border-[var(--border-strong)] bg-[var(--bg-glass-purple)] text-white'
                    : 'border-transparent text-[var(--text-secondary)] hover:bg-white/6 hover:text-white'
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
            className="flex min-h-[46px] items-center rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-white/6 hover:text-white overflow-hidden"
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
            className="az-ai-glow mt-1 flex min-h-[46px] items-center rounded-xl border border-[#A78BFA]/45 bg-[var(--accent-primary)]/22 px-3 py-2.5 text-sm font-semibold text-[#EDE9FE] hover:bg-[var(--accent-primary)]/34 overflow-hidden"
          >
            <Bot className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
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
            <p className="mt-0.5 whitespace-nowrap text-sm font-semibold text-white tabular-nums">
              {DEMO_ACCOUNT.maskedPhoneNumber}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPinnedExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-label={pinnedExpanded ? 'Collapse navigation sidebar' : 'Expand navigation sidebar'}
            title={pinnedExpanded ? 'Collapse navigation' : 'Expand navigation'}
            className="flex min-h-[44px] w-full items-center rounded-xl border border-[var(--border-card)] bg-white/[0.03] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-white/[0.08] hover:text-white overflow-hidden"
          >
            {pinnedExpanded ? (
              <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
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

      {/* Mobile Bottom Navigation (Unchanged) */}
      <BottomNavigation />
    </div>
  );
}
