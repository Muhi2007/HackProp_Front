import { Link } from 'react-router-dom';
import { AzercellLogo } from '../azercell-logo';
import { AuthArtwork } from './auth-artwork';

export function AuthBrandPanel() {
  return (
    <section
      aria-label="Azercell connectivity visual"
      className="relative hidden lg:flex lg:min-h-dvh lg:flex-col lg:justify-between lg:overflow-hidden lg:border-r lg:border-[var(--border-card)] lg:bg-[var(--auth-art-bg)]"
    >
      <AuthArtwork className="absolute inset-0 h-full w-full" />

      {/* Top wordmark inside generous negative space */}
      <div className="relative z-10 flex items-center justify-between px-10 pt-10 xl:px-12 xl:pt-12">
        <Link
          to="/"
          className="inline-flex items-center gap-3 rounded-lg text-[var(--auth-overlay-text)] transition-opacity hover:opacity-90"
        >
          <AzercellLogo size="lg" />
          <span className="text-xl font-extrabold tracking-tight">Azercell</span>
        </Link>
      </div>

      {/* Bottom restrained campaign typography */}
      <div className="relative z-10 px-10 pb-12 xl:px-12 xl:pb-14">
        <div className="max-w-md">
          <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-[var(--auth-overlay-text)] [text-wrap:balance] xl:text-[2.5rem]">
            Stay connected. Stay closer.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--auth-overlay-subtext)]">
            Your digital world, all in one place. Manage your connection with simplicity and
            confidence.
          </p>
        </div>
      </div>
    </section>
  );
}
