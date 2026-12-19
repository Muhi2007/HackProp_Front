import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePercentage,
  calculateRemaining,
  calculateRemainingPercentage,
  formatCurrency,
  formatTariffPrice,
  formatUsageRatio,
} from './utils';
import { buildDemoAssistantReply } from './assistant-service';
import { CURRENT_TARIFF, TARIFF_OFFERS } from './mock-data';

test('calculatePercentage computes accurate percentages dynamically', () => {
  assert.equal(
    calculatePercentage(
      CURRENT_TARIFF.usage.socialMedia.used,
      CURRENT_TARIFF.usage.socialMedia.total
    ),
    93
  );
  assert.equal(
    calculatePercentage(CURRENT_TARIFF.usage.internet.used, CURRENT_TARIFF.usage.internet.total),
    55
  );
  assert.equal(
    calculatePercentage(CURRENT_TARIFF.usage.calls.used, CURRENT_TARIFF.usage.calls.total),
    99.8
  );
});

test('calculatePercentage guards against zero, negative, and overflow values', () => {
  assert.equal(calculatePercentage(50, 0), 0);
  assert.equal(calculatePercentage(-10, 100), 0);
  assert.equal(calculatePercentage(150, 100), 100);
  assert.equal(calculatePercentage(Number.NaN, 100), 0);
});

test('calculateRemaining and calculateRemainingPercentage compute ring gauge values safely', () => {
  assert.equal(
    calculateRemaining(CURRENT_TARIFF.usage.internet.used, CURRENT_TARIFF.usage.internet.total),
    1.35
  );
  assert.equal(
    calculateRemainingPercentage(
      CURRENT_TARIFF.usage.internet.used,
      CURRENT_TARIFF.usage.internet.total
    ),
    45
  );
  assert.equal(calculateRemaining(CURRENT_TARIFF.usage.calls.used, CURRENT_TARIFF.usage.calls.total), 1);
  assert.equal(calculateRemaining(CURRENT_TARIFF.usage.sms.used, CURRENT_TARIFF.usage.sms.total), 0);
  assert.equal(
    calculateRemainingPercentage(CURRENT_TARIFF.usage.sms.used, CURRENT_TARIFF.usage.sms.total),
    0
  );
});

test('currency and price formatting match specification', () => {
  assert.equal(formatCurrency(0.47, '₼'), '0.47 ₼');
  assert.equal(formatTariffPrice(18, '₼'), '18 ₼');
  assert.equal(formatTariffPrice(30, '₼'), '30 ₼');
  assert.equal(formatTariffPrice(60, '₼'), '60 ₼');
  assert.equal(formatUsageRatio(1.65, 3, 'GB'), '1.65 GB / 3 GB');
});

test('tariff offers contain strictly the specified plans', () => {
  assert.equal(TARIFF_OFFERS.length, 3);
  assert.deepEqual(
    TARIFF_OFFERS.map((t) => t.name),
    ['DigiMax 10GB', 'DigiMax 25GB', 'Premium+ 60GB']
  );
  // Premium+ 60GB must not have invented SMS or validity
  assert.equal(TARIFF_OFFERS[2].sms, undefined);
  assert.equal(TARIFF_OFFERS[2].validity, undefined);
  assert.equal(TARIFF_OFFERS[2].socialApps, undefined);
});

test('buildDemoAssistantReply handles balance, tariff comparison, internet, and subscription', () => {
  assert.match(buildDemoAssistantReply('Check my balance.'), /0\.47 ₼/);
  assert.match(buildDemoAssistantReply('Compare available tariffs.'), /DigiMax 10GB/);
  assert.match(buildDemoAssistantReply('Compare available tariffs.'), /Premium\+ 60GB/);
  assert.match(buildDemoAssistantReply('Internet packages.'), /1\.65 GB/);
  assert.match(buildDemoAssistantReply('Help with my subscription.'), /Gencol8/);
});
