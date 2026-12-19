import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

interface AuthSubmitButtonProps {
  loading: boolean;
  label: string;
  loadingLabel: string;
  className?: string;
}

export function AuthSubmitButton({
  loading,
  label,
  loadingLabel,
  className,
}: AuthSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={cn(
        'az-primary-gradient inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(128,57,232,0.28)] transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 min-[1025px]:rounded-full',
        className
      )}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          <span>{loadingLabel}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
    </button>
  );
}
