import React, { useEffect, useLayoutEffect, useRef } from 'react';

interface FoundationCanvasProps {
  theme: 'foundation' | 'cybernetic';
  scanMode: boolean;
  calmFx: boolean;
  paused?: boolean;
  ditherPulse: number;
  shockwaveNonce: number;
  invertPulse: number;
  kleinPulse: number;
  glitchPulse: number;
  scrollProgressRef: React.MutableRefObject<number>;
  scrollVelocityRef: React.MutableRefObject<number>;
}

const VERTEX_SHADER = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](
  vec2(-1.0, -1.0),
  vec2( 3.0, -1.0),
  vec2(-1.0,  3.0)
);
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform float uScroll;
uniform float uChroma;
uniform float uDither;
uniform float uInvert;
uniform float uKlein;
uniform float uGlitch;
uniform float uShockTime;
uniform float uCalm;
uniform float uTheme;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

float bayer4x4(vec2 coord) {
  int x = int(mod(coord.x, 4.0));
  int y = int(mod(coord.y, 4.0));
  int idx = y * 4 + x;
  const float M[16] = float[16](
     0.0,  8.0,  2.0, 10.0,
    12.0,  4.0, 14.0,  6.0,
     3.0, 11.0,  1.0,  9.0,
    15.0,  7.0, 13.0,  5.0
  );
  return (M[idx] + 0.5) / 16.0;
}

