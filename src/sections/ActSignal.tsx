import React, { useEffect, useState } from 'react';
import { CipherText } from '../components/CipherText';
import { TerminalTypewriter } from '../components/TerminalTypewriter';
import { FoundationCipherSVG, KleinSigilTile } from '../components/SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';

interface ActSignalProps {
  calmFx: boolean;
  onNavigate?: (id: string) => void;
  onScrollTop: () => void;
}

const SCOPES = ['Autonomous AI & Bots', 'Web & PWA Interface', 'Linux & Self-Hosted Ops', 'Full System Architecture'];

const FOOTER_SECTORS = [
  { id: 'hero', code: '01', label: 'Monolith' },
  { id: 'work', code: '02', label: 'Constructs' },
  { id: 'doctrine', code: '03', label: 'Doctrine' },
  { id: 'architect', code: '04', label: 'Architect' },
  { id: 'signal', code: '05', label: 'Signal' },
];

const FOOTER_UPLINKS = [
  { label: 'GitHub', href: 'https://github.com/Marcel-mux' },
  { label: 'Threads', href: 'https://www.threads.net/@marcelt_0' },
  { label: 'WhatsApp', href: 'https://wa.me/628979360724' },
  { label: 'ATS CV (PDF)', href: '/assets/CV_Marcelino_M_Turangan.pdf' },
];

