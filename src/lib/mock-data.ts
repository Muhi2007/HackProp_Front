import type {
  AccountProfile,
  BenefitOffer,
  CurrentTariffDetails,
  DigitalAppItem,
  InternetPackageItem,
  PromoShortcut,
  QuickActionItem,
  RecentTransaction,
  SocialAppId,
  TariffOffer,
} from './types';

export const SOCIAL_APP_META: Record<
  SocialAppId,
  { name: string; shortLabel: string; bg: string; color: string }
> = {
  whatsapp: {
    name: 'WhatsApp',
    shortLabel: 'WA',
    bg: 'rgba(37, 211, 102, 0.16)',
    color: '#4ADE80',
  },
  messenger: {
    name: 'Messenger',
    shortLabel: 'M',
    bg: 'rgba(0, 132, 255, 0.16)',
    color: '#60A5FA',
  },
  instagram: {
    name: 'Instagram',
    shortLabel: 'IG',
    bg: 'rgba(225, 48, 108, 0.16)',
    color: '#F472B6',
  },
  youtube: {
    name: 'YouTube',
    shortLabel: 'YT',
    bg: 'rgba(255, 0, 0, 0.16)',
    color: '#F87171',
  },
  facebook: {
    name: 'Facebook',
    shortLabel: 'FB',
    bg: 'rgba(24, 119, 242, 0.16)',
    color: '#60A5FA',
  },
  tiktok: {
    name: 'TikTok',
    shortLabel: 'TT',
    bg: 'rgba(255, 255, 255, 0.14)',
    color: '#F3F4F6',
  },
};

export const DEMO_ACCOUNT: AccountProfile = {
  accountType: 'Prepaid',
  initials: 'AZ',
  statusLabel: 'Active',
  maskedPhoneNumber: '+994 50 ••• •• 47',
  currencySymbol: '₼',
  mainBalance: 0.47,
  creditHintLabel: 'SimKredit available',
  currentTariffId: 'gencol8',
  notificationsCount: 2,
};

export const CURRENT_TARIFF: CurrentTariffDetails = {
  id: 'gencol8',
  name: 'Gencol8',
  price: 8,
  currencySymbol: '₼',
  periodLabel: '30 days',
  activationSummary: '02.01.2024',
  renewalSummary: '1 January, 00:00',
  statusLabel: 'CURRENT TARIFF',
  accountBadge: 'PREPAID',
  usage: {
    socialMedia: {
      id: 'social',
      label: 'Social media',
      used: 465,
      total: 500,
      unit: 'MB',
      associatedApps: ['whatsapp'],
    },
    internet: {
      id: 'internet',
      label: 'Internet',
      used: 1.65,
      total: 3,
      unit: 'GB',
    },
    calls: {
      id: 'calls',
      label: 'In-tariff calls',
      used: 499,
      total: 500,
      unit: 'minutes',
    },
    sms: {
      id: 'sms',
      label: 'SMS',
      used: 0,
      total: 0,
      unit: 'SMS',
    },
  },
  paymentDetails: [
    { label: 'Validity period', value: '30 days' },
    { label: 'Activation date', value: '02.01.2024, 10:51' },
    { label: 'Last payment date', value: '01.12.2026, 00:17' },
    { label: 'Next payment date', value: '01.01.2027, 00:00' },
  ],
  managementOptions: [
    {
      id: 'renew',
      title: 'Renew Gencol8 now',
      description: 'Preview early renewal before 1 January, 00:00.',
      actionLabel: 'Preview',
      demoNote: 'Demonstration only: no charge or subscription change is performed.',
    },
    {
      id: 'switch',
      title: 'Switch to another tariff',
      description: 'Compare DigiMax 10GB, DigiMax 25GB, and Premium+ 60GB.',
      actionLabel: 'Compare',
      demoNote: 'Opens the tariff offers list without altering your current plan.',
    },
    {
      id: 'autopay',
      title: 'Auto-renewal settings',
      description: 'Review how your prepaid balance is used on the renewal date.',
      actionLabel: 'Inspect',
      demoNote: 'Demonstration only: auto-renewal requires live billing integration.',
    },
    {
      id: 'pause',
      title: 'Pause or deactivate plan',
      description: 'Learn what happens to remaining allowances if Gencol8 is stopped.',
      actionLabel: 'Details',
      demoNote: 'Demonstration only: your active tariff remains unchanged.',
    },
  ],
};

