import { useEffect, useRef } from 'react';
import { ChevronRight, CreditCard, Wallet, X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PaymentsDrawerProps {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onOpenTopUp: () => void;
  onOpenSimKredit: () => void;
}

import type { RefObject } from 'react';

/**
 * Right-side Payments drawer (420px wide, blurred dark backdrop, 200ms slide-in).
 * Built strictly from existing Payments destinations and Quick Actions handlers.
 */
export function PaymentsDrawer({
  open,
  onClose,
  triggerRef,
  onOpenTopUp,
  onOpenSimKredit,
}: PaymentsDrawerProps) {
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        triggerRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose, triggerRef]);

  if (!open) return null;

  const handleClose = () => {
    onClose();
    triggerRef.current?.focus();
  };

  return (
    <div className="fixed inset-0 z-50 hidden min-[1025px]:block">
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={handleClose}
        className="kab-backdrop-enter absolute inset-0 bg-black/55 backdrop-blur-[8px]"
      />

      {/* Drawer panel */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="kab-payments-drawer-title"
        className="kab-drawer-enter absolute right-0 top-0 flex h-full w-[420px] flex-col bg-[var(--surface-card)] text-[var(--kab-text-primary)] shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
      >
        {/* Header */}
        <div className="relative flex h-16 shrink-0 items-center justify-center border-b border-[var(--border-subtle-kab)] px-6">
          <h2 id="kab-payments-drawer-title" className="text-[15px] font-medium">
            Payments
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="Close payments drawer"
            className="absolute right-4 flex h-9 w-9 items-center justify-center rounded-full text-[var(--kab-text-secondary)] hover:bg-[var(--surface-card-hover)] hover:text-[var(--kab-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
          >
            <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        {/* Action rows */}
        <nav aria-label="Payment actions" className="flex-1 overflow-y-auto px-4 py-3">
          <Link
            to="/payments"
            onClick={onClose}
            className="kab-list-row flex h-14 items-center justify-between gap-3 rounded-xl border-b border-[var(--border-subtle-kab)] px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
          >
            <span className="flex items-center gap-3.5">
              <CreditCard className="h-[22px] w-[22px] text-[var(--brand-purple-2)]" strokeWidth={1.7} aria-hidden="true" />
              <span className="text-[15px] font-medium text-[var(--kab-text-primary)]">
                All payments
              </span>
            </span>
            <ChevronRight className="h-4 w-4 text-[var(--kab-text-muted)]" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenTopUp();
            }}
            className="kab-list-row flex h-14 w-full items-center justify-between gap-3 rounded-xl border-b border-[var(--border-subtle-kab)] px-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
          >
            <span className="flex items-center gap-3.5">
              <CreditCard className="h-[22px] w-[22px] text-[var(--brand-purple-2)]" strokeWidth={1.7} aria-hidden="true" />
              <span className="text-[15px] font-medium text-[var(--kab-text-primary)]">
                Top up balance
              </span>
            </span>
            <ChevronRight className="h-4 w-4 text-[var(--kab-text-muted)]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSimKredit();
            }}
            className="kab-list-row flex h-14 w-full items-center justify-between gap-3 rounded-xl border-b border-[var(--border-subtle-kab)] px-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--kab-focus-ring)]"
          >
            <span className="flex items-center gap-3.5">
              <Wallet className="h-[22px] w-[22px] text-[var(--brand-purple-2)]" strokeWidth={1.7} aria-hidden="true" />
              <span className="text-[15px] font-medium text-[var(--kab-text-primary)]">
                SimKredit
              </span>
            </span>
            <ChevronRight className="h-4 w-4 text-[var(--kab-text-muted)]" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </div>
  );
}
