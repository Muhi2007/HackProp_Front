import { useRef, useState } from 'react';
import { Bell, CreditCard, User, Wallet } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { DEMO_ACCOUNT, DEMO_NOTIFICATIONS, QUICK_ACTIONS } from '../../lib/mock-data';
import { getDesktopHeaderTabs } from '../../lib/navigation';
import { cn, formatCurrency } from '../../lib/utils';
import { Logo } from '../logo';
import { ModalDialog } from '../modal-dialog';
import { AccountDropdown } from './account-dropdown';
import { DesktopThemePill } from './desktop-theme-pill';
import { PaymentsDrawer } from './payments-drawer';

interface DesktopHeaderProps {
  variant?: 'app' | 'auth';
}

const DEMO_AUTH_KEY = 'azercell-demo-signed-in';

function readDemoSignedIn(): boolean {
  try {
    const val = localStorage.getItem(DEMO_AUTH_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

/**
 * Kabinetim full-width sticky indigo header band (72px tall, solid #2B1A86, no blur, no bottom border).
 * Renders exclusively at >= 1025px (DESKTOP_BP).
 */
export function DesktopHeader({ variant = 'app' }: DesktopHeaderProps) {
  const { pathname } = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [topUpOpen, setTopUpOpen] = useState(false);
  const [simKreditOpen, setSimKreditOpen] = useState(false);
  const [demoInfo, setDemoInfo] = useState<{ title: string; message: string } | null>(null);
  const [signedIn, setSignedIn] = useState<boolean>(readDemoSignedIn);

  const userBtnRef = useRef<HTMLButtonElement | null>(null);
  const paymentsTabRef = useRef<HTMLButtonElement | null>(null);

  const desktopTabs = getDesktopHeaderTabs();
  const simKreditAction = QUICK_ACTIONS.find((a) => a.id === 'simkredit');

  const handleToggleDemoAuth = () => {
    setSignedIn((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(DEMO_AUTH_KEY, String(next));
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  };

  return (
    <>
      <header className="hidden min-[1025px]:sticky min-[1025px]:top-0 min-[1025px]:z-40 min-[1025px]:block bg-[var(--bg-header)] text-white">
        <div className="flex h-[72px] w-full items-center justify-between px-6">
          {/* Left: White native Azercell logo + 64px gap + 5 pill tabs */}
          <div className="flex min-w-0 items-center">
            <Link
              to="/"
              aria-label="Azercell Home"
              className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Logo variant="full" size="md" surface="on-dark" />
            </Link>

            {variant === 'app' && (
              <nav
                aria-label="Main navigation"
                className="ml-8 min-[1200px]:ml-16 flex items-center gap-1.5"
              >
                {desktopTabs.map((tab) => {
                  const Icon = tab.icon;

                  if (tab.opensDrawer) {
                    const isActive = drawerOpen || pathname === tab.to;
                    return (
                      <button
                        key={tab.id}
                        ref={paymentsTabRef}
                        type="button"
                        aria-expanded={drawerOpen}
                        aria-haspopup="dialog"
                        aria-current={pathname === tab.to ? 'page' : undefined}
                        onClick={() => {
                          setDropdownOpen(false);
                          setDrawerOpen(true);
                        }}
                        className={cn(
                          'kab-tab inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
                          isActive
                            ? 'bg-white font-semibold text-[#2B1A86]'
                            : 'bg-transparent font-medium text-white hover:bg-white/10'
                        )}
                      >
                        <span>{tab.label}</span>
                      </button>
                    );
                  }

                  return (
                    <NavLink
                      key={tab.id}
                      to={tab.to}
                      end={tab.end}
                      className={({ isActive }) =>
                        cn(
                          'kab-tab inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
                          isActive
                            ? 'bg-white font-semibold text-[#2B1A86]'
                            : 'bg-transparent font-medium text-white hover:bg-white/10'
                        )
                      }
                    >
                      {Icon && <Icon className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />}
                      <span>{tab.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            )}
          </div>

          {/* Right: Theme toggle + (app: bell, optional Sign in ghost pill, 44px user button) */}
          <div className="flex shrink-0 items-center gap-3">
            <DesktopThemePill />

            {variant === 'app' && (
              <>
                <button
                  type="button"
                  onClick={() => setNotificationsOpen(true)}
                  aria-label={`Notifications (${DEMO_NOTIFICATIONS.length})`}
                  className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Bell className="h-[19px] w-[19px]" strokeWidth={1.85} aria-hidden="true" />
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#C4B5FD]"
                  />
                </button>

                {!signedIn && (
                  <Link
                    to="/login"
                    className="inline-flex h-10 items-center whitespace-nowrap rounded-full border border-white/35 bg-transparent px-4 text-[14px] font-medium text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Sign in
                  </Link>
                )}

                <div className="relative">
                  <button
                    ref={userBtnRef}
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    aria-label="Open account menu"
                    onClick={() => {
                      setDrawerOpen(false);
                      setDropdownOpen((prev) => !prev);
                    }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/12 text-white hover:bg-white/22 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <User className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                  </button>

                  <AccountDropdown
                    open={dropdownOpen}
                    onClose={() => setDropdownOpen(false)}
                    triggerRef={userBtnRef}
                    signedIn={signedIn}
                    onToggleDemoAuth={handleToggleDemoAuth}
                    onDemoInfo={(title, message) => setDemoInfo({ title, message })}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {variant === 'app' && (
        <>
          <PaymentsDrawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            triggerRef={paymentsTabRef}
            onOpenTopUp={() => setTopUpOpen(true)}
            onOpenSimKredit={() => setSimKreditOpen(true)}
          />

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
            open={topUpOpen}
            onClose={() => setTopUpOpen(false)}
            title="Top up balance"
            description={`Demonstration preview for ${DEMO_ACCOUNT.maskedPhoneNumber}. No real payment is processed.`}
          >
            <div className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">Current balance</p>
                  <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                    {formatCurrency(DEMO_ACCOUNT.mainBalance, DEMO_ACCOUNT.currencySymbol)}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                Online card top-ups, saved bank cards, and vouchers will connect to a secure
                billing API when backend integration is added.
              </p>
            </div>
            <div className="mt-4 flex gap-2.5">
              <Link
                to="/payments"
                onClick={() => setTopUpOpen(false)}
                className="az-primary-gradient inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-white"
              >
                All payments
              </Link>
              <button
                type="button"
                onClick={() => setTopUpOpen(false)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-control)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
              >
                Close
              </button>
            </div>
          </ModalDialog>

          <ModalDialog
            open={simKreditOpen}
            onClose={() => setSimKreditOpen(false)}
            title={simKreditAction?.dialogTitle ?? 'SimKredit (Preview)'}
            description={simKreditAction?.description}
          >
            <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] p-3.5 mb-3">
              <Wallet className="h-5 w-5 text-[var(--accent-icon)]" aria-hidden="true" />
              <span className="text-sm font-medium text-[var(--text-primary)]">
                {DEMO_ACCOUNT.creditHintLabel}
              </span>
            </div>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {(simKreditAction?.dialogDetails ?? []).map((detail) => (
                <li
                  key={detail}
                  className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] px-4 py-3 leading-relaxed"
                >
                  {detail}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setSimKreditOpen(false)}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-control-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
            >
              Close
            </button>
          </ModalDialog>

          <ModalDialog
            open={Boolean(demoInfo)}
            onClose={() => setDemoInfo(null)}
            title={demoInfo?.title ?? ''}
          >
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{demoInfo?.message}</p>
            <button
              type="button"
              onClick={() => setDemoInfo(null)}
              className="az-primary-gradient mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold text-white"
            >
              Got it
            </button>
          </ModalDialog>
        </>
      )}
    </>
  );
}
