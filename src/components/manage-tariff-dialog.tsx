import { useState } from 'react';
import { ChevronRight, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CURRENT_TARIFF } from '../lib/mock-data';
import type { TariffManagementOption } from '../lib/types';
import { ModalDialog } from './modal-dialog';

interface ManageTariffDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ManageTariffDialog({ open, onClose }: ManageTariffDialogProps) {
  const [selectedOption, setSelectedOption] = useState<TariffManagementOption | null>(null);

  const handleClose = () => {
    setSelectedOption(null);
    onClose();
  };

  return (
    <ModalDialog
      open={open}
      onClose={handleClose}
      title={`Manage ${CURRENT_TARIFF.name}`}
      description="Demonstration tariff controls. No real subscription or billing changes occur."
      variant="sheet"
    >
      <div className="space-y-2.5">
        {CURRENT_TARIFF.managementOptions.map((option) => {
          if (option.id === 'switch') {
            return (
              <Link
                key={option.id}
                to="/products"
                onClick={handleClose}
                className="flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] p-4 text-left transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-muted-hover)]"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{option.title}</p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {option.description}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--accent-text)]">
                  <span>{option.actionLabel}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            );
          }

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelectedOption(option)}
              className="flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-muted)] p-4 text-left transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-muted-hover)]"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)]">{option.title}</p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {option.description}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--accent-text)]">
                <span>{option.actionLabel}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>

      {selectedOption && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-glass-purple)] p-3.5 text-xs leading-relaxed text-[var(--accent-text-strong)]"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[var(--text-primary)]">{selectedOption.title}</p>
            <p className="mt-0.5">{selectedOption.demoNote}</p>
          </div>
        </div>
      )}

      <div className="mt-5">
        <button
          type="button"
          onClick={handleClose}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--bg-control-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-control-hover)]"
        >
          Done
        </button>
      </div>
    </ModalDialog>
  );
}
