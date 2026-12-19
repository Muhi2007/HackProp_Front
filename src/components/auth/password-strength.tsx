import { evaluatePasswordStrength } from '../../lib/auth-validation';
import { cn } from '../../lib/utils';

interface PasswordStrengthProps {
  password: string;
}

const SEGMENT_COLORS: Record<number, string> = {
  1: 'bg-[var(--status-error-bg)]',
  2: 'bg-[var(--status-warning-bg)]',
  3: 'bg-[var(--accent-primary)]',
  4: 'bg-[var(--status-success-bg)]',
};

const LABEL_COLORS: Record<number, string> = {
  0: 'text-[var(--text-muted)]',
  1: 'text-[var(--status-error-text)]',
  2: 'text-[var(--status-warning-text)]',
  3: 'text-[var(--accent-text)]',
  4: 'text-[var(--status-success-text)]',
};

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const { score, label, criteria } = evaluatePasswordStrength(password);

  if (!password) return null;

  const requirements = [
    { key: 'len', met: criteria.minLength, text: '8+ characters' },
    { key: 'case', met: criteria.hasMixedCase, text: 'Upper & lower case' },
    { key: 'num', met: criteria.hasNumber, text: 'Number' },
    { key: 'sym', met: criteria.hasSpecial, text: 'Symbol' },
  ];

  return (
    <div className="space-y-2 pt-0.5" aria-live="polite">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="text-[var(--text-muted)]">Password strength</span>
        <span className={cn('font-semibold', LABEL_COLORS[score])}>{label}</span>
      </div>

      <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((index) => (
          <span
            key={index}
            className={cn(
              'h-1.5 rounded-full transition-colors',
              index <= score ? SEGMENT_COLORS[score] : 'bg-[var(--bg-progress-track)]'
            )}
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
        {requirements.map((item) => (
          <span
            key={item.key}
            className={item.met ? 'text-[var(--text-secondary)]' : 'text-[var(--text-muted)]/75'}
          >
            {item.met ? '✓ ' : '· '}
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}
