# DESIGN.md — THE FOUNDATION (`Sacred Telemetry` Portfolio System)

> **Owner:** Marcelino M. Turangan (`@Marcel-mux`) — AI Systems Integrator, Web/PWA Engineer & Linux Infrastructure Architect (Nusantara / IKN, Indonesia)  
> **Primary Reference:** *Arknights: Endfield* — Special PV **"The Foundation" (Cornerstone / 礎石)** ([YouTube `E_ldw7QWOXs`](https://youtu.be/E_ldw7QWOXs)) + 19 forensic keyframe captures  
> **Aesthetic Thesis:** **Brutalist Neo-Classical Authority × Hyper-Tactical System Telemetry**  
> **Status:** Live Production Spec v2.1 — Synced with Codebase (**Raw WebGL2 GLSL + 2D Glitch Canvas + 2.50s Fullscreen MT Video Boot** · Vite 6 + React 19 + TypeScript 5 + Tailwind v4 + `simple-icons` · Hybrid D-Phrygian Web Audio + Native OST Pipeline)

---

## 1. Creative North Star & Anti-Patterns

### 1.1 The Core Metaphor
In *The Foundation* PV, power is communicated through **monumental restraint**: vast obsidian voids broken by razor-sharp blinding white geometry, sudden electric **International Klein Blue** energy/silhouettes, classical serif subtitles delivering solemn statements, clinical CAD telemetry grids, and physical industrial-cathedral sound design.

That metaphor maps **1:1** to Marcelino's real engineering identity without feeling forced or theatrical:
- He builds **foundational autonomous systems** — AI agent gateways, self-healing OAuth watchdogs, mobile PWAs, editorial web storefronts, and a 6-node zero-trust Linux cloud fleet running 24/7.
- Instead of anime fan-art or Hypergryph IP character assets, this portfolio distills the **pure visual grammar, shader craft, sacred-geometric HUD language, dual-polarity lighting, Endfield-inspired typography, and hybrid cathedral sound design** into an original engineering showcase.

### 1.2 Hard Guardrails (What We Explicitly Reject)
| Reject | Build Instead |
| --- | --- |
| Borrowed anime characters / copyrighted character sprites | Original 3D procedural **Orbital Eclipse Monolith**, sacred-geometry SVGs, duotone photography, and real project build frames & video showcases |
| Generic neon-purple/pink "cyberpunk" glow | Surgical triadic contrast: **Abyssal Obsidian `#04060C`** + **Blinding Alabaster `#F2F4F8`** + **Foundation Klein Blue `#1B42FF`** |
| Constant dizzying CRT/glitch loops over body copy | **Razor-crisp stillness over reading sections** (`Act IV–V` & `MINIMAL` mode); Director's Cut montage pulses (`entropy`, `invert`, `klein`, `dither`) scope strictly to `Act I` and discrete scroll breaches/transitions |
| Uncontrolled autoplay stutter or forced site-wide audio | Site opens in **`FX FULL`** visual mode (overridden automatically to `CALM` under `prefers-reduced-motion: reduce`), paired with independent Header toggles: Theme `[T]`, FX `[M]`, and opt-in site Audio `[S]` (`MUTED` by default inside main acts, while `BootPreloader` attempts unmuted boot SFX by default and falls back silently if blocked by browser autoplay policy), plus dedicated OST deck controls and automatic tab-blur gain fade |
| Fake metrics or lorem ipsum | 100% real data, live GitHub repos, real screenshots/videos, and authentic infrastructure specs from `@Marcel-mux` |

---

## 2. Forensic Reference Mapping (19 Frames → Web Architecture)

Every visual technique extracted from the 19 screenshots maps directly to a concrete web component, CSS choreography, or shader pass:

| Reference Frames | Observed Visual Mechanic | Portfolio Component / Implementation |
| --- | --- | --- |
| **F01** (`124903`) | Stark abyssal boot lock-in + horizontal RGB scan-tear strips & fragmented transition | **`BootPreloader.tsx` + `BootLogoTransfer.tsx`**: Fullscreen `2.50s` (`60 frames @ 24fps`) responsive MT boot video (`boot-intro-wide.mp4` 16:9 / `boot-intro.mp4` 9:16 with AAC stereo SFX & zero button chrome) over live `GlitchBackdrop` (`showShards={false}` on boot), followed by a `650ms` WAAPI chromatic `MT` transfer (`BootLogoTransfer.tsx`) docking directly into the navbar brand slot alongside the 4-beat Act I glitch reveal. |
| **F02** (`124909`) | Sudden off-white luminance inversion + RGB chromatic aberration + micro-scanlines | **`FoundationCanvas.tsx`** analytical `dFdx` RGB chromatic aberration driven by scroll velocity & click impulses + full-viewport `.viewport-invert-pulse` cut + **`ImpactCurtain.tsx`** (`240ms` white cut) |
| **F03, F07** (`124918`, `124948`) | Flat hyper-saturated **Klein Blue `#1B42FF` knockout silhouette** + white/blue geometric origami shards + cascading cipher stream | **`GlitchBackdrop.tsx`** (~24fps Canvas 2D cascading cipher columns, drifting origami shards, redaction bars) + Klein-Blue knockout flashes on Act II spotlight switches & `StackMarquee` chip hover/focus |
| **F04, F06** (`124923`, `124914`) | Pitch-black collage with concentric target reticles, `ENTROPY` label, glowing redaction boxes, and topology diagrams | **`GlitchBackdrop.tsx`** concentric `ENTROPY // 0.042` RGB-split reticles + **`MeshSchematic.tsx`** interactive animated 6-node Tailscale constellation (radar sweep, packet pulses, live RTT ticker, auto-scan) |
| **F05, F11** (`124944`, `125319`) | Pure blinding white impact frame (`#FFFFFF`) sliced by a horizontal black audio-waveform slash & ink-wash inversion | **`ImpactCurtain.tsx`** (`240ms` white curtain + `WaveformSlashSVG`) fired on opening any case study (`105ms` reveal stagger) and manual Act I field bursts |
| **F08, F12, F13, F18** (`125019`, `125340`, `125344`, `125521`) | Distressed stark-white vertical monolith edge, `Y`-viewfinder reticles, and tactical frame brackets | **`YReticles`** 4-corner tripod markers across Hero, Act II spotlights, Doctrine cards, `FIG.01` portrait, OST deck cover, Case Study frames, and Footer; **`TacticalBrackets`** stepped corner glitch-reveal brackets on HUD panels; vertical stark-white edge stripe on `FIG.01` |
| **F09** (`125040`) | Frame quantized into **2-bit ordered-dithered Cobalt Blue + Pitch Black wavy interference** & CAD grid | **Custom GLSL Bayer 4×4 Cobalt Dither Pass (`uDither`)** in `FoundationCanvas.tsx` — fires automatically on Act II category filter switches, Act I `dither` montage beats, and Act II breach cuts (`.cad-grid-overlay` & `scanMode` remain wired in shader/CSS) |
| **F10, F14, F15** (`125312`, `125356`, `125400`) | Constructivist geometric glyph script, vertical azure/cobalt plasma blade piercing a pure-white **Eclipse Circle** with orbiting satellite moon & projection rays | **`FoundationCanvas.tsx`** WebGL2 **"Orbital Eclipse Monolith"** + **`EndfieldDisplay`** geometric typography + **`FoundationCipherSVG`** (`A–Z`, `0–9`, `-`, `/`) + **`CipherText.tsx`** scramble-decode |
| **F16, F19** (`125409`, `125531`) | Sharp diagonal pure-white & stippled-noise planes, **Klein-Blue square sigil tiles**, stark Dark Abyss vs White Blueprint split | **`ActDoctrine.tsx`** scroll-pinned `245svh` Stark Alabaster `#F2F4F8` polarity inversion with diagonal `clip-path`, stippled plane, scroll-scrubbed orbital rings, and `KleinSigilTile` badges + **`ActSignal.tsx`** 50/50 split |
| **F17** (`125413`) | Moonlit Greco-Roman marble bas-relief monochrome lighting (`#0B101B` shadows + `#B8C2D8` lunar highlights) | **`ActArchitect.tsx`** `FIG.01` portrait in high-contrast `.lunar-relief` duotone + `.portrait-halftone` matrix + cobalt moonlight rim + periodic negative-invert & Klein-Blue/stark visor glitch slices across the sunglasses |

---

## 3. Color System & Dual-Polarity Architecture

All colors are declared on `:root` in [`src/styles/tokens.css`](src/styles/tokens.css) as semantic CSS custom properties.

### 3.1 Master Token Table (`src/styles/tokens.css`)
| Role | Token | Value | Contrast / Usage Budget |
| --- | --- | --- | --- |
| **Abyssal Void (Canvas)** | `--void` | `#04060C` | Primary page canvas (~60% viewport area) |
| **Obsidian Surface** | `--abyss` | `#080C17` | Elevated panels, roster/spotlight cards, modal backing |
| **Monolith Slate** | `--slate` | `#101729` | Stack pills, secondary cards |
| **Stark White (Polarity Flip)** | `--stark` | `#FFFFFF` | Impact flash cuts, primary headlines, `MINIMAL` contrast accents |
| **Alabaster Ink / Light Canvas** | `--alabaster` | `#F2F4F8` | Primary headlines/body on dark (`18.4:1` vs `--void`) + Act III/V light canvas |
| **Lunar Silver (Secondary Text)** | `--silver` | `#B8C2D8` | Subcopy, technical specs (`11.2:1` vs `--void`) |
| **Ash Muted (Metadata)** | `--ash` | `#74819E` | Timestamps, coordinates, secondary captions |
| **Foundation Cobalt (Signature)** | `--cobalt` | `#1B42FF` | Knockout flashes, sigil tiles, active indicators, halo core |
| **Deep Ultramarine** | `--cobalt-deep` | `#0D208A` | Ordered-dither interference bed, deep shadow glows |
| **Cobalt Flare** | `--cobalt-flare` | `#3D6BFF` | Bracket accents, `[STEP]` & `[OPS]` domain telemetry |
| **Azure Plasma (Energy Rim)** | `--azure` | `#38B6FF` | Thin 3D blade rim highlights, section kickers, active brackets |
| **Phosphor Cyan (Live Telemetry)** | `--phosphor` | `#2CF2C4` | `SYS::ONLINE`, `● ACTIVE`, `BUS LIVE`, `TAILSCALE LIVE`, `NOMINAL` pulses |
| **RGB Split Channels & Brand MT Chromatic** | `--rgb-c` / `--rgb-m` · `--brand-mt-c` / `--brand-mt-m` | `#00E5FF` / `#E838F5` (`#00E5FF` / `#FF1457` dark MT · `#00B4D8` / `#E11D48` light MT) | Transient chromatic aberration slices & dual-polarity `MT` monogram chromatic offsets |
| **Celestial Dust / Minimal Accent** | `--ember` | `#D4B483` | Rare shader star spark + active `MINIMAL` mode badge |
| **Hairline Structure (Dark / Light)** | `--line-dark` / `--line-dark-strong` / `--line-light` / `--line-light-strong` | `rgba(242,244,248, 0.14 / 0.28)` · `rgba(4,6,12, 0.14 / 0.34)` | 1px CAD grids, card borders, orbital dividers |
| **Cobalt Alpha Surfaces** | `--cobalt-soft` / `--cobalt-glow` | `rgba(27,66,255, 0.18 / 0.55)` | Active pill tint & sigil box-shadow glow |

### 3.2 Polarity Rhythm (The "Visual Breath")
1. **Act 00 (Boot Preloader & Morph Transfer):** Fullscreen `#04060C` Obsidian + Klein-Blue radial glow × `GlitchBackdrop` (`showShards={false}`) framing the `2.50s` centered `MT` video (`mix-blend-screen`), handing off via a `650ms` WAAPI chromatic `BootLogoTransfer` warp into the navbar while Act I fires its 4-beat entrance glitch.
2. **Act I (Hero — The Monolith):** Abyssal Void `#04060C` + live WebGL Orbital Eclipse & `GlitchBackdrop` montage cycles + responsive dark contrast scrim.
3. **Act II (Constructs — Selected Work):** Sweeps over Hero via a **45° chamfered seam cut (`act-work-chamfer`)** with glowing Cobalt-to-Azure top seam rail (`SEAM-02 // CONSTRUCTS BREACH`).
4. **Act III (The Doctrine — Capabilities):** **FULL POLARITY INVERSION** (`act-doctrine-clip` diagonal cut) — Stark Alabaster `#F2F4F8` canvas, `#04060C` ink typography, stippled graphic plane, scroll-rotated orbital arcs, and Klein-Blue strike flashes.
5. **Act IV (The Architect — Bio, Arsenal, Mesh & OST Deck):** Returns cleanly to Abyssal Obsidian (`rgba(4,6,12,0.93)`) with Lunar Bas-Relief `FIG.01` portrait, 24-module dual-track `StackMarquee`, 6-node `MeshSchematic`, and `FoundationMediaPlayer`.
6. **Act V (Ordain Signal — Contact & Footer):** 50/50 Architectural Split (Obsidian Altar Left × Stark White Blueprint Grid Right on desktop), closing with a full-width dark tactical 2×2 / 4-column footer and monumental hollow-outlined `THE FOUNDATION` wordmark.

---

## 4. Typography System & Tactical Cinema HUD

### 4.1 Multi-Tier Font Stack (`index.html`, `tokens.css`, `sacred.css`)
| Tier | Font Family | Source | Role & Feel |
| --- | --- | --- | --- |
| **1. Foundation Cipher** | `FoundationCipherSVG` (`A–Z`, `0–9`, `-`, `/`) | Inline SVG paths (`SacredVectors.tsx`) | Constructivist monoline section stamps (`FND-01`, `ARCHIVE`, `DOCTRINE`, `ARCHITECT`, `SIGNAL`, `FND-05`, project `cipherCode`) |
| **2. Endfield Display** | **`Endfield Display`** (`--font-endfield`) | Local `/assets/fonts/EndfieldDisplay.woff2` (preloaded in `index.html`, derived from Archivo SIL OFL) | Wide geometric display face for Hero `<h1>` name, Navbar `MARCEL-MUX` / `MUX` wordmark, OST deck title, and footer wordmark |
| **3. Monumental Display** | **`Space Grotesk`** (`--font-display`) | Google Fonts (500/600/700) | Section `<h2>` headers, project titles, numeric KPI values, dossier titles |
| **4. Cinema Editorial Serif** | **`Cormorant Garamond`** (`--font-serif`) | Google Fonts (500/600 Italic & Regular) | Hero italic subtitle (*"Foundations that run themselves."*), case-study `cinemaQuote`, Act V quote |
| **5. Tactical Telemetry** | **`JetBrains Mono`** (`--font-mono`, `tabular-nums`) | Google Fonts (400/500/600/700) | HUD badges, coordinates, live WITA clock, filter pills, `CipherText`, stack domain tags |
| **6. Body Copy** | **`Inter`** (`--font-body`) | Google Fonts (400/500/600/700) | Case-study narratives, bios, deliverable lists, form inputs |
| **Brand Marquee Faces** | `Outfit`, `Plus Jakarta Sans`, `Geist`, `Barlow Condensed`, `Ubuntu` | Google Fonts (`index.html`) | Authentic brand-matched chip typography inside `StackMarquee.tsx` |

### 4.2 Fluid Type Scale & Layout Tokens (`src/styles/tokens.css` & `sacred.css`)
```css
--text-hero:     clamp(26px, 12.6px + 3.986vw, 70px);    /* Endfield Display */
--text-hero-sub: clamp(16px, 9.8px + 1.68vw, 34px);      /* Cormorant Garamond Italic */
--text-h2:       clamp(1.9rem, 1.1rem + 3.2vw, 3.75rem);
--text-h3:       clamp(1.2rem, 0.95rem + 0.9vw, 1.75rem);
--text-subtitle: clamp(0.92rem, 0.84rem + 0.3vw, 1.18rem);
--text-body:     clamp(0.95rem, 0.92rem + 0.14vw, 1.0625rem);
--text-micro:    clamp(0.66rem, 0.62rem + 0.12vw, 0.75rem);

--bar-top:       42px;
--bar-bot:       0px;   /* Bottom pinned subtitle bar removed */
--container-max: 1320px;
--gutter:        clamp(18px, 4.5vw, 44px);
--sec-pad:       clamp(64px, 9vw, 152px);
```
- Below `640px` (`max-width: 639px`), root `html` scales down ~10% (`font-size: 14.4px`) for clean mobile density across `rem`-based spacing and typography.

### 4.3 Top Cinema Header HUD & Right Scroll Rail (`CinemaFrame.tsx`)
The original `32px` pinned bottom subtitle bar was retired (`--bar-bot: 0px`, `ACT_SUBTITLES` deprecated in `portfolio.ts`) to maximize vertical viewport clearance on mobile and pinned stages.
- **Top Fixed Header (`42px`, `hud-boot-sync` on Hero reveal):**
  - Left: Static chromatic `MuxBrandLogo` (`MT`, `id="navbar-brand-logo"`) + `MUX` (`< 380px`) / `MARCEL-MUX` (`380px+`) with interactive hover & click `.nav-link-glitch` feedback (`opacity-0` briefly while `BootLogoTransfer` docks).
  - Center (`lg+`): Single-line chapter nav (`I Monolith` – `V Signal`) with a theme-aware sliding bottom hairline indicator (`useSlidingIndicator`).
  - Right: Independent Theme switch (`THE FOUNDATION` / `ENFIELD 2.0`, `[T]`), FX Mode switch (`FX FULL` / `CALM`, `[M]`), Audio Engine switch (`MUTED` / `SOUND` with 5-bar FFT equalizer, `[S]`), and mobile/tablet **`ACT` / `CLOSE`** chapter drawer toggle (`< lg`).
  - Bottom edge: Hairline `1.5px` horizontal scroll-progress bar driven directly via DOM ref (`scaleX`).
- **Mobile Chapter Drawer (`< lg`):** Unfolds with `clip-path` animation, `TacticalBrackets`, staggered 40ms ACT buttons, `[FX FULL | CALM]` (`minimal`/`maximal`) and `[MUTED | SOUND]` controls, clickable backdrop, and `Escape` close.
- **Right Vertical Astrolabe Scroll Rail (`lg+`):** Fixed inside the right gutter showing `SEC·0x`, vertical scroll-progress diamond indicator, `05` cap, and a pure vector animated **Scroll-Down Cue** button jumping to the next Act.

---

## 5. Sacred Geometry & Graphic Overlay System (`SacredVectors.tsx`)

1. **`FoundationCipherSVG`** — Custom angular monoline glyph renderer (`A–Z`, `0–9`, `-`, `/`) stamped beside every Act header, `CaseStudyDrawer` badge, and footer identity block.
2. **`TacticalBrackets`** — 4-corner Endfield L-brackets (`[ ]`) with an automatic `IntersectionObserver`-triggered `720ms` stepped glitch-reveal sequence (`.hud-box-glitch-reveal`, `.hud-bracket-snap`, `.hud-glitch-scan-layer`), disabled in `MINIMAL` / reduced-motion mode.
3. **`YReticles`** — Symmetrical 4-corner `12×12` pure-white (or `#1B42FF` in Act III) viewfinder registration markers framing Hero, Act II video previews, Doctrine locked cards, `FIG.01` portrait, OST cover, Case Study screenshots, and Footer.
4. **`KleinSigilTile`** — Sharp `#1B42FF` square tiles housing 6 sacred-tech SVG marks (`orbital`, `vesica`, `eclipse`, `shield`, `matrix`, `lattice`) paired to constructs, pillars, header, and footer.
5. **`WaveformSlashSVG`** — Full-width horizontal black waveform silhouette rendered inside `ImpactCurtain.tsx`.
6. **`MuxBrandLogo`** — Primary geometric `MT` monogram SVG (`viewBox="3 18 94 64"`) with dual-polarity cyan/magenta offset layers (`--brand-mt-c`, `--brand-mt-m`), shared across navbar (`#navbar-brand-logo`), `BootLogoTransfer`, favicons, and `og-image.png`.
7. **Channeled Breach Seam & Orbital Rings** — CSS `.act-work-seam-rail` 45° chamfered seam border at the top of Act II + scroll-scrubbed orbital rings in Act III + animated radar rings in `MeshSchematic.tsx`.

---

## 6. Raw WebGL2 Shader & 2D Glitch Engine

### 6.1 `FoundationCanvas.tsx` (Zero 3D Library Overhead)
Full-screen `#version 300 es` WebGL2 fragment shader driven by 11 uniforms (`uResolution`, `uTime`, `uPointer`, `uScroll`, `uChroma`, `uDither`, `uInvert`, `uKlein`, `uGlitch`, `uShockTime`, `uCalm`):
- **Orbital Eclipse Monolith:** Iridescent FBM canyon striations + turbulent FBM Cobalt-to-Azure plasma corona around a sharp white eclipse ring (`mobileScale = 1.38` on portrait screens; desktop shift right).
- **Piercing Vertical Blade & Satellite Moon:** Tapering incandescent plasma blade piercing the ring + dashed outer orbital track with a white satellite moon scrubbed by `uScroll` and `uTime`.
- **Single-Pass Analytical RGB Chromatic Aberration:** Uses GPU `dFdx(col.r)` / `-dFdx(col.b)` scaled by scroll velocity and shockwave decay (3× faster than multi-pass sampling).
- **PV Director's Cut Shader Passes:**
  - `uDither`: Frame 09 Bayer 4×4 ordered Cobalt Blue broadcast dither + wavy interference.
  - `uKlein`: Frame 03/07 solid Klein-Blue knockout over halftone matrix.
  - `uInvert`: Frame 11 negative ink-wash invert with diagonal speedlines.
  - `uGlitch`: Periodic horizontal UV band tears and white/cobalt redaction blocks.
- **Lifecycle & Caps:** DPR capped at `1.2` (`< 768px`) / `1.5` (desktop); automatically pauses `rAF` when `!stageLive`, when `CaseStudyDrawer` is open, when `activeAct === 'doctrine'` (hidden behind opaque Act III light break), or when `document.hidden`.

### 6.2 `GlitchBackdrop.tsx` & Act I Director's Cut Montage
- Lightweight ~24fps Canvas 2D overlay (`dpr <= 1.5`) drawing cascading cipher columns with RGB head ghosts, `GLITCH_TOKENS` redaction phrases, drifting white/cobalt origami shards, `ENTROPY // 0.042` concentric target reticles, and scan-slice bars.
- In `MAXIMAL` mode (while `activeAct === 'hero'` and no drawer is open), `App.tsx` cycles `montageScene` across `'eclipse'`, `'entropy'`, `'invert'`, `'klein'`, and `'dither'` beats every `4.4s`, automatically returning to calm `'eclipse'` in Acts II–V so reading and form input stay distraction-free.

---

## 7. Motion Choreography & Safety Layers

Strict GPU-composited animations (`transform`, `opacity`, `clip-path`, WebGL uniforms):

| Interaction / Stage | Timing & Mechanics | Visual Signature |
| --- | --- | --- |
| **Boot Sequence & Dock** | `2.50s` (`160ms` calm) + `260ms` fade + `650ms` WAAPI warp | Fullscreen `16:9` / `9:16` MT video with synced `GlitchBackdrop` (`showShards={false}`), transitioning into Hero's 4-beat WebGL/Glitch entrance while `BootLogoTransfer` chromatically warps `MT` into `#navbar-brand-logo` |
| **Impact Curtain** | `240ms` (`cubic-bezier(0.19, 1, 0.22, 1)`) | Blinding `#FFFFFF` flash + horizontal black `WaveformSlashSVG` sweep; delays `CaseStudyDrawer` mount by `105ms` |
| **Hero 3D Parallax & Scroll** | Continuous `rAF` ref-driven transforms | Desktop mouse 3D perspective tilt; mobile touch drag + ambient 3D breathing + scroll pitch + optional HTTPS `DeviceOrientationEvent` gyroscope; scroll-recede curtain into Act II |
| **CipherText Decode** | `576ms–1104ms` (at 15% intersection or `replayKey`) | Left-to-right scramble from `0189#%ΔΩΨΞΛΣ/+` with throttled `cipherStep()` D-Phrygian ticks |
| **Act II Pinned Stage** | `minHeight: max(195, visibleProjects.length * 56)svh` | Ref-driven horizontal CAD sync rail + scroll-scrubbed construct stepping + `constructShift(idx)` SFX + `.mp4` preview Klein-Blue knockout flash |
| **Act III Pinned Doctrine** | `min-h-[245svh]` runway (`THRESHOLDS: [0.0, 0.34, 0.66]`) | Sequential Pillar I → II → III unlock with Klein-Blue slash flash, scroll-rotated orbital rings, and `pillarStrike(idx)` SFX |
| **StackMarquee** | Dual counter-scrolling CSS tracks (`marquee-track-fwd` / `rev`) | Smooth edge masks, pauses on hover/focus, collapses into static wrapped grid in `MINIMAL` mode |

### Photosensitivity & Reduced-Motion Safety (Non-Negotiable)
1. **`@media (prefers-reduced-motion: reduce)`:** Automatically zeroes animation/transition durations, disables smooth scroll, and hides `.crt-overlay`.
2. **Global `[FX FULL | CALM]` Switch (`html[data-calm="true"]` + `M` hotkey):** One-click switch to `CALM` mode cancels all impact flashes, invert/klein pulses, visor glitch slices, glitch pseudo-elements, and continuous loops, freezes `GlitchBackdrop`/`BootPreloader` motion, and switches Act II and Act III to clean static grids (`soundEnabled` remains independent via `[S]`).

---

## 8. Hybrid Audio Architecture (`src/audio/FoundationAudio.ts`)

Combines a **procedural D-Phrygian Web Audio synthesizer** with a **native OS media OST pipeline** so soundtrack playback stays glitch-free during heavy mobile scrolling:

### 8.1 Signal Graph & Native OST Balance
- **Procedural Bus:** `D1 (36.71Hz)` sine + `D2 (73.42Hz)` triangle + `A2 (110Hz)` / `E3 (164.81Hz)` fifth saw pad → scroll-linked 24dB LPF (`190Hz–500Hz`, modulated by `0.07Hz` LFO) → `droneBusGain` → `droneDuckGain` → `masterGain` (`3.1s` algorithmic dark hall `ConvolverNode` wet mix `0.32`) → `DynamicsCompressorNode` → `AnalyserNode (fftSize: 64)` → output.
- **Native OST Pipeline:** `HTMLAudioElement` streaming `/assets/audio/the-foundation-ost.mp3` (*"The Foundation Theme — Arknights: Endfield OST · Inst."*, looped, default volume `0.72`). When OST is playing, `syncDroneBalance()` smoothly attenuates `droneBusGain` to `0.0001` so the cathedral synth sub-drone never clashes with the soundtrack.
- **Spectrum Metering:** `getVisualizerBars()` (5 bars for Header `MAXIMAL` switch) and `getSpectrumBars(16)` (16-band overlay + 4 mini-bars for `FoundationMediaPlayer`) combine `AnalyserNode` frequency bins with OST-synchronized harmonic fallback oscillation when playing natively.

### 8.2 Complete D-Phrygian SFX Palette
| Method | Synthesis Recipe | Trigger |
| --- | --- | --- |
| `hoverTick()` | Sine chirp `1760Hz → 2640Hz` (`45ms` cooldown) | Nav links, roster rows, stack chips, buttons, mesh nodes |
| `cipherStep()` | Triangle blip stepping `D_PHRYGIAN_UPPER` (`34ms` cooldown) | `CipherText` headline/title decode |
| `clickLock()` | Square metallic transient (`3100Hz → 920Hz`) + low sine thud (`148Hz → 48Hz`) | Mode switch, drawer close, form scope/error, media controls |
| `impactSlash()` | Sub-drop (`118Hz → 32Hz`) + bandpass noise through `WaveShaperNode` + ducks drone (`0.36`) | Case Study open, boot breach, Hero field burst, portrait pulse |
| `glitchFlicker()` | Bandpass-filtered bit-chopped noise burst (`2.4–3.8kHz`, `45ms`) | Act I montage beats, Act breach cuts, mobile menu toggle |
| `ditherScan()` | 6-step sawtooth D-Phrygian interference burst | Act II category filter switch |
| `constructShift(idx)` | Square relay click + low chassis thud + D-Phrygian triangle glint into reverb | Act II scroll stepping / jump |
| `pillarStrike(idx)` | Architectural sub-impact + ascending FM blade chime (`D4 → F4 → A4`) + drone duck | Act III Doctrine pillar unlock (`0, 1, 2`) |
| `monolithBell()` | Inharmonic FM cathedral bell (`D4 293.66Hz`, ratio `2.41`, `1.9s` tail into reverb) | Case Study dossier reveal |
| `signalOrdained()` | Ascending crystalline triad (`D5 → A5 → D6`) | Email clipboard copy & brief form submission |

---

## 9. Information Architecture & 5-Act Content Blueprint

### ACT 00 // BOOT SEQUENCE (`BootPreloader.tsx` & `BootLogoTransfer.tsx`)
- Native fullscreen `2.50s` (`60 frames @ 24fps`) video stage pairing `boot-intro-wide.mp4` (`1280×720`) / `boot-intro.mp4` (`720×1280`) with Obsidian radial illumination, `72px` blueprint CAD grid, corner `YReticles`, and synchronized `GlitchBackdrop` (`showShards={false}` so boot stays free of flying shards). Zero bottom UI buttons (`Esc` skips quietly).
- Attempts unmuted SFX playback (`volume = 0.88`, `fade-out` `2.15s–2.50s`); if browser autoplay policies block sound on cold open, falls back to muted video with silent first-gesture unmute listeners. Upon end, fades cleanly (`260ms`) into Act I while `BootLogoTransfer` chromatically warps the centered `MT` logo diagonally to `#navbar-brand-logo` (`650ms`).

### ACT I // THE MONOLITH (`ActHero.tsx`)
- **Top Telemetry Bar:** `IKN · AVAILABLE` pill with phosphor indicator, `[ 0.9714° S · 116.7056° E ]`, and live `Asia/Makassar` `<time>` (`HH:MM:SS WITA`).
- **Editorial Core (`.hero-boot-sync` on exit):** Immediately legible `FoundationCipherSVG("FND-01")` + `ACT I // THE MONOLITH` (no crest emblem beside `FND-01`, no slow post-boot typing delay) → `<h1>` **MARCELINO TURANGAN** + italic serif *Foundations that run themselves.* → Lead copy → CTAs (`Explore Constructs →`, `Establish Signal`, `ATS CV (PDF) ↗`).
- **Bottom Metrics Strip & Mobile Cue:** 4-column KPI block (`24/7 Linux Ops`, `10 Live Daemons`, `22 LLM Routes`, `06 Mesh Nodes`) + mobile/tablet SVG downward chevron cue (`< lg`). Clicking empty canvas fires manual invert/shockwave burst.

### ACT II // CONSTRUCTS (`ActWork.tsx` & `CaseStudyDrawer.tsx`)
- **Pinned Stage (`MAXIMAL`) / Grid (`MINIMAL`):** Category filters (`ALL [8]`, `AI & AGENTS [3]`, `WEB & PWA [4]`, `LINUX & CLOUD [1]`), horizontal CAD sync rail (`000%` + clickable `01–08` diamond ticks), left `CONSTRUCT ROSTER` index (`xl+`), and right spotlight featuring looping `.mp4` showcase + `.webp` poster, metrics, and `Inspect Full Dossier →`.
- **8 Real Shipped Systems (`src/data/portfolio.ts`):**
  1. `01 // HERMES COCKPIT` (`WEB & PWA`) — Mobile PWA · Zero-Dep Node.js Brotli Proxy (`127.0.0.1:8088` → `:9119`) · WebSocket Token Streaming (`Marcel-mux/hermes-cockpit`)
  2. `02 // ANTIGRAVITY GATEWAY` (`AI & AGENTS`) — Python CLI-to-Discord Bridge · `discord.py` · SQLite FTS5 · MCP Memory (`Marcel-mux/agy-discord-gateway`)
  3. `03 // FINPULSE` (`WEB & PWA`) — Next.js 14 Financial Analytics · Prisma + Turso · Recharts · Gemini + Fonnte WhatsApp AI (`f-in-pulse-project.vercel.app`)
  4. `04 // ANTIGRAVITY GUARD` (`AI & AGENTS`) — Python OAuth Auto-Heal Watchdog (`5m` probe) + Local Anti-WAF Bridge Proxy `:8318` (`Marcel-mux/antigravity-guard-9router`)
  5. `05 // WA & TG MULTI-AGENT` (`AI & AGENTS`) — Baileys WebSocket & Hermes Gateway Multi-Persona Engine (`Sipuki & Cobra`)
  6. `06 // TAILSCALE CLOUD FLEET` (`LINUX & CLOUD`) — Oracle Cloud ARM64 (`24 vCPU / 72 GB` Combined Fleet) · 6-Node Zero-Trust Mesh · 18 Automated Cronjobs
  7. `07 // NUSCO COFFEE` (`WEB & PWA`) — Next.js 16 Editorial Storefront at Kawasan Legislatif IKN · Framer Motion + Lenis + `BeamsCanvas` + Live WITA Hours (`nusco.my.id`)
  8. `08 // SOTO SEDAAP IKN` (`WEB & PWA`) — React 19 2.5D Culinary Storefront at Sepaku · GSAP ScrollTrigger + `SteamCanvas` + WhatsApp OrderDock (`ssbikn.my.id`)
- **Deep-Linked Case Study Drawer (`#/[slug]`):** Centered `max-w-4xl` modal with `TacticalBrackets`, sticky dossier header (`CLOSE [ESC]`), diagonal stippled split header, 3-metric strip, architectural brief, role/stack/repo/live links, 2 verified build captures framed in `YReticles`, 3-step execution protocol, production status, and `Next: [Project] →`.

### ACT III // THE DOCTRINE (`ActDoctrine.tsx`)
- **Scroll-Pinned Stark Alabaster Inversion (`245svh`):** Unlocks `PILLAR I // AUTONOMOUS AI & AGENTS` (`AGT-SYS`, `2–4 WEEKS`), `PILLAR II // WEB & PWA ENGINEERING` (`WEB-PWA`, `2–6 WEEKS`), and `PILLAR III // LINUX & SELF-HOSTED OPS` (`OPS-NET`, `WEEKLY / SPRINT`). Includes mobile pillar tab selector (`01–03 // LOCKED | WAIT`) and direct `INITIATE →` jump to Act V.

### ACT IV // THE ARCHITECT (`ActArchitect.tsx`, `StackMarquee.tsx`, `MeshSchematic.tsx`, `FoundationMediaPlayer.tsx`)
1. **Architect Split (Portrait + Bio):**
   - Left: Interactive `FIG.01 // MARCELINO M.T` (`profile.webp`) in Lunar Bas-Relief duotone with halftone matrix, sunglasses negative-invert & Klein/stark redaction slices, `MUX-01 / ECLIPSE SYNC` HUD, click/tap signal pulse, plus `Download ATS CV` & `@Marcel-mux ↗`.
   - Right: Editorial bio + `OPERATOR PROFILE // SPEC` 4-field telemetry grid (Nusantara IKN, WITA UTC+8, Politeknik Negeri Manado, Core Stack).
2. **Core & Tech Stack Marquee (`StackMarquee.tsx` lazy chunk):** Full-width `24 MODULES` dual-track counter-scrolling marquee (`TECH_STACK_ROW_A` + `TECH_STACK_ROW_B` spanning `CORE`, `WEB`, `AI`, `OPS`), brand-authentic logos (`StackBrandLogo.tsx` & `StackBrandLockup.tsx` with dual-theme `hermes-agent.webp` / `hermes-agent-light.webp`), sliding indicator underline (`SlidingIndicator.tsx`), and live visible/clicked module telemetry readout.
3. **6-Node Tailscale Constellation (`MeshSchematic.tsx`):** Full-width split pairing animated SVG orbital constellation (`MUXORACLE` core + `THINKPAD-X13`, `ENDEAVOUR-WS`, `GT30-TERMUX`, `9ROUTER-GW`, `CLOUD-SANDBOX`, travelling packets, auto-scan, live RTT ticker) with interactive node directory & specs.
4. **Foundation Media Player (`FoundationMediaPlayer.tsx`):** Full-width audio deck playing *"The Foundation Theme"* with animated cover artwork (`foundation-cover.webp`), rotating orbital ring, 16-band spectrum overlay, interactive seek slider, `±10s` skip, play/pause, and volume/mute.

### ACT V // ORDAIN SIGNAL & FOOTER (`ActSignal.tsx`)
- **50/50 Split:** Left Obsidian Altar (`marcelturangan2@gmail.com` click-to-copy + `aria-live` status + GitHub/WhatsApp/Threads/ATS CV links); Right Stark White Blueprint Transmission Form (4 engagement scope pills, Name, Email, Brief validation, `wa.me` WhatsApp dispatch preview).
- **Tactical Footer:** 2×2 mobile / 4-column desktop grid (`Identity`, `SECTORS`, `ELSEWHERE`, `STATUS` with `MUXORACLE · ORACLE ARM64` and live `IKN WITA` clock), centered hollow-outlined theme-adaptive **`THE FOUNDATION`** / **`ENFIELD 2.0`** wordmark, and bottom bar (`© 2026 MARCELINO M. TURANGAN`, `RAW WEBGL2 GLSL · D-PHRYGIAN OST`, `RETURN TO APEX ↑`).

---

## 10. Locked Tech Stack & Directory Architecture

- **Core:** Vite `6.3.5` + React `19.1.0` + TypeScript `5.8.3`
- **Styling & Icons:** Tailwind CSS `v4.1.4` (`@tailwindcss/vite`) + Semantic `:root` Tokens + `simple-icons` `^16.40.0`
- **Graphics:** Raw WebGL2 GLSL (`FoundationCanvas.tsx`) + Canvas 2D (`GlitchBackdrop.tsx`) + Kinetic Retina SVGs (`SacredVectors.tsx`)
- **Audio:** Procedural Web Audio API (`D Phrygian` + `3.1s` Dark Reverb IR + Sidechain Ducking) + Native `HTMLAudioElement` OST Pipeline
- **Deploy:** Static Vercel SPA build (`vercel.json` with immutable `/assets/` cache headers & SPA rewrite)

### Directory Architecture
```text
portofoliov4/                     # /root/projects/portofoliov4
├── DESIGN.md                     # Living design & architecture specification (v2.1)
├── README.md                     # Project overview & build commands
├── index.html                    # SEO/OG meta, inline theme-canvas :where CSS, clip-path SEO main, fonts
├── package.json                  # React 19, Vite 6, Tailwind v4, simple-icons
├── tsconfig.json
├── vercel.json                   # Static SPA rewrites, immutable chunk cache headers & security headers
├── public/
│   ├── favicon.ico / favicon.svg / favicon-32x32.png
│   ├── apple-touch-icon.png / icon-192.png / icon-512.png
│   ├── og-image.png              # 1200x630 chromatic MT social card
│   ├── robots.txt / sitemap.xml  # HTML-only canonical crawl configuration
│   ├── site.webmanifest          # PWA manifest (standalone, #04060C)
│   └── assets/
│       ├── CV_Marcelino_M_Turangan.pdf
│       ├── audio/                # the-foundation-ost.mp3 & ensemble-signal-prelink.mp3
│       ├── fonts/                # EndfieldDisplay.woff2
│       ├── logos/                # hermes-agent.webp & hermes-agent-light.webp
│       ├── media/                # foundation-cover.webp & enfield-2-cover.webp
│       ├── projects/             # Build screenshots & profile.webp
│       └── video/                # boot-intro[-wide].mp4 & posters + work-01..08.mp4 & posters
└── src/
    ├── main.tsx
    ├── App.tsx                   # Theme/FX/audio state, boot transfer orchestration, 4-beat Hero wake, routing
    ├── styles/
    │   ├── tokens.css            # Dual-polarity palettes (--brand-mt-*), fluid type scale, cinema offsets
    │   └── sacred.css            # Difference/glitch keyframes, chamfers, visor slices, calm overrides
    ├── audio/
    │   └── FoundationAudio.ts    # D-Phrygian Web Audio synth + native OST playback & FFT metering
    ├── webgl/
    │   └── FoundationCanvas.tsx  # Raw WebGL2 Orbital Eclipse + Bayer 4x4 Dither + Analytical Chroma
    ├── hooks/
    │   ├── useFocusTrap.ts       # Accessible dialog/drawer focus trap
    │   └── useSlidingIndicator.ts# Shared sliding underline geometry helper
    ├── components/
    │   ├── BootLogoTransfer.tsx  # 650ms WAAPI chromatic warp from boot center to #navbar-brand-logo
    │   ├── BootPreloader.tsx     # Fullscreen 2.50s responsive MT video boot stage + GlitchBackdrop sync
    │   ├── CaseStudyDrawer.tsx   # Deep-linked fullscreen project dossier modal
    │   ├── CipherText.tsx        # Scramble-decode typography component
    │   ├── CinemaFrame.tsx       # Top HUD bar (Theme/FX/Sound), sliding nav, mobile drawer, right rail
    │   ├── FoundationMediaPlayer.tsx # Interactive OST player with 16-band spectrum overlay
    │   ├── GlitchBackdrop.tsx    # 24fps 2D Canvas cipher columns, optional shards & ENTROPY reticles
    │   ├── ImpactCurtain.tsx     # 240ms blinding white + black waveform slash cut
    │   ├── MeshSchematic.tsx     # Animated 6-node Tailscale radar constellation & directory
    │   ├── SacredVectors.tsx     # MuxBrandLogo (MT), FoundationCipherSVG, YReticles, TacticalBrackets, KleinSigilTile, WaveformSlashSVG
    │   ├── SlidingIndicator.tsx  # Theme-aware sliding highlight indicator
    │   ├── StackBrandLockup.tsx  # Dual-theme WebP + SVG brand wordmarks/avatars
    │   ├── StackBrandLogo.tsx    # Simple Icons + custom vector marks for 24 tech modules
    │   ├── StackMarquee.tsx      # Dual counter-scrolling Core & Tech Stack marquee (lazy chunk)
    │   └── TerminalTypewriter.tsx# Stepped terminal typewriter reveal component
    ├── sections/
    │   ├── ActHero.tsx           # Act I: The Monolith (instant settled copy + .hero-boot-sync, 3D parallax, KPIs)
    │   ├── ActWork.tsx           # Act II: Constructs (8 projects, pinned split stage, video previews)
    │   ├── ActDoctrine.tsx       # Act III: Stark White Polarity Inversion (245svh pinned 3 pillars)
    │   ├── ActArchitect.tsx      # Act IV: Lunar Bas-Relief FIG.01, Bio, StackMarquee, Mesh & OST Deck
    │   └── ActSignal.tsx         # Act V: 50/50 Contact Terminal (WhatsApp wa.me) & Tactical Footer
    └── data/
        └── portfolio.ts          # 8 projects, 3 pillars, 6 mesh nodes, 24 stack items, legacy constants
```

---

## 11. Performance, Accessibility & Verification Gates

- **Framerate & GPU Discipline:** WebGL2 `dpr` capped at `1.2` (mobile `< 768px`) / `1.5` (desktop) and `GlitchBackdrop` at `1.5` (~24fps); scroll progress & parallax transforms update via refs without per-pixel React re-renders; canvases pause automatically on `document.hidden`, when `CaseStudyDrawer` opens, or when offscreen/behind `ActDoctrine`.
- **Zero Horizontal Overflow:** Root `html` and `body` enforce `overflow-x: clip`, with responsive grids verified across compact mobile (`320px–414px`), tablet (`768px–1024px`), and desktop (`1280px–1920px+`).
- **Accessibility & Semantics:** Single `<h1>`, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip-to-content link, `aria-live="polite"` clipboard/form/status regions, keyboard navigation (`T` theme toggle, `M` FX calm toggle, `S` audio toggle, `Esc` drawer/boot/menu close, slider arrow keys).
- **Motion Safety:** Automatic `prefers-reduced-motion: reduce` compliance + one-click `CALM` (`minimal`) mode (`html[data-calm="true"]`).
- **Build Integrity:** `npm run build` (`tsc --noEmit && vite build`) passes cleanly with zero TypeScript errors and valid asset references.
