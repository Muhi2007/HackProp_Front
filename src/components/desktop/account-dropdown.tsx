import { useEffect, useRef, type KeyboardEvent, type RefObject } from 'react';
import {
  Check,
  HelpCircle,
  LogIn,
  LogOut,
  MoreHorizontal,
  Plus,
  Settings,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { DEMO_ACCOUNT } from '../../lib/mock-data';
import { FlagIcon } from './kabinetim-flags';

interface AccountDropdownProps {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  signedIn: boolean;
  onToggleDemoAuth: () => void;
  onDemoInfo: (title: string, message: string) => void;
}

/**
 * Kabinetim-style desktop account dropdown panel (~350px wide, anchored under user button).
 * Supports outside click, Escape, arrow-key navigation, and restores focus to trigger.
 */
export function AccountDropdown({
  open,
  onClose,
  triggerRef,
  signedIn,
  onToggleDemoAuth,
  onDemoInfo,
}: AccountDropdownProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const firstItem = panelRef.current?.querySelector<HTMLElement>('[role="menuitem"]');
    firstItem?.focus();

    const handleMouseDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        onClose();
      }
    };

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, onClose, triggerRef]);

  if (!open) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const items = Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([disabled])') ?? []
    );
    if (items.length === 0) return;

    event.preventDefault();
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);
    let nextIndex = 0;
    if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % items.length;
    if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + items.length) % items.length;
    if (event.key === 'End') nextIndex = items.length - 1;
    items[nextIndex]?.focus();
  };

  return (
    <div
      ref={panelRef}
      role="menu"
      aria-label="Account menu"
      onKeyDown={handleKeyDown}
      className="kab-dropdown-enter kab-card absolute right-0 top-[calc(100%+12px)] z-50 w-[350px] p-4"
      style={{ boxShadow: 'var(--kab-dropdown-shadow)' }}
    >
      {/* 1. Active account chip */}
      <div className="flex items-center gap-3 rounded-[12px] border border-[var(--brand-purple)] bg-transparent p-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--kab-pill-muted-bg)] text-sm font-bold text-[var(--kab-text-primary)]">
          {DEMO_ACCOUNT.initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-bold uppercase tracking-wide text-[var(--kab-text-primary)]">
            {DEMO_ACCOUNT.displayName ?? `${DEMO_ACCOUNT.accountType} account`}
          </p>
          <p className="truncate text-[13px] text-[var(--kab-text-muted)] tabular-nums">
            {DEMO_ACCOUNT.maskedPhoneNumber}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--brand-purple)] text-white"
        >
          <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
        </span>
      </div>

      {/* 2. Add number & 3. Manage numbers */}
      <div className="mt-3 space-y-2.5">
        <button
          type="button"
          role="menuitem"
          onClick={() => {
            onClose();
            onDemoInfo(
              'Add number (Preview)',
              'Additional Azercell numbers can be linked to your cabinet once backend authentication is connected.'
            );
          }}
          className="kab-btn-gradient inline-flex h-12 w-full items-center justify-center gap-2 px-5 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
        >
          <Plus className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          <span>Add number</span>
        </button>

        <button
          type="button"
          role="menuitem"
          onClick={() => {
            onClose();
            onDemoInfo(
              'Manage numbers (Preview)',
              `Currently showing ${DEMO_ACCOUNT.maskedPhoneNumber} (${DEMO_ACCOUNT.accountType}). Multi-number management is demo-only.`
            );
          }}
          className="kab-btn-outline inline-flex h-12 w-full items-center justify-center px-5 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
        >
          Manage numbers
        </button>
      </div>

      <div className="my-3 h-px bg-[var(--border-subtle-kab)]" />

      {/* 4. Secondary menu rows */}
      <div className="space-y-0.5">
        <button
          type="button"
          role="menuitem"
          onClick={() => {
            onClose();
            onDemoInfo(
              'App settings (Preview)',
              'Notification preferences, security PIN controls, and theme persistence are managed here in the full cabinet.'
            );
          }}
          className="kab-list-row flex h-[52px] w-full items-center gap-3.5 rounded-xl px-2.5 text-left text-[15px] font-medium text-[var(--kab-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
        >
          <Settings className="h-[22px] w-[22px] shrink-0 text-[var(--brand-purple-2)]" strokeWidth={1.7} aria-hidden="true" />
          <span>App settings</span>
        </button>

        <Link
          to="/assistant"
          role="menuitem"
          onClick={onClose}
          className="kab-list-row flex h-[52px] w-full items-center gap-3.5 rounded-xl px-2.5 text-[15px] font-medium text-[var(--kab-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
        >
          <HelpCircle className="h-[22px] w-[22px] shrink-0 text-[var(--brand-purple-2)]" strokeWidth={1.7} aria-hidden="true" />
          <span>Help and Support</span>
        </Link>

        <Link
          to="/more"
          role="menuitem"
          onClick={onClose}
          className="kab-list-row flex h-[52px] w-full items-center gap-3.5 rounded-xl px-2.5 text-[15px] font-medium text-[var(--kab-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
        >
          <MoreHorizontal className="h-[22px] w-[22px] shrink-0 text-[var(--brand-purple-2)]" strokeWidth={1.7} aria-hidden="true" />
          <span>More</span>
        </Link>
      </div>

      <div className="my-2.5 h-px bg-[var(--border-subtle-kab)]" />

      {/* 5. Sign out / Sign in */}
      {signedIn ? (
        <button
          type="button"
          role="menuitem"
          onClick={() => {
            onToggleDemoAuth();
            onClose();
            triggerRef.current?.focus();
          }}
          className="kab-list-row flex h-[52px] w-full items-center gap-3.5 rounded-xl px-2.5 text-left text-[15px] font-medium text-[var(--kab-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
        >
          <LogOut className="h-[22px] w-[22px] shrink-0 text-[var(--brand-purple-2)]" strokeWidth={1.7} aria-hidden="true" />
          <span>Sign out</span>
        </button>
      ) : (
        <Link
          to="/login"
          role="menuitem"
          onClick={onClose}
          className="kab-list-row flex h-[52px] w-full items-center gap-3.5 rounded-xl px-2.5 text-[15px] font-medium text-[var(--kab-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
        >
          <LogIn className="h-[22px] w-[22px] shrink-0 text-[var(--brand-purple-2)]" strokeWidth={1.7} aria-hidden="true" />
          <span>Sign in</span>
        </Link>
      )}

      {/* 6. Footer language flags row */}
      <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle-kab)] pt-3.5">
        <span className="text-[13px] text-[var(--kab-text-secondary)]">App language:</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled
            title="Coming soon"
            aria-label="Azerbaijani language (Coming soon)"
            className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full opacity-45"
          >
            <FlagIcon code="AZ" className="h-7 w-7" />
          </button>
          <button
            type="button"
            aria-pressed="true"
            title="English (Active)"
            aria-label="English language (selected)"
            className="flex h-9 w-9 items-center justify-center rounded-full ring-2 ring-[var(--brand-purple)] ring-offset-2 ring-offset-[var(--surface-card)]"
          >
            <FlagIcon code="EN" className="h-7 w-7" />
          </button>
          <button
            type="button"
            disabled
            title="Coming soon"
            aria-label="Russian language (Coming soon)"
            className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full opacity-45"
          >
            <FlagIcon code="RU" className="h-7 w-7" />
          </button>
        </div>
      </div>
    </div>
  );
}
