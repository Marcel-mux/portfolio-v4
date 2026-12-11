import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
    fontFamily: "'Outfit', 'Inter', sans-serif",
    fontWeight: 600,
    letterSpacing: '-0.015em',
  },
  ts: {
    label: 'TypeScript',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.03em',
  },
  react: {
    label: 'React 19',
    fontFamily: "'Outfit', 'Inter', sans-serif",
    fontWeight: 600,
    letterSpacing: '-0.02em',
  },
  next: {
    label: 'Next.js 16',
    fontFamily: "'Geist', 'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.035em',
  },
  node: {
    label: 'Node.js',
    fontFamily: "'Open Sans', 'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  tw: {
    label: 'tailwindcss v4',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.03em',
  },
  expo: {
    label: 'Expo Web / PWA',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.025em',
  },
  webgl: {
    label: 'WebGL2',
    fontFamily: "'Exo 2', 'Space Grotesk', sans-serif",
    fontWeight: 700,
    letterSpacing: '0.02em',
    fontStyle: 'italic',
  },
  gsap: {
    label: 'GSAP + Lenis',
    fontFamily: "'Rubik', 'Space Grotesk', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.02em',
    fontStyle: 'italic',
  },
  motion: {
    label: 'Framer Motion',
    fontFamily: "'Geist', 'Inter', sans-serif",
    fontWeight: 600,
    letterSpacing: '-0.03em',
  },
  ws: {
    label: 'WebSockets',
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 600,
    letterSpacing: '-0.02em',
  },
  prisma: {
    label: 'Prisma + Turso',
    fontFamily: "'Barlow', 'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.015em',
  },
  linux: {
    label: 'Linux (Arch / Ubuntu)',
    fontFamily: "'Ubuntu', 'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.015em',
  },
  oci: {
    label: 'ORACLE ARM64',
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 700,
    letterSpacing: '0.1em',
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
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.025em',
  },
  hermes: {
    label: 'Hermes Agent',
    fontFamily: "'Oswald', sans-serif",
    fontWeight: 600,
    letterSpacing: '0.03em',
  },
  fts5: {
    label: 'SQLite FTS5',
    fontFamily: "'Roboto Slab', Georgia, serif",
    fontWeight: 700,
    letterSpacing: '-0.015em',
  },
  mcp: {
    label: 'MCP Memory',
    fontFamily: "'Geist', 'Inter', sans-serif",
    fontWeight: 600,
    letterSpacing: '-0.02em',
  },
  docker: {
    label: 'docker',
    fontFamily: "'Montserrat', 'Open Sans', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  discordpy: {
    label: 'discord.py',
    fontFamily: "'Rubik', 'Inter', sans-serif",
    fontWeight: 700,
    letterSpacing: '-0.025em',
  },
  baileys: {
    label: 'Baileys WS',
    fontFamily: "'Open Sans', 'Inter', sans-serif",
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

const pickRandomFromPool = (pool: StackItem[], excludeId?: string): StackItem => {
  const candidates = excludeId ? pool.filter((item) => item.id !== excludeId) : pool;
  const source = candidates.length > 0 ? candidates : pool;
  return source[Math.floor(Math.random() * source.length)] ?? ALL_ITEMS[0];
};

/** Returns IDs of stack chips currently visible inside the marquee window. */
const getVisibleStackIds = (
  shell: HTMLDivElement | null,
  requireInViewport = true
): Set<string> => {
  const visibleIds = new Set<string>();
  if (!shell) return visibleIds;
  const shellRect = shell.getBoundingClientRect();
  if (shellRect.width <= 0) return visibleIds;
  if (
    requireInViewport &&
    (shellRect.bottom <= 0 || shellRect.top >= window.innerHeight)
  ) {
    return visibleIds;
  }

  const edgePad = Math.min(28, shellRect.width * 0.08);
  const leftBound = shellRect.left + edgePad;
  const rightBound = shellRect.right - edgePad;

  shell.querySelectorAll<HTMLButtonElement>('[data-stack-id]').forEach((btn) => {
    const r = btn.getBoundingClientRect();
    const overlap = Math.min(r.right, rightBound) - Math.max(r.left, leftBound);
    if (overlap > Math.min(48, r.width * 0.45)) {
      const id = btn.dataset.stackId;
      if (id) visibleIds.add(id);
    }
  });

  return visibleIds;
};

/**
 * Infinite Dual-Track Core & Tech Stack Telemetry Marquee (Foundation × Endfield Tactical HUD)
 * - Enlarged brand-authentic chips with original vector logos and signature brand typography
 * - Counter-scrolling continuous GPU-accelerated tracks with edge fade masks
 * - Updates telemetry details on hover/focus and randomly cycles only visible modules when idle
 * - Falls back to a static wrapped grid in MINIMAL (calmFx) or reduced-motion mode
 */
export const StackMarquee: React.FC<StackMarqueeProps> = ({ calmFx }) => {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const initializedVisibleRef = useRef(false);
  const [{ item: selected, nonce: selectNonce }, setSelection] = useState<{
    item: StackItem;
    nonce: number;
  }>(() => ({ item: TECH_STACK_ROW_A[0], nonce: 0 }));
  const [isInspecting, setIsInspecting] = useState(false);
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

  useLayoutEffect(() => {
    if (staticGrid || initializedVisibleRef.current) return;
    initializedVisibleRef.current = true;
    const visibleIds = getVisibleStackIds(shellRef.current, false);
    const visiblePool = ALL_ITEMS.filter((item) => visibleIds.has(item.id));
    if (visiblePool.length > 0) {
      setSelection({ item: pickRandomFromPool(visiblePool), nonce: 0 });
    }
  }, [staticGrid]);

  useEffect(() => {
    if (staticGrid || isInspecting) return;

    const pickNextVisible = (onlyIfOffscreen: boolean) => {
      if (document.hidden) return;
      const visibleIds = getVisibleStackIds(shellRef.current, !onlyIfOffscreen);
      if (visibleIds.size === 0) return;
      const visiblePool = ALL_ITEMS.filter((item) => visibleIds.has(item.id));
      if (visiblePool.length === 0) return;
      setSelection((prev) => {
        if (onlyIfOffscreen && visibleIds.has(prev.item.id)) return prev;
        return {
          item: pickRandomFromPool(visiblePool, prev.item.id),
          nonce: prev.nonce + 1,
        };
      });
    };

    const id = window.setInterval(() => pickNextVisible(false), 2600);
    const shellEl = shellRef.current;
    const io =
      shellEl && typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) {
                pickNextVisible(true);
              }
            },
            { threshold: 0.05 }
          )
        : null;
    if (shellEl && io) io.observe(shellEl);

    return () => {
      window.clearInterval(id);
      io?.disconnect();
    };
  }, [staticGrid, isInspecting, selected.id]);

  const inspectItem = (item: StackItem, withHoverSfx: boolean) => {
    setIsInspecting(true);
    setSelection((prev) =>
      prev.item.id === item.id ? prev : { item, nonce: prev.nonce + 1 }
    );
    if (withHoverSfx) foundationAudio.hoverTick();
  };

  const handleSelect = (item: StackItem) => {
    setSelection((prev) =>
      prev.item.id === item.id ? prev : { item, nonce: prev.nonce + 1 }
    );
    foundationAudio.clickLock();
  };

  const renderChip = (item: StackItem, keyPrefix: string, ariaHidden = false) => {
    const active = selected.id === item.id;
    const brand = BRAND_TYPOGRAPHY[item.id];
    const isHermes = item.id === 'hermes';

    return (
      <button
        key={`${keyPrefix}-${item.id}`}
        type="button"
        data-stack-id={item.id}
        tabIndex={ariaHidden ? -1 : undefined}
        aria-hidden={ariaHidden || undefined}
        onClick={() => handleSelect(item)}
        onMouseEnter={() => inspectItem(item, true)}
        onMouseLeave={() => setIsInspecting(false)}
        onFocus={() => inspectItem(item, false)}
        onBlur={() => setIsInspecting(false)}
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
              isHermes ? 'text-[17px] uppercase sm:text-[19px]' : 'text-[15px] sm:text-[17px]'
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

        <span className="font-mono-tech hidden text-[10px] tracking-[0.14em] text-[var(--ash)] uppercase sm:inline">
          {staticGrid ? 'STATIC GRID' : 'HOVER FOR DETAILS'}
        </span>
      </div>

      {/* Marquee Tracks (or static wrap in calmFx / reduced motion) */}
      {staticGrid ? (
        <div className="flex flex-wrap gap-3">
          {ALL_ITEMS.map((item) => renderChip(item, 'calm'))}
        </div>
      ) : (
        <div ref={shellRef} className="marquee-shell relative space-y-3.5 overflow-hidden py-1.5">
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
