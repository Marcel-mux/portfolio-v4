export type ProjectCategory = 'ALL' | 'AI & AGENTS' | 'WEB & PWA' | 'LINUX & CLOUD';

export interface ProjectStep {
  title: string;
  detail: string;
}

export interface ProjectStat {
  value: string;
  label: string;
}

export interface ProjectFrame {
  src: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  cipherCode: string;
  title: string;
  kind: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  year: string;
  client: string;
  role: string;
  stack: string[];
  github: string;
  live?: string;
  logo: string;
  previewVideo: string;
  previewPoster: string;
  sigilVariant: 'orbital' | 'vesica' | 'eclipse' | 'shield' | 'matrix' | 'lattice';
  cinemaQuote: string;
  summary: string;
  brief: string[];
  steps: ProjectStep[];
  stats: ProjectStat[];
  frames: ProjectFrame[];
  statusNote: string;
  statusBy: string;
}

export interface DoctrinePillar {
  index: string;
  roman: string;
  cipher: string;
  cadence: string;
  title: string;
  summary: string;
  deliverables: string[];
  engagement: string;
  sigilVariant: 'orbital' | 'vesica' | 'lattice';
}

export interface MeshNode {
  id: string;
  label: string;
  role: string;
  os: string;
  spec: string;
  status: string;
  x: number;
  y: number;
  core?: boolean;
}

export interface StackItem {
  id: string;
  name: string;
  domain: 'CORE' | 'WEB' | 'AI' | 'OPS';
  detail: string;
}

export const ACT_SUBTITLES: Record<string, string> = {
  hero: 'We shall be the foundation so every system runs without sleep.',
  work: 'Six production constructs, built without fragile glue code, running continuously.',
  doctrine: 'Clarity of architecture outlasts every passing trend.',
  architect: 'Six years inside Linux. One engineer. Zero layers between problem and fix.',
  signal: 'Establish a direct signal. Every enduring system begins with one transmission.',
};

