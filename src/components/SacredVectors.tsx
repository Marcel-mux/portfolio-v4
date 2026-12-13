import React, { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Custom Constructivist Foundation Glyph Alphabet (Frames 08, 10, 14, 15, 18)
 * Crisp monoline angular vector strokes rendered cleanly at any DPI.
 */
const GLYPH_PATHS: Record<string, string> = {
  A: 'M2 18 L8 2 L14 18 M5 12 H11 M8 2 V6',
  B: 'M2 2 V18 H12 L14 14 V11 L10 10 L14 8 V5 L11 2 Z M2 10 H10',
  C: 'M14 5 L11 2 H5 L2 5 V15 L5 18 H11 L14 15 M7 8 V12',
  D: 'M2 2 V18 H10 L14 14 V6 L10 2 Z M6 7 V13',
  E: 'M14 2 H2 V18 H14 M2 10 H11 M11 6 V14',
  F: 'M14 2 H2 V18 M2 10 H11 M10 6 V10',
  G: 'M14 4 L11 2 H5 L2 5 V15 L5 18 H14 V10 H8',
  H: 'M2 2 V18 M14 2 V18 M2 10 H14 M8 6 V14',
  I: 'M4 2 H12 M8 2 V18 M4 18 H12',
  J: 'M12 2 V14 L9 18 H4 L2 15 M7 2 H14',
  K: 'M2 2 V18 M14 2 L4 10 L14 18 M9 10 H14',
  L: 'M3 2 V18 H14 M3 14 H8',
  M: 'M2 18 V2 L8 11 L14 2 V18 M8 14 V18',
  N: 'M2 18 V2 L14 18 V2 M6 10 H10',
  O: 'M5 2 H11 L14 5 V15 L11 18 H5 L2 15 V5 Z M8 6 V14',
  P: 'M2 18 V2 H12 L14 5 V9 L11 11 H2',
  Q: 'M5 2 H11 L14 5 V14 L10 18 H5 L2 15 V5 Z M9 12 L15 18',
  R: 'M2 18 V2 H12 L14 5 V9 L11 11 H2 M9 11 L14 18',
  S: 'M14 4 L11 2 H5 L2 5 V8 L14 12 V15 L11 18 H5 L2 16',
  T: 'M1 2 H15 M8 2 V18 M5 18 H11',
  U: 'M2 2 V15 L5 18 H11 L14 15 V2 M8 7 V13',
  V: 'M2 2 L8 18 L14 2 M5 6 H11',
  W: 'M1 2 L4 18 L8 9 L12 18 L15 2',
  X: 'M2 2 L14 18 M14 2 L2 18 M5 10 H11',
  Y: 'M2 2 L8 10 L14 2 M8 10 V18 M5 18 H11',
  Z: 'M2 2 H14 L2 18 H14 M6 10 H10',
  '0': 'M4 2 H12 L14 5 V15 L12 18 H4 L2 15 V5 Z M5 14 L11 6',
  '1': 'M5 5 L8 2 V18 M4 18 H12',
  '2': 'M2 5 L5 2 H11 L14 5 V8 L2 18 H14',
  '3': 'M2 4 L5 2 H11 L14 5 V8 L10 10 L14 12 V15 L11 18 H5 L2 16',
  '4': 'M11 18 V2 L2 12 H14',
  '5': 'M14 2 H3 V9 H11 L14 12 V15 L11 18 H4 L2 16',
  '6': 'M13 4 L10 2 H5 L2 5 V15 L5 18 H11 L14 15 V11 L11 9 H2',
  '7': 'M2 2 H14 L6 18 M6 10 H12',
  '8': 'M4 2 H12 L14 5 V8 L11 10 L14 12 V15 L12 18 H4 L2 15 V12 L5 10 L2 8 V5 Z',
  '9': 'M14 15 L11 18 H5 L2 16 M14 15 V5 L11 2 H5 L2 5 V9 L5 11 H14',
  '-': 'M3 10 H13',
  '/': 'M13 2 L3 18',
};

const SVG_CIPHER_POOL = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789-/';

export const FoundationCipherSVG: React.FC<{
  text: string;
  height?: number;
  className?: string;
  strokeWidth?: number;
  calmFx?: boolean;
  ready?: boolean;
  replayKey?: number;
  triggerOnHover?: boolean;
  accentColor?: string;
  onStep?: () => void;
}> = ({
  text,
  height = 18,
  className = '',
  strokeWidth = 1.9,
  calmFx = false,
  ready = true,
  replayKey = 0,
  triggerOnHover = false,
  accentColor = 'var(--azure)',
  onStep,
}) => {
  const upperText = text.toUpperCase();
  const [displayText, setDisplayText] = useState(upperText);
  const [lockedCount, setLockedCount] = useState(upperText.length);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const hasPlayedRef = useRef(false);
  const prevTextRef = useRef(upperText);
  const onStepRef = useRef(onStep);

  useEffect(() => {
    onStepRef.current = onStep;
  }, [onStep]);

  const runDecode = useCallback(() => {
    const reduced =
      calmFx ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    if (reduced) {
      setDisplayText(upperText);
      setLockedCount(upperText.length);
      return;
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const start = performance.now();
    const duration = Math.min(1025, Math.max(575, upperText.length * 95));
    let lastSwap = 0;
    let lastSoundStep = -1;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const nextLocked = Math.floor(progress * upperText.length);

      if (progress < 1 && now - lastSwap < 48) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      lastSwap = now;

      if (onStepRef.current && nextLocked > lastSoundStep) {
        lastSoundStep = nextLocked;
        onStepRef.current();
      }

      let nextStr = '';
      for (let i = 0; i < upperText.length; i++) {
        const ch = upperText[i];
        if (ch === ' ' || i < nextLocked) {
          nextStr += ch;
        } else {
          nextStr += SVG_CIPHER_POOL[Math.floor(Math.random() * SVG_CIPHER_POOL.length)];
        }
      }

      setDisplayText(nextStr);
      setLockedCount(nextLocked);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayText(upperText);
        setLockedCount(upperText.length);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [upperText, calmFx]);

  useEffect(() => {
    if (prevTextRef.current !== upperText) {
      prevTextRef.current = upperText;
      hasPlayedRef.current = false;
    }
    setDisplayText(upperText);
    setLockedCount(upperText.length);

    const node = svgRef.current;
    if (!node || calmFx || !ready) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          runDecode();
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(node);

    return () => {
      io.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [upperText, calmFx, ready, runDecode]);

  useEffect(() => {
    if (replayKey > 0 && ready && !calmFx) {
      hasPlayedRef.current = true;
      runDecode();
    }
  }, [replayKey, ready, calmFx, runDecode]);

  const chars = displayText.split('');
  const step = 20;
  const width = Math.max(20, upperText.length * step);

  return (
    <svg
      ref={svgRef}
      height={height}
      viewBox={`0 0 ${width} 20`}
      fill="none"
      onMouseEnter={triggerOnHover ? runDecode : undefined}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {chars.map((ch, idx) => {
        const d = GLYPH_PATHS[ch];
        if (!d) return null;
        const isLocked = idx < lockedCount;
        const isFrontier = idx === lockedCount && lockedCount < upperText.length;
        return (
          <path
            key={idx}
            d={d}
            transform={`translate(${idx * step + 2}, 0)`}
            stroke={isFrontier ? accentColor : 'currentColor'}
            strokeOpacity={isLocked ? 1 : isFrontier ? 0.95 : 0.65}
            strokeWidth={strokeWidth}
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        );
      })}
    </svg>
  );
};

/**
 * 4-Corner Symmetrical Y-Viewfinder Reticles (Frames 12, 13, 18)
 */
export const YReticles: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = 'currentColor',
}) => (
  <div
    className={`pointer-events-none absolute inset-0 z-20 ${className}`}
    aria-hidden="true"
  >
    {[
      'top-3 left-3',
      'top-3 right-3',
      'bottom-3 left-3',
      'bottom-3 right-3',
    ].map((pos) => (
      <svg
        key={pos}
        className={`absolute ${pos}`}
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
      >
        <path
          d="M2 2 L6 6 L10 2 M6 6 V11"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      </svg>
    ))}
  </div>
);

/**
 * Floating Klein-Blue Square Sigil Tiles (Frame 19)
 */
export const KleinSigilTile: React.FC<{
  variant: 'orbital' | 'vesica' | 'eclipse' | 'shield' | 'matrix' | 'lattice';
  size?: number;
  className?: string;
}> = ({ variant, size = 40, className = '' }) => {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center bg-[var(--cobalt)] text-[var(--on-accent)] transition-transform duration-300 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none">
        {variant === 'orbital' && (
          <>
            <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="12" cy="12" r="2.2" fill="currentColor" />
            <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.1" />
          </>
        )}
        {variant === 'vesica' && (
          <>
            <path d="M12 2 C18 7 18 17 12 22 C6 17 6 7 12 2 Z" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.4" />
          </>
        )}
        {variant === 'eclipse' && (
          <>
            <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth="1.8" />
            <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="18.5" cy="5.5" r="2" fill="currentColor" />
          </>
        )}
        {variant === 'shield' && (
          <>
            <path d="M12 2 L20 6 V12 C20 17 16 20 12 22 C8 20 4 17 4 12 V6 Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M9 12 L11 14 L15.5 9.5" stroke="currentColor" strokeWidth="1.6" />
          </>
        )}
        {variant === 'matrix' && (
          <>
            <rect x="4" y="4" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
            <rect x="14" y="4" width="6" height="6" fill="currentColor" />
            <rect x="4" y="14" width="6" height="6" fill="currentColor" />
            <rect x="14" y="14" width="6" height="6" stroke="currentColor" strokeWidth="1.5" />
          </>
        )}
        {variant === 'lattice' && (
          <>
            <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="currentColor" strokeWidth="1.5" />
            <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="1.1" />
            <line x1="3" y1="7" x2="21" y2="17" stroke="currentColor" strokeWidth="1.1" />
          </>
        )}
      </svg>
    </span>
  );
};

/**
 * Horizontal Black Audio-Waveform Tear (Frames 05 & 11)
 */
export const WaveformSlashSVG: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1200 120"
    fill="none"
    preserveAspectRatio="none"
    className={`w-full ${className}`}
    aria-hidden="true"
  >
    <path
      d="M0 60 L120 59 L185 52 L240 66 L310 42 L370 79 L435 28 L490 92 L545 14 L600 108 L655 18 L715 96 L775 34 L840 82 L905 46 L980 68 L1060 55 L1200 60 L1060 64 L980 54 L905 74 L840 40 L775 88 L715 26 L655 102 L600 12 L545 106 L490 28 L435 90 L370 42 L310 78 L240 54 L185 66 L120 61 Z"
      fill="#04060C"
    />
  </svg>
);

/**
 * Endfield-style 4-Corner L-Brackets ([ ]) for tactical terminal framing.
 * Automatically triggers a crisp 420ms stepped glitch-reveal sequence on its
 * containing box when scrolled into view or mounted (disabled in calm/reduced-motion).
 */
export const TacticalBrackets: React.FC<{
  className?: string;
  color?: string;
  size?: number;
  inset?: string;
  reveal?: boolean;
  ready?: boolean;
}> = ({
  className = '',
  color = 'var(--azure)',
  size = 9,
  inset = '0px',
  reveal = true,
  ready = true,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<'idle' | 'glitching' | 'locked'>(
    reveal ? 'idle' : 'locked'
  );

  useEffect(() => {
    if (!reveal) {
      setPhase('locked');
      return;
    }

    if (!ready) {
      setPhase('idle');
      return;
    }

    const isCalm = document.documentElement.dataset.calm === 'true';
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isCalm || reduced) {
      setPhase('locked');
      return;
    }

    const node = rootRef.current;
    const host = node?.parentElement ?? node;
    if (!host) return;

    let timer = 0;
    let triggered = false;

    const triggerGlitch = () => {
      if (triggered) return;
      triggered = true;
      setPhase('glitching');
      if (node?.parentElement) {
        node.parentElement.classList.add('hud-box-glitch-reveal');
      }
      timer = window.setTimeout(() => {
        if (node?.parentElement) {
          node.parentElement.classList.remove('hud-box-glitch-reveal');
        }
        setPhase('locked');
      }, 720);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            triggerGlitch();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -4% 0px' }
    );

    observer.observe(host);

    return () => {
      observer.disconnect();
      if (timer) window.clearTimeout(timer);
      if (node?.parentElement) {
        node.parentElement.classList.remove('hud-box-glitch-reveal');
      }
    };
  }, [reveal, ready]);

  const snapClass = phase === 'glitching' ? 'hud-bracket-snap' : '';

  return (
    <div
      ref={rootRef}
      className={`pointer-events-none absolute z-20 ${className}`}
      style={{ inset }}
      aria-hidden="true"
    >
      {phase === 'glitching' && <span className="hud-glitch-scan-layer" />}
      <span
        className={`absolute top-0 left-0 border-t-2 border-l-2 ${snapClass}`}
        style={{ width: size, height: size, borderColor: color }}
      />
      <span
        className={`absolute top-0 right-0 border-t-2 border-r-2 ${snapClass}`}
        style={{ width: size, height: size, borderColor: color }}
      />
      <span
        className={`absolute bottom-0 left-0 border-b-2 border-l-2 ${snapClass}`}
        style={{ width: size, height: size, borderColor: color }}
      />
      <span
        className={`absolute right-0 bottom-0 border-r-2 border-b-2 ${snapClass}`}
        style={{ width: size, height: size, borderColor: color }}
      />
    </div>
  );
};

const MT_MONOGRAM_M =
  'M 6 21 L 19.9 21 L 36.5 45.4 L 39.9 40.2 L 56.1 40.2 L 36.5 69.4 L 18.2 41.5 L 18.2 79 L 6 79 Z';
const MT_MONOGRAM_T =
  'M 52.6 21 L 94 21 L 84.9 33.6 L 72.2 33.6 L 72.2 64.1 L 60 79 L 60 33.6 L 44.3 33.6 Z';

/**
 * Primary Marcel-Mux (MT) Brand Monogram SVG
 * Chromatic angular geometric M+T mark matching the signature Foundation glitch monogram.
 */
export const MuxBrandLogo: React.FC<{
  id?: string;
  size?: number;
  className?: string;
}> = ({ id, size = 24, className = '' }) => {
  const width = Math.round(size * (94 / 64));

  return (
    <svg
      id={id}
      width={width}
      height={size}
      viewBox="3 18 94 64"
      fill="none"
      aria-hidden="true"
      className={`mux-brand-svg shrink-0 overflow-visible ${className}`}
    >
      <g transform="translate(-1.15 0)">
        <path d={MT_MONOGRAM_M} fill="var(--brand-mt-c, #00E5FF)" />
        <path d={MT_MONOGRAM_T} fill="var(--brand-mt-c, #00E5FF)" />
      </g>
      <g transform="translate(1.15 0)">
        <path d={MT_MONOGRAM_M} fill="var(--brand-mt-m, #FF1457)" />
        <path d={MT_MONOGRAM_T} fill="var(--brand-mt-m, #FF1457)" />
      </g>
      <g>
        <path d={MT_MONOGRAM_M} fill="var(--stark)" />
        <path d={MT_MONOGRAM_T} fill="var(--stark)" />
      </g>
    </svg>
  );
};
