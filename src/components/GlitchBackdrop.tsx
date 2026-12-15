import React, { useEffect, useLayoutEffect, useRef } from 'react';

export type MontageScene = 'eclipse' | 'entropy' | 'invert' | 'klein' | 'dither';

interface GlitchBackdropProps {
  theme: 'foundation' | 'cybernetic';
  calmFx: boolean;
  paused?: boolean;
  scene: MontageScene;
  showShards?: boolean;
  /** Keep horizontal telemetry tokens & redaction blocks clear of the centered focal mark. */
  avoidCenter?: boolean;
  className?: string;
}

const GLITCH_TOKENS = [
  '0189#%$',
  'ENTROPY',
  '0x1B42FF',
  'FOUNDATION',
  'MUXORACLE',
  'RETURN FALSE',
  'TAILSCALE.06',
  '9ROUTER::22',
  'FTS5.INDEX',
  'SYSTEMD.OK',
  'ΔΩΨΞ01',
  'NODE.IKN',
  'HERMES.WS',
  'ORDAINED',
  '01001101',
];

const CIPHER_CHARS = '0123456789#$%&ΔΩΨΞΛ/+-';

interface StreamCol {
  x: number;
  y: number;
  speed: number;
  len: number;
  hue: 'cobalt' | 'white' | 'phosphor';
  seed: number;
}

interface Shard {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  white: boolean;
}

/**
 * Living Background Glitching Text + Rapid PV Collage Layer
 * Captures Frames 124918, 124923, 124944, 124948, 125040:
 * - Cascading glitching numeric/code text columns with RGB split ghosts
 * - Floating sharp white/cobalt origami shards slicing across the viewport
 * - Concentric ENTROPY target reticles & stark white redaction glitch blocks
 */
