import { Moon, Sun } from 'lucide-react';
import { getThemeToggleLabel } from '../../lib/theme';
import { cn } from '../../lib/utils';
import { useTheme } from '../theme-provider';

/**
 * Compact desktop-only theme toggle pill designed for the solid #2B1A86 indigo header.
 * Reuses ThemeProvider state and displays Moon + Sun icons with a filled brand-purple active circle.
 */
export function DesktopThemePill({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';
  const label = getThemeToggleLabel(theme);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isLight}
      title={label}
      className={cn(
        'relative inline-flex h-10 w-[74px] shrink-0 items-center rounded-full border border-white/25 bg-white/15 p-1 transition-colors duration-120 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-purple)] shadow-sm',
          isLight ? 'translate-x-[34px]' : 'translate-x-0'
        )}
      />

      <span className="relative z-10 flex w-full items-center justify-between px-1.5">
        <Moon
          className={cn('h-4 w-4', !isLight ? 'text-white' : 'text-white/75')}
          strokeWidth={1.9}
          aria-hidden="true"
        />
        <Sun
          className={cn('h-4 w-4', isLight ? 'text-white' : 'text-white/75')}
          strokeWidth={1.9}
          aria-hidden="true"
        />
      </span>
    </button>
  );
}
