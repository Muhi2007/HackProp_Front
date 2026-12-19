import { cn } from '../lib/utils';

const OFFICIAL_LOGO_SRC = '/assets/aistudio/Logo_Azercell_c1ac25f4.jpg';

interface AzercellLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'h-7 w-7 rounded-lg p-0.5',
  md: 'h-9 w-9 rounded-xl p-0.5',
  lg: 'h-10 w-10 rounded-xl p-1',
};

/**
 * Single centralized component rendering the official Azercell logo asset
 * without distorting, cropping, recoloring, or recreating it.
 */
export function AzercellLogo({ className, size = 'md' }: AzercellLogoProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden border border-[var(--logo-border)] bg-black',
        SIZE_CLASSES[size],
        className
      )}
    >
      <img
        src={OFFICIAL_LOGO_SRC}
        alt="Azercell"
        className="h-full w-full object-contain"
        draggable={false}
      />
    </span>
  );
}