export const HERO_METRICS = [
  { value: '06+', label: 'Years Linux' },
  { value: '10', label: 'Live Daemons' },
  { value: '22', label: 'LLM Routes' },
  { value: '06', label: 'Mesh Nodes' },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'hermes-cockpit',
    index: '01',
    cipherCode: 'HRM-01',
    title: 'Hermes Cockpit',
    kind: 'Mobile PWA · AI Control',
    category: 'WEB & PWA',
    year: '2026',
    client: 'Open Source · Marcel-mux',
    role: 'Full-stack PWA, Node.js Brotli proxy',
    stack: ['Expo Web', 'TypeScript', 'Tailwind CSS', 'Node.js Proxy', 'WebSockets', 'Docker'],
    github: 'https://github.com/Marcel-mux/hermes-cockpit',
    logo: '/assets/logos/hermes-cockpit.svg',
    previewVideo: '/assets/video/work-01.mp4',
    previewPoster: '/assets/video/work-01-poster.webp',
    sigilVariant: 'orbital',
    cinemaQuote: 'Control autonomous intelligence cleanly from the palm of a single hand.',
    summary:
      'Mobile-first PWA client for Nous Research Hermes Agent with WebSocket token streaming, collapsible thought traces, and a zero-dependency Node.js Brotli proxy.',
    brief: [
      'Managing autonomous AI agent sessions from a phone over raw SSH was clunky and fragile. The goal: a standalone installable PWA that streams live agent output cleanly over a Tailscale-protected tunnel.',
      'Built as a single-repo Expo Web + TypeScript client backed by a zero-dependency Node.js proxy (server.mjs) bound to 127.0.0.1:8088, forwarding WebSockets and API calls to the local Hermes backend on :9119 with Brotli asset compression.',
    ],
    steps: [
      {
        title: 'Zero-Dep Brotli Proxy',
        detail:
          'Bound server.mjs to localhost (:8088) so all traffic stays behind Tailscale, serving pre-compressed web assets and proxying WebSockets cleanly.',
      },
      {
        title: 'Real-Time WS Streaming',
        detail:
          'Wired live token streaming with collapsible thought-process accordions and isolated session profiles tuned for mobile screens.',
      },
      {
        title: 'Standalone PWA Pipeline',
        detail:
          'Built a reproducible build:web & finalize-web.mjs pipeline that restores PWA icons, fonts, and manifest automatically on every deploy.',
      },
    ],
    stats: [
      { value: ':8088', label: 'Localhost PWA Proxy' },
      { value: '0', label: 'External Proxy Deps' },
      { value: '24/7', label: 'Oracle ARM64 Uptime' },
    ],
    frames: [
      {
        src: '/assets/projects/hermes-cockpit-chat-dark.webp',
        caption: 'LIVE BUILD // MOBILE CHAT & STREAMING VIEW',
      },
      {
        src: '/assets/projects/hermes-cockpit-settings-dark.webp',
        caption: 'LIVE BUILD // PROFILE & GATEWAY SETTINGS',
      },
    ],
    statusNote:
      'Consolidated into a single public repository and running daily as hermes-mobile.service on muxoracle.',
    statusBy: 'PRODUCTION // Marcel-mux/hermes-cockpit',
  },
  {
    slug: 'antigravity-gateway',
    index: '02',
    cipherCode: 'AGY-02',
    title: 'Antigravity Gateway',
    kind: 'CLI-to-Discord Bridge · Python',
    category: 'AI & AGENTS',
    year: '2026',
    client: 'Open Source · Marcel-mux',
    role: 'Python systems, Discord bridge, MCP memory',
    stack: ['Python 3.11+', 'discord.py', 'systemd', 'SQLite FTS5', 'MCP Memory'],
    github: 'https://github.com/Marcel-mux/agy-discord-gateway',
    logo: '/assets/logos/antigravity-gateway.svg',
    previewVideo: '/assets/video/work-02.mp4',
    previewPoster: '/assets/video/work-02-poster.webp',
    sigilVariant: 'vesica',
    cinemaQuote: 'Persistent remote command sessions bound by memory, search, and strict channel isolation.',
    summary:
      'Python & systemd Discord bridge controlling Google Antigravity CLI (agy) remotely with persistent per-channel sessions, SQLite FTS5 search, MCP memory, and quota tracking.',
    brief: [
      'Running long engineering turns with Antigravity CLI remotely required channel-level session isolation, fast full-text recall across past conversations, and accurate per-turn context window visibility.',
      'Engineered a stateful Python bridge using discord.py and systemd that maps Discord channels/threads to persistent agent sessions, indexes history with SQLite FTS5, and exposes /status, /compact, /search, /usage, /model, /resume, and /new.',
    ],
    steps: [
      {
        title: 'Per-Channel Isolation',
        detail:
          'Mapped Discord channels and multi-server @mention gating to isolated agent sessions with clean file upload staging.',
      },
      {
        title: 'SQLite FTS5 & MCP Recall',
        detail:
          'Integrated cross-session memory search and full-text transcript indexing so prior architectural decisions stay searchable.',
      },
      {
        title: 'Live Context Telemetry',
        detail:
          'Tracked exact input + cache-read token usage per turn and built clean quota/model inspection commands right inside Discord.',
      },
    ],
    stats: [
      { value: 'FTS5', label: 'SQLite History Index' },
      { value: 'MCP', label: 'Shared Memory Sync' },
      { value: '07', label: 'Native Slash Commands' },
    ],
    frames: [
      {
        src: '/assets/projects/antigravity-gateway-arch.webp',
        caption: 'LIVE BUILD // SYSTEM ARCHITECTURE DIAGRAM',
      },
      {
        src: '/assets/projects/antigravity-gateway-cli.webp',
        caption: 'LIVE BUILD // REMOTE CLI SESSION EXECUTION',
      },
    ],
    statusNote:
      'Turns Discord into a reliable, multi-session remote engineering cockpit backed by systemd.',
    statusBy: 'PRODUCTION // Marcel-mux/agy-discord-gateway',
  },
  {
    slug: 'finpulse',
    index: '03',
    cipherCode: 'FNP-03',
    title: 'FinPulse',
    kind: 'Financial Analytics · Next.js',
    category: 'WEB & PWA',
    year: '2025',
    client: 'Personal Finance Product',
    role: 'Full-stack Next.js, Database, AI WA Bot',
    stack: ['Next.js 14', 'TypeScript', 'Prisma + Turso', 'NextAuth.js', 'Gemini AI + Fonnte', 'Recharts'],
    github: 'https://github.com/Marcel-mux/FInPulse-Project',
    live: 'https://f-in-pulse-project.vercel.app',
    logo: '/assets/logos/finpulse.svg',
    previewVideo: '/assets/video/work-03.mp4',
    previewPoster: '/assets/video/work-03-poster.webp',
    sigilVariant: 'eclipse',
    cinemaQuote: 'Multi-account clarity paired with zero-friction conversational capture.',
    summary:
      'Personal finance platform tracking multi-account Net Worth, budgets, and paylater installments with Recharts analytics, CSV/XLSX/PDF exports, and an AI WhatsApp logging bot.',
    brief: [
      'Spreadsheets break down the moment you juggle multiple bank accounts, e-wallets, and installment schedules on mobile. FinPulse combines a crisp web dashboard with zero-friction chat logging.',
      'Built on Next.js 14, Prisma, and Turso libSQL with NextAuth.js authentication, interactive Recharts breakdowns, multi-format report exports, and a Gemini AI + Fonnte WhatsApp bot for natural-language expense entry.',
    ],
    steps: [
      {
        title: 'Multi-Account Ledger',
        detail:
          'Designed normalized Prisma schemas on Turso tracking net worth, cashflow categories, budgets, and paylater installments.',
      },
      {
        title: 'Analytics & Exports',
        detail:
          'Built interactive Recharts cashflow visualizations paired with one-click CSV, XLSX, and PDF financial exports.',
      },
      {
        title: 'AI WhatsApp Logging',
        detail:
          'Connected Fonnte webhooks to Gemini Flash so natural-language chat messages parse straight into categorized transactions.',
      },
    ],
    stats: [
      { value: '03', label: 'Export Formats' },
      { value: 'LIVE', label: 'Vercel Production' },
      { value: 'WA AI', label: 'Chat Transaction Bot' },
    ],
    frames: [
      {
        src: '/assets/projects/finpulse-charts.webp',
        caption: 'LIVE BUILD // RECHARTS NET WORTH & ANALYTICS',
      },
      {
        src: '/assets/projects/finpulse.webp',
        caption: 'LIVE BUILD // MULTI-ACCOUNT DASHBOARD',
      },
    ],
    statusNote:
      'Deployed live on Vercel with real-time libSQL persistence and natural-language WhatsApp capture.',
    statusBy: 'LIVE DEMO // f-in-pulse-project.vercel.app',
  },
  {
    slug: 'antigravity-guard',
    index: '04',
    cipherCode: 'GRD-04',
    title: 'Antigravity Guard',
    kind: 'OAuth Auto-Heal · Anti-WAF Proxy',
    category: 'AI & AGENTS',
    year: '2026',
    client: '9Router Production Ops',
    role: 'Watchdog daemon, OAuth recovery, bridge proxy',
    stack: ['Python 3', 'Node.js Proxy', 'OAuth Lifecycle', 'systemd', 'SQLite'],
    github: 'https://github.com/Marcel-mux/antigravity-guard-9router',
    logo: '/assets/logos/antigravity-guard.svg',
    previewVideo: '/assets/video/work-04.mp4',
    previewPoster: '/assets/video/work-04-poster.webp',
    sigilVariant: 'shield',
    cinemaQuote: 'Watchdogs that heal silently before a single downstream signal drops.',
    summary:
      'Python & systemd watchdog probing Antigravity OAuth tokens inside 9Router via SQLite and API checks, auto-recovering stuck sessions alongside local anti-WAF bridge proxies.',
    brief: [
      'Multi-provider AI routing stalls fast when OAuth sessions silently expire or upstream WAF rules reject standard gateway headers. Manual restarts do not scale for 24/7 agent bots.',
      'Wrote a Python health watchdog that inspects 9Router SQLite state and probes live endpoints every 5 minutes, paired with a local Node.js bridge proxy (:8318) injecting compliant headers and preambles.',
    ],
    steps: [
      {
        title: 'SQLite & API Probes',
        detail:
          'Probes 9Router (:20128) accounts every 5 minutes to catch 401/expired tokens before downstream chat agents fail.',
      },
      {
        title: 'Zero-Touch Recovery',
        detail:
          'Automatically refreshes or rotates stuck OAuth connections and posts instant telemetry alerts to Discord and Telegram.',
      },
      {
        title: 'Local Bridge Proxy',
        detail:
          'Deployed agentrouter-proxy.service (:8318) to normalize upstream headers cleanly across restrictive gateway filters.',
      },
    ],
    stats: [
      { value: '5m', label: 'Watchdog Probe Loop' },
      { value: '22', label: 'Active LLM Routes' },
      { value: '07', label: 'Provider Families' },
    ],
    frames: [
      {
        src: '/assets/projects/system-architecture.webp',
        caption: 'LIVE BUILD // 9ROUTER & GUARD ARCHITECTURE',
      },
      {
        src: '/assets/projects/vps-infra-map.webp',
        caption: 'LIVE BUILD // SERVICE & PROXY TOPOLOGY',
      },
    ],
    statusNote:
      'Keeps 22 LLM routes and 5 fallback combos resilient across 7 provider families with zero manual babysitting.',
    statusBy: 'PRODUCTION // Marcel-mux/antigravity-guard-9router',
  },
  {
    slug: 'wa-engine',
    index: '05',
    cipherCode: 'WAE-05',
    title: 'WA & TG Multi-Agent',
    kind: 'Multi-Persona Bot Engine',
    category: 'AI & AGENTS',
    year: '2026',
    client: 'Self-Hosted Production',
    role: 'Bot architecture, multi-persona routing',
    stack: ['Node.js', 'Baileys WS', 'Hermes Gateway', '9Router', 'systemd'],
    github: 'https://github.com/Marcel-mux',
    logo: '/assets/logos/wa-engine.svg',
    previewVideo: '/assets/video/work-05.mp4',
    previewPoster: '/assets/video/work-05-poster.webp',
    sigilVariant: 'matrix',
    cinemaQuote: 'Distinct autonomous personas conversing in disciplined turn-taking without infinite loops.',
    summary:
      'Autonomous Sipuki & Cobra bots built on Baileys WebSocket & Hermes Gateway, wired into self-hosted 9Router with audio/TTS, Vision analysis, and parallel web search.',
    brief: [
      'Running multiple AI personas in shared WhatsApp groups and Telegram forum topics requires strict turn-taking, command parsing, and resilient model fallback when quotas fluctuate.',
      'Orchestrated Sipuki (wa-ai-bot.service on Baileys WS) alongside Hermes Gateway bots with custom debate/argue/ask commands, voice transcription, image vision analysis, and automatic 9Router combo fallback.',
    ],
    steps: [
      {
        title: 'Baileys WebSocket Core',
        detail:
          'Maintained persistent multi-device WhatsApp sessions managed by systemd with clean reconnection and command gating.',
      },
      {
        title: 'Multi-Persona Routing',
        detail:
          'Coordinated distinct personas and debate/solution commands without triggering infinite bot-to-bot reply loops.',
      },
      {
        title: 'Multimodal Toolbelt',
        detail:
          'Wired live web search, image vision understanding, and audio/TTS handling through the local 9Router gateway.',
      },
    ],
    stats: [
      { value: '03', label: 'Chat Platforms' },
      { value: '05', label: 'LLM Fallback Combos' },
      { value: '24/7', label: 'Systemd Managed' },
    ],
    frames: [
      {
        src: '/assets/projects/whatsapp-cobra.webp',
        caption: 'LIVE BUILD // WHATSAPP MULTI-BOT ORCHESTRATION',
      },
      {
        src: '/assets/projects/telegram-agents.webp',
        caption: 'LIVE BUILD // TELEGRAM FORUM AGENT TOPICS',
      },
    ],
    statusNote:
      'Runs continuously on Oracle Cloud ARM64 alongside Hermes Gateway and 9Router.',
    statusBy: 'PRODUCTION // wa-ai-bot.service + hermes-gateway.service',
  },
  {
    slug: 'linux-infra',
    index: '06',
    cipherCode: 'FLT-06',
    title: 'Tailscale Cloud Fleet',
    kind: 'Hybrid ARM64 & Cloud Mesh',
    category: 'LINUX & CLOUD',
    year: '2026',
    client: 'muxoracle · ap-singapore-1',
    role: 'Linux sysadmin, networking, security automation',
    stack: ['Oracle ARM64', 'Ubuntu 26.04', 'Tailscale Mesh', 'systemd', 'Fail2ban', 'CachyOS'],
    github: 'https://github.com/Marcel-mux',
    logo: '/assets/logos/tailscale-fleet.svg',
    previewVideo: '/assets/video/work-06.mp4',
    previewPoster: '/assets/video/work-06-poster.webp',
    sigilVariant: 'lattice',
    cinemaQuote: 'Six hardened machines acting as one silent, zero-trust sovereign substrate.',
    summary:
      '24/7 hybrid infrastructure across Oracle Cloud ARM64 (4 OCPU / 24 GB RAM), CachyOS & EndeavourOS workstations, Android/Termux, and cloud sandboxes linked over Tailscale.',
    brief: [
      'Self-hosting 10 production daemons, multi-agent gateways, and automated security audits demands disciplined Linux ops: zero exposed admin ports, automated alerting, and reproducible backups.',
      'Operates a 6-node zero-trust Tailscale mesh anchored by Oracle Cloud ARM64 (Ubuntu 26.04 LTS), hardened with SSH drop-ins, UFW, Fail2ban, RAM/swap alert scripts, and 18 scheduled cronjobs.',
    ],
    steps: [
      {
        title: 'Hardened ARM64 Core',
        detail:
          'Locked down muxoracle (4 OCPU / 24 GB RAM / 200 GB NVMe) with SSH key-only hardening, Fail2ban, and daily 07:00 WITA security audits.',
      },
      {
        title: 'Zero-Trust Tailscale Mesh',
        detail:
          'Linked cloud VMs, ThinkPad X13 (CachyOS), EndeavourOS workstation, and Infinix GT 30 Pro (Termux) over private mesh routing.',
      },
      {
        title: '18 Automated Watchdogs',
        detail:
          'Scheduled health reports (09:00 & 21:00 WITA), RAM 80% alerts, free-model benchmarks, safe log cleanup, and encrypted Sunday backups.',
      },
    ],
    stats: [
      { value: '24', label: 'Combined Fleet vCPU' },
      { value: '72 GB', label: 'Combined Fleet RAM' },
      { value: '18', label: 'Automated Cronjobs' },
    ],
    frames: [
      {
        src: '/assets/projects/vps-infra-map.webp',
        caption: 'LIVE BUILD // 6-NODE MESH & CLOUD TOPOLOGY',
      },
      {
        src: '/assets/projects/endeavour-neofetch.webp',
        caption: 'LIVE BUILD // LINUX WORKSTATION ENVIRONMENT',
      },
    ],
    statusNote:
      '6+ years daily-driver Linux turned into a 24/7 self-hosted cloud & workstation fleet.',
    statusBy: 'PRODUCTION HOST // muxoracle (OCI ARM64)',
  },
  {
    slug: 'nusco-coffee',
    index: '07',
    cipherCode: 'NSC-07',
    title: 'Nusco Coffee',
    kind: 'Editorial Storefront · Next.js 16',
    category: 'WEB & PWA',
    year: '2026',
    client: 'Nusco Coffee · Project DPR 2 IKN',
    role: 'Full-stack Next.js, Motion & Canvas, UX',
    stack: ['Next.js 16', 'React 19', 'Framer Motion', 'Lenis', 'HTML5 Canvas', 'Tailwind CSS v4'],
    github: 'https://github.com/Marcel-mux/nusco-coffee',
    live: 'https://nusco.my.id',
    logo: '/assets/logos/nusco-coffee.svg',
    previewVideo: '/assets/video/work-07.mp4',
    previewPoster: '/assets/video/work-07-poster.webp',
    sigilVariant: 'orbital',
    cinemaQuote: 'Dark-roast editorial craft tailored for Nusantara daily pours.',
    summary:
      'Editorial Next.js 16 storefront for Nusco Coffee at Kawasan Legislatif IKN, featuring animated SVG preloader & BeamsCanvas, Hot/Ice menu filtering, order tray, and live WITA hours.',
    brief: [
      'Nusco Coffee needed a flagship web experience for its bar at Project DPR 2, Kawasan Legislatif IKN, giving daily guests an interactive way to browse signatures, filter Hot/Ice pours, and check opening status.',
      'Built on Next.js 16, React 19, Framer Motion, and Lenis smooth scroll with a custom BeamsCanvas backdrop, pointer-reactive SpotlightCards, real-time WITA open/closed telemetry, and a persistent order tray with one-tap clipboard export.',
    ],
    steps: [
      {
        title: 'Dark-Roast Motion System',
        detail:
          'Built a custom SVG preloader, BeamsCanvas light-beam renderer, and Framer Motion SpotlightCard/SplitText choreography driven by Lenis smooth scroll.',
      },
      {
        title: 'Interactive Menu & Tray',
        detail:
          'Implemented live search, Coffee/Tea/Snack category tabs, Hot/Ice filters, and a persistent floating order tray with clipboard order summaries.',
      },
      {
        title: 'Live WITA Storefront Status',
        detail:
          'Synced navbar & VisitSection badges to real-time Asia/Makassar (09:00–19:00 WITA) operating hours with one-tap IKN address copy.',
      },
    ],
    stats: [
      { value: 'NEXT 16', label: 'App Router Stack' },
      { value: 'LIVE', label: 'nusco.my.id' },
      { value: 'WITA', label: 'Live Open Telemetry' },
    ],
    frames: [
      {
        src: '/assets/projects/nusco-hero.webp',
        caption: 'LIVE BUILD // DARK-ROAST HERO & BEAMS CANVAS',
      },
      {
        src: '/assets/projects/nusco-menu.webp',
        caption: 'LIVE BUILD // SIGNATURES & INTERACTIVE MENU',
      },
    ],
    statusNote:
      'Production deployment serving Nusco Coffee at Project DPR 2, Kawasan Legislatif IKN.',
    statusBy: 'LIVE SITE // nusco.my.id',
  },
  {
    slug: 'ssbikn',
    index: '08',
    cipherCode: 'SSB-08',
    title: 'Soto Sedaap IKN',
    kind: '2.5D Storefront · WhatsApp Order',
    category: 'WEB & PWA',
    year: '2026',
    client: 'Soto Sedaap Boyolali Ibu Widodo · Sepaku',
    role: 'React 19, GSAP 2.5D motion, WA checkout',
    stack: ['React 19', 'TypeScript', 'GSAP + ScrollTrigger', 'Lenis', 'Tailwind CSS v4', 'WhatsApp API'],
    github: 'https://github.com/Marcel-mux/soto-sedaap-boyolali-ikn',
    live: 'https://ssbikn.my.id',
    logo: '/assets/logos/ssbikn.svg',
    previewVideo: '/assets/video/work-08.mp4',
    previewPoster: '/assets/video/work-08-poster.webp',
    sigilVariant: 'eclipse',
    cinemaQuote: 'Tactile 2.5D culinary storytelling wired straight into WhatsApp checkout.',
    summary:
      '2.5D GSAP & Lenis culinary web app for Soto Sedaap Boyolali Outlet IKN (Sepaku), featuring custom steam canvas particles, 3D tilt dish cards, and a formatted WhatsApp OrderDock.',
    brief: [
      'Soto Sedaap Boyolali Ibu Widodo Outlet IKN in Sepaku wanted an engaging web storefront where local workers and families could browse signature dishes and send structured WhatsApp orders directly.',
      'Built with React 19, Vite, GSAP ScrollTrigger, and Lenis smooth scrolling, combining interactive 2.5D tilt cards, an HTML5 SteamCanvas particle overlay, WITA-aware Friday promo detection, and a one-tap WhatsApp OrderDock.',
    ],
    steps: [
      {
        title: '2.5D GSAP & Steam Motion',
        detail:
          'Choreographed ScrollTrigger parallax reveals, pointer-reactive Tilt25DCard highlights, and live HTML5 SteamCanvas broth particles.',
      },
      {
        title: 'Multi-Category Dish Cart',
        detail:
          'Built instant quantity controls across soto, lauk, sate, and minuman menus with automatic Rupiah subtotal calculation.',
      },
      {
        title: 'Direct WhatsApp OrderDock',
        detail:
          'Created a floating OrderDock compiling Dine-In/Takeaway selection, itemized totals, and customer notes straight into wa.me checkout links.',
      },
    ],
    stats: [
      { value: '2.5D', label: 'GSAP ScrollTrigger' },
      { value: 'LIVE', label: 'ssbikn.my.id' },
      { value: 'WA', label: 'Direct Order Dock' },
    ],
    frames: [
      {
        src: '/assets/projects/ssbikn-hero.webp',
        caption: 'LIVE BUILD // 2.5D HERO & STEAM CANVAS',
      },
      {
        src: '/assets/projects/ssbikn-menu.webp',
        caption: 'LIVE BUILD // MENU SHOWCASE & WA ORDER DOCK',
      },
    ],
    statusNote:
      'Live storefront serving Soto Sedaap Boyolali Ibu Widodo Outlet IKN at Sepaku.',
    statusBy: 'LIVE SITE // ssbikn.my.id',
  },
];

