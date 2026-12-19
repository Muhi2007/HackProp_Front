import { Logo, type LogoProps } from './logo';

/**
 * Backward-compatible alias delegating to the centralized Logo component.
 */
export function AzercellLogo(props: Omit<LogoProps, 'variant'>) {
  return <Logo {...props} variant="mark" />;
}
