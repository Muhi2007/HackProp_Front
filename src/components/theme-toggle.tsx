import { Moon, Sun } from 'lucide-react';
import { getThemeToggleLabel } from '../lib/theme';
import { cn } from '../lib/utils';
import { useTheme } from './theme-provider';

interface ThemeToggleProps {
  variant?: 'header' | 'surface';
  className?: string;
}

export function ThemeToggle({ variant = 'header', className }: ThemeToggleProps) {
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
        'group relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors active:scale-95',
        variant === 'header'
          ? 'border-[var(--header-btn-border)] bg-[var(--header-btn-bg)] text-[var(--header-text)] backdrop-blur-xs hover:bg-[var(--header-btn-hover)]'
          : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-muted)]',
        className
      )}
    >
      <Sun
        className={cn(
          'absolute h-[1.15rem] w-[1.15rem] transition-all duration-200',
          isLight
            ? 'rotate-0 scale-100 opacity-100'
            : 'rotate-90 scale-50 opacity-0'
        )}
        aria-hidden="true"
      />
      <Moon
        className={cn(
          'absolute h-[1.15rem] w-[1.15rem] transition-all duration-200',
          isLight
            ? '-rotate-90 scale-50 opacity-0'
            : 'rotate-0 scale-100 opacity-100'
        )}
        aria-hidden="true"
      />
    </button>
  );
}
