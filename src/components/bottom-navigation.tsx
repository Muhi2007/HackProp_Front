import { NavLink } from 'react-router-dom';
import { Gift, Home, LayoutGrid, MoreHorizontal, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/products', label: 'Products', icon: LayoutGrid, end: false },
  { to: '/payments', label: 'Payments', icon: Plus, end: false, isPrimary: true },
  { to: '/benefits', label: 'Benefits', icon: Gift, end: false },
  { to: '/more', label: 'More', icon: MoreHorizontal, end: false },
];

export function BottomNavigation() {
  return (
    <nav
      aria-label="Primary mobile and tablet navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-bottom-nav)] backdrop-blur-md pb-safe min-[1025px]:hidden"
    >
      <div className="mx-auto grid max-w-2xl grid-cols-5 items-end px-2 pt-1.5">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end, isPrimary }) => {
          if (isPrimary) {
            return (
              <NavLink
                key={to}
                to={to}
                end={end}
                aria-label="Payments"
                className="group flex min-h-[56px] flex-col items-center justify-end pb-1"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={cn(
                        'az-primary-gradient -mt-6 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--bg-main)] text-white shadow-[var(--shadow-accent)] transition-transform group-active:scale-95',
                        isActive && 'ring-2 ring-[var(--nav-primary-ring)] ring-offset-2 ring-offset-[var(--ring-offset)]'
                      )}
                    >
                      <Icon className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        'mt-1 text-[11px] font-medium leading-tight whitespace-nowrap',
                        isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                      )}
                    >
                      {label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          }

          return (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[11px] font-medium leading-tight transition-colors',
                  isActive
                    ? 'text-[var(--nav-active-text)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={cn('h-5 w-5', isActive ? 'text-[var(--nav-active-icon)]' : '')}
                    strokeWidth={isActive ? 2.3 : 1.9}
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap">{label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
