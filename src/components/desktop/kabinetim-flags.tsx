interface FlagIconProps {
  code: 'AZ' | 'EN' | 'RU';
  className?: string;
}

/**
 * Lightweight inline SVG circular flags (no external image requests).
 */
export function FlagIcon({ code, className = 'h-6 w-6' }: FlagIconProps) {
  if (code === 'AZ') {
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <clipPath id="kab-flag-az">
          <circle cx="18" cy="18" r="18" />
        </clipPath>
        <g clipPath="url(#kab-flag-az)">
          <rect x="0" y="0" width="36" height="12" fill="#00B5E2" />
          <rect x="0" y="12" width="36" height="12" fill="#C8102E" />
          <rect x="0" y="24" width="36" height="12" fill="#509E2F" />
          <circle cx="16.5" cy="18" r="4.2" fill="#FFFFFF" />
          <circle cx="17.8" cy="18" r="3.4" fill="#C8102E" />
          <circle cx="20.6" cy="18" r="1.4" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  if (code === 'RU') {
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <clipPath id="kab-flag-ru">
          <circle cx="18" cy="18" r="18" />
        </clipPath>
        <g clipPath="url(#kab-flag-ru)">
          <rect x="0" y="0" width="36" height="12" fill="#FFFFFF" />
          <rect x="0" y="12" width="36" height="12" fill="#0039A6" />
          <rect x="0" y="24" width="36" height="12" fill="#D52B1E" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <clipPath id="kab-flag-en">
        <circle cx="18" cy="18" r="18" />
      </clipPath>
      <g clipPath="url(#kab-flag-en)">
        <rect x="0" y="0" width="36" height="36" fill="#012169" />
        <path d="M0 0 L36 36 M36 0 L0 36" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M0 0 L36 36 M36 0 L0 36" stroke="#C8102E" strokeWidth="3" />
        <path d="M18 0 V36 M0 18 H36" stroke="#FFFFFF" strokeWidth="9" />
        <path d="M18 0 V36 M0 18 H36" stroke="#C8102E" strokeWidth="5" />
      </g>
    </svg>
  );
}
