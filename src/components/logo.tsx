import { cn } from '../lib/utils';

export const BRAND_LOGO_SRC = '/brand/azercell-mark.png';
export const BRAND_LOGO_WHITE_SRC = '/brand/azercell-mark-white.png';

export interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'mark' | 'full';
  /**
   * 'tile' (default) preserves the exact mobile/tablet white rounded tile.
   * 'on-dark' renders the native white mark + white wordmark (zero CSS filters).
   * 'on-light' renders the native brand purple mark + dark wordmark (zero CSS filters).
   */
  surface?: 'tile' | 'on-dark' | 'on-light';
  wordmarkClassName?: string;
}

const TILE_SIZE_CLASSES = {
  sm: 'h-7 w-7 rounded-lg p-1',
  md: 'h-9 w-9 rounded-xl p-1.5',
  lg: 'h-10 w-10 rounded-xl p-1.5',
};

const BARE_SIZE_CLASSES = {
  sm: 'h-7 w-7',
  md: 'h-8 w-8',
  lg: 'h-9 w-9',
};

const WORDMARK_SIZE_CLASSES = {
  sm: 'text-lg',
  md: 'text-lg',
  lg: 'text-xl',
};

/**
 * Single centralized brand Logo component rendering the new Azercell ribbon mark.
 * Supports native white ('on-dark') and brand-purple ('on-light') variants without
 * CSS inversion filters, while keeping the default 'tile' variant identical for mobile.
 */
export function Logo({
  className,
  size = 'md',
  variant = 'mark',
  surface = 'tile',
  wordmarkClassName,
}: LogoProps) {
  const isBare = surface === 'on-dark' || surface === 'on-light';
  const imgSrc = surface === 'on-dark' ? BRAND_LOGO_WHITE_SRC : BRAND_LOGO_SRC;

  const mark = isBare ? (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center',
        BARE_SIZE_CLASSES[size],
        variant === 'mark' ? className : undefined
      )}
    >
      <img
        src={imgSrc}
        alt={variant === 'full' ? '' : 'Azercell'}
        aria-hidden={variant === 'full' ? true : undefined}
        className="h-full w-full object-contain"
        draggable={false}
      />
    </span>
  ) : (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden border border-[var(--logo-border)] bg-white shadow-[0_1px_4px_rgba(33,26,43,0.08)]',
        TILE_SIZE_CLASSES[size],
        variant === 'mark' ? className : undefined
      )}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt={variant === 'full' ? '' : 'Azercell'}
        aria-hidden={variant === 'full' ? true : undefined}
        className="h-full w-full object-contain"
        draggable={false}
      />
    </span>
  );

  if (variant === 'mark') {
    return mark;
  }

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      {mark}
      <span
        className={cn(
          'whitespace-nowrap font-extrabold tracking-tight',
          surface === 'on-dark'
            ? 'text-white'
            : surface === 'on-light'
              ? 'text-[#1E1830]'
              : 'text-[var(--text-primary)]',
          WORDMARK_SIZE_CLASSES[size],
          wordmarkClassName
        )}
      >
        Azercell
      </span>
    </span>
  );
}
