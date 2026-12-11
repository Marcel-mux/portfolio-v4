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
 * Uses official Simple Icons SVG paths for standard technologies, official
 * 9Router & Nous Research Hermes Agent marks, and custom vectors for Oracle, systemd, and Fail2ban.
 */
export const StackBrandLogo: React.FC<StackBrandLogoProps> = ({
  id,
  size = 24,
  className = '',
}) => {
  const pyGradId = useId();
  const routerGradId = useId();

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
    // Official 9Router brand badge (selfh.st / 9router)
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 512 512"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <defs>
          <linearGradient
            id={routerGradId}
            x1="0"
            y1="514"
            x2="512"
            y2="2"
            gradientUnits="userSpaceOnUse"
            gradientTransform="matrix(1 0 0 -1 0 514)"
          >
            <stop offset="0" stopColor="#f97815" />
            <stop offset="1" stopColor="#c2590a" />
          </linearGradient>
        </defs>
        <path
          d="m96 0h320c53 0 96 43 96 96v320c0 53-43 96-96 96H96c-53 0-96-43-96-96V96C0 43 43 0 96 0"
          fill={`url(#${routerGradId})`}
        />
        <path
          d="m211.6 186.6c-11.5-13.8-26.2-20.8-44.1-20.8-16.5 0-30 5.5-40.6 16.4-10.6 11-16 25.4-16 43.3 0 17.2 5 31.1 15.1 41.8s22 16.1 35.9 16.1c12.8 0 23.4-4.9 31.9-14.8-1.4 20.2-4.5 33.5-9.4 40-4.9 6.4-10.8 9.6-17.8 9.6-5.5 0-10-1.6-13.4-4.8s-5.5-8.1-6.3-14.8l-32.7 3.6c2.4 14.6 7.9 25.6 16.4 32.9s19.7 11 33.5 11c19.2 0 34.7-7.1 46.7-21.4s17.9-37.6 17.9-69.8c.1-31.7-5.6-54.5-17.1-68.3m-27.4 64.3c-4.5 5.1-9.9 7.7-16.4 7.7-6.7 0-12.4-2.7-16.9-8s-6.7-13.7-6.7-25.1c0-11.2 2.1-19.3 6.2-24.3 4.1-4.9 9.3-7.4 15.6-7.4q9.9 0 17.4 9c5 6 7.5 14.5 7.5 25.4 0 10.1-2.2 17.6-6.7 22.7m195.3 57.7c-8.5-13.7-15.3-23.3-20.3-28.6-5-5.4-11.4-10.3-19.1-14.8 15.5-2.2 27.1-7.7 34.9-16.3s11.7-19.6 11.7-32.8c0-10.4-2.6-19.7-7.7-27.8s-12-13.7-20.5-16.9-22.3-4.8-41.1-4.8h-75V343H278v-73.7h7.2c8.2 0 14.2.7 17.9 2 3.8 1.3 7.3 3.8 10.7 7.3 3.4 3.6 9.6 12.2 18.8 25.9l25.8 38.4H401zm-75.2-67.4H278v-44.8h27.8c14.4 0 23.1.2 26 .6 5.8 1 10.3 3.3 13.4 6.9 3.2 3.7 4.8 8.4 4.8 14.4q0 8-3.6 13.2c-2.4 3.5-5.7 6-10 7.5s-15 2.2-32.1 2.2"
          fill="#fff"
        />
      </svg>
    );
  }

  if (id === 'hermes') {
    // Official Nous Research Hermes Agent silhouette (nous-girl: white-line on dark, black-ink on cybernetic light)
    return (
      <span
        aria-hidden="true"
        className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
        style={{ width: size, height: size }}
      >
        <img
          src="/assets/logos/hermes-agent.webp"
          alt=""
          width={size}
          height={size}
          decoding="async"
          className="hermes-brand-mark-dark h-full w-full object-contain select-none"
        />
        <img
          src="/assets/logos/hermes-agent-light.webp"
          alt=""
          width={size}
          height={size}
          decoding="async"
          className="hermes-brand-mark-light pointer-events-none absolute inset-0 h-full w-full object-contain select-none"
        />
      </span>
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
