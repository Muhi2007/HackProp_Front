import { Bot, Gift, Home, LayoutGrid, MoreHorizontal, Plus, type LucideIcon } from 'lucide-react';

export interface PrimaryNavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end: boolean;
  isPrimary?: boolean;
}

/**
 * Single shared source of truth for primary navigation items used by the
 * mobile/tablet BottomNavigation (< 1025px). Order MUST NOT change.
 */
export const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/products', label: 'Products', icon: LayoutGrid, end: false },
  { to: '/payments', label: 'Payments', icon: Plus, end: false, isPrimary: true },
  { to: '/benefits', label: 'Benefits', icon: Gift, end: false },
  { to: '/more', label: 'More', icon: MoreHorizontal, end: false },
];

export interface DesktopTabItem {
  id: 'home' | 'payments' | 'products' | 'benefits' | 'assistant';
  to: string;
  label: string;
  end: boolean;
  opensDrawer?: boolean;
  icon?: LucideIcon;
}

/**
 * Derives the Kabinetim desktop header tab order from PRIMARY_NAV_ITEMS
 * without mutating the shared mobile array:
 * Home, Payments (drawer trigger), Products, Benefits, AI Assistant.
 */
export function getDesktopHeaderTabs(): DesktopTabItem[] {
  const byPath = new Map(PRIMARY_NAV_ITEMS.map((item) => [item.to, item]));
  const home = byPath.get('/')!;
  const payments = byPath.get('/payments')!;
  const products = byPath.get('/products')!;
  const benefits = byPath.get('/benefits')!;

  return [
    { id: 'home', to: home.to, label: home.label, end: true },
    { id: 'payments', to: payments.to, label: payments.label, end: false, opensDrawer: true },
    { id: 'products', to: products.to, label: products.label, end: false },
    { id: 'benefits', to: benefits.to, label: benefits.label, end: false },
    { id: 'assistant', to: '/assistant', label: 'AI Assistant', end: false, icon: Bot },
  ];
}
