import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AuthInput } from '../components/auth/auth-input';
import { AuthLayout } from '../components/auth/auth-layout';
import { AuthSubmitButton } from '../components/auth/auth-submit-button';
import { AuthSuccessState } from '../components/auth/auth-success-state';
import { PasswordInput } from '../components/auth/password-input';
import { PasswordStrength } from '../components/auth/password-strength';
import { TermsDialog, type LegalDocKind } from '../components/auth/terms-dialog';
import {
  formatAzPhoneInput,
  validateSignupForm,
  type SignupFormErrors,
  type SignupFormValues,
} from '../lib/auth-validation';

const INITIAL_VALUES: SignupFormValues = {
  fullName: '',
  mobile: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false,
};

export function SignupPage() {
  const [values, setValues] = useState<SignupFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<SignupFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocKind>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const updateField = <K extends keyof SignupFormValues>(key: K, next: SignupFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: next }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const validationErrors = validateSignupForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    timerRef.current = window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 700);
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
          title="Your demo registration is ready!"
          description="This is a frontend prototype. Your information has not been saved or sent to a server."
          actionLabel="Return to Home"
          actionTo="/"
          onReset={handleReset}
          resetLabel="Register another preview"
        />
      ) : (
        <div>
          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-[1.875rem]">
              Create your account
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Join Azercell and manage your connection in one place.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <AuthInput
              label="Full name"
              type="text"
              name="fullName"
              autoComplete="name"
              placeholder="Enter your full name"
              value={values.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              error={errors.fullName}
            />

            <AuthInput
              label="Mobile number"
              type="tel"
              name="mobile"
              inputMode="tel"
              autoComplete="tel-national"
              prefixText="+994"
              placeholder="50 000 00 00"
              value={values.mobile}
              onChange={(event) => updateField('mobile', formatAzPhoneInput(event.target.value))}
              error={errors.mobile}
              className="tabular-nums"
            />

            <AuthInput
              label="Email address"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="email@example.com"
              value={values.email}
              onChange={(event) => updateField('email', event.target.value)}
              error={errors.email}
            />

            <div className="space-y-2">
              <PasswordInput
                label="Password"
                name="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={values.password}
                onChange={(event) => updateField('password', event.target.value)}
                error={errors.password}
              />
              <PasswordStrength password={values.password} />
            </div>

            <PasswordInput
              label="Confirm password"
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={values.confirmPassword}
              onChange={(event) => updateField('confirmPassword', event.target.value)}
              error={errors.confirmPassword}
            />

            <div className="pt-1">
              <div className="flex items-start gap-2.5">
                <input
                  id="accept-terms"
                  type="checkbox"
                  checked={values.acceptTerms}
                  onChange={(event) => updateField('acceptTerms', event.target.checked)}
                  aria-invalid={Boolean(errors.acceptTerms)}
                  aria-describedby={errors.acceptTerms ? 'accept-terms-error' : undefined}
                  className="mt-1 h-4 w-4 shrink-0 appearance-none rounded-[5px] border border-white/25 bg-[#14111C] transition-colors checked:border-[#8039E8] checked:bg-[#8039E8] checked:bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2016%2016%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3.5%208.5L6.5%2011.5L12.5%204.5%22%2F%3E%3C%2Fsvg%3E')] checked:bg-center checked:bg-no-repeat"
                />
                <label
                  htmlFor="accept-terms"
                  className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]"
                >
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={() => setLegalDoc('terms')}
                    className="font-medium text-[#C4B5FD] underline decoration-[#C4B5FD]/40 underline-offset-2 transition-colors hover:text-white"
                  >
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => setLegalDoc('privacy')}
                    className="font-medium text-[#C4B5FD] underline decoration-[#C4B5FD]/40 underline-offset-2 transition-colors hover:text-white"
                  >
                    Privacy Policy
                  </button>
                  .
                </label>
              </div>
              {errors.acceptTerms && (
                <p
                  id="accept-terms-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-rose-300"
                >
                  {errors.acceptTerms}
                </p>
              )}
            </div>

            <div className="pt-2">
              <AuthSubmitButton
                loading={submitting}
                label="Create Account"
                loadingLabel="Creating account..."
              />
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#C4B5FD] transition-colors hover:text-white"
            >
              Sign in
            </Link>
          </p>
        </div>
      )}

      <TermsDialog kind={legalDoc} onClose={() => setLegalDoc(null)} />
    </AuthLayout>
  );
}
