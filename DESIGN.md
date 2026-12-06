# DESIGN.md — THE FOUNDATION (`Sacred Telemetry` Portfolio System)

> **Owner:** Marcelino M. Turangan (`@Marcel-mux`) — AI Systems Integrator, Web/PWA Engineer & Linux Infrastructure Architect (Nusantara / IKN, Indonesia)  
> **Primary Reference:** *Arknights: Endfield* — Special PV **"The Foundation" (Cornerstone / 礎石)** ([YouTube `E_ldw7QWOXs`](https://youtu.be/E_ldw7QWOXs)) + 19 forensic keyframe captures  
> **Aesthetic Thesis:** **Brutalist Neo-Classical Authority × Hyper-Tactical System Telemetry**  
> **Status:** Finalized v1.1 — Locked to Option 1 (**Raw WebGL2 GLSL + Kinetic SVG/CSS**, Zero Three.js · Vite + React 19 + TypeScript + Tailwind v4 · D-Phrygian Procedural Web Audio)

---

## 1. Creative North Star & Anti-Patterns

### 1.1 The Core Metaphor
In *The Foundation* PV, power is communicated through **monumental restraint**: vast obsidian voids broken by razor-sharp blinding white geometry, sudden electric **International Klein Blue** energy/silhouettes, classical serif subtitles delivering solemn statements, clinical CAD telemetry grids, and physical industrial-cathedral sound design.

That metaphor maps **1:1** to Marcelino's real engineering identity without feeling forced or theatrical:
- He builds **foundational autonomous systems** — AI agent gateways, self-healing OAuth watchdogs, mobile PWAs, and a 6-node zero-trust Linux cloud fleet running 24/7.
- Instead of anime fan-art or Hypergryph IP assets, this portfolio distills the **pure visual grammar, shader craft, sacred-geometric HUD language, dual-polarity lighting, cinema typography, and procedural sound design** into an original, Awwwards/FWA-caliber engineering showcase.

### 1.2 Hard Guardrails (What We Explicitly Reject)
| Reject | Build Instead |
| --- | --- |
| Borrowed anime characters / copyrighted game art | Original 3D procedural **Orbital Eclipse Monolith**, sacred-geometry SVGs, duotone photography, and real project build frames |
| Generic neon-purple/pink "cyberpunk" glow | Surgical triadic contrast: **Abyssal Obsidian `#04060C`** + **Blinding Alabaster `#F2F4F8`** + **Foundation Klein Blue `#1B42FF`** |
| Constant dizzying CRT/glitch loops over body copy | **Razor-crisp stillness at rest**; glitches, dither, and RGB split fire *strictly* on transitions, velocity spikes, and intentional `[SCAN MODE]` |
| Autoplay audio blasting without consent | Opt-in cinematic **Audio Initialization Gate** + persistent `[SND: ON/OFF]` header toggle + `M` hotkey + auto-fade on tab blur |
| Fake metrics or lorem ipsum | 100% real data, live GitHub repos, real screenshots, and authentic metrics from `@Marcel-mux` |

---

## 2. Forensic Reference Mapping (19 Frames → Web Architecture)

Every visual technique extracted from the 19 screenshots maps directly to a concrete web component or shader pass:

| Reference Frames | Observed Visual Mechanic | Portfolio Component / Implementation |
| --- | --- | --- |
| **F01** (`124903`) | Phosphor-cyan terminal source code filling a dark silhouette + horizontal CRT scanlines + magenta bit-corruption blocks | **Act 00 Bootloader Preloader**: Real source code snippets from Marcel's repos cascade through a masked Monolith Crest before locking in |
| **F02** (`124909`) | Sudden off-white luminance inversion + concentric RGB chromatic aberration bubbles + fine scanlines | **Scroll/Velocity Chromatic Shader** + 100ms high-key exposure transition flash |
| **F03, F07** (`124918`, `124948`) | Daylight monochrome skyline + flat hyper-saturated **Klein Blue `#1B42FF` knockout silhouette** + white geometric origami shards + cascading blue numeric cipher | **Project Row Hover Knockout**: Preview image flashes solid Klein Blue silhouette for `90ms` then resolves; floating 3D geometric shards drift across hero; numeric cipher trails cursor on interactive targets |
| **F04, F06** (`124923`, `124914`) | Pitch-black collage with ASCII-dithered diagrams, concentric target reticles, micro-label `ENTROPY`, glowing white redaction boxes | **System Telemetry Overlay & Mesh Topology Visualizer** in Act IV (`About / Fleet`), using live ASCII-dither nodes & geometric crosshairs |
| **F05, F11** (`124944`, `125319`) | Pure blinding white impact frame (`#FFFFFF`) sliced by an aggressive horizontal black audio-waveform slash & sumi-e ink-wash inversion | **Route / Case-Study Curtain Cut**: Opening any case study triggers a crisp 3-beat `220ms` impact cut (`Obsidian -> Blinding White + Black Waveform Slash -> Target Dossier`) |
| **F08, F12, F13, F18** (`125019`, `125340`, `125344`, `125521`) | Massive vertical pure-white distressed monolith strips overlaid with `mix-blend-mode: difference` **Vesica Piscis**, **Black Eclipse Sunburst**, stipple ink splatter, wireframe sword axis, and 4 symmetrical **`Y`-viewfinder reticles** | **Sticky Architectural Margin Totems** flanking major sections + 4-corner `Y`-reticle viewfinders framing hero & case-study screenshots |
| **F09** (`125040`) | Entire frame converted into **2-bit ordered-dithered Cobalt Blue + Pitch Black wavy interference**, pure-white sliced silhouettes, and a 1px white CAD coordinate grid | **Custom GLSL Bayer 4×4 Cobalt Dither Pass** — triggered briefly during filter switches and holdable/toggleable via a live **`[SCAN MODE]`** button in the HUD |
| **F10, F14, F15** (`125312`, `125356`, `125400`) | Massive custom **Constructivist Geometric Glyph Script**, vertical incandescent azure/cobalt plasma blade piercing a thick pure-white **Eclipse Circle** with orbiting white satellite moon and diagonal projection rays | **Act I WebGL Centerpiece ("THE ORBITAL ECLIPSE MONOLITH")** + **Foundation Cipher-to-Latin Scramble Headings** |
| **F16, F19** (`125409`, `125531`) | Sharp **32° diagonal pure-white & stippled-noise graphic planes**, floating **Klein-Blue square sigil tiles** linked by dotted orbital arcs, stark 50/50 Dark Abyss vs White Blueprint split | **Act III ("The Doctrine" Capabilities)** stark architectural light-mode break + diagonal `clip-path` case-study headers + floating blue sigil badges |
| **F17** (`125413`) | Moonlit Greco-Roman marble bas-relief monochrome lighting (deep indigo shadows `#0B101B` + lunar silver highlights `#B8C2D8`) | **Act IV Portrait Shader**: Marcel's portrait rendered in high-contrast Lunar Bas-Relief duotone with cobalt rim highlight; hover/focus sweeps smoothly to natural color |

---

## 3. Color System & Dual-Polarity Architecture

All colors are declared strictly on `:root` as semantic tokens. Components never hardcode raw hex values.

### 3.1 Master Token Table (`tokens.css`)
| Role | Token | Hex | Contrast / Usage Budget |
| --- | --- | --- | --- |
| **Abyssal Void (Canvas)** | `--void` | `#04060C` | Primary page canvas (~60% viewport area) |
| **Obsidian Surface** | `--abyss` | `#080C17` | Elevated panels, case-study drawers, modal backing |
| **Monolith Slate** | `--slate` | `#101729` | Cards, table hover fills, telemetry boxes |
| **Hairline Structure** | `--line-dark` | `rgba(242, 244, 248, 0.14)` | 1px CAD grids, orbital arcs, dividers on dark |
| **Stark White (Polarity Flip)** | `--stark` | `#FFFFFF` | Impact flash cuts, sacred geometry crests, Act III light break |
| **Alabaster Ink (Primary Text)** | `--alabaster` | `#F2F4F8` | Primary headlines & body on dark (`18.4:1` contrast vs `--void`) |
| **Lunar Silver (Secondary Text)** | `--silver` | `#B8C2D8` | Subcopy, technical specs (`11.2:1` contrast vs `--void`) |
| **Ash Muted (Metadata)** | `--ash` | `#74819E` | Timestamps, coordinates, secondary captions (`5.1:1` WCAG AA) |
| **Foundation Cobalt (Signature)** | `--cobalt` | `#1B42FF` | Knockout silhouettes, floating sigil tiles, active indicators, halo core |
| **Deep Ultramarine (Dither Bed)** | `--cobalt-deep` | `#0D208A` | Ordered-dither interference field, deep shadow glows |
| **Azure Plasma (Energy Rim)** | `--azure` | `#38B6FF` | Thin 3D blade rim highlights, focal specular sparks |
| **Phosphor Cyan (Boot Only)** | `--phosphor` | `#2CF2C4` | Strictly reserved for Act 00 terminal code silhouette & live daemon pulse |
| **RGB Split Channels (Glitch Only)** | `--rgb-c` / `--rgb-m` | `#00E5FF` / `#E838F5` | Strictly transient (`< 140ms`) chromatic aberration offsets |
| **Celestial Dust (Micro-Accent)** | `--ember` | `#D4B483` | Ultra-rare (`< 1%`) orbital crosshair star spark inspired by Frame 18 |

### 3.2 Polarity Rhythm (The "Visual Breath")
Rather than flat dark-mode fatigue, the scroll journey alternates contrast intentionally like the PV's editing rhythm:
- **Act 00 (Boot):** Void `#04060C` + Phosphor `#2CF2C4` → 100ms Stark White Slash `#FFFFFF` → Klein Blue `#1B42FF` beat
- **Act I (Hero — The Monolith):** Deep Obsidian `#04060C` + Glowing Cobalt/White Orbital Eclipse
- **Act II (Constructs — Selected Work):** Obsidian `#04060C` with Stark White `mix-blend-mode: difference` sticky totem + Klein-Blue hover knockouts
- **Act III (The Doctrine — Capabilities):** **FULL POLARITY INVERSION** — Stark Alabaster `#F2F4F8` architectural canvas, pitch-black `#04060C` ink typography, 32° diagonal stippled planes, and `#1B42FF` Klein-Blue floating sigil tiles (directly echoing Frames 16 & 19!)
- **Act IV (The Architect — About & Fleet):** Returns to Abyssal Obsidian `#04060C` via diagonal slice, featuring Lunar Bas-Relief duotone photography & wireframe 6-node mesh telemetry
- **Act V (Ordain Signal — Contact & Footer):** 50/50 Architectural Split (Obsidian Altar Left × Stark White Blueprint Grid Right on desktop) collapsing cleanly into dark monolithic terminal on mobile

---

## 4. Typography System & Custom "Foundation Cipher"

The PV derives massive authority from combining **3 legible editorial/technical typefaces** with **1 custom runic geometric script**.

### 4.1 The 4-Tier Type Stack
| Tier | Font Family | Role & Exact Feel | Reference Anchor |
| --- | --- | --- | --- |
| **1. Foundation Cipher** | Custom Inline SVG Vector Glyph Set (`A–Z`, `0–9`) | Angular constructivist monoline runes with squared terminals, inner crossbars & diagonal cuts. Used as architectural watermarks, section crest stamps, and scramble-decode source characters | Frames 08, 10, 14, 15, 18 |
| **2. Monumental Display** | **`Space Grotesk`** (600/700, uppercase / tight tracking `-0.03em`) — *Alt option: `Syne` or `Cinzel` if user prefers sharper neo-classical* | Section monolith headers, massive project titles, numeric indices (`01`–`06`), KPI figures | Hypergryph tactical UI headers |
| **3. Cinema Editorial Serif** | **`Cormorant Garamond`** or **`EB Garamond`** (500 Italic) | **Pinned Widescreen Cinema Subtitles** at bottom of viewport + dramatic italic emphasis words inside headlines (*"Systems forged in silence."*) | Frames 01, 02, 04, 06, 07, 10, 12, 15, 16, 17, 18, 19 (identical serif italic subtitles!) |
| **4. Tactical Telemetry** | **`JetBrains Mono`** (400/500, `tabular-nums`) | Coordinates (`0.9714°S 116.7056°E`), `ENTROPY`, live WITA clock, code silhouette lines, audio telemetry, stack badges | Frames 01, 04, 09 |
| **Body Copy** | **`Inter`** (400/500, `15px–17px`, `line-height: 1.65`) | Case-study narratives, service briefs, accessible long-form reading | Clean utilitarian legibility |

### 4.2 Fluid Type Scale (`375px` → `1440px`)
```css
--text-hero:     clamp(2.5rem, 6.2vw, 5.75rem);   /* line-height: 0.96, tracking: -0.035em */
--text-h2:       clamp(1.85rem, 3.8vw, 3.5rem);   /* line-height: 1.04, tracking: -0.025em */
--text-h3:       clamp(1.25rem, 1.8vw, 1.75rem);  /* line-height: 1.20 */
--text-subtitle: clamp(0.95rem, 1.15vw, 1.2rem);  /* EB Garamond Italic, cinema rail */
--text-body:     clamp(0.95rem, 1vw, 1.0625rem);  /* Inter, max-width: 62ch */
--text-micro:    clamp(0.6875rem, 0.78vw, 0.75rem); /* JetBrains Mono, tracking: 0.14em */
```

### 4.3 Widescreen Cinema Letterbox & Dynamic Narrative Subtitle Rail
One of the most unforgettable immersion touches from the 19 screenshots is the **2.35:1 cinema framing with italic serif subtitles**.
- **Top Cinema Bar (`28px` desktop / `44px` mobile compact):** Houses minimal system telemetry left (`FOUNDATION // MARCEL-MUX`), chapter indicator center (`ACT I — THE MONOLITH`), and controls right (`[SCAN]` · `[FX]` · `[SND: ON/OFF]` · `MENU`).
- **Bottom Cinema Bar (`32px` desktop, translucent obsidian gradient fade on mobile):** Displays a single, crisp **`EB Garamond` Italic** narrative subtitle line that **crossfades dynamically as you scroll between acts or hover a project**:
  - Act I (Hero): *"Let us examine the foundations that hold the system upright."*
  - Act II (Work): *"Six production constructs — built without glue code, running without sleep."*
  - Hovering Hermes Cockpit: *"Control autonomous intelligence from the palm of a single hand."*
  - Hovering Antigravity Guard: *"Watchdogs that heal silently before a single signal drops."*
  - Act III (Doctrine): *"Clarity of architecture outlasts every passing trend."*
  - Act IV (Architect): *"Six years in Linux. One engineer. Zero layers between problem and fix."*
  - Act V (Contact): *"Establish a direct signal. Every system begins with one transmission."*

---

## 5. Sacred Geometry & Graphic Overlay System

Every SVG ornament is modular, crisp at any DPR, and derived straight from the reference screenshots:

1. **Vesica Piscis & Astrolabe Crest (`VesicaCrest.svg`)** — Inspired by Frames 08 & 09. Layered concentric circles, vertical pointed almond (`vesica piscis`), radial 12-spoke lines, and horizontal needle crosshair rendered with `mix-blend-mode: difference` over a distressed white monolith bar.
2. **Eclipse Sunburst Sword-Pillar (`MonolithTotem.svg`)** — Inspired by Frames 12 & 13. Sticky right/left vertical architectural strip with checkerboard black/white `difference` intersections, central black solar-eclipse sunburst, SVG fractal ink-splatter (`feTurbulence` threshold mask), and a thin wireframe horizontal blade crosshair that shifts gently with scroll progress.
3. **`Y`-Viewfinder Registration Reticles** — Inspired by Frames 12, 13, 18. Four symmetrical tiny pure-white Y-shaped tripod markers pinning the four corners of every hero/case-study frame.
4. **Orbital Eclipse Ring + Satellite Dot** — Inspired by Frames 14 & 15. Bold 4px white ring + dashed outer orbit + hairline diagonal projection rays + orbiting solid white moon dot whose angle (`0°–360°`) is scrubbed smoothly by page scroll!
5. **Klein-Blue Floating Sigil Tiles (`#1B42FF`)** — Inspired by Frame 19. Sharp `44×44px` tilted cobalt squares containing custom minimalist white sacred-tech glyphs (linked by curved dotted SVG trajectories) representing Marcel's 6 projects and 3 disciplines.
6. **1px Architectural CAD Blueprint Grid** — Inspired by Frame 09. Subtle graduated ruler ticks along viewport margins and interactive `[SCAN MODE]` overlay showing live pointer coordinates (`X / Y`) and frame delta.

---

## 6. Raw WebGL2 & Custom GLSL Shader Engine (Zero Three.js)

Built with **pure WebGL2 (`WebGL2RenderingContext`, ~0 KB 3D library overhead)** inside a single dedicated controller class (`src/webgl/FoundationCanvas.ts`), running a strict single `requestAnimationFrame` loop with automatic pause when offscreen or tab-hidden and graceful Canvas 2D fallback if WebGL2 is unavailable.

### 6.1 Full-Screen Fragment Shader — "THE ORBITAL ECLIPSE MONOLITH"
Directly synthesizes Frames 10, 12, 14, 15, and 19 into a razor-sharp 60–120fps GPU visual layered seamlessly behind crisp retina SVG astrolabe & blade vectors:
- **Luminous Eclipse Plasma Halo:** Real-time turbulent FBM (Fractional Brownian Motion) **Cobalt `#1B42FF` → Azure `#38B6FF`** corona flames erupting around a razor-crisp pure-white inner eclipse ring (`smoothstep` ring core + directional plasma tendrils).
- **Vertical Energy Rift / Blade Glow:** Incandescent vertical energy axis piercing the eclipse core with subtle pointer-reactive perspective tilt (`lerp 0.06`) and click-triggered radial shockwave rings.
- **Bayer 4×4 Ordered Cobalt Dither Pass (`uDither`: `0.0 → 1.0`):** Inspired directly by Frame 09. Quantizes the scene through a hardware-fast 4×4 Bayer threshold matrix into `#04060C` void, wavy horizontal scanline `#1636E8` cobalt interference, and stark `#FFFFFF` silhouette highlights. Spikes briefly on filter/view switches and locks active on-demand when **`[SCAN MODE]`** is enabled.
- **Velocity-Driven RGB Chromatic Aberration (`uChroma`) & Micro-Scanlines (`uScanline`):** Zero distortion when resting; scales cleanly with scroll velocity and click impulses, layered with delicate CRT scanlines.
- **Kinetic 2.5D Vector Layer (SVG + CSS Parallax):** High-DPI razor-sharp orbital tracks, orbiting white satellite moon scrubbed by scroll, 4-corner `Y`-reticles, floating Klein-Blue sigil tiles, and low-poly origami shards reacting smoothly to cursor coordinates.

---

## 7. Motion Choreography & Micro-Interactions

Strict **GPU-only animation discipline** (`transform`, `opacity`, `clip-path`, WebGL uniforms — never animating `width`, `height`, `top`, `left`, or `margin`).

| Interaction | Duration & Easing | Visual Signature | Reference |
| --- | --- | --- | --- |
| **Bootloader Preloader** | `1.6s` total (skippable immediately; `sessionStorage` once/session) | Phosphor-cyan real code silhouette (`0.65s`) → White waveform flash (`0.12s`) → Klein Blue knockout (`0.18s`) → Eclipse ignites (`0.65s`) | Frames 01 → 02 → 05 → 07 |
| **Route / Case Study Open** | `240ms` (`cubic-bezier(0.19, 1, 0.22, 1)`) | Crisp 3-beat Impact Cut: `Obsidian` → `80ms` Stark White curtain with horizontal black audio-waveform SVG slash → Target dossier snaps in | Frames 05, 11 |
| **Cipher-Decode Headlines** | `380ms` (fires once at 15% viewport intersection) | Text locks left-to-right from Foundation Cipher / numeric matrix (`0189#%ΔΩ`) into crisp Space Grotesk + italic serif | Frames 01, 06, 10 |
| **Project Row Hover** | `160ms` enter / `120ms` exit | `90ms` Klein-Blue `#1B42FF` knockout flash on preview → settles into Lunar Duotone w/ Y-reticles; floating cobalt sigil tile rotates `45° -> 0°`; bottom cinema subtitle updates | Frames 03, 07, 19 |
| **Button Hover & Press** | `180ms` `ease-out` | Architectural diagonal sweep fill (`clip-path`) + subtle corner crosshair lock-on | Frames 16, 19 |
| **Scroll Smoothness** | Optional lightweight **Lenis** smooth scroll (disabled on touch/reduced-motion) | Feeds exact scroll velocity directly into `uChroma` shader + orbital eclipse rotation + vertical Astrolabe Progress Rail | Whole PV cadence |

### Photosensitivity & Reduced-Motion Safety (Non-Negotiable!)
Because the PV uses sharp white impact flashes, we build **two automatic safety layers**:
1. Respects `@media (prefers-reduced-motion: reduce)` automatically — replaces ALL white impact flashes, CRT flicker, dither sweeps, and 3D continuous loops with clean, calm `opacity` fades and a crisp high-res static sacred-geometry composition.
2. Exposes an always-accessible **`[FX: FULL / CALM]`** toggle right beside `[SND]` in the top cinema bar so any user can tone down flashes/glitches instantly with one click.

---

## 8. Procedural Sound Architecture (`src/audio/FoundationAudio.ts`)

Inspired directly by Hypergryph / Monster Siren Records & 344 Audio's sound design in *The Foundation* PV: **solemn cathedral sub-scale, surgical military-HUD clicks, bit-crushed data shears, and acoustic breathing (sidechain ducking).**

Implemented as a **100% procedural, zero-external-MP3 Web Audio API engine** (~6 KB gzipped, zero audio download latency, zero licensing risk!), optionally extensible with real `.ogg`/`.webm` impulse responses if desired later.

### 8.1 Signal Routing Graph
```
[Cathedral Sub-Drone] ──▶ [Scroll-Linked LPF (180–560Hz)] ──▶ [Sidechain Duck Gain] ──┐
                                                                                       ├──▶ [Dark Algorithmic Reverb (IR 3.2s)] ──┐
[Tactical Micro-SFX]  ────────────────────────────────────────▶ [SFX Bus (-6dB)] ──────┤                                           ├──▶ [Master Limiter/Compressor] ──▶ [AnalyserNode (HUD FFT)] ──▶ Output
[Glitch / Impact Bus] ──▶ [WaveShaper Bit-Shear + Sub Drop] ──▶ [Triggers Duck -6dB] ──┘───────────────────────────────────────────┘
```

### 8.2 Complete Interactive Sound Palette (All Tuned to **D Phrygian** `D–Eb–F–G–A–Bb–C`)
Quantizing every melodic/tonal UI cue to **D Phrygian** ensures that even rapid user interaction sounds like a composed Hypergryph score — dark, ancient, architectural, never "beepy" or video-gamey!

| Event | Function | Synthesis Recipe | Duration & Gain |
| --- | --- | --- | --- |
| **Ambient Atmosphere** | `audio.startDrone()` | Dual detuned sub-sines (`D1 36.7Hz`, `D2 73.4Hz` ±3¢) + cold fifth saw pad (`A2 110Hz`, `E3 164.8Hz`) through a 24dB/oct LPF modulated by 0.07Hz LFO + scroll-depth cutoff sweep + procedural 3.2s dark hall convolution reverb | Continuous bed (`-24dB`, swells subtly with scroll) |
| **Nav / Project Row Hover** | `audio.hoverTick()` | Ultra-crisp sine chirp (`1760Hz → 2640Hz`) + `7ms` 6kHz highpass relay click. Throttled to `45ms` cooldown so fast pointer sweeps stay silky | `24ms`, `-20dB` |
| **Cipher Decode Steps** | `audio.cipherStep()` | Tiny filtered triangle blip stepping softly across upper D-Phrygian notes (`D5, Eb5, F5, A5`) synchronized with headline decode ticks | `14ms`, `-26dB` |
| **Primary Click / Filter Lock** | `audio.clickLock()` | Mechanical latch: `12ms` metallic FM click (`3400Hz`) layered over tight damped low thud (`145Hz → 52Hz`) | `85ms`, `-12dB` |
| **Impact Flash / Case-Study Cut** | `audio.impactSlash()` | `60ms` highpass noise sweep riser → `190ms` cinematic sub-drop (`115Hz → 32Hz`) + `95ms` WaveShaper metallic data-tear (`4.2kHz → 650Hz`). **Sidechain-ducks ambient drone `-6dB` for `220ms`** (true acoustic breathing!) | `280ms`, `-7dB` |
| **`[SCAN MODE]` Dither Toggle** | `audio.ditherScan()` | Granular FM data-burst (`8` micro-pulses over `150ms`) mimicking CRT horizontal sync interference | `160ms`, `-14dB` |
| **Case Study Open / Portrait Reveal** | `audio.monolithBell()` | Cold FM cathedral chime (`carrier D4 293.66Hz`, `mod ratio 2.41`, decaying mod index) drenched in 3.2s dark reverb | `1.9s` tail, `-13dB` |
| **Copy Email / Form Transmitted** | `audio.signalOrdained()` | Clean ascending crystalline D-Phrygian triad (`D5 → A5 → D6`, `65ms` stagger) with airy harmonic shimmer | `900ms`, `-12dB` |

### 8.3 Audio UX & Browser Compliance
- **Zero unsolicited sound:** `AudioContext` initializes *only* on explicit user click (`[ INITIALIZE WITH AUDIO ]` on Boot Gate, or clicking `[SND: OFF]` in the top cinema bar).
- **Live Micro-Visualizer:** The header `[SND]` pill renders 5 crisp `2px` cobalt/white FFT bars fed live from `AnalyserNode`.
- **Smart Lifecycle:** Pressing `M` toggles mute instantly; preference persists in `localStorage`; switching browser tabs (`visibilitychange`) smoothly ramps master gain to `0` over `280ms` and resumes cleanly on return.

---

## 9. Information Architecture & 5-Act Content Blueprint

Grounded 100% in Marcelino M. Turangan's real systems, screenshots, and credentials:

### ACT 00 // BOOT SEQUENCE (Preloader Gate)
- **Visual:** Frame 01 phosphor-cyan real code silhouette inside the Monolith Crest + scanlines + progress counter (`SYNCING FOUNDATION // 00% → 100%`).
- **Action:** Two razor-sharp buttons appear immediately (never trapping the user):
  - `[ INITIALIZE WITH AUDIO ]` (Solid Stark White / Cobalt hover — unlocks Web Audio + fires Impact Slash into Act I)
  - `[ ENTER SILENT ]` (Hairline ghost — enters silently)
- **Skip / Repeat:** Auto-skips on repeat visits in the same session; always allows instant `Enter` / `Esc` entry.

### ACT I // THE MONOLITH (Hero)
- **Canvas:** Full-bleed WebGL Orbital Eclipse Monolith (interactive drag-to-orbit + subtle cursor parallax).
- **Framing:** 4-corner `Y`-reticles + left vertical telemetry (`IKN · 0.9714°S 116.7056°E · LIVE WITA`) + right orbital scroll rail.
- **Copy:**
  - Kicker (Mono + live phosphor pulse): `FOUNDATION // AI SYSTEMS · WEB/PWA · LINUX OPS — AVAILABLE REMOTE`
  - H1 (Display + Italic Serif contrast): **MARCELINO TURANGAN** / *Foundations that run themselves.*
  - Lead: *Autonomous AI agent gateways, sharp Web/PWA interfaces, and 24/7 self-hosted Linux infrastructure. One engineer, zero fragile glue code.*
  - CTAs: `EXPLORE CONSTRUCTS →` (Stark White) · `ESTABLISH SIGNAL` (Hairline Ghost)
- **Bottom Telemetry Strip:** `06+ YEARS LINUX` · `10 LIVE DAEMONS` · `22 LLM ROUTES` · `06 MESH NODES`

### ACT II // CONSTRUCTS (Selected Work — Interactive Archive)
- **Layout:** Left sticky distressed white **Vesica Piscis Monolith Spine** (`mix-blend-mode: difference`) + right structured editorial index with category filter pills (`ALL [06]` · `AI & AGENTS [03]` · `WEB & PWA [02]` · `LINUX & CLOUD [01]`).
- **6 Real Shipped Systems:**
  1. `01 // HERMES COCKPIT` — Mobile PWA · Zero-Dep Node.js Brotli Proxy · WebSocket Token Streaming (`Marcel-mux/hermes-cockpit`)
  2. `02 // ANTIGRAVITY GATEWAY` — Python CLI-to-Discord Bridge · SQLite FTS5 · MCP Memory (`Marcel-mux/agy-discord-gateway`)
  3. `03 // FINPULSE` — Next.js 14 Financial Analytics · Prisma + Turso · Gemini WhatsApp AI Bot (`f-in-pulse-project.vercel.app`)
  4. `04 // ANTIGRAVITY GUARD` — OAuth Auto-Heal Watchdog Daemon · Local Anti-WAF Proxy (`Marcel-mux/antigravity-guard-9router`)
  5. `05 // WA & TG MULTI-AGENT` — Baileys WebSocket & Hermes Gateway Multi-Persona Engine (`Sipuki & Cobra`)
  6. `06 // TAILSCALE CLOUD FLEET` — Oracle Cloud ARM64 (`24 vCPU / 72 GB` Combined Fleet) · 6-Node Zero-Trust Mesh · 18 Watchdogs
- **Case Study Dossier (`/work/[slug]` or Deep-Linked Fullscreen Modal Drawer):**
  - Opens via 3-beat **White Waveform Slash Cut** + `monolithBell()` SFX.
  - Displays 32° diagonal header split, real build screenshots (`portfolio-v2/assets/projects/*`) framed in `Y`-reticles, architectural execution steps, live KPI strip, stack chips, and direct **GitHub** / **Live Demo** links.

### ACT III // THE DOCTRINE (Capabilities — Stark White Polarity Inversion)
- **Visual Break:** Abrupt, museum-grade transition from Abyssal Obsidian into **Stark Alabaster `#F2F4F8`** with pitch-black `#04060C` ink typography, 32° diagonal stippled-noise graphic planes, hairline black blueprint grids, and floating **Klein-Blue `#1B42FF` square sigil tiles** (Frames 16 & 19).
- **3 Engineering Pillars:**
  1. `PILLAR I // AUTONOMOUS AI & AGENTS` (`2–4 WEEKS` · Project-Based) — Multi-platform WhatsApp/Discord/Telegram agents, 9Router LLM fallback gateways, persistent memory & watchdogs.
  2. `PILLAR II // WEB & PWA SYSTEMS` (`2–6 WEEKS` · Project-Based) — High-craft Next.js / Expo Web / PWA applications, real-time WebSocket streaming, Brotli edge proxies, interactive WebGL.
  3. `PILLAR III // LINUX & ZERO-TRUST OPS` (`WEEKLY / SPRINT` · Retainer) — Hardened Oracle ARM64 / Ubuntu / CachyOS servers, Tailscale mesh networks, `systemd` daemons, Fail2ban & encrypted backups.

### ACT IV // THE ARCHITECT (About, Portrait & Live Mesh Topology)
- **Visual:** Returns to Abyssal Obsidian via sharp diagonal cut.
- **Left Column:** Marcel's portrait (`profile.jpg`) inside a **Lunar Bas-Relief Duotone + Y-Reticle + Vertical Botanical/Geometric Totem** frame (Frame 17 & 18 aesthetic); hovering sweeps cleanly to natural color with subtle cobalt specular rim + `monolithBell()`.
- **Right Column:**
  - Direct, dry, confident bio (6+ years Linux daily driver, Politeknik Negeri Manado, Nusantara IKN, solo end-to-end execution).
  - **Interactive 6-Node Tailscale Mesh Schematic (SVG + live telemetry hover):** Interactive sacred-geometry constellation showing `muxoracle (OCI ARM64)` at the core linked to `ThinkPad X13 (CachyOS)`, `EndeavourOS Workstation`, `Infinix GT 30 Pro (Termux)`, `9Router Gateway`, and `Cloud Sandboxes` — hovering each node triggers a tactile `hoverTick()` and reveals real specs!
  - Actions: `DOWNLOAD ATS CV (PDF)` + `GITHUB @MARCEL-MUX`.

### ACT V // ORDAIN SIGNAL (Contact Terminal & Footer)
- **Visual:** Architectural 50/50 Split (Frame 19): Left Obsidian Altar featuring massive clickable email (`marcelturangan2@gmail.com`) with one-click copy + glyph confirmation + `signalOrdained()` chime; Right crisp architectural Transmission Form (Name, Email, Scope selector pills, Brief, accessible validation + `aria-live` status + direct WhatsApp fallback `wa.me/628979360724`).
- **Footer:** Monumental full-width faint Foundation watermark (`MARCELINO M. TURANGAN`), live WITA clock + IKN coordinates, direct social/CV links, and an orbital `↑ RETURN TO APEX` button.

---

## 10. Locked Tech Stack & Project Structure

- **Framework:** Vite 6 + React 19 + TypeScript 5
- **Styling:** Tailwind CSS v4 + Semantic `:root` Design Tokens (`tokens.css`, `sacred.css`)
- **Graphics Engine:** Raw WebGL2 GLSL Fragment Shader (`0 KB` 3D library overhead) + Kinetic Retina SVG Overlays
- **Audio Engine:** 100% Procedural Web Audio API Synthesizer (D Phrygian + Algorithmic Dark Reverb IR + Sidechain Auto-Ducking)
- **Deploy:** Static Vercel-ready build (`vercel.json` included)

### Directory Architecture
```text
portofoliov4/                  # /root/projects/portofoliov4
├── DESIGN.md                  # Finalized design specification
├── vercel.json                # Static SPA rewrites & security headers
├── public/
│   └── assets/
│       ├── CV_Marcelino_M_Turangan.pdf
│       ├── logos/             # Existing custom SVG logos
│       └── projects/          # Real build screenshots & portrait
├── src/
│   ├── styles/
│   │   ├── tokens.css         # :root color polarity, fluid typography, spacing
│   │   └── sacred.css         # Difference blend totems, diagonal splits, reticles, scanlines
│   ├── audio/
│   │   └── FoundationAudio.ts # Procedural Web Audio synthesizer, dark IR reverb, ducking
│   ├── webgl/
│   │   └── FoundationCanvas.tsx # Raw WebGL2 FBM Cobalt Eclipse + Bayer 4x4 Dither + Chroma
│   ├── components/
│   │   ├── CinemaFrame.tsx    # Top/bottom 2.35:1 letterbox, HUD telemetry, dynamic italic subtitle
│   │   ├── BootPreloader.tsx  # Frame 01 phosphor-code silhouette + Audio Init gate
│   │   ├── ImpactCurtain.tsx  # Frame 05/11 blinding white + black waveform slash cut
│   │   ├── SacredVectors.tsx  # Vesica Piscis, Eclipse Totem, Y-Reticles, Foundation Cipher SVG glyphs
│   │   ├── CipherText.tsx     # Foundation Glyph -> Latin scramble-decode component
│   │   ├── MeshSchematic.tsx  # Interactive 6-node Tailscale sacred-geometry constellation
│   │   └── CaseStudyDrawer.tsx
│   ├── sections/
│   │   ├── ActHero.tsx        # Act I: The Monolith
│   │   ├── ActWork.tsx        # Act II: Constructs (6 live systems + filter + knockout hover)
│   │   ├── ActDoctrine.tsx    # Act III: Stark White Polarity Inversion (3 pillars)
│   │   ├── ActArchitect.tsx   # Act IV: Lunar Bas-Relief portrait + Bio + 6-Node Mesh
│   │   └── ActSignal.tsx      # Act V: 50/50 Contact Terminal & Footer
│   └── data/
│       └── portfolio.ts       # Real projects, real metrics, dynamic cinema subtitles
```

---

## 11. Performance, Accessibility & Verification Gates

Every phase will be verified against these hard gates before shipping:
- **Framerate:** Solid `60fps` desktop & smooth mobile (`dpr` capped at `Math.min(window.devicePixelRatio, 1.75)`, particle count scaled by viewport, single `rAF`, paused offscreen via `IntersectionObserver` & on tab hide via `visibilitychange`).
- **Zero Horizontal Overflow:** Verified at `375px`, `768px`, `1024px`, `1280px`, and `1440px`.
- **Contrast & Semantics:** Single `<h1>`, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), visible cobalt keyboard focus rings, WCAG AA contrast (`>= 4.5:1` body), `aria-live="polite"` for copy/form/audio status.
- **Photosensitivity & Motion Safety:** Automatic `prefers-reduced-motion: reduce` compliance + manual `[FX: FULL / CALM]` toggle eliminating all flash/glitch spikes on demand.
- **Build Integrity:** `tsc --noEmit` + production build passing with zero errors and zero broken asset links.
