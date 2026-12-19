export type SocialAppId =
  | 'whatsapp'
  | 'messenger'
  | 'instagram'
  | 'youtube'
  | 'facebook'
  | 'tiktok';

export interface AccountProfile {
  accountType: 'Prepaid' | 'Postpaid';
  maskedPhoneNumber: string;
  currencySymbol: string;
  mainBalance: number;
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
  renewalSummary: string;
  statusLabel: string;
  accountBadge: string;
  usage: {
    socialMedia: UsageMetric;
    internet: UsageMetric;
    calls: UsageMetric;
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
}
