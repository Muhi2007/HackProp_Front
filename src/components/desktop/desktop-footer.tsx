import { ChevronDown, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../logo';
import { useTheme } from '../theme-provider';
import { FlagIcon } from './kabinetim-flags';

/**
 * Full-width Kabinetim desktop-only footer (>= 1025px).
 * Uses theme-matched native Logo variant, inline SVG store & social glyphs, and inert demo links where no route exists.
 */
export function DesktopFooter() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <footer className="hidden min-[1025px]:block border-t border-[var(--border-subtle-kab)] bg-[var(--kab-footer-bg)] py-12 text-[var(--kab-text-primary)]">
      <div className="kab-container">
        {/* Row 1: 3 columns */}
        <div className="grid grid-cols-3 gap-10">
          {/* Column 1: Logo + Language pill */}
          <div className="space-y-5">
            <Link
              to="/"
              aria-label="Azercell Home"
              className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
            >
              <Logo variant="full" size="md" surface={isLight ? 'on-light' : 'on-dark'} />
            </Link>

            <div>
              <button
                type="button"
                title="Language switching coming soon"
                aria-label="Language: English (switching coming soon)"
                className="inline-flex h-10 items-center gap-2.5 rounded-full border border-[var(--border-outline)] bg-transparent px-4 text-[14px] font-medium text-[var(--kab-text-primary)] hover:bg-[var(--surface-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
              >
                <FlagIcon code="EN" className="h-5 w-5" />
                <span>English</span>
                <ChevronDown className="h-4 w-4 text-[var(--kab-text-secondary)]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Column 2: Support links */}
          <nav aria-label="Support links" className="flex flex-col items-start gap-3 text-[14px]">
            <Link
              to="/more"
              className="text-[var(--kab-text-secondary)] hover:text-[var(--kab-text-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
            >
              App settings
            </Link>
            <Link
              to="/assistant"
              className="text-[var(--kab-text-secondary)] hover:text-[var(--kab-text-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
            >
              Help and Support
            </Link>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-[var(--kab-text-secondary)] hover:text-[var(--kab-text-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
            >
              Terms of use
            </a>
          </nav>

          {/* Column 3: Company links */}
          <nav aria-label="Company links" className="flex flex-col items-start gap-3 text-[14px]">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-[var(--kab-text-secondary)] hover:text-[var(--kab-text-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
            >
              Azercell sales and service centers
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-[var(--kab-text-secondary)] hover:text-[var(--kab-text-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
            >
              Careers
            </a>
          </nav>
        </div>

        <div className="my-8 h-px bg-[var(--border-subtle-kab)]" />

        {/* Row 2: Call center | Get mobile app | Follow us */}
        <div className="grid grid-cols-3 items-start gap-10">
          <div>
            <p className="mb-3 text-[12px] font-medium text-[var(--kab-text-muted)]">Call center</p>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="inline-flex h-11 items-center gap-2.5 rounded-full bg-[var(--kab-pill-muted-bg)] px-5 text-[15px] font-bold text-[var(--kab-text-primary)] tabular-nums hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
            >
              <Phone className="h-4 w-4 text-[var(--brand-purple-2)]" strokeWidth={2} aria-hidden="true" />
              <span>*1111</span>
            </a>
          </div>

          <div>
            <p className="mb-3 text-[12px] font-medium text-[var(--kab-text-muted)]">
              Get the mobile app
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="kab-btn-gradient inline-flex h-11 items-center gap-2 whitespace-nowrap px-4 text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.12.64-2.81 1.45-.61.71-1.15 1.86-1.01 2.96 1.07.08 2.16-.54 2.82-1.33z" />
                </svg>
                <span>App Store</span>
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="kab-btn-gradient inline-flex h-11 items-center gap-2 whitespace-nowrap px-4 text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35m13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27m3.35-4.31c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31M6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z" />
                </svg>
                <span>Google Play</span>
              </a>
            </div>
          </div>

          <div>
            <p className="mb-3 text-[12px] font-medium text-[var(--kab-text-muted)]">Follow us</p>
            <div className="flex items-center gap-2.5">
              {[
                {
                  label: 'YouTube',
                  path: 'M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.2 5 12 5 12 5s-4.2 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.8.8 2.2.9 1.6.1 6.8.2 6.8.2s4.2 0 7-.1c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5c0-1.6-.2-3.2-.2-3.2zM9.9 14.5v-5.3l5.2 2.7-5.2 2.6z',
                },
                {
                  label: 'X',
                  path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
                },
                {
                  label: 'Instagram',
                  path: 'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-3.2 1.7-4.8 4.9-4.9 1.2-.1 1.6-.1 4.8-.1zm0 3.2A6.6 6.6 0 1 0 18.6 12 6.6 6.6 0 0 0 12 5.4zm0 10.9A4.3 4.3 0 1 1 16.3 12 4.3 4.3 0 0 1 12 16.3zm6.9-11.2a1.5 1.5 0 1 1-1.5-1.5 1.5 1.5 0 0 1 1.5 1.5z',
                },
                {
                  label: 'Facebook',
                  path: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14-2.72 0-4.64 1.66-4.64 4.7V9.5H7v4h3V22h4v-8.5z',
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--kab-pill-muted-bg)] text-[var(--kab-text-primary)] hover:bg-[var(--brand-purple)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
                >
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
