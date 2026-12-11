import React, { useEffect, useState } from 'react';
import {
  TECH_STACK_ROW_A,
  TECH_STACK_ROW_B,
  type StackItem,
} from '../data/portfolio';
import { CipherText } from './CipherText';
import { StackBrandLogo } from './StackBrandLogo';
import { foundationAudio } from '../audio/FoundationAudio';

interface StackMarqueeProps {
  calmFx: boolean;
}

interface BrandTypography {
  label: string;
  fontFamily: string;
  fontWeight: number;
  letterSpacing: string;
  fontStyle?: 'normal' | 'italic';
}

const BRAND_TYPOGRAPHY: Record<string, BrandTypography> = {
  py: {
    label: 'Python 3',
    fontFamily: "'Space Grotesk', 'Inter', sans-serif",
    fontWeight: 600,
    letterSpacing: '-0.01em',
  },
  ts: {
    label: 'TypeScript',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.025em',
  },
  react: {
    label: 'React 19',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 600,
    letterSpacing: '-0.015em',
  },
  next: {
    label: 'Next.js 16',
    fontFamily: "'Space Grotesk', 'Inter', sans-serif",
    fontWeight: 600,
    letterSpacing: '-0.03em',
  },
  node: {
    label: 'Node.js',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.015em',
  },
  tw: {
    label: 'tailwindcss v4',
    fontFamily: "'Space Grotesk', 'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.025em',
  },
  expo: {
    label: 'Expo Web / PWA',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  webgl: {
    label: 'WebGL2',
    fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 700,
    letterSpacing: '0.03em',
  },
  gsap: {
    label: 'GSAP + Lenis',
    fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.02em',
    fontStyle: 'italic',
  },
  motion: {
    label: 'Framer Motion',
    fontFamily: "'Space Grotesk', 'Inter', sans-serif",
    fontWeight: 600,
    letterSpacing: '-0.025em',
  },
  ws: {
    label: 'WebSockets',
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 600,
    letterSpacing: '-0.02em',
  },
  prisma: {
    label: 'Prisma + Turso',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  linux: {
    label: 'Linux (Arch / Ubuntu)',
    fontFamily: "'Space Grotesk', 'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.01em',
  },
  oci: {
    label: 'ORACLE ARM64',
    fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 700,
    letterSpacing: '0.08em',
  },
  tailscale: {
    label: 'Tailscale',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 600,
    letterSpacing: '-0.025em',
  },
  systemd: {
    label: 'systemd',
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 600,
    letterSpacing: '-0.02em',
  },
  '9router': {
    label: '9Router Gateway',
    fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  hermes: {
    label: 'Hermes Agent',
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontWeight: 600,
    letterSpacing: '0.01em',
  },
  fts5: {
    label: 'SQLite FTS5',
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 600,
    letterSpacing: '-0.015em',
  },
  mcp: {
    label: 'MCP Memory',
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 600,
    letterSpacing: '-0.01em',
  },
  docker: {
    label: 'docker',
    fontFamily: "'Space Grotesk', 'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.01em',
  },
  discordpy: {
    label: 'discord.py',
    fontFamily: "'Space Grotesk', 'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  baileys: {
    label: 'Baileys WS',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.015em',
  },
  fail2ban: {
    label: 'Fail2ban + UFW',
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 600,
    letterSpacing: '-0.01em',
  },
};

const DOMAIN_TAG_CLASS: Record<StackItem['domain'], string> = {
  CORE: 'text-[var(--silver)]',
  WEB: 'text-[var(--azure)]',
  AI: 'text-[var(--phosphor)]',
  OPS: 'text-[var(--cobalt-ink)]',
};

const ALL_ITEMS = [...TECH_STACK_ROW_A, ...TECH_STACK_ROW_B];

/**
 * Infinite Dual-Track Core & Tech Stack Telemetry Marquee (Foundation × Endfield Tactical HUD)
 * - Enlarged brand-authentic chips with original vector logos and signature brand typography
 * - Counter-scrolling GPU-accelerated tracks with edge fade masks & pause-on-hover
 * - Falls back to a static wrapped grid in MINIMAL (calmFx) or reduced-motion mode
 */
export const StackMarquee: React.FC<StackMarqueeProps> = ({ calmFx }) => {
  const [selected, setSelected] = useState<StackItem>(TECH_STACK_ROW_A[0]);
  const [selectNonce, setSelectNonce] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const staticGrid = calmFx || reducedMotion;

  const handleSelect = (item: StackItem) => {
    setSelected(item);
    setSelectNonce((n) => n + 1);
    foundationAudio.clickLock();
  };

  const renderChip = (item: StackItem, keyPrefix: string, ariaHidden = false) => {
    const active = selected.id === item.id;
    const brand = BRAND_TYPOGRAPHY[item.id];
    const isSerif = item.id === 'hermes';

    return (
      <button
        key={`${keyPrefix}-${item.id}`}
        type="button"
        tabIndex={ariaHidden ? -1 : undefined}
        aria-hidden={ariaHidden || undefined}
        onClick={() => handleSelect(item)}
        onMouseEnter={() => foundationAudio.hoverTick()}
        className={`stack-chip hud-chamfer-sm invert-interactive group/chip relative flex min-h-[44px] shrink-0 cursor-pointer items-center gap-3.5 overflow-hidden border px-5 py-3 text-left transition-colors duration-200 sm:gap-4 sm:px-6 sm:py-3.5 ${
          active
            ? 'border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--stark)]'
            : 'border-[var(--line-dark)] bg-[var(--surf-chip)] text-[var(--alabaster)] hover:border-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]'
        }`}
      >
        {/* Klein-Blue knockout flash layer on hover/focus */}
        <span aria-hidden="true" className="klein-flash-layer stack-chip-flash" />

        <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center transition-transform duration-200 group-hover/chip:scale-110 sm:h-7 sm:w-7">
          <StackBrandLogo id={item.id} size={24} />
        </span>

        <span className="relative z-10 flex flex-col leading-none">
          <span
            className={`rgb-hover whitespace-nowrap text-[var(--stark)] ${
              isSerif ? 'text-[19px] sm:text-[21px]' : 'text-[15px] sm:text-[17px]'
            }`}
            style={
              brand
                ? {
                    fontFamily: brand.fontFamily,
                    fontWeight: brand.fontWeight,
                    letterSpacing: brand.letterSpacing,
                    fontStyle: brand.fontStyle ?? 'normal',
                  }
                : undefined
            }
          >
            {brand ? brand.label : item.name}
          </span>
          <span
            className={`font-mono-tech mt-1 text-[8.5px] tracking-[0.16em] uppercase ${
              DOMAIN_TAG_CLASS[item.domain]
            }`}
          >
            [{item.domain}]
          </span>
        </span>
      </button>
    );
  };

  return (
    <div className="relative border border-[var(--line-dark)] bg-[var(--surf-abyss-90)] p-5 shadow-[inset_0_1px_0_var(--line-dark)] sm:p-6">
      {/* Header Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-dark)] pb-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--azure)] uppercase">
            CORE &amp; TECH STACK
          </span>
          <span className="font-mono-tech hud-chamfer-sm border border-[var(--line-dark)] bg-[var(--surf-void-84)] px-2.5 py-0.5 text-[9px] tracking-[0.14em] text-[var(--silver)] uppercase">
            {ALL_ITEMS.length} TOOLS
          </span>
        </div>

        <div className="font-mono-tech flex items-center gap-3 text-[10px] tracking-[0.14em] uppercase">
          <span className="hidden text-[var(--ash)] sm:inline">
            {staticGrid ? 'STATIC GRID' : 'HOVER TO PAUSE · CLICK FOR DETAILS'}
          </span>
          {!staticGrid && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="btn-tactile hud-chamfer-sm inline-flex min-h-[44px] items-center border border-[var(--line-dark-strong)] bg-[var(--surf-void-84)] px-3 py-1.5 text-[9.5px] tracking-[0.14em] text-[var(--stark)] uppercase hover:border-[var(--azure)]"
            >
              {paused ? 'RESUME MARQUEE' : 'PAUSE MARQUEE'}
            </button>
          )}
        </div>
      </div>

      {/* Marquee Tracks (or static wrap in calmFx / reduced motion) */}
      {staticGrid ? (
        <div className="flex flex-wrap gap-3">
          {ALL_ITEMS.map((item) => renderChip(item, 'calm'))}
        </div>
      ) : (
        <div className={`marquee-shell relative space-y-3.5 overflow-hidden py-1.5 ${paused ? 'marquee-paused' : ''}`}>
          {/* Edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-[var(--surf-marquee-edge)] to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-[var(--surf-marquee-edge)] to-transparent sm:w-16"
          />

          {/* Track A -> Left */}
          <div className="marquee-row overflow-hidden">
            <div className="marquee-track marquee-track-fwd flex w-max gap-3.5 pr-3.5">
              {TECH_STACK_ROW_A.map((item) => renderChip(item, 'a1'))}
              {TECH_STACK_ROW_A.map((item) => renderChip(item, 'a2', true))}
            </div>
          </div>

          {/* Track B -> Right */}
          <div className="marquee-row overflow-hidden">
            <div className="marquee-track marquee-track-rev flex w-max gap-3.5 pr-3.5">
              {TECH_STACK_ROW_B.map((item) => renderChip(item, 'b1'))}
              {TECH_STACK_ROW_B.map((item) => renderChip(item, 'b2', true))}
            </div>
          </div>
        </div>
      )}

      {/* Selected Module Telemetry Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line-dark)] pt-3">
        <div className="flex min-w-0 items-center gap-3">
          <StackBrandLogo id={selected.id} size={18} />
          <span className="font-mono-tech hud-chamfer-sm shrink-0 border border-[var(--cobalt)] bg-[var(--cobalt-soft)] px-2.5 py-0.5 text-[9.5px] tracking-[0.14em] text-[var(--stark)] uppercase">
            <CipherText
              text={selected.name}
              calmFx={calmFx}
              replayKey={selectNonce}
            />
          </span>
          <p className="truncate font-mono-tech text-[11px] tracking-[0.06em] text-[var(--silver)]">
            {selected.detail}
          </p>
        </div>

        <span className="font-mono-tech shrink-0 text-[9.5px] tracking-[0.14em] text-[var(--azure)] uppercase">
          {selected.domain}
        </span>
      </div>
    </div>
  );
};
