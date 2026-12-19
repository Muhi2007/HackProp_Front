import { useEffect, useState } from 'react';
import { getArtworkSrc, type ArtworkKey } from '../lib/theme';
import { useTheme } from './theme-provider';

interface ThemeArtworkProps {
  artworkKey: ArtworkKey;
  className?: string;
  onErrorFallback?: () => void;
}

export function ThemeArtwork({ artworkKey, className, onErrorFallback }: ThemeArtworkProps) {
  const { theme } = useTheme();
  const src = getArtworkSrc(artworkKey, theme);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    setFailedSrc(null);
  }, [src]);

  if (failedSrc === src) {
    return null;
  }

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      onError={() => {
        setFailedSrc(src);
        onErrorFallback?.();
      }}
      className={className}
    />
  );
}