export const DOCTRINE_PILLARS: DoctrinePillar[] = [
  {
    index: '01',
    roman: 'PILLAR I',
    cipher: 'AGT-SYS',
    cadence: '2–4 WEEKS',
    title: 'Autonomous AI & Bots',
    summary:
      'Multi-platform AI agents across WhatsApp, Discord, and Telegram with tool calling, persistent SQLite/MCP memory, and self-healing LLM routing.',
    deliverables: [
      'Custom 9Router multi-provider LLM gateway & fallback',
      'WhatsApp (Baileys), Discord & Telegram autonomous bots',
      'Automated OAuth watchdogs, cron audits & alerts',
    ],
    engagement: 'PROJECT-BASED',
    sigilVariant: 'orbital',
  },
  {
    index: '02',
    roman: 'PILLAR II',
    cipher: 'WEB-PWA',
    cadence: '2–6 WEEKS',
    title: 'Web & PWA Engineering',
    summary:
      'Sharp, high-contrast React, Next.js, Expo Web, and installable PWA interfaces backed by real-time WebSockets, Brotli proxies, and GPU shaders.',
    deliverables: [
      'React, Next.js, TypeScript & Tailwind v4 systems',
      'Mobile-first installable PWAs & Node.js edge proxies',
      'Live WebSocket token streaming & interactive WebGL2',
    ],
    engagement: 'PROJECT-BASED',
    sigilVariant: 'vesica',
  },
  {
    index: '03',
    roman: 'PILLAR III',
    cipher: 'OPS-NET',
    cadence: 'WEEKLY / SPRINT',
    title: 'Linux & Self-Hosted Ops',
    summary:
      'Hardened ARM64 and x86_64 Linux infrastructure, Tailscale zero-trust mesh routing, resilient systemd stacks, and unattended encrypted backups.',
    deliverables: [
      'Ubuntu / Arch / CachyOS server hardening & Fail2ban',
      'Tailscale zero-trust mesh & systemd daemon architecture',
      '24/7 telemetry, RAM watchdogs & Sunday encrypted backups',
    ],
    engagement: 'RETAINER / SPRINT',
    sigilVariant: 'lattice',
  },
];

