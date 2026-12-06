import React from 'react';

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

export const FoundationCipherSVG: React.FC<{
  text: string;
  height?: number;
  className?: string;
  strokeWidth?: number;
}> = ({ text, height = 18, className = '', strokeWidth = 1.9 }) => {
  const chars = text.toUpperCase().split('');
  const step = 20;
  const width = Math.max(20, chars.length * step);

  return (
    <svg
      height={height}
      viewBox={`0 0 ${width} 20`}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {chars.map((ch, idx) => {
        const d = GLYPH_PATHS[ch];
        if (!d) return null;
        return (
          <path
            key={`${ch}-${idx}`}
            d={d}
            transform={`translate(${idx * step + 2}, 0)`}
            stroke="currentColor"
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
 * Left Sticky Architectural Vesica Piscis Totem Spine (Frames 08 & 09)
 * Animated live as Act II's sacred scroll-loading gauge:
 * - Cobalt/Azure plasma core fills smoothly from 0% -> 100% along the spine
 * - Vesica astrolabe ring rotates scrubbed to scroll progress
 * - Wireframe crosshair tracks current scroll elevation
 * - Graduated construct checkpoint nodes illuminate sequentially
 */
export const VesicaTotemSpine: React.FC<{
  className?: string;
  progress?: number;
  activeIndex?: number;
  totalItems?: number;
  compact?: boolean;
}> = ({
  className = '',
  progress = 0,
  activeIndex = 0,
  totalItems = 6,
  compact = false,
}) => {
  const clamped = Math.min(1, Math.max(0, progress));
  const fillH = Math.round(clamped * 540);
  const crosshairY = Math.round(28 + clamped * 484);
  const rotDeg = Math.round(clamped * 360);
  const pct = String(Math.round(clamped * 100)).padStart(3, '0');

  if (compact) {
    return (
      <div
        className={`pointer-events-none relative flex h-full flex-col items-center justify-between select-none ${className}`}
        aria-hidden="true"
      >
        <span className="font-mono-tech text-[8.5px] tracking-[0.14em] text-[var(--azure)]">
          {pct}%
        </span>
        <svg
          width="30"
          height="320"
          viewBox="0 0 36 360"
          fill="none"
          className="h-full max-h-[340px] w-[30px]"
        >
          {/* Stark white base rail */}
          <rect x="11" y="0" width="14" height="360" fill="#FFFFFF" opacity="0.92" />
          {/* Live Cobalt loading fill bar */}
          <rect x="11" y="0" width="14" height={Math.round(clamped * 360)} fill="#1B42FF" />
          {/* Central glowing azure spine */}
          <line x1="18" y1="0" x2="18" y2="360" stroke="#04060C" strokeWidth="1" />
          <line
            x1="18"
            y1="0"
            x2="18"
            y2={Math.round(clamped * 360)}
            stroke="#38B6FF"
            strokeWidth="2.2"
          />

          {/* Top rotating Vesica mini-astrolabe */}
          <g style={{ transformOrigin: '18px 46px', transform: `rotate(${rotDeg}deg)` }}>
            <circle cx="18" cy="46" r="13" stroke="#04060C" strokeWidth="1.2" fill="none" />
            <circle cx="18" cy="33" r="2.2" fill="#38B6FF" />
          </g>
          <path d="M18 22 C28 36 28 56 18 70 C8 56 8 36 18 22 Z" stroke="#04060C" strokeWidth="1.2" fill="none" />

          {/* Construct checkpoint nodes */}
          {Array.from({ length: totalItems }).map((_, idx) => {
            const ny = 96 + (totalItems > 1 ? (idx / (totalItems - 1)) * 224 : 112);
            const passed = idx <= activeIndex;
            const current = idx === activeIndex;
            return (
              <g key={idx}>
                <line x1="4" y1={ny} x2="32" y2={ny} stroke={current ? '#38B6FF' : '#04060C'} strokeWidth={current ? 1.6 : 0.9} />
                <rect
                  x="14"
                  y={ny - 4}
                  width="8"
                  height="8"
                  transform={`rotate(45 18 ${ny})`}
                  fill={current ? '#2CF2C4' : passed ? '#FFFFFF' : '#04060C'}
                  stroke="#04060C"
                  strokeWidth="1"
                />
              </g>
            );
          })}

          {/* Scrubbing laser needle */}
          <line
            x1="0"
            y1={Math.round(clamped * 360)}
            x2="36"
            y2={Math.round(clamped * 360)}
            stroke="#2CF2C4"
            strokeWidth="1.8"
          />
        </svg>
        <span className="font-mono-tech text-[8.5px] tracking-[0.12em] text-[var(--ash)]">
          0{activeIndex + 1}/0{totalItems}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none relative flex flex-col items-center gap-2 select-none ${className}`}
      aria-hidden="true"
    >
      <span className="font-mono-tech text-[9.5px] tracking-[0.16em] text-[var(--azure)]">
        LOAD {pct}%
      </span>

      <svg
        width="76"
        height="540"
        viewBox="0 0 76 540"
        fill="none"
        className="h-auto max-h-[calc(100svh-180px)] w-full"
      >
        <defs>
          <clipPath id="totem-fill-clip">
            <rect x="19" y="0" width="38" height={fillH} />
          </clipPath>
        </defs>

        {/* Distressed stark white vertical monolith strip */}
        <rect x="21" y="0" width="34" height="540" fill="#FFFFFF" />
        <rect x="14" y="0" width="2" height="540" fill="#FFFFFF" opacity="0.55" />
        <rect x="60" y="0" width="1.5" height="540" fill="#FFFFFF" opacity="0.4" />

        {/* Live Klein-Blue Scroll Loading Fill inside the pillar */}
        <rect x="21" y="0" width="34" height={fillH} fill="#1B42FF" opacity="0.92" />
        <line x1="14" y1="0" x2="14" y2={fillH} stroke="#38B6FF" strokeWidth="2" />

        {/* Stipple erosion dots */}
        <g fill="#04060C" opacity="0.45">
          <circle cx="25" cy="42" r="1.4" />
          <circle cx="49" cy="64" r="1.2" />
          <circle cx="28" cy="112" r="1.8" />
          <circle cx="47" cy="196" r="1.5" />
          <circle cx="26" cy="310" r="1.3" />
          <circle cx="50" cy="412" r="1.6" />
          <circle cx="27" cy="488" r="1.2" />
        </g>

        {/* Central vertical axis + glowing azure energy charge line */}
        <line x1="38" y1="0" x2="38" y2="540" stroke="#04060C" strokeWidth="1.2" />
        <line x1="38" y1="0" x2="38" y2={fillH} stroke="#FFFFFF" strokeWidth="2" />

        {/* Giant Vesica Piscis & Scroll-Scrubbed Rotating Astrolabe Crest (Frame 08) */}
        <g stroke="#04060C" strokeWidth="1.5" fill="none">
          <path d="M38 22 C65 64 65 130 38 172 C11 130 11 64 38 22 Z" />
          <g style={{ transformOrigin: '38px 97px', transform: `rotate(${rotDeg}deg)` }}>
            <circle cx="38" cy="97" r="24" stroke="#04060C" strokeWidth="1.4" />
            <circle cx="38" cy="97" r="17" stroke="#FFFFFF" strokeWidth="0.9" strokeDasharray="3 4" />
            <line x1="18" y1="64" x2="58" y2="130" strokeWidth="0.95" />
            <line x1="58" y1="64" x2="18" y2="130" strokeWidth="0.95" />
            <circle cx="38" cy="73" r="3.4" fill="#2CF2C4" />
          </g>
          <circle cx="38" cy="97" r="10" fill="#04060C" />
          <circle cx="38" cy="97" r="4" fill="#FFFFFF" />
        </g>

        {/* Checkerboard difference block + Pulsing Black Eclipse Sunburst (Frame 12) */}
        <rect x="21" y="206" width="17" height="34" fill="#04060C" />
        <rect x="38" y="240" width="17" height="34" fill="#04060C" />
        <g style={{ transformOrigin: '38px 240px', transform: `rotate(${-Math.round(rotDeg * 0.5)}deg)` }}>
          <circle cx="38" cy="240" r="16" fill="#04060C" />
          <circle cx="38" cy="240" r="8" fill={clamped > 0.42 ? '#38B6FF' : '#FFFFFF'} />
        </g>
        <line x1="4" y1="240" x2="72" y2="240" stroke="#04060C" strokeWidth="1.2" />

        {/* Dynamic Construct Checkpoints (01..N) along lower totem */}
        {Array.from({ length: totalItems }).map((_, idx) => {
          const ny = 306 + (totalItems > 1 ? (idx / (totalItems - 1)) * 196 : 98);
          const passed = idx <= activeIndex;
          const current = idx === activeIndex;
          return (
            <g key={idx}>
              <line
                x1={current ? 4 : 18}
                y1={ny}
                x2={current ? 72 : 58}
                y2={ny}
                stroke={current ? '#2CF2C4' : passed ? '#FFFFFF' : '#04060C'}
                strokeWidth={current ? 1.8 : 1}
              />
              <rect
                x="33"
                y={ny - 5}
                width="10"
                height="10"
                transform={`rotate(45 38 ${ny})`}
                fill={current ? '#2CF2C4' : passed ? '#FFFFFF' : '#04060C'}
                stroke="#04060C"
                strokeWidth="1.2"
              />
            </g>
          );
        })}

        {/* Live Scrubbing Laser Crosshair Tracking Exact Scroll Progress */}
        <g transform={`translate(0, ${crosshairY})`}>
          <line x1="0" y1="0" x2="76" y2="0" stroke="#2CF2C4" strokeWidth="1.6" />
          <path d="M38 -8 L46 0 L38 8 L30 0 Z" stroke="#FFFFFF" strokeWidth="1.3" fill="#1B42FF" />
        </g>

        {/* Masked bright highlight overlay inside filled portion */}
        <g clipPath="url(#totem-fill-clip)" opacity="0.25">
          <line x1="28" y1="0" x2="28" y2="540" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 6" />
          <line x1="48" y1="0" x2="48" y2="540" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 6" />
        </g>
      </svg>

      <span className="font-mono-tech text-[9px] tracking-[0.16em] text-[var(--silver)]">
        0{activeIndex + 1} / 0{totalItems}
      </span>
    </div>
  );
};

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
      className={`inline-flex shrink-0 items-center justify-center bg-[var(--cobalt)] text-[var(--stark)] transition-transform duration-300 ${className}`}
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
 * Animated Heraldic Sword-Pillar & Black Eclipse Sunburst Totem (Frames 125340 -> 125344)
 * Features checkerboard mix-blend-mode difference split, pulsing eclipse sunburst,
 * and an animated wireframe horizontal sword crosshair extending across the pillar.
 */
export const AnimatedSwordTotem: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`pointer-events-none relative select-none ${className}`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 160 440"
      fill="none"
      className="h-full w-full overflow-visible"
    >
      {/* Flanking vertical distressed stark white pillars */}
      <rect x="26" y="18" width="24" height="404" fill="#FFFFFF" opacity="0.94" />
      <rect x="110" y="18" width="24" height="404" fill="#FFFFFF" opacity="0.94" />
      {/* Center blade monolith */}
      <path d="M64 0 H96 V440 H64 Z" fill="#FFFFFF" />

      {/* Stipple ink splatter erosion */}
      <g fill="#04060C" opacity="0.6">
        <circle cx="32" cy="54" r="2.2" />
        <circle cx="44" cy="96" r="1.5" />
        <circle cx="118" cy="72" r="2.1" />
        <circle cx="72" cy="312" r="2.5" />
        <circle cx="88" cy="358" r="1.8" />
        <circle cx="38" cy="382" r="2.4" />
        <circle cx="122" cy="336" r="2" />
        <circle cx="78" cy="396" r="1.5" />
      </g>

      {/* Checkerboard inverted difference intersection (Frame 125340/125344) */}
      <g fill="#04060C">
        <rect x="26" y="112" width="24" height="24" />
        <rect x="64" y="136" width="32" height="24" />
        <rect x="110" y="112" width="24" height="24" />
        <rect x="64" y="92" width="16" height="20" />
        <rect x="80" y="160" width="16" height="20" />
      </g>

      {/* Sharp horizontal wing blades */}
      <path d="M0 136 L64 114 V136 Z" fill="#FFFFFF" />
      <path d="M160 136 L96 114 V136 Z" fill="#FFFFFF" />

      {/* Pulsing Black Solar Eclipse Sunburst (Frame 125340) */}
      <g className="sunburst-pulse" style={{ transformOrigin: '80px 184px' }}>
        <circle cx="80" cy="184" r="24" fill="#04060C" />
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={i}
            d="M80 150 L84 166 L76 166 Z"
            fill="#04060C"
            transform={`rotate(${i * 30} 80 184)`}
          />
        ))}
        <circle cx="80" cy="184" r="11" fill="#FFFFFF" />
        <line x1="80" y1="146" x2="80" y2="224" stroke="#04060C" strokeWidth="1.4" />
      </g>

      {/* Hairline inner architectural verticals */}
      <line x1="38" y1="18" x2="38" y2="422" stroke="#04060C" strokeWidth="1" />
      <line x1="122" y1="18" x2="122" y2="422" stroke="#04060C" strokeWidth="1" />
      <line x1="80" y1="0" x2="80" y2="440" stroke="#04060C" strokeWidth="1" />

      {/* Micro stacked runic block stamp below sunburst */}
      <g fill="#04060C">
        <rect x="72" y="232" width="16" height="3" />
        <rect x="74" y="238" width="12" height="3" />
        <rect x="70" y="244" width="20" height="2.5" />
        <rect x="75" y="250" width="10" height="3" />
      </g>

      {/* Animated Horizontal Wireframe Sword Crosshair (Frame 125340 -> 125344) */}
      <g className="sword-extend" style={{ transformOrigin: '80px 332px' }}>
        <line x1="-110" y1="332" x2="178" y2="332" stroke="#FFFFFF" strokeWidth="1.6" />
        <path
          d="M-110 332 L126 325 L140 314 L145 332 L140 350 L126 339 Z"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          fill="rgba(27,66,255,0.22)"
        />
        <line x1="145" y1="332" x2="188" y2="332" stroke="#FFFFFF" strokeWidth="2" />
      </g>
    </svg>
  </div>
);