vec3 renderScene(vec2 uv, float t) {
  float aspect = uResolution.x / max(1.0, uResolution.y);
  // Responsive scale so portrait mobile screens show a bold, commanding Eclipse Monolith
  float mobileScale = aspect < 0.85 ? 1.38 : 1.0;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * mobileScale;

  float desktopShift = smoothstep(1.05, 1.45, aspect) * 0.24;
  float mobileYOffset = aspect < 0.85 ? 0.08 : 0.02;
  vec2 center = vec2(desktopShift, mobileYOffset) + (uPointer - 0.5) * vec2(0.09, -0.07);
  vec2 q = p - center;

  q.y += uScroll * 0.14;
  float dist = length(q);
  float angle = atan(q.y, q.x);

  // 1. Abyssal obsidian void + iridescent canyon striations (Frames 12 & 14)
  vec3 col = vec3(0.014, 0.022, 0.045);
  float canyon = fbm(vec2(p.x * 2.8 + p.y * 0.65, p.y * 1.15 - t * 0.08));
  float strata = smoothstep(0.42, 0.9, canyon) * smoothstep(0.14, 1.15, abs(p.x - desktopShift * 0.4));
  col += vec3(0.04, 0.065, 0.17) * strata * 0.92;
  col += vec3(0.08, 0.022, 0.11) * pow(strata, 2.0) * 0.65;

  // 2. Turbulent FBM Cobalt Plasma Halo (Frames 10, 12, 16)
  float ringRadius = 0.265;
  float warp = fbm(vec2(angle * 2.6 + t * 0.3, dist * 7.8 - t * 0.72));
  float flame = fbm(vec2(cos(angle) * 3.4 + t * 0.24, sin(angle) * 3.4 - t * 0.34));
  float ringDelta = dist - (ringRadius + (warp - 0.5) * 0.055);

  float outerCorona = exp(-abs(ringDelta) * 13.0) * (0.72 + 0.95 * flame);
  float intenseBlue = exp(-abs(dist - ringRadius) * 22.0) * (0.8 + 0.6 * warp);
  float starkCore = smoothstep(0.012, 0.0022, abs(dist - ringRadius));
  float innerVoidMask = smoothstep(ringRadius - 0.015, ringRadius - 0.07, dist);

  col = mix(col, vec3(0.007, 0.01, 0.026), innerVoidMask * 0.76);
  col += vec3(0.106, 0.259, 1.0) * outerCorona * 1.25;
  col += vec3(0.22, 0.714, 1.0) * intenseBlue * 0.65;
  col += vec3(0.99, 0.995, 1.0) * starkCore * 1.2;

  // 3. Vertical Incandescent Monolith Blade piercing the Eclipse (Frames 14 & 15)
  float bladeTapering = mix(0.005, 0.025, smoothstep(0.48, -0.05, q.y) * smoothstep(-0.54, -0.04, q.y));
  float bladeNoise = (fbm(vec2(q.x * 30.0, q.y * 8.5 - t * 1.8)) - 0.5) * 0.01;
  float bladeX = abs(q.x + bladeNoise);
  float bladeVerticalMask = smoothstep(0.58, 0.36, q.y) * smoothstep(-0.58, -0.34, q.y);

  float bladeAura = exp(-bladeX * 32.0) * bladeVerticalMask;
  float bladeBody = smoothstep(bladeTapering, bladeTapering * 0.14, bladeX) * bladeVerticalMask;
  float bladeCore = smoothstep(0.0046, 0.0008, bladeX) * bladeVerticalMask;

  col += vec3(0.106, 0.259, 1.0) * bladeAura * 1.05;
  col += vec3(0.22, 0.714, 1.0) * bladeBody * 0.92;
  col += vec3(0.98, 0.995, 1.0) * bladeCore * 1.3;

  // 4. Orbiting White Satellite Moon + Hairline Orbital Track (Frame 15)
  float satAngle = 0.78 + uScroll * 2.6 + t * 0.11 * (1.0 - uCalm);
  float satOrbit = 0.39;
  float dashed = step(0.42, fract(angle * 7.5));
  float outerTrack = smoothstep(0.0024, 0.0006, abs(dist - satOrbit)) * (0.28 + 0.38 * dashed);
  col += vec3(0.88, 0.92, 1.0) * outerTrack * 0.62;

  vec2 satPos = vec2(cos(satAngle), sin(satAngle)) * satOrbit;
  float satDist = length(q - satPos);
  float satMoon = smoothstep(0.028, 0.023, satDist);
  float satHalo = exp(-satDist * 26.0) * 0.52;
  col += vec3(0.35, 0.62, 1.0) * satHalo;
  col = mix(col, vec3(1.0), satMoon);

  // 5. Diagonal Celestial Projection Rays (Frames 14 & 15)
  float ray1 = smoothstep(0.002, 0.0004, abs(q.x * 0.62 + q.y * 0.78));
  float ray2 = smoothstep(0.002, 0.0004, abs(q.x * 0.84 - q.y * 0.54 - 0.08));
  col += vec3(0.86, 0.92, 1.0) * (ray1 + ray2) * 0.16;

  // 6. Click / Beat Radial Shockwave Ring
  if (uShockTime > 0.0 && uShockTime < 1.35) {
    float shockR = uShockTime * 0.98;
    float shockBand = exp(-abs(dist - shockR) * 38.0) * (1.0 - uShockTime / 1.35);
    col += vec3(0.32, 0.72, 1.0) * shockBand * 1.35;
  }

  // 7. Fine Starfield / Void Dust
  vec2 grid = floor(uv * vec2(115.0, 68.0));
  float starSeed = hash21(grid);
  float star = 0.0;
  float isEmber = step(0.998, starSeed);
  if (starSeed > 0.991) {
    vec2 cellUv = fract(uv * vec2(115.0, 68.0)) - 0.5;
    float twinkle = 0.55 + 0.45 * sin(t * 2.8 + starSeed * 90.0);
    star = smoothstep(0.26, 0.02, length(cellUv)) * twinkle;
    vec3 starCol = isEmber > 0.5 ? vec3(0.83, 0.71, 0.51) : vec3(0.84, 0.92, 1.0);
    col += starCol * star * 0.75;
  }

  if (uTheme > 0.001) {
    // Cybernetic Spectrum: 60% Off-White Canvas (#E6E8ED) + #A2BDFF / #6C74E8 / #1A33D6 + #383B43 / #0B0C10 Void Core
    vec3 cyber = vec3(0.902, 0.910, 0.929);

    // Crisp Endfield calibration CAD hairlines across light canvas
    float gridX = smoothstep(0.0028, 0.0, abs(fract(p.x * 1.35 + 0.5) - 0.5));
    float gridY = smoothstep(0.0028, 0.0, abs(fract(p.y * 1.35 + 0.5) - 0.5));
    cyber = mix(cyber, vec3(0.557, 0.573, 0.608), max(gridX, gridY) * 0.28);

    // Sculpted Ice-Blue & Periwinkle horizon strata
    cyber = mix(cyber, vec3(0.635, 0.741, 1.0), strata * 0.44);
    cyber = mix(cyber, vec3(0.424, 0.455, 0.910), pow(strata, 2.0) * 0.22);

    // Eclipse interior containment well + subtle graphite-periwinkle inner rim
    float cyberRimGlow = smoothstep(ringRadius - 0.06, ringRadius - 0.012, dist) * innerVoidMask;
    cyber = mix(cyber, vec3(0.635, 0.741, 1.0), innerVoidMask * 0.34);
    cyber = mix(cyber, vec3(0.220, 0.231, 0.263), cyberRimGlow * 0.20);
    cyber = mix(cyber, vec3(0.424, 0.455, 0.910), cyberRimGlow * 0.24);

    // High-contrast Cyber Ice Blue + Glitch Periwinkle corona & Endfield Cobalt eclipse ring
    cyber = mix(cyber, vec3(0.635, 0.741, 1.0), clamp(outerCorona * 0.74, 0.0, 0.9));
    cyber = mix(cyber, vec3(0.424, 0.455, 0.910), clamp(outerCorona * 0.44, 0.0, 0.7));
    cyber = mix(cyber, vec3(0.102, 0.200, 0.839), clamp(intenseBlue * 0.94, 0.0, 0.96));
    float cyberRingEdge = smoothstep(0.015, 0.0022, abs(dist - ringRadius));
    cyber = mix(cyber, vec3(0.043, 0.047, 0.063), clamp(cyberRingEdge * 0.86, 0.0, 0.92));

    // Towering vertical Monolith Blade piercing eclipse in Periwinkle halo -> Cobalt body -> Void Black spine
    float cyberBladeCol = smoothstep(bladeTapering * 1.4, bladeTapering * 0.14, bladeX) * bladeVerticalMask;
    float cyberBladeSpine = smoothstep(0.008, 0.0015, bladeX) * bladeVerticalMask;
    cyber = mix(cyber, vec3(0.635, 0.741, 1.0), clamp(bladeAura * 0.72, 0.0, 0.88));
    cyber = mix(cyber, vec3(0.424, 0.455, 0.910), clamp(bladeAura * 0.45, 0.0, 0.68));
    cyber = mix(cyber, vec3(0.102, 0.200, 0.839), clamp(cyberBladeCol * 0.96, 0.0, 0.98));
    cyber = mix(cyber, vec3(0.043, 0.047, 0.063), clamp(cyberBladeSpine * 0.95, 0.0, 1.0));

    // Graphite Dark orbital track + Cobalt/Void satellite moon
    cyber = mix(cyber, vec3(0.220, 0.231, 0.263), clamp(outerTrack * 0.92, 0.0, 0.86));
    cyber = mix(cyber, vec3(0.424, 0.455, 0.910), clamp(satHalo * 0.72, 0.0, 0.8));
    cyber = mix(cyber, vec3(0.102, 0.200, 0.839), satMoon);
    cyber = mix(cyber, vec3(0.043, 0.047, 0.063), smoothstep(0.016, 0.011, satDist));

    // Crisp Graphite calibration diagonals
    cyber = mix(cyber, vec3(0.220, 0.231, 0.263), clamp((ray1 + ray2) * 0.65, 0.0, 0.62));

    // Cobalt shockwave ring
    if (uShockTime > 0.0 && uShockTime < 1.35) {
      float shockR = uShockTime * 0.98;
      float shockBand = exp(-abs(dist - shockR) * 38.0) * (1.0 - uShockTime / 1.35);
      cyber = mix(cyber, vec3(0.102, 0.200, 0.839), clamp(shockBand * 0.95, 0.0, 1.0));
    }

    // Fine pixel flecks in Glitch Periwinkle & Void Black
    if (star > 0.01) {
      vec3 fleck = isEmber > 0.5 ? vec3(0.043, 0.047, 0.063) : vec3(0.424, 0.455, 0.910);
      cyber = mix(cyber, fleck, clamp(star * 0.72, 0.0, 0.78));
    }

    col = mix(col, cyber, uTheme);
  }

  return col;
}

