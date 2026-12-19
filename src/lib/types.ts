export type SocialAppId =
  | 'whatsapp'
  | 'messenger'
  | 'instagram'
  | 'youtube'
  | 'facebook'
  | 'tiktok';

export type PackageArtVariant = 'violet' | 'indigo' | 'magenta';

export interface AccountProfile {
  accountType: 'Prepaid' | 'Postpaid';
  displayName?: string;
  initials: string;
  statusLabel: string;
  maskedPhoneNumber: string;
  currencySymbol: string;
  mainBalance: number;
  creditHintLabel: string;
  currentTariffId: string;
  notificationsCount: number;
}

export interface UsageMetric {
  id: string;
  label: string;
  used: number;
  total: number;
  unit: string;
  remainingLabel?: string;
  associatedApps?: SocialAppId[];
}

export interface PaymentDetailItem {
  label: string;
  value: string;
}

export interface CurrentTariffDetails {
  id: string;
  name: string;
  price?: number;
  currencySymbol?: string;
  periodLabel?: string;
  activationSummary?: string;
  renewalSummary: string;
  statusLabel: string;
  accountBadge: string;
  usage: {
    socialMedia: UsageMetric;
    internet: UsageMetric;
    calls: UsageMetric;
    sms: UsageMetric;
  };
  paymentDetails: PaymentDetailItem[];
  managementOptions: TariffManagementOption[];
}

export interface TariffManagementOption {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  demoNote: string;
}

export interface TariffOffer {
  id: string;
  name: string;
  price: number;
  currencySymbol: string;
  validity?: string;
  internet: string;
  calls: string;
  sms?: string;
  socialApps?: SocialAppId[];
  artVariant?: PackageArtVariant;
}

export interface PromoShortcut {
  id: string;
  title: string;
  subtitle: string;
  accentFrom: string;
  accentTo: string;
  route?: string;
  dialogTitle: string;
  dialogMessage: string;
}

export interface QuickActionItem {
  id: string;
  label: string;
  description: string;
  dialogTitle: string;
  dialogDetails: string[];
}

export interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  timestamp: string;
}

export interface RecentTransaction {
  id: string;
  title: string;
  date: string;
  amount: string;
  type: 'debit' | 'credit';
}

export interface BenefitOffer {
  id: string;
  title: string;
  category: string;
  description: string;
  badgeText?: string;
  artVariant?: PackageArtVariant;
}

export interface InternetPackageItem {
  id: string;
  title: string;
  validity: string;
  price: number;
  currencySymbol: string;
  description: string;
}

export interface DigitalAppItem {
  id: string;
  title: string;
  subtitle: string;
  startingPrice: string;
  accentFrom: string;
  accentTo: string;
  glyph: 'delivery' | 'cloud' | 'music';
}
