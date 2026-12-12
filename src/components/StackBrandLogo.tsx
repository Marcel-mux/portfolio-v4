import React from 'react';
import {
  siNextdotjs,
  siNodedotjs,
  siTailwindcss,
  siExpo,
  siWebgl,
  siGreensock,
  siSqlite,
  siModelcontextprotocol,
  siDocker,
  siDiscord,
} from 'simple-icons';
import {
  FramerBoltSvg,
  HermesAvatar,
  LinuxTuxSvg,
  NineRouterBadge,
  PrismaPrismSvg,
  PythonSnakesSvg,
  ReactAtomSvg,
  SocketIoSvg,
  TailscaleDotsSvg,
  TsBadgeSvg,
  WhatsAppBadgeSvg,
} from './StackBrandLockup';

interface StackBrandLogoProps {
  id: string;
  size?: number;
  className?: string;
}

const SIMPLE_ICON_MAP: Record<string, { path: string; color: string }> = {
  next: { path: siNextdotjs.path, color: 'var(--stark)' },
  node: { path: siNodedotjs.path, color: '#539E43' },
  tw: { path: siTailwindcss.path, color: '#06B6D4' },
  expo: { path: siExpo.path, color: 'var(--stark)' },
  webgl: { path: siWebgl.path, color: 'var(--brand-webgl)' },
  gsap: { path: siGreensock.path, color: 'var(--brand-gsap)' },
  fts5: { path: siSqlite.path, color: '#0F80CC' },
  mcp: { path: siModelcontextprotocol.path, color: 'var(--stark)' },
  docker: { path: siDocker.path, color: '#2396ED' },
  discordpy: { path: siDiscord.path, color: '#5865F2' },
};

/**
 * Compact square icon mark for telemetry footers & tight slots, sharing official SVGs with StackBrandLockup.
 */
export const StackBrandLogo: React.FC<StackBrandLogoProps> = ({
  id,
  size = 18,
  className = '',
}) => {
  switch (id) {
    case 'py':
      return <PythonSnakesSvg height={size} className={className} />;
    case 'ts':
      return <TsBadgeSvg height={size} className={className} />;
    case 'react':
      return <ReactAtomSvg height={size} className={className} />;
    case 'motion':
      return <FramerBoltSvg height={size} className={className} />;
    case 'ws':
      return <SocketIoSvg height={size} className={className} />;
    case 'prisma':
      return <PrismaPrismSvg height={size} className={className} />;
    case 'linux':
      return <LinuxTuxSvg height={size} className={className} />;
    case 'tailscale':
      return <TailscaleDotsSvg height={size} className={className} />;
    case '9router':
      return <NineRouterBadge size={size} />;
    case 'hermes':
      return <HermesAvatar size={size} />;
    case 'baileys':
      return <WhatsAppBadgeSvg height={size} className={className} />;
    case 'oci':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
          <rect x="1.5" y="6.5" width="21" height="11" rx="5.5" stroke="#EA1B22" strokeWidth="3.2" />
        </svg>
      );
    case 'systemd':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
          <path d="M6.5 5H3.5V19H6.5M17.5 5H20.5V19H17.5" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="square" />
          <circle cx="12" cy="12" r="3" fill="#16A34A" />
        </svg>
      );
    case 'fail2ban':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
          <path d="M12 2.5L4.5 5.5V11.5C4.5 16.4 7.7 20.6 12 22C16.3 20.6 19.5 16.4 19.5 11.5V5.5L12 2.5Z" stroke="#EF4444" strokeWidth="1.9" fill="rgba(239,68,68,0.16)" />
          <path d="M9.5 10.5H14.5V15H9.5V10.5Z" fill="#FCA5A5" />
          <path d="M10.5 10.5V9C10.5 8.2 11.2 7.5 12 7.5C12.8 7.5 13.5 8.2 13.5 9V10.5" stroke="#FCA5A5" strokeWidth="1.5" />
        </svg>
      );
    default: {
      const icon = SIMPLE_ICON_MAP[id];
      if (!icon) return null;
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={icon.color} aria-hidden="true" className={`shrink-0 ${className}`}>
          <path d={icon.path} />
        </svg>
      );
    }
  }
};