export const MESH_NODES: MeshNode[] = [
  {
    id: 'muxoracle',
    label: 'MUXORACLE',
    role: 'Primary Cloud Core · ap-singapore-1',
    os: 'Ubuntu 26.04 LTS · ARM64',
    spec: '4 OCPU · 24 GB RAM · 200 GB NVMe · 10 Daemons',
    status: 'NOMINAL // 24/7',
    x: 200,
    y: 120,
    core: true,
  },
  {
    id: 'thinkpad',
    label: 'THINKPAD-X13',
    role: 'Field Workstation',
    os: 'CachyOS Linux · x86_64',
    spec: 'Tailscale Peer · Daily Engineering Terminal',
    status: 'LINKED // MESH',
    x: 72,
    y: 52,
  },
  {
    id: 'endeavour',
    label: 'ENDEAVOUR-WS',
    role: 'Primary Desktop Rig',
    os: 'EndeavourOS · Arch Base',
    spec: 'Local Dev · Media & Shader Pipelines',
    status: 'LINKED // MESH',
    x: 328,
    y: 52,
  },
  {
    id: 'termux',
    label: 'GT30-TERMUX',
    role: 'Mobile Command Node',
    os: 'Android / Termux · ARM64',
    spec: 'Infinix GT 30 Pro · Hermes Cockpit PWA',
    status: 'MOBILE // READY',
    x: 68,
    y: 188,
  },
  {
    id: 'gateway',
    label: '9ROUTER-GW',
    role: 'Multi-Provider AI Bus',
    os: 'Node.js + Python Watchdog',
    spec: '22 Active LLM Routes · 7 Provider Families',
    status: 'HEALED // 5M PROBE',
    x: 332,
    y: 188,
  },
  {
    id: 'sandbox',
    label: 'CLOUD-SANDBOX',
    role: 'Ephemeral Compute Nodes',
    os: 'Containerized Linux',
    spec: 'Automated Benchmarks · Isolated Builds',
    status: 'STANDBY // ZERO-TRUST',
    x: 200,
    y: 222,
  },
];

