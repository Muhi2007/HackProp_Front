import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AuthInput } from '../components/auth/auth-input';
import { AuthLayout } from '../components/auth/auth-layout';
import { AuthSubmitButton } from '../components/auth/auth-submit-button';
import { AuthSuccessState } from '../components/auth/auth-success-state';
import { PasswordInput } from '../components/auth/password-input';
import { ForgotPasswordDialog } from '../components/auth/terms-dialog';
import {
  validateLoginForm,
  type LoginFormErrors,
  type LoginFormValues,
} from '../lib/auth-validation';

const INITIAL_VALUES: LoginFormValues = {
  identifier: '',
  password: '',
  rememberMe: false,
};

export function LoginPage() {
  const [values, setValues] = useState<LoginFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const updateField = <K extends keyof LoginFormValues>(key: K, next: LoginFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: next }));
    if (key === 'identifier' || key === 'password') {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const validationErrors = validateLoginForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    timerRef.current = window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 650);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <AuthLayout>
      {submitted ? (
        <AuthSuccessState
          title="Demo sign-in completed."
          description="Demo sign-in completed. Authentication is not connected yet."
          actionLabel="Continue to Home"
          actionTo="/"
          onReset={handleReset}
          resetLabel="Try again"
        />
      ) : (
        <div>
          <div className="mb-7">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-[1.875rem]">
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Sign in to manage your Azercell account.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <AuthInput
              label="Phone number or email"
              type="text"
              name="identifier"
              autoComplete="username"
              placeholder="050 000 00 00 or email@example.com"
              value={values.identifier}
              onChange={(event) => updateField('identifier', event.target.value)}
              error={errors.identifier}
            />

            <PasswordInput
              label="Password"
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={values.password}
              onChange={(event) => updateField('password', event.target.value)}
              error={errors.password}
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-2.5 text-sm text-[var(--text-secondary)] select-none">
                <input
                  type="checkbox"
                  checked={values.rememberMe}
                  onChange={(event) => updateField('rememberMe', event.target.checked)}
                  className="h-4 w-4 shrink-0 appearance-none rounded-[5px] border border-white/25 bg-[#14111C] transition-colors checked:border-[#8039E8] checked:bg-[#8039E8] checked:bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2016%2016%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3.5%208.5L6.5%2011.5L12.5%204.5%22%2F%3E%3C%2Fsvg%3E')] checked:bg-center checked:bg-no-repeat"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="inline-flex min-h-[36px] items-center text-sm font-medium text-[#C4B5FD] transition-colors hover:text-white"
              >
                Forgot password?
              </button>
            </div>

            <div className="pt-2">
              <AuthSubmitButton
                loading={submitting}
                label="Sign In"
                loadingLabel="Signing in..."
              />
            </div>
          </form>

          <p className="mt-7 text-center text-sm text-[var(--text-secondary)]">
            Don&apos;t have an account?{' '}
            <Link
              to="/signup"
              className="font-semibold text-[#C4B5FD] transition-colors hover:text-white"
            >
              Create one
            </Link>
          </p>
        </div>
      )}

      <ForgotPasswordDialog open={forgotOpen} onClose={() => setForgotOpen(false)} />
    </AuthLayout>
  );
}
