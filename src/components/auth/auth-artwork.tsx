import { useState } from 'react';
import { cn } from '../../lib/utils';

const AUTH_ARTWORK_SRC = '/src/assets/images/auth_connectivity_art_1797667265345.jpg';

interface AuthArtworkProps {
  className?: string;
}

export function AuthArtwork({ className }: AuthArtworkProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[#09080C]',
        className
      )}
    >
      {!failed ? (
        <img
          src={AUTH_ARTWORK_SRC}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(circle at 28% 58%, rgba(128, 57, 232, 0.34), transparent 52%), radial-gradient(circle at 75% 32%, rgba(82, 101, 232, 0.28), transparent 48%), #09080C',
          }}
        />
      )}

      {/* Controlled contrast scrims so foreground typography stays crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09080C]/70 via-transparent to-[#09080C]/92"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09080C]/40 via-transparent to-transparent"
      />
    </div>
  );
}
