import { useState } from 'react';
import { Bell, Bot, LogIn, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DEMO_ACCOUNT, DEMO_NOTIFICATIONS } from '../lib/mock-data';
import { ModalDialog } from './modal-dialog';

interface AppHeaderProps {
  showAssistantAvatar?: boolean;
  pageSubtitle?: string;
}

const HEADER_BG_SRC = '/src/assets/images/account_header_background_1797668458935.jpg';

export function AppHeader({ showAssistantAvatar = false, pageSubtitle }: AppHeaderProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <>
      <header className="az-header-gradient relative overflow-hidden rounded-b-[1.75rem] px-4 pb-6 pt-5 sm:px-6 lg:rounded-[1.5rem] lg:px-7 lg:py-7">
        {/* Flowing technological background image layer with graceful CSS fallback */}
        {!bgFailed && (
          <img
            src={HEADER_BG_SRC}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-right opacity-80 sm:object-center"
          />
        )}

        {/* Controlled readability scrim keeping account info crisp across mobile & desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#281259]/85 via-[#431F8A]/48 to-[#242068]/52"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160D2E]/40 via-transparent to-[#2D1460]/30"
        />

        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setProfileOpen(true)}
              aria-label="Open account details"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white transition-colors hover:bg-white/25 backdrop-blur-xs"
            >
              <User className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="text-xs font-medium text-white/90">
                {DEMO_ACCOUNT.accountType} account
                {pageSubtitle ? ` · ${pageSubtitle}` : ''}
              </p>
              <p className="truncate text-base font-bold tracking-tight text-white tabular-nums sm:text-lg">
                {DEMO_ACCOUNT.maskedPhoneNumber}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/login"
              aria-label="Sign in"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/14 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/24 backdrop-blur-xs whitespace-nowrap shrink-0 sm:px-3.5"
            >
              <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Sign in</span>
            </Link>

            <button
              type="button"
              onClick={() => setNotificationsOpen(true)}
              aria-label={`Notifications (${DEMO_NOTIFICATIONS.length})`}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/22 bg-white/14 text-white transition-colors hover:bg-white/24 backdrop-blur-xs"
            >
              <Bell className="h-5 w-5" aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#C4B5FD]"
              />
            </button>

            {showAssistantAvatar && (
              <a
                href="/assistant"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Azercell AI assistant in a new tab"
                title="Open AI Assistant (new tab)"
                className="az-ai-glow flex h-11 w-11 items-center justify-center rounded-full border border-white/55 bg-white text-[#5B2FD6] active:scale-95"
              >
                <Bot className="h-5 w-5" aria-hidden="true" />
              </a>
            )}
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
                <h3 className="text-sm font-semibold text-white">{item.title}</h3>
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
            <dd className="font-semibold text-white">{DEMO_ACCOUNT.accountType}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm">
            <dt className="text-[var(--text-secondary)]">Phone number</dt>
            <dd className="font-semibold text-white tabular-nums">
              {DEMO_ACCOUNT.maskedPhoneNumber}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm">
            <dt className="text-[var(--text-secondary)]">Main balance</dt>
            <dd className="font-semibold text-white tabular-nums">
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
            className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[var(--border-card)] bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            Create account
          </Link>
        </div>
      </ModalDialog>
    </>
  );
}
