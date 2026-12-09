import React, { useId } from 'react';
import {
  siPython,
  siTypescript,
  siReact,
  siNextdotjs,
  siNodedotjs,
  siTailwindcss,
  siExpo,
  siWebgl,
  siGreensock,
  siFramer,
  siSocketdotio,
  siPrisma,
  siLinux,
  siTailscale,
  siSqlite,
  siModelcontextprotocol,
  siDocker,
  siDiscord,
  siWhatsapp,
} from 'simple-icons';

interface StackBrandLogoProps {
  id: string;
  size?: number;
  className?: string;
}

const SIMPLE_ICON_MAP: Record<string, { path: string; color: string; title: string }> = {
  py: { path: siPython.path, color: '#3776AB', title: 'Python' },
  ts: { path: siTypescript.path, color: '#3178C6', title: 'TypeScript' },
  react: { path: siReact.path, color: '#0EA5E9', title: 'React' },
  next: { path: siNextdotjs.path, color: 'var(--stark)', title: 'Next.js' },
  node: { path: siNodedotjs.path, color: '#5FA04E', title: 'Node.js' },
  tw: { path: siTailwindcss.path, color: '#06B6D4', title: 'Tailwind CSS' },
  expo: { path: siExpo.path, color: 'var(--stark)', title: 'Expo' },
  webgl: { path: siWebgl.path, color: '#E03C31', title: 'WebGL' },
  gsap: { path: siGreensock.path, color: '#65A30D', title: 'GSAP' },
  motion: { path: siFramer.path, color: '#0055FF', title: 'Framer' },
  ws: { path: siSocketdotio.path, color: 'var(--stark)', title: 'WebSockets' },
  prisma: { path: siPrisma.path, color: '#5A67D8', title: 'Prisma' },
  linux: { path: siLinux.path, color: '#D97706', title: 'Linux' },
  tailscale: { path: siTailscale.path, color: 'var(--stark)', title: 'Tailscale' },
  fts5: { path: siSqlite.path, color: '#0284C7', title: 'SQLite' },
  mcp: { path: siModelcontextprotocol.path, color: 'var(--stark)', title: 'Model Context Protocol' },
  docker: { path: siDocker.path, color: '#2496ED', title: 'Docker' },
  discordpy: { path: siDiscord.path, color: '#5865F2', title: 'Discord' },
  baileys: { path: siWhatsapp.path, color: '#25D366', title: 'WhatsApp / Baileys' },
};

/**
 * Renders the authentic official brand mark for each stack module.
 * Uses official Simple Icons SVG paths for standard technologies and
 * faithful custom vector marks for Oracle, systemd, 9Router, Hermes, and Fail2ban.
 */
export const StackBrandLogo: React.FC<StackBrandLogoProps> = ({
  id,
  size = 24,
  className = '',
}) => {
  const pyGradId = useId();

  if (id === 'py') {
    // Iconic dual-tone Python blue + gold mark using official silhouette backdrop
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <defs>
          <linearGradient id={pyGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="48%" stopColor="#3776AB" />
            <stop offset="52%" stopColor="#FFD43B" />
          </linearGradient>
        </defs>
        <path d={siPython.path} fill={`url(#${pyGradId})`} />
      </svg>
    );
  }

  if (id === 'oci') {
    // Oracle iconic red oval stadium pill
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <rect
          x="1.5"
          y="6.5"
          width="21"
          height="11"
          rx="5.5"
          stroke="#F80000"
          strokeWidth="3.2"
        />
      </svg>
    );
  }

  if (id === 'systemd') {
    // systemd iconic green bracket + dot mark: [ • ]
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <path
          d="M6.5 5H3.5V19H6.5M17.5 5H20.5V19H17.5"
          stroke="#16A34A"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        <circle cx="12" cy="12" r="3" fill="#16A34A" />
      </svg>
    );
  }

  if (id === '9router') {
    // 9Router multi-route gateway node crest
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <polygon
          points="12,2 21,7 21,17 12,22 3,17 3,7"
          stroke="var(--azure)"
          strokeWidth="1.8"
          fill="var(--cobalt-soft)"
        />
        <circle cx="12" cy="9.5" r="3" stroke="var(--stark)" strokeWidth="1.8" />
        <path d="M15 9.5C15 14 12 16.5 9 17.5" stroke="var(--cobalt-flare)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'hermes') {
    // Hermes winged messenger emblem
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <path
          d="M12 3V21M12 6C9.2 6 7 4.5 4 4.5C5.2 7 7.5 8.5 10.5 8.8M12 6C14.8 6 17 4.5 20 4.5C18.8 7 16.5 8.5 13.5 8.8M9 12.5C9 10.8 15 10.8 15 12.5C15 14.2 9 14.2 9 16C9 17.5 14.5 17.5 14.5 19"
          stroke="var(--azure)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="3" r="1.4" fill="var(--stark)" />
      </svg>
    );
  }

  if (id === 'fail2ban') {
    // Fail2ban defensive security shield
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <path
          d="M12 2.5L4.5 5.5V11.5C4.5 16.4 7.7 20.6 12 22C16.3 20.6 19.5 16.4 19.5 11.5V5.5L12 2.5Z"
          stroke="#EF4444"
          strokeWidth="1.9"
          fill="rgba(239,68,68,0.16)"
        />
        <path d="M9.5 10.5H14.5V15H9.5V10.5Z" fill="#FCA5A5" />
        <path d="M10.5 10.5V9C10.5 8.2 11.2 7.5 12 7.5C12.8 7.5 13.5 8.2 13.5 9V10.5" stroke="#FCA5A5" strokeWidth="1.5" />
      </svg>
    );
  }

  const icon = SIMPLE_ICON_MAP[id];
  if (!icon) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={icon.color}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={icon.path} />
    </svg>
  );
};