export const GlitchBackdrop: React.FC<GlitchBackdropProps> = ({
  theme,
  calmFx,
  paused = false,
  scene,
  showShards = true,
  avoidCenter = false,
  className = 'fixed inset-0 z-[2]',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  const sceneRef = useRef<MontageScene>(scene);
  const pausedRef = useRef<boolean>(paused);
  const showShardsRef = useRef<boolean>(showShards);
  const avoidCenterRef = useRef<boolean>(avoidCenter);
  const snapDrawRef = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    themeRef.current = theme;
    if (document.documentElement.dataset.themeVt === 'true') {
      snapDrawRef.current?.();
    }
  }, [theme]);

  useEffect(() => {
    sceneRef.current = scene;
  }, [scene]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    showShardsRef.current = showShards;
  }, [showShards]);

  useEffect(() => {
    avoidCenterRef.current = avoidCenter;
  }, [avoidCenter]);

  useEffect(() => {
    if (calmFx) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let cols: StreamCol[] = [];
    let shards: Shard[] = [];

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const colCount = w < 640 ? 14 : 26;
      cols = Array.from({ length: colCount }, (_, i) => ({
        x: ((i + 0.5) / colCount) * w + (Math.random() - 0.5) * 24,
        y: Math.random() * h,
        speed: 22 + Math.random() * 54,
        len: 7 + Math.floor(Math.random() * 14),
        hue: i % 5 === 0 ? 'phosphor' : i % 2 === 0 ? 'cobalt' : 'white',
        seed: Math.random() * 1000,
      }));

      const shardCount = w < 640 ? 7 : 14;
      shards = Array.from({ length: shardCount }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (1.4 + Math.random() * 2.8) * (i % 2 === 0 ? 1 : -1),
        vy: (Math.random() - 0.5) * 0.5,
        size: 16 + Math.random() * 34,
        angle: (Math.random() - 0.5) * 0.5,
        white: i % 3 !== 0,
      }));
    };

    setup();
    window.addEventListener('resize', setup, { passive: true });

    let raf = 0;
    let lastDraw = 0;
    let frameTick = 0;

    const drawFrame = (now: number, force = false) => {
      // Throttled ~24fps cinematic anime-PV frame cadence (ultra-smooth & light on mobile CPU)
      if (!force && now - lastDraw < 40) return;
      const dt = force ? 0 : Math.min(0.1, (now - lastDraw) * 0.001);
      lastDraw = now;
      frameTick++;

      const activeScene = sceneRef.current;
      const intense = activeScene !== 'eclipse';
      const isCyber = themeRef.current === 'cybernetic';

      ctx.clearRect(0, 0, w, h);

      // 1. Cascading Vertical Glitching Cipher Text Columns (Frames 124918 & 124923)
      ctx.font = '500 10.5px "JetBrains Mono", monospace';
      ctx.textBaseline = 'top';

      for (const col of cols) {
        col.y += col.speed * (intense ? 2.1 : 1.0) * dt;
        if (col.y > h + col.len * 14) {
          col.y = -col.len * 14;
          col.x = Math.random() * w;
        }

        const baseAlpha =
          activeScene === 'entropy'
            ? 0.34
            : activeScene === 'klein'
              ? 0.44
              : activeScene === 'dither'
                ? 0.42
                : 0.16;

        for (let k = 0; k < col.len; k++) {
          const cy = col.y - k * 13;
          if (cy < -16 || cy > h + 16) continue;
          const fade = 1 - k / col.len;
          const charIdx = Math.floor(col.seed + frameTick * 0.45 + k * 3.7) % CIPHER_CHARS.length;
          const ch = CIPHER_CHARS[charIdx];

          if (activeScene === 'invert') {
            ctx.fillStyle = isCyber
              ? `rgba(230, 232, 237, ${(fade * 0.45).toFixed(2)})`
              : `rgba(4, 6, 12, ${(fade * 0.45).toFixed(2)})`;
          } else if (isCyber) {
            if (col.hue === 'cobalt') {
              ctx.fillStyle = `rgba(26, 51, 214, ${(fade * baseAlpha * 1.85).toFixed(2)})`;
            } else if (col.hue === 'phosphor') {
              ctx.fillStyle = `rgba(108, 116, 232, ${(fade * baseAlpha * 1.70).toFixed(2)})`;
            } else {
              ctx.fillStyle = `rgba(56, 59, 67, ${(fade * baseAlpha * 1.45).toFixed(2)})`;
            }
          } else if (col.hue === 'cobalt') {
            ctx.fillStyle = `rgba(56, 182, 255, ${(fade * baseAlpha * 1.3).toFixed(2)})`;
          } else if (col.hue === 'phosphor') {
            ctx.fillStyle = `rgba(44, 242, 196, ${(fade * baseAlpha * 0.95).toFixed(2)})`;
          } else {
            ctx.fillStyle = `rgba(242, 244, 248, ${(fade * baseAlpha).toFixed(2)})`;
          }

          // Random horizontal glitch jitter on individual glyphs
          const jitterX = Math.random() > (intense ? 0.82 : 0.96) ? (Math.random() - 0.5) * 18 : 0;
          ctx.fillText(ch, col.x + jitterX, cy);

          // RGB / Cyber Periwinkle-Cobalt ghost split on head glyph
          if (k === 0 && (intense || Math.random() > 0.72)) {
            ctx.fillStyle = isCyber ? 'rgba(108, 116, 232, 0.45)' : 'rgba(0, 229, 255, 0.35)';
            ctx.fillText(ch, col.x + jitterX - 3, cy);
            ctx.fillStyle = isCyber ? 'rgba(26, 51, 214, 0.38)' : 'rgba(232, 56, 245, 0.32)';
            ctx.fillText(ch, col.x + jitterX + 3, cy);
          }
        }
      }

      // 2. Horizontal Glitching Telemetry Phrases + Redaction Blocks (Frame 124923)
      const tokenBurstCount = intense ? 7 : 3;
      for (let i = 0; i < tokenBurstCount; i++) {
        if (!intense && Math.random() > 0.42) continue;
        const tok = GLITCH_TOKENS[(frameTick + i * 5) % GLITCH_TOKENS.length];
        const tx = ((Math.sin(i * 71.3 + Math.floor(frameTick / 6)) * 0.5 + 0.5) * 0.8 + 0.08) * w;
        let ty = ((Math.cos(i * 43.1 + Math.floor(frameTick / 5)) * 0.5 + 0.5) * 0.78 + 0.1) * h;

        if (avoidCenterRef.current) {
          const safeMinX = w < 640 ? w * 0.2 : w * 0.34;
          const safeMaxX = w < 640 ? w * 0.8 : w * 0.66;
          const safeMinY = h * 0.27;
          const safeMaxY = h * 0.69;
          if (
            tx + tok.length * 7.2 + 6 > safeMinX &&
            tx - 4 < safeMaxX &&
            ty + 14 > safeMinY &&
            ty - 2 < safeMaxY
          ) {
            const topBand = Math.max(24, Math.floor(safeMinY - 28));
            const bottomBand = Math.max(24, Math.floor(h - safeMaxY - 36));
            ty =
              i % 2 === 0
                ? 18 + ((i * 29 + Math.floor(frameTick / 6) * 17) % topBand)
                : safeMaxY + 14 + ((i * 31 + Math.floor(frameTick / 5) * 19) % bottomBand);
          }
        }

        // Occasional redaction bar behind text
        if (Math.random() > (intense ? 0.52 : 0.85)) {
          if (isCyber) {
            ctx.fillStyle =
              i % 2 === 0 ? 'rgba(11, 12, 16, 0.86)' : 'rgba(26, 51, 214, 0.82)';
            ctx.fillRect(tx - 4, ty - 2, tok.length * 7.2 + 10, 14);
            ctx.fillStyle = '#E6E8ED';
          } else {
            ctx.fillStyle =
              i % 2 === 0
                ? activeScene === 'invert'
                  ? 'rgba(4,6,12,0.85)'
                  : 'rgba(255,255,255,0.82)'
                : 'rgba(27,66,255,0.72)';
            ctx.fillRect(tx - 4, ty - 2, tok.length * 7.2 + 10, 14);
            ctx.fillStyle = i % 2 === 0 && activeScene !== 'invert' ? '#04060C' : '#FFFFFF';
          }
        } else {
          ctx.fillStyle = isCyber
            ? activeScene === 'invert'
              ? 'rgba(230,232,237,0.65)'
              : 'rgba(56,59,67,0.42)'
            : activeScene === 'invert'
              ? 'rgba(4,6,12,0.55)'
              : 'rgba(242,244,248,0.34)';
        }
        ctx.fillText(tok, tx, ty);
      }

      // 3. Sharp Geometric Origami Shards / Ribbons (optional per surface)
      if (showShardsRef.current) {
        const shardBoost = activeScene === 'klein' ? 2.6 : intense ? 1.5 : 0.75;
        for (const s of shards) {
          s.x += s.vx * shardBoost * 1.4;
          s.y += s.vy * shardBoost;
          if (s.x > w + 60) s.x = -60;
          if (s.x < -60) s.x = w + 60;
          if (s.y > h + 40) s.y = -40;
          if (s.y < -40) s.y = h + 40;

          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.angle);
          ctx.beginPath();
          ctx.moveTo(-s.size, 0);
          ctx.lineTo(s.size * 0.2, -s.size * 0.28);
          ctx.lineTo(s.size, s.size * 0.08);
          ctx.lineTo(-s.size * 0.15, s.size * 0.16);
          ctx.closePath();
          if (activeScene === 'invert') {
            ctx.fillStyle = isCyber ? 'rgba(230, 232, 237, 0.35)' : 'rgba(4, 6, 12, 0.35)';
          } else if (isCyber) {
            ctx.fillStyle = s.white ? 'rgba(108, 116, 232, 0.34)' : 'rgba(26, 51, 214, 0.42)';
          } else if (activeScene === 'klein') {
            ctx.fillStyle = s.white ? 'rgba(255,255,255,0.78)' : 'rgba(27,66,255,0.65)';
          } else {
            ctx.fillStyle = s.white ? 'rgba(255,255,255,0.14)' : 'rgba(27,66,255,0.34)';
          }
          ctx.fill();
          ctx.restore();
        }
      }

      // 4. Frame 124923 ENTROPY Concentric Target Reticles + RGB Split Rings
      if (activeScene === 'entropy' || activeScene === 'dither') {
        const cx = w * 0.56;
        const cy = h * 0.46;
        const rBase = Math.min(w, h) * 0.24;

        ctx.save();
        ctx.lineWidth = 1;
        // Cyan / Periwinkle offset ring
        ctx.strokeStyle = isCyber ? 'rgba(108, 116, 232, 0.48)' : 'rgba(0, 229, 255, 0.42)';
        ctx.beginPath();
        ctx.arc(cx - 2.5, cy, rBase, 0, Math.PI * 2);
        ctx.stroke();

        // Magenta / Cobalt offset ring
        ctx.strokeStyle = isCyber ? 'rgba(26, 51, 214, 0.44)' : 'rgba(232, 56, 245, 0.38)';
        ctx.beginPath();
        ctx.arc(cx + 2.5, cy, rBase, 0, Math.PI * 2);
        ctx.stroke();

        // Inner crosshair + ENTROPY micro-stamp
        ctx.strokeStyle = isCyber ? 'rgba(11, 12, 16, 0.42)' : 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.arc(cx, cy, rBase * 0.62, 0, Math.PI * 2);
        ctx.moveTo(cx - rBase * 1.35, cy);
        ctx.lineTo(cx + rBase * 1.35, cy);
        ctx.stroke();

        ctx.fillStyle = isCyber ? '#0B0C10' : '#FFFFFF';
        ctx.fillText('ENTROPY // 0.042', cx + rBase * 0.18, cy - 14);
        ctx.restore();
      }

      // 5. Horizontal Glitch Scan-Slice Bars on intense beats
      if (intense && Math.random() > 0.35) {
        const sliceCount = 2 + Math.floor(Math.random() * 3);
        for (let s = 0; s < sliceCount; s++) {
          const sy = Math.random() * h;
          const sh = 1 + Math.random() * 5;
          ctx.fillStyle = isCyber
            ? s % 2 === 0
              ? 'rgba(26, 51, 214, 0.24)'
              : 'rgba(162, 189, 255, 0.45)'
            : s % 2 === 0
              ? 'rgba(27, 66, 255, 0.38)'
              : activeScene === 'invert'
                ? 'rgba(4, 6, 12, 0.45)'
                : 'rgba(255, 255, 255, 0.28)';
          ctx.fillRect(0, sy, w, sh);
        }
      }
    };

    snapDrawRef.current = () => {
      if (!pausedRef.current) drawFrame(performance.now(), true);
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (document.hidden || pausedRef.current) return;
      drawFrame(now, false);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      snapDrawRef.current = null;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', setup);
    };
  }, [calmFx]);

  if (calmFx) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
};
