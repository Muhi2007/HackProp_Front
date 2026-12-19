import { useState } from 'react';
import { cn } from '../../lib/utils';
import { ThemeArtwork } from '../theme-artwork';

interface AuthArtworkProps {
  className?: string;
}

export function AuthArtwork({ className }: AuthArtworkProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[var(--auth-art-bg)]',
        className
      )}
    >
      {!failed ? (
        <ThemeArtwork
          artworkKey="authConnectivity"
          onErrorFallback={() => setFailed(true)}
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(circle at 28% 58%, var(--accent-soft), transparent 52%), radial-gradient(circle at 75% 32%, var(--accent-soft-alt), transparent 48%), var(--auth-art-bg)',
          }}
        />
      )}

      {/* Controlled contrast scrims so foreground typography stays crisp in both themes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--auth-scrim-v)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--auth-scrim-h)' }}
      />
    </div>
  );
}
