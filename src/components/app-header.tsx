import { useState } from 'react';
import { Bell, Bot, LogIn, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DEMO_ACCOUNT, DEMO_NOTIFICATIONS } from '../lib/mock-data';
import { ModalDialog } from './modal-dialog';
import { ThemeArtwork } from './theme-artwork';
import { ThemeToggle } from './theme-toggle';

interface AppHeaderProps {
  showAssistantAvatar?: boolean;
  pageSubtitle?: string;
}

export function AppHeader({ showAssistantAvatar = false, pageSubtitle }: AppHeaderProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <>
      <header className="az-header-gradient relative overflow-hidden rounded-b-[1.75rem] border-b border-[var(--header-border)] px-4 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5 lg:rounded-[1.5rem] lg:border lg:px-7 lg:py-7 min-[1025px]:hidden">
        {/* Flowing technological background image layer with graceful CSS fallback */}
        <ThemeArtwork
          artworkKey="accountHeader"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-right opacity-85 sm:object-center"
        />

        {/* Controlled readability scrim keeping account info crisp in both dark and light modes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: 'var(--header-scrim-1)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: 'var(--header-scrim-2)' }}
        />

        <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setProfileOpen(true)}
              aria-label="Open account details"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--header-btn-border)] bg-[var(--header-btn-bg)] text-[var(--header-text)] transition-colors hover:bg-[var(--header-btn-hover)] backdrop-blur-xs sm:h-11 sm:w-11"
            >
              <User className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-[var(--header-text-muted)]">
                {DEMO_ACCOUNT.accountType} account
                {pageSubtitle ? ` · ${pageSubtitle}` : ''}
              </p>
              <p className="truncate text-[16px] font-bold tracking-tight text-[var(--header-text)] tabular-nums sm:text-lg">
                {DEMO_ACCOUNT.maskedPhoneNumber}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 sm:shrink-0 sm:justify-end sm:gap-2">
            <Link
              to="/login"
              aria-label="Sign in"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--header-btn-border)] bg-[var(--header-btn-bg)] px-3.5 text-xs font-semibold text-[var(--header-text)] transition-colors hover:bg-[var(--header-btn-hover)] backdrop-blur-xs sm:h-11 sm:px-3.5"
            >
              <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Sign in</span>
            </Link>

            <div className="flex shrink-0 items-center gap-2">
              <ThemeToggle variant="header" className="h-10 w-10 sm:h-11 sm:w-11" />

              <button
                type="button"
                onClick={() => setNotificationsOpen(true)}
                aria-label={`Notifications (${DEMO_NOTIFICATIONS.length})`}
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--header-btn-border)] bg-[var(--header-btn-bg)] text-[var(--header-text)] transition-colors hover:bg-[var(--header-btn-hover)] backdrop-blur-xs sm:h-11 sm:w-11"
              >
                <Bell className="h-5 w-5" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--header-notif-dot)] sm:right-2.5 sm:top-2.5"
                />
              </button>

              {showAssistantAvatar && (
                <a
                  href="/assistant"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Azercell AI assistant in a new tab"
                  title="Open AI Assistant (new tab)"
                  className="az-ai-glow flex h-10 w-10 items-center justify-center rounded-full border border-[var(--header-btn-border)] bg-[var(--header-avatar-bg)] text-[var(--header-avatar-text)] active:scale-95 sm:h-11 sm:w-11"
                >
                  <Bot className="h-5 w-5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      <ModalDialog
        open={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        title="Notifications"
        description="Recent account reminders for this demonstration profile."
      >
        <div className="space-y-3">
          {DEMO_NOTIFICATIONS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">{item.title}</h3>
                <span className="shrink-0 text-xs text-[var(--text-muted)]">{item.time}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </ModalDialog>

      <ModalDialog
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        title="Account overview"
        description="Demonstration subscriber details (no authentication connected)."
      >
        <dl className="divide-y divide-[var(--border-card)] rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-muted)]">
          <div className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm">
            <dt className="text-[var(--text-secondary)]">Account type</dt>
            <dd className="font-semibold text-[var(--text-primary)]">{DEMO_ACCOUNT.accountType}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm">
            <dt className="text-[var(--text-secondary)]">Phone number</dt>
            <dd className="font-semibold text-[var(--text-primary)] tabular-nums">
              {DEMO_ACCOUNT.maskedPhoneNumber}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm">
            <dt className="text-[var(--text-secondary)]">Main balance</dt>
            <dd className="font-semibold text-[var(--text-primary)] tabular-nums">
              {DEMO_ACCOUNT.mainBalance.toFixed(2)} {DEMO_ACCOUNT.currencySymbol}
            </dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Link
            to="/login"
            onClick={() => setProfileOpen(false)}
            className="az-primary-gradient inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            onClick={() => setProfileOpen(false)}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-control)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-control-hover)]"
          >
            Create account
          </Link>
        </div>
      </ModalDialog>
    </>
  );
}
