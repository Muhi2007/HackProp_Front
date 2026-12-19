import {
  Camera,
  MessageCircle,
  Music2,
  Play,
  Send,
  ThumbsUp,
} from 'lucide-react';
import { SOCIAL_APP_META } from '../lib/mock-data';
import type { SocialAppId } from '../lib/types';
import { cn } from '../lib/utils';

interface SocialAppBadgeProps {
  appId: SocialAppId;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

function renderAppGlyph(appId: SocialAppId, iconClass: string) {
  switch (appId) {
    case 'whatsapp':
      return <MessageCircle className={iconClass} aria-hidden="true" />;
    case 'messenger':
      return <Send className={iconClass} aria-hidden="true" />;
    case 'instagram':
      return <Camera className={iconClass} aria-hidden="true" />;
    case 'youtube':
      return <Play className={iconClass} aria-hidden="true" />;
    case 'facebook':
      return <ThumbsUp className={iconClass} aria-hidden="true" />;
    case 'tiktok':
      return <Music2 className={iconClass} aria-hidden="true" />;
  }
}

export function SocialAppBadge({ appId, size = 'sm', showLabel = false }: SocialAppBadgeProps) {
  const meta = SOCIAL_APP_META[appId];
  const isMd = size === 'md';

  const isTikTok = appId === 'tiktok';
  const badgeStyle = isTikTok
    ? { backgroundColor: 'var(--social-tiktok-bg)', color: 'var(--social-tiktok-color)' }
    : { backgroundColor: meta.bg, color: meta.color };

  if (showLabel) {
    return (
      <span
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
        style={{ backgroundColor: isTikTok ? 'var(--social-tiktok-bg)' : meta.bg }}
      >
        <span style={{ color: isTikTok ? 'var(--social-tiktok-color)' : meta.color }}>
          {renderAppGlyph(appId, 'h-3.5 w-3.5')}
        </span>
        <span className="whitespace-nowrap">{meta.name}</span>
      </span>
    );
  }

  return (
    <span
      title={meta.name}
      aria-label={meta.name}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--social-badge-border)]',
        isMd ? 'h-8 w-8' : 'h-7 w-7'
      )}
      style={badgeStyle}
    >
      {renderAppGlyph(appId, isMd ? 'h-4 w-4' : 'h-3.5 w-3.5')}
    </span>
  );
}

interface SocialAppRowProps {
  apps: SocialAppId[];
  size?: 'sm' | 'md';
  showLabels?: boolean;
}

export function SocialAppRow({ apps, size = 'sm', showLabels = false }: SocialAppRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {apps.map((appId) => (
        <SocialAppBadge key={appId} appId={appId} size={size} showLabel={showLabels} />
      ))}
    </div>
  );
}
