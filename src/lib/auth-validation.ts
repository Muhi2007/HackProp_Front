export interface LoginFormValues {
  identifier: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginFormErrors {
  identifier?: string;
  password?: string;
}

export interface SignupFormValues {
  fullName: string;
  mobile: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface SignupFormErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  acceptTerms?: string;
}

export interface PasswordStrengthResult {
  score: 0 | 1 | 2 | 3 | 4;
  label: 'Enter password' | 'Weak' | 'Fair' | 'Good' | 'Strong';
  criteria: {
    minLength: boolean;
    hasMixedCase: boolean;
    hasNumber: boolean;
    hasSpecial: boolean;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strips non-digit characters from a phone input string.
 */
export function extractDigits(value: string): string {
  return value.replace(/\D/g, '');
}

/**
 * Formats up to 9 Azerbaijani local mobile digits as "XX XXX XX XX".
 */
export function formatAzPhoneInput(value: string): string {
  let digits = extractDigits(value);
  if (digits.startsWith('994')) {
    digits = digits.slice(3);
  }
  if (digits.startsWith('0') && digits.length > 9) {
    digits = digits.slice(1);
  }
  digits = digits.slice(0, 9);

  const parts: string[] = [];
  if (digits.length > 0) parts.push(digits.slice(0, 2));
  if (digits.length > 2) parts.push(digits.slice(2, 5));
  if (digits.length > 5) parts.push(digits.slice(5, 7));
  if (digits.length > 7) parts.push(digits.slice(7, 9));

  return parts.join(' ');
}

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

/**
 * Checks whether a local Azerbaijani phone string (entered after +994)
 * has 9 valid digits.
 */
export function isValidAzLocalPhone(value: string): boolean {
  const digits = extractDigits(value);
  return digits.length === 9 && !digits.startsWith('0');
}

/**
 * Accepts standard email addresses or Azerbaijani mobile formats:
 * "050 000 00 00", "50 000 00 00", "+994 50 000 00 00", "994500000000".
 */
export function validateLoginIdentifier(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Enter your phone number or email address.';
  }

  if (trimmed.includes('@')) {
    return isValidEmail(trimmed) ? undefined : 'Enter a valid email address.';
  }

  const digits = extractDigits(trimmed);
  const validLocal10 = digits.length === 10 && digits.startsWith('0');
  const validLocal9 = digits.length === 9 && !digits.startsWith('0');
  const validIntl12 = digits.length === 12 && digits.startsWith('994');

  if (validLocal10 || validLocal9 || validIntl12) {
    return undefined;
  }

  return 'Enter a valid phone number (e.g. 050 000 00 00) or email.';
}

export function evaluatePasswordStrength(password: string): PasswordStrengthResult {
  const criteria = {
    minLength: password.length >= 8,
    hasMixedCase: /[a-z]/.test(password) && /[A-Z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password),
  };

  if (!password) {
    return { score: 0, label: 'Enter password', criteria };
  }

  const passed = Object.values(criteria).filter(Boolean).length;
  const score = Math.min(4, Math.max(1, passed)) as 1 | 2 | 3 | 4;

  const labels: Record<1 | 2 | 3 | 4, PasswordStrengthResult['label']> = {
    1: 'Weak',
    2: 'Fair',
    3: 'Good',
    4: 'Strong',
  };

  return { score, label: labels[score], criteria };
}

export function validateLoginForm(values: Pick<LoginFormValues, 'identifier' | 'password'>): LoginFormErrors {
  const errors: LoginFormErrors = {};

  const identifierError = validateLoginIdentifier(values.identifier);
  if (identifierError) {
    errors.identifier = identifierError;
  }

  if (!values.password) {
    errors.password = 'Enter your password.';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

export function validateSignupForm(values: SignupFormValues): SignupFormErrors {
  const errors: SignupFormErrors = {};

  const name = values.fullName.trim();
  if (!name) {
    errors.fullName = 'Enter your full name.';
  } else if (name.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const mobileDigits = extractDigits(values.mobile);
  if (!mobileDigits) {
    errors.mobile = 'Enter your mobile number.';
  } else if (!isValidAzLocalPhone(values.mobile)) {
    errors.mobile = 'Enter a 9-digit mobile number (e.g. 50 000 00 00).';
  }

  if (!values.email.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Create a password.';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Confirm your password.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!values.acceptTerms) {
    errors.acceptTerms = 'Please accept the Terms of Service and Privacy Policy.';
  }

  return errors;
}