void main() {
  float t = uTime * (1.0 - uCalm * 0.88);
  vec2 uv = vUv;

  // Periodic micro-glitch horizontal tear + burst glitch displacement (Frames 125040 / 124923)
  float ambientTick = step(0.955, hash21(vec2(floor(t * 7.5), 11.3))) * (1.0 - uCalm);
  float glitchPower = max(uGlitch, ambientTick * 0.48) * (1.0 - uCalm);

  if (glitchPower > 0.02) {
    float bandY = floor(uv.y * 28.0);
    float bandRand = hash21(vec2(bandY, floor(t * 18.0)));
    if (bandRand > 1.0 - glitchPower * 0.46) {
      float shift = (hash21(vec2(bandY, floor(t * 24.0) + 7.0)) - 0.5) * 0.095 * glitchPower;
      uv.x = fract(uv.x + shift);
    }
  }

  // Single-pass analytical RGB Chromatic Aberration (3x faster during scroll than multi-sampling renderScene!)
  vec3 col = renderScene(uv, t);
  float chroma = (uChroma + glitchPower * 0.015) * (1.0 - uCalm);
  if (chroma > 0.0003) {
    float shiftPx = chroma * 340.0;
    vec3 edge = vec3(dFdx(col.r), 0.0, -dFdx(col.b));
    col = clamp(col + edge * shiftPx, 0.0, 1.35);
  }

  // White / Void redaction & Cyber pixel-artifact glitch blocks (Frames 124914 & 124923)
  if (glitchPower > 0.14) {
    vec2 blockGrid = floor(uv * vec2(16.0, 26.0));
    float bHash = hash21(blockGrid + floor(t * 14.0));
    vec3 blockA = mix(vec3(0.98, 0.99, 1.0), vec3(0.424, 0.455, 0.910), uTheme);
    vec3 blockB = mix(vec3(0.106, 0.259, 1.0), vec3(0.102, 0.200, 0.839), uTheme);
    if (bHash > 0.992 - glitchPower * 0.024) {
      col = mix(col, blockA, 0.9);
    } else if (bHash > 0.984 - glitchPower * 0.02) {
      col = mix(col, blockB, 0.85);
    }
  }

  // Frame 125040 Bayer 4x4 Ordered Cobalt Dither + Wavy Broadcast Interference
  if (uDither > 0.01) {
    float wave = sin(gl_FragCoord.y * 0.24 + uTime * 11.0) * 0.09 + sin(gl_FragCoord.x * 0.05 - uTime * 5.0) * 0.06;
    float luma = dot(col, vec3(0.299, 0.587, 0.114)) + wave * uDither;
    float threshold = bayer4x4(floor(gl_FragCoord.xy * 0.5));

    float slice = step(0.9, hash21(vec2(floor(gl_FragCoord.y * 0.07), floor(uTime * 15.0))));
    vec3 hiTone = mix(vec3(0.98, 0.99, 1.0), vec3(0.902, 0.910, 0.929), uTheme);
    vec3 midTone = mix(vec3(0.085, 0.22, 0.96), vec3(0.635, 0.741, 1.0), uTheme);
    vec3 lowTone = mix(vec3(0.012, 0.02, 0.07), vec3(0.102, 0.200, 0.839), uTheme);
    vec3 ditherCol;
    if (luma > 0.52 + threshold * 0.26) {
      ditherCol = hiTone;
    } else if (luma > 0.11 + threshold * 0.34) {
      ditherCol = midTone;
    } else {
      ditherCol = lowTone;
    }
    ditherCol = mix(ditherCol, vec3(0.424, 0.455, 0.910), slice * (0.35 + uTheme * 0.25));
    col = mix(col, ditherCol, clamp(uDither, 0.0, 1.0));
  }

  // Frame 124948 Solid Klein-Blue Knockout Beat against Bright Halftone Matrix
  if (uKlein > 0.01) {
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec2 dotUv = fract(gl_FragCoord.xy / 6.0) - 0.5;
    float halftone = smoothstep(0.36, 0.2, length(dotUv));
    vec3 brightBg = mix(vec3(0.93, 0.95, 0.98), vec3(0.76, 0.81, 0.9), halftone * 0.42);
    vec3 kleinSil = mix(vec3(0.106, 0.259, 0.96), vec3(0.102, 0.200, 0.839), uTheme);
    vec3 knockout = luma > 0.24 ? kleinSil : brightBg;
    col = mix(col, knockout, clamp(uKlein, 0.0, 1.0));
  }

  // Frame 125319 Negative Ink-Wash Invert Beat (Jet-Black Jagged Eclipse on Blinding White)
  if (uInvert > 0.01) {
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    float ink = smoothstep(0.08, 0.62, luma);
    vec3 negPaper = mix(vec3(0.965, 0.972, 0.985), vec3(0.03, 0.04, 0.07), ink);
    // Sharp diagonal ink speedlines
    float speed = smoothstep(0.985, 0.998, sin((uv.x * 1.4 - uv.y) * 95.0 + t * 8.0));
    negPaper -= vec3(0.18) * speed;
    col = mix(col, negPaper, clamp(uInvert, 0.0, 1.0));
  }

  // Delicate Vignette (balanced perimeter depth for light Cybernetic canvas)
  float vig = smoothstep(1.42, 0.38, length((uv - 0.5) * vec2(1.22, 1.0)));
  float vigStrength = mix(0.64, 0.89, uTheme);
  float vigMix = mix(vigStrength, 1.0, vig);
  col *= mix(vigMix, 1.0, max(uInvert, uKlein) * 0.85);

  outColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const FoundationCanvas: React.FC<FoundationCanvasProps> = ({
  theme,
  scanMode,
  calmFx,
  paused = false,
  ditherPulse,
  shockwaveNonce,
  invertPulse,
  kleinPulse,
  glitchPulse,
  scrollProgressRef,
  scrollVelocityRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  const scanModeRef = useRef(scanMode);
  const calmFxRef = useRef(calmFx);
  const pausedRef = useRef(paused);
  const ditherBurstRef = useRef(0);
  const invertBurstRef = useRef(0);
  const kleinBurstRef = useRef(0);
  const glitchBurstRef = useRef(0);
  const shockStartRef = useRef(-10);
  const pointerRef = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });
  const snapDrawRef = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    scanModeRef.current = scanMode;
  }, [scanMode]);

  useLayoutEffect(() => {
    calmFxRef.current = calmFx;
  }, [calmFx]);

  useLayoutEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useLayoutEffect(() => {
    if (ditherPulse > 0 && !calmFxRef.current) ditherBurstRef.current = 0.96;
  }, [ditherPulse]);

  useLayoutEffect(() => {
    if (invertPulse > 0 && !calmFxRef.current) invertBurstRef.current = 1.0;
  }, [invertPulse]);

  useLayoutEffect(() => {
    if (kleinPulse > 0 && !calmFxRef.current) kleinBurstRef.current = 0.95;
  }, [kleinPulse]);

  useLayoutEffect(() => {
    if (glitchPulse > 0 && !calmFxRef.current) glitchBurstRef.current = 1.0;
  }, [glitchPulse]);

  useLayoutEffect(() => {
    if (shockwaveNonce > 0 && !calmFxRef.current) {
      shockStartRef.current = performance.now() * 0.001;
    }
  }, [shockwaveNonce]);

  useLayoutEffect(() => {
    themeRef.current = theme;
    if (document.documentElement.dataset.themeVt === 'true' || pausedRef.current) {
      snapDrawRef.current?.();
    }
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });

    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.useProgram(program);

    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uPointer = gl.getUniformLocation(program, 'uPointer');
    const uScroll = gl.getUniformLocation(program, 'uScroll');
    const uChroma = gl.getUniformLocation(program, 'uChroma');
    const uDither = gl.getUniformLocation(program, 'uDither');
    const uInvert = gl.getUniformLocation(program, 'uInvert');
    const uKlein = gl.getUniformLocation(program, 'uKlein');
    const uGlitch = gl.getUniformLocation(program, 'uGlitch');
    const uShockTime = gl.getUniformLocation(program, 'uShockTime');
    const uCalm = gl.getUniformLocation(program, 'uCalm');
    const uTheme = gl.getUniformLocation(program, 'uTheme');

    let width = 1;
    let height = 1;

    const resize = () => {
      const cap = window.innerWidth < 768 ? 1.2 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, cap);
      width = Math.max(1, Math.floor(window.innerWidth * dpr));
      height = Math.max(1, Math.floor(window.innerHeight * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };
    resize();

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.tx = e.clientX / Math.max(1, window.innerWidth);
      pointerRef.current.ty = 1.0 - e.clientY / Math.max(1, window.innerHeight);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    let currentDither = 0;
    let currentChroma = 0;
    let currentInvert = 0;
    let currentKlein = 0;
    let currentGlitch = 0;
    let currentTheme = themeRef.current === 'cybernetic' ? 1 : 0;
    const startMs = performance.now();

    const drawFrame = (nowMs: number, snapTheme = false) => {
      const elapsed = (nowMs - startMs) * 0.001;
      const nowSec = nowMs * 0.001;

      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.055;
      ptr.y += (ptr.ty - ptr.y) * 0.055;

      // Decay pulses sharply (crisp anime PV frame cuts!)
      ditherBurstRef.current *= 0.91;
      if (ditherBurstRef.current < 0.008) ditherBurstRef.current = 0;

      invertBurstRef.current *= 0.87;
      if (invertBurstRef.current < 0.01) invertBurstRef.current = 0;

      kleinBurstRef.current *= 0.89;
      if (kleinBurstRef.current < 0.01) kleinBurstRef.current = 0;

      glitchBurstRef.current *= 0.88;
      if (glitchBurstRef.current < 0.01) glitchBurstRef.current = 0;

      const targetDither = scanModeRef.current ? 0.96 : ditherBurstRef.current;
      currentDither = snapTheme
        ? targetDither
        : currentDither + (targetDither - currentDither) * 0.22;
      currentInvert = snapTheme
        ? invertBurstRef.current
        : currentInvert + (invertBurstRef.current - currentInvert) * 0.42;
      currentKlein = snapTheme
        ? kleinBurstRef.current
        : currentKlein + (kleinBurstRef.current - currentKlein) * 0.36;
      currentGlitch = snapTheme
        ? glitchBurstRef.current
        : currentGlitch + (glitchBurstRef.current - currentGlitch) * 0.38;

      const vel = Math.min(1, Math.abs(scrollVelocityRef.current) / 34);
      const shockElapsed = nowSec - shockStartRef.current;
      const shockChroma = shockElapsed >= 0 && shockElapsed < 0.38 ? (0.38 - shockElapsed) * 0.032 : 0;
      const targetChroma = vel * 0.014 + shockChroma;
      currentChroma += (targetChroma - currentChroma) * 0.22;
      const targetTheme = themeRef.current === 'cybernetic' ? 1 : 0;
      currentTheme =
        snapTheme || calmFxRef.current
          ? targetTheme
          : currentTheme + (targetTheme - currentTheme) * 0.14;

      gl.uniform2f(uResolution, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uPointer, ptr.x, ptr.y);
      gl.uniform1f(uScroll, scrollProgressRef.current);
      gl.uniform1f(uChroma, currentChroma);
      gl.uniform1f(uDither, currentDither);
      gl.uniform1f(uInvert, currentInvert);
      gl.uniform1f(uKlein, currentKlein);
      gl.uniform1f(uGlitch, currentGlitch);
      gl.uniform1f(uShockTime, shockElapsed >= 0 && shockElapsed < 1.4 ? shockElapsed : -1.0);
      gl.uniform1f(uCalm, calmFxRef.current ? 1.0 : 0.0);
      gl.uniform1f(uTheme, currentTheme);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    snapDrawRef.current = () => drawFrame(performance.now(), true);

    const render = (nowMs: number) => {
      rafId = requestAnimationFrame(render);
      if (document.hidden || pausedRef.current) return;
      drawFrame(nowMs, false);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      snapDrawRef.current = null;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [scrollProgressRef, scrollVelocityRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
};