/**
 * Supplied tariff offers data ONLY — no invented benefits added.
 */
export const PACKAGE_ARTWORK = {
  violet: '/images/package-art-violet.webp',
  indigo: '/images/package-art-indigo.webp',
  magenta: '/images/package-art-magenta.webp',
} as const;

export const TARIFF_OFFERS: TariffOffer[] = [
  {
    id: 'digimax-10gb',
    name: 'DigiMax 10GB',
    price: 18,
    currencySymbol: '₼',
    validity: '28 days',
    internet: '10 GB',
    calls: '600 minutes',
    sms: '300',
    socialApps: ['whatsapp', 'messenger', 'instagram', 'facebook'],
    artVariant: 'violet',
  },
  {
    id: 'digimax-25gb',
    name: 'DigiMax 25GB',
    price: 30,
    currencySymbol: '₼',
    validity: '28 days',
    internet: '25 GB',
    calls: '1,500 minutes',
    sms: '500',
    socialApps: ['whatsapp', 'messenger', 'instagram', 'youtube', 'facebook', 'tiktok'],
    artVariant: 'indigo',
  },
  {
    id: 'premium-plus-60gb',
    name: 'Premium+ 60GB',
    price: 60,
    currencySymbol: '₼',
    internet: '60 GB',
    calls: '3,000 minutes',
    artVariant: 'magenta',
  },
];

export const PROMO_SHORTCUTS: PromoShortcut[] = [
  {
    id: 'gift-wheel',
    title: 'Gift Wheel',
    subtitle: 'Daily spin',
    accentFrom: '#8039E8',
    accentTo: '#C026D3',
    dialogTitle: 'Gift Wheel',
    dialogMessage:
      'Spin rewards are available in the live mobile app. This preview demonstrates how promotional shortcuts open from the Home screen.',
  },
  {
    id: 'especially-for-you',
    title: 'Especially for You',
    subtitle: 'Tailored offers',
    accentFrom: '#5265E8',
    accentTo: '#8039E8',
    route: '/products',
    dialogTitle: 'Especially for You',
    dialogMessage: 'Explore tariff options tailored for your prepaid account.',
  },
  {
    id: 'applications',
    title: 'Applications',
    subtitle: 'Digital services',
    accentFrom: '#4338CA',
    accentTo: '#6D28D9',
    dialogTitle: 'Applications',
    dialogMessage:
      'Partner digital apps and subscriptions will appear here once connected to a live catalog service.',
  },
  {
    id: 'wolt-plus',
    title: 'Wolt+',
    subtitle: 'Partner benefit',
    accentFrom: '#0284C7',
    accentTo: '#5265E8',
    route: '/benefits',
    dialogTitle: 'Wolt+',
    dialogMessage: 'Check partner perks inside the Benefits section.',
  },
];

export const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: 'simkredit',
    label: 'SimKredit',
    description: 'Emergency balance top-up preview.',
    dialogTitle: 'SimKredit (Preview)',
    dialogDetails: [
      'Your current balance is 0.47 ₼.',
      'SimKredit allows eligible prepaid lines to borrow credit when balance runs low.',
      'No credit request is submitted in this frontend demonstration.',
    ],
  },
  {
    id: 'buy-internet',
    label: 'Buy Internet',
    description: 'Browse extra internet packs and tariffs.',
    dialogTitle: 'Internet Options (Preview)',
    dialogDetails: [
      'Current Gencol8 internet allowance: 1.65 GB of 3 GB.',
      'Compare DigiMax 10GB, DigiMax 25GB, and Premium+ 60GB under Products.',
      'Live package activation requires backend billing integration.',
    ],
  },
  {
    id: 'sim-settings',
    label: 'SIM Settings',
    description: 'Line info and security controls preview.',
    dialogTitle: 'SIM Settings (Preview)',
    dialogDetails: [
      'Line type: Prepaid (+994 50 ••• •• 47).',
      'Active tariff: Gencol8.',
      'PIN/PUK retrieval, eSIM swap, and roaming toggles require authenticated backend APIs.',
    ],
  },
];

export const ASSISTANT_WELCOME_MESSAGE =
  "Hello! I'm your Azercell AI assistant. How can I help you today?";

export const ASSISTANT_SUGGESTIONS: string[] = [
  'Check my balance.',
  'Compare available tariffs.',
  'Internet packages.',
  'Help with my subscription.',
];

