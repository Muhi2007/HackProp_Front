import { ModalDialog } from '../modal-dialog';

interface ForgotPasswordDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ForgotPasswordDialog({ open, onClose }: ForgotPasswordDialogProps) {
  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Password recovery"
      variant="dialog"
    >
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        Password recovery will become available when authentication is connected.
      </p>
      <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
        No email or SMS has been sent in this frontend demonstration.
      </p>
      <div className="mt-5">
        <button
          type="button"
          onClick={onClose}
          className="az-primary-gradient inline-flex h-11 w-full items-center justify-center rounded-xl px-4 text-sm font-semibold text-white"
        >
          Got it
        </button>
      </div>
    </ModalDialog>
  );
}

export type LegalDocKind = 'terms' | 'privacy' | null;

interface TermsDialogProps {
  kind: LegalDocKind;
  onClose: () => void;
}

export function TermsDialog({ kind, onClose }: TermsDialogProps) {
  const isTerms = kind === 'terms';

  return (
    <ModalDialog
      open={Boolean(kind)}
      onClose={onClose}
      title={isTerms ? 'Terms of Service' : 'Privacy Policy'}
      description="Informational preview for this frontend prototype."
      variant="dialog"
    >
      {isTerms ? (
        <div className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <p>
            This application is a frontend interface demonstration. Submitting registration or
            sign-in forms does not establish a real telecommunications contract or create a user
            account.
          </p>
          <p>
            When live services are connected in the future, official Azercell subscriber terms and
            conditions will apply before account activation.
          </p>
        </div>
      ) : (
        <div className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <p>
            Information entered into these demonstration forms stays strictly inside your current
            browser component state. Nothing is transmitted to any backend server, database, or
            third-party service.
          </p>
          <p>
            Refreshing or leaving the page clears all form entries automatically.
          </p>
        </div>
      )}

      <div className="mt-5">
        <button
          type="button"
          onClick={onClose}
          className="az-primary-gradient inline-flex h-11 w-full items-center justify-center rounded-xl px-4 text-sm font-semibold text-white"
        >
          Close
        </button>
      </div>
    </ModalDialog>
  );
}
