import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluatePasswordStrength,
  formatAzPhoneInput,
  validateLoginForm,
  validateLoginIdentifier,
  validateSignupForm,
} from './auth-validation';

test('formatAzPhoneInput formats Azerbaijani local digits cleanly', () => {
  assert.equal(formatAzPhoneInput('501234567'), '50 123 45 67');
  assert.equal(formatAzPhoneInput('+994 50 123 45 67'), '50 123 45 67');
  assert.equal(formatAzPhoneInput('0501234567'), '50 123 45 67');
  assert.equal(formatAzPhoneInput('50123'), '50 123');
});

test('validateLoginIdentifier accepts valid emails and AZ phone formats', () => {
  assert.equal(validateLoginIdentifier('user@azercell.az'), undefined);
  assert.equal(validateLoginIdentifier('050 123 45 67'), undefined);
  assert.equal(validateLoginIdentifier('50 123 45 67'), undefined);
  assert.equal(validateLoginIdentifier('+994 50 123 45 67'), undefined);

  assert.ok(validateLoginIdentifier(''));
  assert.ok(validateLoginIdentifier('not-an-email@'));
  assert.ok(validateLoginIdentifier('12345'));
});

test('evaluatePasswordStrength scores password criteria accurately', () => {
  assert.equal(evaluatePasswordStrength('').score, 0);
  assert.equal(evaluatePasswordStrength('abc').label, 'Weak');
  assert.equal(evaluatePasswordStrength('abcdefgh').label, 'Weak');
  assert.equal(evaluatePasswordStrength('Abcdefgh').label, 'Fair');
  assert.equal(evaluatePasswordStrength('Abcdefg1').label, 'Good');
  assert.equal(evaluatePasswordStrength('Abcdefg1!').label, 'Strong');
});

test('validateLoginForm catches missing/short fields and accepts valid input', () => {
  const empty = validateLoginForm({ identifier: '', password: '' });
  assert.ok(empty.identifier);
  assert.ok(empty.password);

  const valid = validateLoginForm({ identifier: '050 123 45 67', password: 'secretPassword' });
  assert.equal(Object.keys(valid).length, 0);
});

test('validateSignupForm enforces all registration requirements', () => {
  const invalid = validateSignupForm({
    fullName: '',
    mobile: '123',
    email: 'bad',
    password: 'short',
    confirmPassword: 'other',
    acceptTerms: false,
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.mobile);
  assert.ok(invalid.email);
  assert.ok(invalid.password);
  assert.ok(invalid.confirmPassword);
  assert.ok(invalid.acceptTerms);

  const valid = validateSignupForm({
    fullName: 'Aysel Mammadova',
    mobile: '50 123 45 67',
    email: 'aysel@example.com',
    password: 'Password1!',
    confirmPassword: 'Password1!',
    acceptTerms: true,
  });
  assert.equal(Object.keys(valid).length, 0);
});
