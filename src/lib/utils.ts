import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Calculates a safe percentage clamped between 0 and 100.
 */
export function calculatePercentage(used: number, total: number): number {
  if (!Number.isFinite(used) || !Number.isFinite(total) || total <= 0) {
    return 0;
  }
  const raw = (used / total) * 100;
  return Math.max(0, Math.min(100, Math.round(raw * 10) / 10));
}

/**
 * Calculates remaining allowance clamped between 0 and total.
 */
export function calculateRemaining(used: number, total: number): number {
  if (!Number.isFinite(used) || !Number.isFinite(total) || total <= 0) {
    return 0;
  }
  const raw = Math.max(0, Math.min(total, total - used));
  return Math.round(raw * 100) / 100;
}

/**
 * Calculates remaining percentage (0..100) for circular SVG ring gauges.
 */
export function calculateRemainingPercentage(used: number, total: number): number {
  if (!Number.isFinite(used) || !Number.isFinite(total) || total <= 0) {
    return 0;
  }
  const raw = ((total - used) / total) * 100;
  return Math.max(0, Math.min(100, Math.round(raw * 10) / 10));
}

/**
 * Formats a numeric balance with two decimals and currency symbol.
 */
export function formatCurrency(amount: number, symbol = '₼'): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return `${safeAmount.toFixed(2)} ${symbol}`;
}

/**
 * Formats a numeric price without trailing zeros if it is a whole number.
 */
export function formatTariffPrice(price: number, symbol = '₼'): string {
  const safePrice = Number.isFinite(price) ? price : 0;
  const formatted = Number.isInteger(safePrice) ? String(safePrice) : safePrice.toFixed(2);
  return `${formatted} ${symbol}`;
}

/**
 * Formats a usage ratio such as "1.65 GB / 3 GB" or "499 min / 500 min".
 */
export function formatUsageRatio(used: number, total: number, unit: string): string {
  return `${used} ${unit} / ${total} ${unit}`;
}

/**
 * Returns a clean HH:MM local timestamp string for chat messages.
 */
export function formatTimeShort(date: Date = new Date()): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}