export const BOOT_CODE_LINES = [
  'const FOUNDATION_NODE = "muxoracle.ap-singapore-1";',
  'const MESH_TOPOLOGY = { nodes: 6, vcpu: 24, ramGb: 72, zeroTrust: true };',
  'export async function probeOAuthWatchdog(routeId: string) {',
  '  const state = await sqlite.get("SELECT status FROM tokens WHERE id = ?", routeId);',
  '  if (state.code === 401 || state.expired) return rotateSession(routeId);',
  '  return { ok: true, latencyMs: Math.floor(performance.now()), entropy: 0.042 };',
  '}',
  'bindLocalProxy({ host: "127.0.0.1", port: 8088, brotli: true, target: ":9119" });',
  'systemd.ensureActive(["hermes-mobile", "agy-discord", "wa-ai-bot", "9router"]);',
  'const SHADER_PIPELINE = compileWebGL2({ bayer4x4: true, fbmEclipse: true });',
  'const AUDIO_SCALE = [146.83, 155.56, 174.61, 196.0, 220.0, 233.08, 261.63]; // D Phrygian',
  'if (!usurper.verified) return false; // FOUNDATION PROTOCOL ACTIVE',
];

export const TECH_STACK_ROW_A: StackItem[] = [
  { id: 'py', name: 'PYTHON 3', domain: 'CORE', detail: 'Async bridges, OAuth watchdogs, CLI tooling & automation daemons' },
  { id: 'ts', name: 'TYPESCRIPT', domain: 'CORE', detail: 'Strict end-to-end typing across web apps, PWAs & Node proxies' },
  { id: 'react', name: 'REACT 19', domain: 'WEB', detail: 'Concurrent UI architecture, custom hooks & ref-driven scroll stages' },
  { id: 'next', name: 'NEXT.JS 16', domain: 'WEB', detail: 'App Router storefronts, SSR APIs, auth flows & production builds' },
  { id: 'node', name: 'NODE.JS', domain: 'CORE', detail: 'Zero-dep Brotli edge proxies, WebSocket relays & anti-WAF bridges' },
  { id: 'tw', name: 'TAILWIND V4', domain: 'WEB', detail: 'Token-driven brutalist design systems & fluid responsive grids' },
  { id: 'expo', name: 'EXPO WEB / PWA', domain: 'WEB', detail: 'Installable mobile-first AI cockpits with offline manifest pipelines' },
  { id: 'webgl', name: 'WEBGL2 SHADERS', domain: 'WEB', detail: 'Custom GLSL eclipse rayfields, Bayer 4x4 dither & scroll chroma' },
  { id: 'gsap', name: 'GSAP + LENIS', domain: 'WEB', detail: '2.5D ScrollTrigger choreography & smooth inertial scroll physics' },
  { id: 'motion', name: 'FRAMER MOTION', domain: 'WEB', detail: 'Pointer-reactive spotlights, shared layout transitions & micro-cuts' },
  { id: 'ws', name: 'WEBSOCKETS', domain: 'CORE', detail: 'Real-time token streaming & persistent multi-bot session relays' },
  { id: 'prisma', name: 'PRISMA + TURSO', domain: 'CORE', detail: 'Normalized libSQL schemas, edge persistence & financial ledgers' },
];

