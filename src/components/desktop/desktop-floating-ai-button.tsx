import { Bot } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Desktop-only floating AI Assistant button (>= 1025px).
 * Solid brand-purple 48px circle with white Bot icon, hidden on /assistant.
 */
export function DesktopFloatingAiButton() {
  const { pathname } = useLocation();

  if (pathname === '/assistant') {
    return null;
  }

  return (
    <Link
      to="/assistant"
      aria-label="Open Azercell AI Assistant"
      title="Open AI Assistant"
      className="hidden min-[1025px]:fixed min-[1025px]:bottom-6 min-[1025px]:right-6 min-[1025px]:z-40 min-[1025px]:flex min-[1025px]:h-12 min-[1025px]:w-12 min-[1025px]:items-center min-[1025px]:justify-center min-[1025px]:rounded-full min-[1025px]:bg-[var(--brand-purple)] min-[1025px]:text-white min-[1025px]:shadow-[0_10px_28px_rgba(0,0,0,0.38)] min-[1025px]:transition-[filter] min-[1025px]:duration-120 min-[1025px]:hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <Bot className="h-6 w-6" strokeWidth={1.85} aria-hidden="true" />
    </Link>
  );
}