export const DEMO_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Upcoming renewal',
    body: 'Gencol8 renews on 1 January, 00:00. Current balance is 0.47 ₼.',
    time: 'Today',
  },
  {
    id: 'notif-2',
    title: 'Low in-tariff call usage left',
    body: '499 of 500 minutes used in your current Gencol8 cycle.',
    time: 'Yesterday',
  },
];

export const DEMO_TRANSACTIONS: RecentTransaction[] = [
  {
    id: 'tx-1',
    title: 'Gencol8 Monthly Fee',
    date: '01.12.2026, 00:17',
    amount: '-8.00 ₼',
    type: 'debit',
  },
  {
    id: 'tx-2',
    title: 'Card Top Up',
    date: '30.11.2026, 18:42',
    amount: '+8.50 ₼',
    type: 'credit',
  },
];

export const DEMO_BENEFITS: BenefitOffer[] = [
  {
    id: 'ben-1',
    title: 'Wolt+ Partner Perk',
    category: 'Delivery',
    description: 'Delivery subscription benefit preview for eligible subscribers.',
    badgeText: 'Partner',
    artVariant: 'violet',
  },
  {
    id: 'ben-2',
    title: 'Gift Wheel',
    category: 'Rewards',
    description: 'Periodic reward spins accessible through the main account experience.',
    badgeText: 'Daily spin',
    artVariant: 'magenta',
  },
  {
    id: 'ben-3',
    title: 'Digital Applications',
    category: 'Services',
    description: 'Unified hub for partner media, cloud, and lifestyle applications.',
    badgeText: 'Apps',
    artVariant: 'indigo',
  },
];

/**
 * Kabinetim desktop-only artwork and supplemental catalog data.
 * Existing arrays above remain untouched so mobile/tablet stays identical.
 */
export const KABINETIM_ARTWORK = {
  wheel: '/images/wheel-art.webp',
  aiPromo: '/images/ai-promo-art.webp',
  productsHero: '/images/products-hero-art.webp',
} as const;

export const KABINETIM_TOP_UP_MONTH = {
  label: 'Top-ups in December',
  amount: '0.00 ₼',
} as const;

export const KABINETIM_TRANSACTIONS: RecentTransaction[] = [
  {
    id: 'ktx-1',
    title: 'Number balance',
    date: '01 Dec, 18:42',
    amount: '+8.00 ₼',
    type: 'credit',
  },
  {
    id: 'ktx-2',
    title: 'Number balance',
    date: '15 Nov, 11:08',
    amount: '+10.00 ₼',
    type: 'credit',
  },
  {
    id: 'ktx-3',
    title: 'Gencol8 Monthly Fee',
    date: '01 Nov, 00:17',
    amount: '-8.00 ₼',
    type: 'debit',
  },
];

export const KABINETIM_INTERNET_PACKAGES: InternetPackageItem[] = [
  {
    id: 'inet-1h',
    title: '1-hour unlimited',
    validity: '1 hour',
    price: 0.99,
    currencySymbol: '₼',
    description: 'High-speed unlimited mobile internet for 60 minutes (demo preview).',
  },
  {
    id: 'inet-3h',
    title: '3-hour pack',
    validity: '3 hours',
    price: 1.99,
    currencySymbol: '₼',
    description: 'Quick burst data package ideal for video calls and streaming (demo preview).',
  },
  {
    id: 'inet-5gb',
    title: '5 GB monthly',
    validity: '30 days',
    price: 7.9,
    currencySymbol: '₼',
    description: 'Additional 5 GB monthly allowance layered on top of Gencol8 (demo preview).',
  },
];

export const KABINETIM_DIGITAL_APPS: DigitalAppItem[] = [
  {
    id: 'app-wolt',
    title: 'Wolt+',
    subtitle: 'Free delivery partner benefit for eligible subscribers',
    startingPrice: '3.99 ₼',
    accentFrom: '#009DE0',
    accentTo: '#5B6BF0',
    glyph: 'delivery',
  },
  {
    id: 'app-cloud',
    title: 'Azercell Cloud',
    subtitle: 'Secure photo and document backup for your line',
    startingPrice: '1.50 ₼',
    accentFrom: '#6D35D6',
    accentTo: '#8E55F0',
    glyph: 'cloud',
  },
  {
    id: 'app-music',
    title: 'Music Stream',
    subtitle: 'Ad-free music listening without using tariff data',
    startingPrice: '2.99 ₼',
    accentFrom: '#4B2AA8',
    accentTo: '#6A9FE6',
    glyph: 'music',
  },
];