export const TECH_STACK_ROW_B: StackItem[] = [
  { id: 'linux', name: 'LINUX (ARCH / UBUNTU)', domain: 'OPS', detail: '6+ years daily driver across CachyOS, EndeavourOS & Ubuntu LTS' },
  { id: 'oci', name: 'ORACLE ARM64', domain: 'OPS', detail: 'Hardened 4 OCPU / 24 GB RAM cloud core hosting 10 live daemons' },
  { id: 'tailscale', name: 'TAILSCALE MESH', domain: 'OPS', detail: '6-node zero-trust private network linking cloud, desktop & mobile' },
  { id: 'systemd', name: 'SYSTEMD', domain: 'OPS', detail: 'Self-healing service units, timers & persistent background runtimes' },
  { id: '9router', name: '9ROUTER GATEWAY', domain: 'AI', detail: '22 active LLM routes, fallback combos & multi-provider bus (:20128)' },
  { id: 'hermes', name: 'HERMES AGENT', domain: 'AI', detail: 'Autonomous multi-platform agent runtime wired to Cockpit & Telegram' },
  { id: 'fts5', name: 'SQLITE FTS5', domain: 'AI', detail: 'Fast full-text transcript indexing & zero-external-DB memory recall' },
  { id: 'mcp', name: 'MCP MEMORY', domain: 'AI', detail: 'Cross-session persistent context & structured tool orchestration' },
  { id: 'docker', name: 'DOCKER', domain: 'OPS', detail: 'Containerized isolated services, repeatable builds & sandboxed runs' },
  { id: 'discordpy', name: 'DISCORD.PY', domain: 'AI', detail: 'Stateful CLI-to-Discord bridges with thread isolation & slash ops' },
  { id: 'baileys', name: 'BAILEYS WS', domain: 'AI', detail: 'Multi-persona WhatsApp WebSocket engines with turn-taking control' },
  { id: 'fail2ban', name: 'FAIL2BAN + UFW', domain: 'OPS', detail: 'SSH hardening, automated security audits & encrypted Sunday backups' },
];
