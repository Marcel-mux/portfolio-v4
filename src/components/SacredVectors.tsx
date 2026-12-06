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
 * Uses stark white vertical pillar + black/difference sacred geometry + cobalt node
 */
export const VesicaTotemSpine: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`pointer-events-none relative select-none ${className}`}
    aria-hidden="true"
  >
    <svg
      width="74"
      height="540"
      viewBox="0 0 74 540"
      fill="none"
      className="h-auto w-full"
    >
      {/* Distressed stark white vertical monolith strip */}
      <rect x="20" y="0" width="34" height="540" fill="#FFFFFF" />
      <rect x="14" y="0" width="2" height="540" fill="#FFFFFF" opacity="0.55" />
      <rect x="58" y="0" width="1.5" height="540" fill="#FFFFFF" opacity="0.4" />

      {/* Stipple erosion dots */}
      <g fill="#04060C" opacity="0.45">
        <circle cx="24" cy="42" r="1.4" />
        <circle cx="48" cy="64" r="1.2" />
        <circle cx="27" cy="112" r="1.8" />
        <circle cx="46" cy="196" r="1.5" />
        <circle cx="25" cy="310" r="1.3" />
        <circle cx="49" cy="412" r="1.6" />
        <circle cx="26" cy="488" r="1.2" />
      </g>

      {/* Central vertical axis */}
      <line x1="37" y1="0" x2="37" y2="540" stroke="#04060C" strokeWidth="1.1" />

      {/* Giant Vesica Piscis & Astrolabe Crest (Frame 08) */}
      <g stroke="#04060C" strokeWidth="1.5" fill="none">
        <path d="M37 26 C64 68 64 134 37 176 C10 134 10 68 37 26 Z" />
        <circle cx="37" cy="101" r="24" />
        <circle cx="37" cy="101" r="11" />
        <line x1="8" y1="101" x2="66" y2="101" stroke="#1B42FF" strokeWidth="1.6" />
        <line x1="17" y1="68" x2="57" y2="134" strokeWidth="0.9" />
        <line x1="57" y1="68" x2="17" y2="134" strokeWidth="0.9" />
      </g>
      <circle cx="37" cy="101" r="4" fill="#1B42FF" />

      {/* Checkerboard difference block + Black Eclipse Sunburst (Frame 12) */}
      <rect x="20" y="218" width="17" height="36" fill="#04060C" />
      <rect x="37" y="254" width="17" height="36" fill="#04060C" />
      <circle cx="37" cy="254" r="16" fill="#04060C" />
      <circle cx="37" cy="254" r="8" fill="#FFFFFF" />
      <line x1="4" y1="254" x2="70" y2="254" stroke="#04060C" strokeWidth="1.2" />

      {/* Wireframe horizontal sword crosshair (Frame 13) */}
      <path
        d="M37 338 L52 362 L37 386 L22 362 Z"
        stroke="#04060C"
        strokeWidth="1.4"
        fill="none"
      />
      <line x1="2" y1="362" x2="72" y2="362" stroke="#1B42FF" strokeWidth="1.4" />
      <circle cx="37" cy="362" r="3" fill="#04060C" />

      {/* Graduated CAD ruler ticks */}
      <g stroke="#04060C" strokeWidth="1">
        {[420, 432, 444, 456, 468, 480, 492, 504].map((y, i) => (
          <line key={y} x1="24" y1={y} x2={i % 2 === 0 ? 48 : 38} y2={y} />
        ))}
      </g>
    </svg>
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
