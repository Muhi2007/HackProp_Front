import { CURRENT_TARIFF, DEMO_ACCOUNT, TARIFF_OFFERS } from './mock-data';
import { formatCurrency, formatTariffPrice } from './utils';

export interface AssistantResponsePayload {
  reply: string;
  source: 'demo';
}

/**
 * Generates deterministic demonstration responses for the AI Assistant UI.
 * Replace this implementation with a server-side API call (e.g. fetch('/api/assistant'))
 * when connecting a real backend AI provider. Never place API keys in client code.
 */
export function buildDemoAssistantReply(userInput: string): string {
  const normalized = userInput.trim().toLowerCase();

  if (!normalized) {
    return "Please enter a question about your balance, tariffs, internet usage, or subscription.";
  }

  if (normalized.includes('balance') || normalized.includes('top up') || normalized.includes('money')) {
    return `Your current prepaid balance is ${formatCurrency(
      DEMO_ACCOUNT.mainBalance,
      DEMO_ACCOUNT.currencySymbol
    )}. Your active tariff (${CURRENT_TARIFF.name}) renews on ${CURRENT_TARIFF.renewalSummary}.`;
  }

  if (normalized.includes('compare') || normalized.includes('tariff') || normalized.includes('plan')) {
    const summary = TARIFF_OFFERS.map((offer) => {
      const parts = [
        `${offer.name} — ${formatTariffPrice(offer.price, offer.currencySymbol)}`,
        offer.internet,
        offer.calls,
      ];
      if (offer.sms) parts.push(`${offer.sms} SMS`);
      if (offer.validity) parts.push(offer.validity);
      return `• ${parts.join(', ')}`;
    }).join('\n');

    return `Here are the current tariff offers:\n${summary}\n\nYou can view full details on the Products page.`;
  }

  if (normalized.includes('internet') || normalized.includes('gb') || normalized.includes('data')) {
    const { internet, socialMedia } = CURRENT_TARIFF.usage;
    return `On ${CURRENT_TARIFF.name}, your internet usage is ${internet.used} ${internet.unit} out of ${internet.total} ${internet.unit}, and social media usage is ${socialMedia.used} ${socialMedia.unit} out of ${socialMedia.total} ${socialMedia.unit}. For larger allowances, consider DigiMax 10GB (10 GB), DigiMax 25GB (25 GB), or Premium+ 60GB (60 GB).`;
  }

  if (
    normalized.includes('subscription') ||
    normalized.includes('gencol') ||
    normalized.includes('renew') ||
    normalized.includes('call')
  ) {
    const lastPayment = CURRENT_TARIFF.paymentDetails.find((p) => p.label === 'Last payment date')?.value;
    const nextPayment = CURRENT_TARIFF.paymentDetails.find((p) => p.label === 'Next payment date')?.value;
    return `Your active subscription is ${CURRENT_TARIFF.name} (${DEMO_ACCOUNT.accountType}). Last payment: ${lastPayment}. Next payment: ${nextPayment}. In-tariff calls used: ${CURRENT_TARIFF.usage.calls.used} of ${CURRENT_TARIFF.usage.calls.total} minutes. Open Current Tariff Details to review management options.`;
  }

  return "This is a demonstration response — no live AI model is connected yet. You can ask me to check your balance, compare available tariffs, review internet packages, or help with your Gencol8 subscription.";
}

/**
 * Async service boundary simulating response latency for the frontend demo.
 */
export async function sendAssistantMessage(userInput: string): Promise<AssistantResponsePayload> {
  const delayMs = 550;
  await new Promise((resolve) => setTimeout(resolve, delayMs));
  return {
    reply: buildDemoAssistantReply(userInput),
    source: 'demo',
  };
}
