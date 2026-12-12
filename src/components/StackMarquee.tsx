import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  TECH_STACK_ROW_A,
  TECH_STACK_ROW_B,
  type StackItem,
} from '../data/portfolio';
import { CipherText } from './CipherText';
import { StackBrandLogo } from './StackBrandLogo';
import { foundationAudio } from '../audio/FoundationAudio';
import { useSlidingIndicator, type SlidingIndicatorRect } from '../hooks/useSlidingIndicator';
import { SlidingIndicator } from './SlidingIndicator';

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
const EMPTY_RECT: SlidingIndicatorRect = { left: 0, top: 0, width: 0, height: 0, ready: false };
const GLIDE_DURATION_MS = 360;

/** Evaluates CSS cubic-bezier(0.22, 1, 0.36, 1) to match useSlidingIndicator's glide curve in rAF. */
const easeOutGlide = (t: number): number => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  let u = t;
  for (let i = 0; i < 4; i++) {
    const inv = 1 - u;
    const x = 3 * inv * inv * u * 0.22 + 3 * inv * u * u * 0.36 + u * u * u;
    const dx = 3 * inv * inv * 0.22 + 6 * inv * u * 0.14 + 3 * u * u * 0.64;
    if (Math.abs(dx) < 1e-5) break;
    u = Math.min(1, Math.max(0, u - (x - t) / dx));
  }
  return 1 - (1 - u) ** 3;
};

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
  const marqueeIndicatorRef = useRef<HTMLSpanElement | null>(null);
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
  const staticTabs = useSlidingIndicator<HTMLButtonElement>(selected.id, staticGrid);

  const selectedIdRef = useRef(selected.id);
  const prevMarqueeIdRef = useRef<string | null>(null);
  const preferredBtnRef = useRef<HTMLButtonElement | null>(null);
  const hasShownIndicatorRef = useRef(false);
  const displayedRectRef = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const glideRef = useRef({
    active: false,
    start: 0,
    from: { x: 0, y: 0, w: 0, h: 0 },
  });
  const slideTimerRef = useRef<number | null>(null);
  const inViewRef = useRef(false);

  useLayoutEffect(() => {
    if (staticGrid || initializedVisibleRef.current) return;
    initializedVisibleRef.current = true;
    const visibleIds = getVisibleStackIds(shellRef.current, false);
    const visiblePool = ALL_ITEMS.filter((item) => visibleIds.has(item.id));
    if (visiblePool.length > 0) {
      setSelection({ item: pickRandomFromPool(visiblePool), nonce: 0 });
    }
  }, [staticGrid]);

  // Trigger glide + glitch-invert whenever active chip changes in marquee mode
  useLayoutEffect(() => {
    selectedIdRef.current = selected.id;
    if (staticGrid) {
      hasShownIndicatorRef.current = false;
      prevMarqueeIdRef.current = null;
      glideRef.current.active = false;
      return;
    }

    if (prevMarqueeIdRef.current === null) {
      prevMarqueeIdRef.current = selected.id;
      return;
    }
    if (prevMarqueeIdRef.current === selected.id) return;
    prevMarqueeIdRef.current = selected.id;

    if (hasShownIndicatorRef.current) {
      glideRef.current = {
        active: true,
        start: performance.now(),
        from: { ...displayedRectRef.current },
      };
    }

    const ind = marqueeIndicatorRef.current;
    if (!ind) return;
    if (slideTimerRef.current !== null) {
      window.clearTimeout(slideTimerRef.current);
    }
    delete ind.dataset.sliding;
    void ind.offsetWidth;
    ind.dataset.sliding = 'true';
    slideTimerRef.current = window.setTimeout(() => {
      delete ind.dataset.sliding;
      slideTimerRef.current = null;
    }, 210);
  }, [selected.id, staticGrid]);

  useEffect(() => {
    return () => {
      if (slideTimerRef.current !== null) {
        window.clearTimeout(slideTimerRef.current);
      }
    };
  }, []);

  // 60fps SlidingIndicator tracker synchronized with counter-scrolling marquee tracks
  useEffect(() => {
    if (staticGrid) return;

    let raf = 0;
    const syncFrame = (now: number) => {
      const shell = shellRef.current;
      const ind = marqueeIndicatorRef.current;
      if (!shell || !ind) return;

      const shellRect = shell.getBoundingClientRect();
      if (shellRect.width <= 0) return;

      const candidates = shell.querySelectorAll<HTMLButtonElement>(
        `[data-stack-id="${selectedIdRef.current}"]`
      );
      let targetBtn: HTMLButtonElement | null = null;
      const pref = preferredBtnRef.current;
      if (pref && pref.isConnected && pref.dataset.stackId === selectedIdRef.current) {
        const pr = pref.getBoundingClientRect();
        if (pr.right >= shellRect.left - pr.width && pr.left <= shellRect.right + pr.width) {
          targetBtn = pref;
        }
      }

      if (!targetBtn) {
        const shellCenter = shellRect.left + shellRect.width / 2;
        let bestDist = Infinity;
        candidates.forEach((btn) => {
          const r = btn.getBoundingClientRect();
          const dist = Math.abs(r.left + r.width / 2 - shellCenter);
          if (dist < bestDist) {
            bestDist = dist;
            targetBtn = btn;
          }
        });
      }

      if (!targetBtn) {
        ind.style.opacity = '0';
        return;
      }

      const btnRect = targetBtn.getBoundingClientRect();
      const tx = btnRect.left - shellRect.left;
      const ty = btnRect.top - shellRect.top;
      const tw = btnRect.width;
      const th = btnRect.height;

      let x = tx;
      let y = ty;
      let w = tw;
      let h = th;

      if (!hasShownIndicatorRef.current) {
        hasShownIndicatorRef.current = true;
      } else if (glideRef.current.active) {
        const raw = (now - glideRef.current.start) / GLIDE_DURATION_MS;
        if (raw >= 1) {
          glideRef.current.active = false;
        } else {
          const e = easeOutGlide(raw);
          const { from } = glideRef.current;
          x = from.x + (tx - from.x) * e;
          y = from.y + (ty - from.y) * e;
          w = from.w + (tw - from.w) * e;
          h = from.h + (th - from.h) * e;
        }
      }

      displayedRectRef.current = { x, y, w, h };
      ind.style.width = `${w}px`;
      ind.style.height = `${h}px`;
      ind.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ind.style.opacity = '1';
    };

    const tick = (now: number) => {
      raf = 0;
      if (!inViewRef.current || document.hidden) return;
      syncFrame(now);
      raf = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!raf && inViewRef.current && !document.hidden) {
        syncFrame(performance.now());
        raf = requestAnimationFrame(tick);
      }
    };

    const shellEl = shellRef.current;
    if (shellEl) {
      const r = shellEl.getBoundingClientRect();
      inViewRef.current = r.bottom > 0 && r.top < window.innerHeight;
    }
    syncFrame(performance.now());
    startLoop();

    const io =
      shellEl && typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inViewRef.current = entries.some((e) => e.isIntersecting);
              if (inViewRef.current) {
                startLoop();
              } else if (raf) {
                cancelAnimationFrame(raf);
                raf = 0;
              }
            },
            { threshold: 0.02 }
          )
        : null;
    if (shellEl && io) io.observe(shellEl);

    const onVisibility = () => {
      if (document.hidden && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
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
        preferredBtnRef.current = null;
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

  const inspectItem = (item: StackItem, btn: HTMLButtonElement, withHoverSfx: boolean) => {
    preferredBtnRef.current = btn;
    setIsInspecting(true);
    setSelection((prev) =>
      prev.item.id === item.id ? prev : { item, nonce: prev.nonce + 1 }
    );
    if (withHoverSfx) foundationAudio.hoverTick();
  };

  const handleSelect = (item: StackItem, btn: HTMLButtonElement) => {
    preferredBtnRef.current = btn;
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
        ref={keyPrefix === 'calm' ? (el) => staticTabs.setItemRef(item.id, el) : undefined}
        type="button"
        data-stack-id={item.id}
        tabIndex={ariaHidden ? -1 : undefined}
        aria-hidden={ariaHidden || undefined}
        onClick={(e) => handleSelect(item, e.currentTarget)}
        onMouseEnter={(e) => inspectItem(item, e.currentTarget, true)}
        onMouseLeave={() => setIsInspecting(false)}
        onFocus={(e) => inspectItem(item, e.currentTarget, false)}
        onBlur={() => setIsInspecting(false)}
        className={`stack-chip hud-chamfer-sm invert-interactive group/chip relative z-10 flex min-h-[44px] shrink-0 cursor-pointer items-center gap-3.5 overflow-hidden border px-5 py-3 text-left transition-colors duration-200 sm:gap-4 sm:px-6 sm:py-3.5 ${
          active
            ? 'border-transparent bg-transparent text-[var(--stark)]'
            : 'border-[var(--line-dark)] bg-[var(--surf-chip)] text-[var(--alabaster)] hover:border-[var(--line-dark-strong)] hover:text-[var(--stark)]'
        }`}
      >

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
        <div ref={staticTabs.containerRef} className="relative flex flex-wrap gap-3">
          <SlidingIndicator
            indicatorRef={staticTabs.indicatorRef}
            rect={staticTabs.rect}
            calmFx={calmFx}
          />
          {ALL_ITEMS.map((item) => renderChip(item, 'calm'))}
        </div>
      ) : (
        <div ref={shellRef} className="marquee-shell relative space-y-3.5 overflow-hidden py-1.5">
          <SlidingIndicator
            indicatorRef={marqueeIndicatorRef}
            rect={EMPTY_RECT}
            calmFx={calmFx}
            manualPosition
          />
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
          <div className="marquee-row relative z-10 overflow-hidden">
            <div className="marquee-track marquee-track-fwd flex w-max gap-3.5 pr-3.5">
              {TECH_STACK_ROW_A.map((item) => renderChip(item, 'a1'))}
              {TECH_STACK_ROW_A.map((item) => renderChip(item, 'a2', true))}
            </div>
          </div>

          {/* Track B -> Right */}
          <div className="marquee-row relative z-10 overflow-hidden">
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