export const ActSignal: React.FC<ActSignalProps> = ({ calmFx, onNavigate, onScrollTop }) => {
  const [copied, setCopied] = useState(false);
  const [selectedScope, setSelectedScope] = useState(SCOPES[0]);
  const [channel, setChannel] = useState<'email' | 'whatsapp'>('email');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);
  const [clock, setClock] = useState('--:--:--');

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Makassar',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const tick = () => setClock(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('marcelturangan2@gmail.com');
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setCopied(true);
    foundationAudio.signalOrdained();
    window.setTimeout(() => setCopied(false), 2600);
  };

  const formattedBrief = [
    `Scope: ${selectedScope}`,
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    '',
    brief.trim(),
  ].join('\n');

  const mailtoHref = `mailto:marcelturangan2@gmail.com?subject=${encodeURIComponent(
    `[Project Brief] ${selectedScope} — ${name.trim()}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  const whatsappHref = `https://wa.me/628979360724?text=${encodeURIComponent(
    `Hi Marcel, I'd like to discuss a project.\n\n${formattedBrief}`
  )}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setBriefCopied(true);
    foundationAudio.signalOrdained();
    window.setTimeout(() => setBriefCopied(false), 2600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      brief.trim().length < 10
    ) {
      setError('Provide your name, a valid email address, and at least a short brief (10+ chars).');
      foundationAudio.clickLock();
      return;
    }
    setError('');
    setSubmitted(true);
    foundationAudio.signalOrdained();
    if (channel === 'whatsapp') {
      window.open(whatsappHref, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = mailtoHref;
    }
  };

  return (
    <section
      id="signal"
      aria-labelledby="signal-heading"
      className="relative z-10 scroll-mt-[var(--bar-top)] border-t border-[var(--line-dark)] bg-[var(--void)]"
    >
      {/* Frame 19 Inspired 50/50 Dark Abyss vs Stark White Blueprint Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT HALF — OBSIDIAN ALTAR */}
        <div className="relative overflow-hidden border-b border-[var(--line-dark)] bg-[var(--void)] px-[var(--gutter)] py-[var(--sec-pad)] lg:border-r lg:border-b-0 lg:pr-14 lg:pl-[max(var(--gutter),calc((100vw-var(--container-max))/2+var(--gutter)))]">
          {/* Cobalt starburst aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(27,66,255,0.38)_0%,transparent_70%)]"
          />

          <div className="relative z-10">
            <div className="mb-4 flex items-center gap-3">
              <KleinSigilTile variant="orbital" size={32} />
              <FoundationCipherSVG
                text="SIGNAL"
                height={15}
                calmFx={calmFx}
                onStep={() => foundationAudio.cipherStep()}
                className="text-[var(--stark)]"
              />
              <span className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[var(--azure)] uppercase">
                <TerminalTypewriter
                  text="05 // CONTACT"
                  calmFx={calmFx}
                  delayMs={160}
                  onStep={() => foundationAudio.cipherStep()}
                />
              </span>
            </div>

            <h2
              id="signal-heading"
              className="font-display text-[length:var(--text-h2)] leading-[1.02] font-bold tracking-[-0.03em] text-[var(--stark)] uppercase"
            >
              <CipherText
                text="GOT SOMETHING THAT SHOULD RUN ITSELF?"
                calmFx={calmFx}
                onStep={() => foundationAudio.cipherStep()}
              />
            </h2>

            <p className="font-serif-cinema mt-4 text-xl italic text-[var(--silver)] sm:text-2xl">
              “Tell me what you are building. Direct reply within 24 hours.”
            </p>

            {/* Click-to-Copy Email Terminal */}
            <div className="relative mt-10 border border-[var(--line-dark-strong)] bg-[var(--abyss)] p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--ash)] uppercase">
                  DIRECT EMAIL
                </p>
                <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[var(--azure)] uppercase">
                  IKN · WITA
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                onMouseEnter={() => foundationAudio.hoverTick()}
                className="font-mono-tech rgb-hover mt-2 block w-full cursor-pointer text-left text-lg break-all text-[var(--stark)] transition-colors hover:text-[var(--azure)] sm:text-2xl"
              >
                marcelturangan2@gmail.com
              </button>
              <p
                role="status"
                aria-live="polite"
                className={`font-mono-tech mt-2 text-[10.5px] tracking-[0.15em] uppercase ${
                  copied ? 'text-[var(--phosphor)]' : 'text-[var(--ash)]'
                }`}
              >
                {copied ? '● COPIED TO CLIPBOARD' : 'CLICK ADDRESS TO COPY'}
              </p>
            </div>

            {/* Direct Channels */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'GitHub', href: 'https://github.com/Marcel-mux' },
                { label: 'WhatsApp', href: 'https://wa.me/628979360724' },
                { label: 'Threads', href: 'https://www.threads.net/@marcelt_0' },
                { label: 'ATS CV', href: '/assets/CV_Marcelino_M_Turangan.pdf' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => foundationAudio.hoverTick()}
                  className="font-mono-tech btn-tactile hud-chamfer-sm flex items-center justify-between border border-[var(--line-dark)] px-3 py-2.5 text-[10.5px] tracking-[0.14em] text-[var(--silver)] uppercase transition-colors hover:border-[var(--cobalt)] hover:bg-[var(--cobalt)] hover:text-[var(--on-accent)]"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT HALF — INVERSE CALIBRATION FORM */}
        <div
          className="relative bg-[var(--inv-bg)] px-[var(--gutter)] py-[var(--sec-pad)] text-[var(--inv-ink-strong)] lg:pr-[max(var(--gutter),calc((100vw-var(--container-max))/2+var(--gutter)))] lg:pl-14"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--inv-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--inv-grid) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--inv-line)] pb-2.5">
              <p className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[var(--inv-accent)] uppercase">
                PROJECT BRIEF
              </p>
              <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[var(--inv-ink-muted)] uppercase">
                REPLY &lt; 24H
              </span>
            </div>
            <h3 className="font-display mt-3 text-2xl font-bold tracking-[-0.02em] text-[var(--inv-ink-strong)] uppercase">
              Send a Project Brief
            </h3>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 border-2 border-[var(--inv-accent)] bg-[var(--inv-surface)] p-6"
              >
                <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--inv-accent)] uppercase">
                  ● READY TO SEND // {selectedScope}
                </p>
                <p className="font-display mt-2 text-xl font-bold text-[var(--inv-ink-strong)]">
                  Brief prepared for {name.trim()}.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--inv-ink-body)]">
                  Your selected channel ({channel === 'whatsapp' ? 'WhatsApp' : 'Email'}) was
                  launched with your prefilled specifications. If your browser blocked the handoff,
                  use any direct option below:
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={mailtoHref}
                    className="btn-foundation btn-foundation-dark"
                  >
                    <span>Open Email Draft</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hud-chamfer-sm inline-flex items-center gap-2 border border-[var(--inv-line-strong)] bg-[var(--inv-input-bg)] px-5 py-3 font-mono-tech text-[length:var(--text-micro)] tracking-[0.16em] text-[var(--inv-ink-strong)] uppercase transition-colors hover:border-[var(--inv-accent)] hover:bg-[var(--inv-btn-bg)] hover:text-[var(--on-accent)]"
                  >
                    <span>Send via WhatsApp</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="font-mono-tech cursor-pointer border border-[var(--inv-line-strong)] px-4 py-2.5 text-[10.5px] tracking-[0.15em] text-[var(--inv-ink-strong)] uppercase hover:border-[var(--inv-accent)]"
                  >
                    {briefCopied ? '● Copied Brief' : 'Copy Brief'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setBriefCopied(false);
                    }}
                    className="font-mono-tech cursor-pointer border border-[var(--inv-line)] px-4 py-2.5 text-[10.5px] tracking-[0.15em] text-[var(--inv-ink-muted)] uppercase hover:border-[var(--inv-accent)] hover:text-[var(--inv-ink-strong)]"
                  >
                    Edit Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {/* Scope Selector Pills */}
                <div>
                  <span className="font-mono-tech block text-[10px] tracking-[0.16em] text-[var(--inv-ink-muted)] uppercase">
                    ENGAGEMENT SCOPE
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SCOPES.map((sc) => {
                      const active = selectedScope === sc;
                      return (
                        <button
                          key={sc}
                          type="button"
                          onClick={() => {
                            setSelectedScope(sc);
                            foundationAudio.clickLock();
                          }}
                          className={`font-mono-tech btn-tactile-inv hud-chamfer-sm cursor-pointer border px-3 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors ${
                            active
                              ? 'border-[var(--inv-btn-bg)] bg-[var(--inv-btn-bg)] text-[var(--on-accent)]'
                              : 'border-[var(--inv-line-strong)] bg-[var(--inv-input-bg)] text-[var(--inv-ink-strong)] hover:border-[var(--inv-accent)]'
                          }`}
                        >
                          {sc}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--inv-ink-muted)] uppercase">
                      NAME *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name or team"
                      className="mt-1.5 w-full border border-[var(--inv-line-strong)] bg-[var(--inv-input-bg)] px-3.5 py-2.5 text-sm text-[var(--inv-ink-strong)] placeholder:text-[var(--inv-placeholder)] focus:border-[var(--inv-accent)] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--inv-ink-muted)] uppercase">
                      EMAIL *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="mt-1.5 w-full border border-[var(--inv-line-strong)] bg-[var(--inv-input-bg)] px-3.5 py-2.5 text-sm text-[var(--inv-ink-strong)] placeholder:text-[var(--inv-placeholder)] focus:border-[var(--inv-accent)] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--inv-ink-muted)] uppercase">
                    PROJECT BRIEF *
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="What are you building, timeline, and key technical constraints..."
                    className="mt-1.5 w-full resize-y border border-[var(--inv-line-strong)] bg-[var(--inv-input-bg)] px-3.5 py-2.5 text-sm text-[var(--inv-ink-strong)] placeholder:text-[var(--inv-placeholder)] focus:border-[var(--inv-accent)] focus:outline-none"
                  />
                </label>

                <div>
                  <span className="font-mono-tech block text-[10px] tracking-[0.16em] text-[var(--inv-ink-muted)] uppercase">
                    SEND VIA
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    {[
                      { id: 'email' as const, label: 'Email Client' },
                      { id: 'whatsapp' as const, label: 'WhatsApp' },
                    ].map((opt) => {
                      const active = channel === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setChannel(opt.id);
                            foundationAudio.clickLock();
                          }}
                          className={`font-mono-tech btn-tactile-inv hud-chamfer-sm cursor-pointer border px-3 py-2 text-[10px] tracking-[0.14em] uppercase transition-colors ${
                            active
                              ? 'border-[var(--inv-btn-bg)] bg-[var(--inv-btn-bg)] text-[var(--on-accent)]'
                              : 'border-[var(--inv-line-strong)] bg-[var(--inv-input-bg)] text-[var(--inv-ink-strong)] hover:border-[var(--inv-accent)]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {error && (
                  <p role="alert" className="font-mono-tech text-[11px] text-[var(--inv-error)]">
                    ! {error}
                  </p>
                )}

                <button
                  type="submit"
                  onMouseEnter={() => foundationAudio.hoverTick()}
                  className="btn-foundation btn-foundation-dark w-full justify-between"
                >
                  <span>
                    {channel === 'whatsapp' ? 'Send Brief via WhatsApp' : 'Send Brief via Email'}
                  </span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Endfield Tactical 2x2 Mobile / 4-Col Desktop Footer + Outlined Wordmark */}
      <footer className="relative overflow-hidden border-t border-[var(--line-dark)] bg-[var(--void)] pt-12 pb-8 sm:pt-16 sm:pb-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--azure)]/45 to-transparent"
        />

        <div className="f-container relative z-10">
          {/* 2x2 Grid on Mobile -> 4-Column Row on Desktop */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-x-10 lg:grid-cols-[1.35fr_0.85fr_0.9fr_1fr] lg:gap-8">
            {/* Slot 1: Identity & Core Focus */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <KleinSigilTile variant="eclipse" size={18} />
                <FoundationCipherSVG
                  text="FND-05"
                  height={10}
                  calmFx={calmFx}
                  className="text-[var(--azure)]"
                />
              </div>
              <p className="font-endfield text-lg leading-[1.08] font-bold tracking-[-0.01em] text-[var(--stark)] uppercase sm:text-xl">
                MARCELINO
                <br />
                TURANGAN<span className="text-[var(--cobalt)]">.</span>
              </p>
              <p className="font-mono-tech mt-3 text-[9.5px] leading-[1.65] tracking-[0.14em] text-[var(--ash)] uppercase sm:text-[10px]">
                AI SYSTEMS · WEB ENGINEERING · LINUX OPS
              </p>
            </div>

            {/* Slot 2: Sectors (Internal Navigation) */}
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--ash)] uppercase">
                SECTORS
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {FOOTER_SECTORS.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault();
                          onNavigate(sec.id);
                        }
                      }}
                      onMouseEnter={() => foundationAudio.hoverTick()}
                      className="group inline-flex items-center gap-2 text-sm text-[var(--alabaster)] transition-colors hover:text-[var(--azure)]"
                    >
                      <span className="font-mono-tech text-[10px] text-[var(--ash)] transition-colors group-hover:text-[var(--azure)]">
                        {sec.code}
                      </span>
                      <span>{sec.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Slot 3: Elsewhere (External Uplinks) */}
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--ash)] uppercase">
                ELSEWHERE
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {FOOTER_UPLINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => foundationAudio.hoverTick()}
                      className="group inline-flex items-center gap-1.5 text-sm text-[var(--alabaster)] transition-colors hover:text-[var(--azure)]"
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono-tech text-[10px] text-[var(--ash)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--azure)]"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Slot 4: Status & Live Telemetry */}
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--ash)] uppercase">
                STATUS
              </p>
              <div className="mt-3.5 flex items-center gap-2 text-sm text-[var(--alabaster)]">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--phosphor)] shadow-[0_0_8px_var(--phosphor)]"
                  aria-hidden="true"
                />
                <span>All systems nominal</span>
              </div>
              <div className="font-mono-tech mt-3 space-y-1 text-[9.5px] leading-[1.6] tracking-[0.12em] text-[var(--ash)] uppercase sm:text-[10px]">
                <p>MUXORACLE · ORACLE ARM64</p>
                <p className="text-[var(--silver)] tabular-nums">
                  IKN {clock} WITA
                </p>
                <p className="text-[var(--azure)]">OPEN FOR REMOTE WORK</p>
              </div>
            </div>
          </div>

          {/* Monumental Hollow-Outlined Foundation Wordmark */}
          <div className="mt-10 overflow-hidden sm:mt-12">
            <div
              aria-hidden="true"
              className="footer-outline-wordmark font-endfield text-center text-[clamp(1.7rem,7.2vw,6.9rem)] leading-[0.9] font-bold tracking-[0.02em] whitespace-nowrap text-transparent uppercase select-none"
            >
              THE FOUNDATION
            </div>
          </div>

          {/* Bottom Copyright, Engine & Apex Return Row */}
          <div className="font-mono-tech mt-5 flex flex-col gap-3 border-t border-[var(--line-dark)] pt-5 text-[9.5px] tracking-[0.14em] text-[var(--ash)] uppercase sm:flex-row sm:items-center sm:justify-between sm:text-[10px]">
            <span>© 2026 MARCELINO M. TURANGAN</span>
            <div className="flex items-center justify-between gap-4 sm:contents">
              <span>RAW WEBGL2 GLSL · D-PHRYGIAN OST</span>
              <button
                type="button"
                onClick={onScrollTop}
                onMouseEnter={() => foundationAudio.hoverTick()}
                className="hud-chamfer-sm cursor-pointer border border-[var(--line-dark)] bg-[var(--surf-abyss-72)] px-2.5 py-1 text-[9.5px] text-[var(--alabaster)] transition-colors hover:border-[var(--azure)] hover:bg-[var(--cobalt)] hover:text-[var(--on-accent)] sm:px-3 sm:py-1.5 sm:text-[10px]"
              >
                RETURN TO APEX ↑
              </button>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};
