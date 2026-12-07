import React, { useEffect, useState } from 'react';
import { CipherText } from '../components/CipherText';
import { FoundationCipherSVG, KleinSigilTile, TacticalBrackets, YReticles } from '../components/SacredVectors';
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
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || brief.trim().length < 10) {
      setError('Provide your name, a valid email address, and at least a short brief (10+ chars).');
      foundationAudio.clickLock();
      return;
    }
    setError('');
    setSubmitted(true);
    foundationAudio.signalOrdained();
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
              <FoundationCipherSVG text="SIGNAL" height={15} className="text-[var(--stark)]" />
              <span className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[var(--azure)] uppercase">
                ACT V // ORDAIN SIGNAL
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
            <div className="hud-grid-dark relative mt-10 border border-[var(--line-dark-strong)] bg-[var(--abyss)] p-5">
              <TacticalBrackets color="var(--azure)" size={8} />
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--ash)] uppercase">
                  <CipherText text="DIRECT TRANSMISSION ADDRESS" calmFx={calmFx} />
                </p>
                <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[var(--azure)] uppercase">
                  <CipherText text="[NODE::IKN]" calmFx={calmFx} />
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
                {copied ? '● SIGNAL COPIED TO CLIPBOARD' : 'CLICK ADDRESS TO COPY'}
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
                  className="font-mono-tech hud-chamfer-sm flex items-center justify-between border border-[var(--line-dark)] px-3 py-2.5 text-[10.5px] tracking-[0.14em] text-[var(--silver)] uppercase transition-colors hover:border-[var(--cobalt)] hover:bg-[var(--cobalt)] hover:text-[var(--stark)]"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT HALF — STARK WHITE ARCHITECTURAL BLUEPRINT FORM */}
        <div
          className="relative bg-[var(--alabaster)] px-[var(--gutter)] py-[var(--sec-pad)] text-[var(--void)] lg:pr-[max(var(--gutter),calc((100vw-var(--container-max))/2+var(--gutter)))] lg:pl-14"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(4,6,12,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(4,6,12,0.05) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--line-light)] pb-2.5">
              <p className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[var(--cobalt)] uppercase">
                [PROTOCOL 05] // TRANSMISSION BRIEF
              </p>
              <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[#4C5770] uppercase">
                SYS::READY
              </span>
            </div>
            <h3 className="font-display mt-3 text-2xl font-bold tracking-[-0.02em] text-[var(--void)] uppercase">
              Send Project Specifications
            </h3>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 border-2 border-[var(--cobalt)] bg-[var(--stark)] p-6"
              >
                <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--cobalt)] uppercase">
                  ● TRANSMISSION LOGGED // {selectedScope}
                </p>
                <p className="font-display mt-2 text-xl font-bold text-[var(--void)]">
                  Signal received, {name}.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#2C354A]">
                  Your brief is validated locally. Open your mail client or WhatsApp directly to
                  dispatch immediately with prefilled details:
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`mailto:marcelturangan2@gmail.com?subject=${encodeURIComponent(
                      `[Project Brief] ${selectedScope} — ${name}`
                    )}&body=${encodeURIComponent(`From: ${name} (${email})\nScope: ${selectedScope}\n\n${brief}`)}`}
                    className="btn-foundation btn-foundation-dark"
                  >
                    <span>Dispatch via Email</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setBrief('');
                    }}
                    className="font-mono-tech cursor-pointer border border-[var(--line-light-strong)] px-4 py-2.5 text-[10.5px] tracking-[0.15em] text-[var(--void)] uppercase hover:border-[var(--cobalt)]"
                  >
                    New Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {/* Scope Selector Pills */}
                <div>
                  <span className="font-mono-tech block text-[10px] tracking-[0.16em] text-[#4C5770] uppercase">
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
                          className={`font-mono-tech hud-chamfer-sm cursor-pointer border px-3 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors ${
                            active
                              ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--stark)]'
                              : 'border-[var(--line-light-strong)] bg-[var(--stark)] text-[var(--void)] hover:border-[var(--cobalt)]'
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
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#4C5770] uppercase">
                      NAME *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name or team"
                      className="mt-1.5 w-full border border-[var(--line-light-strong)] bg-[var(--stark)] px-3.5 py-2.5 text-sm text-[var(--void)] placeholder:text-[#7E89A1] focus:border-[var(--cobalt)] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#4C5770] uppercase">
                      EMAIL *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="mt-1.5 w-full border border-[var(--line-light-strong)] bg-[var(--stark)] px-3.5 py-2.5 text-sm text-[var(--void)] placeholder:text-[#7E89A1] focus:border-[var(--cobalt)] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#4C5770] uppercase">
                    SYSTEM BRIEF *
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="What are you building, timeline, and key technical constraints..."
                    className="mt-1.5 w-full resize-y border border-[var(--line-light-strong)] bg-[var(--stark)] px-3.5 py-2.5 text-sm text-[var(--void)] placeholder:text-[#7E89A1] focus:border-[var(--cobalt)] focus:outline-none"
                  />
                </label>

                {error && (
                  <p role="alert" className="font-mono-tech text-[11px] text-[#B91C1C]">
                    ! {error}
                  </p>
                )}

                <button
                  type="submit"
                  onMouseEnter={() => foundationAudio.hoverTick()}
                  className="btn-foundation btn-foundation-dark w-full justify-between"
                >
                  <span>Transmit Specifications</span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Endfield Editorial Multi-Column Footer + Bleed Wordmark */}
      <footer className="hud-grid-dark relative overflow-hidden border-t border-[var(--line-dark)] bg-[var(--void)] pt-14 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--azure)]/45 to-transparent"
        />
        <YReticles color="rgba(56,182,255,0.22)" />

        <div className="f-container relative z-10">
          {/* 4-Column Editorial & Telemetry Grid */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.85fr_0.95fr]">
            {/* Col 1: Identity & Availability */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <KleinSigilTile variant="eclipse" size={20} />
                <FoundationCipherSVG text="FND-05" height={11} className="text-[var(--azure)]" />
              </div>
              <p className="max-w-xs text-[15px] leading-[1.6] text-[var(--alabaster)]">
                AI Systems Integrator &amp; Web Developer. Nusantara (IKN), working remote.
              </p>
              <div className="font-mono-tech flex items-center gap-2 text-[10px] tracking-[0.16em] text-[var(--silver)] uppercase">
                <span
                  className="h-2 w-2 rounded-full bg-[var(--phosphor)] shadow-[0_0_8px_var(--phosphor)]"
                  aria-hidden="true"
                />
                <span>OPEN FOR REMOTE WORK</span>
              </div>
            </div>

            {/* Col 2: Sectors (Internal Navigation) */}
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--ash)] uppercase">
                SECTORS
              </p>
              <ul className="mt-4 space-y-2.5">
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

            {/* Col 3: Elsewhere (External Uplinks) */}
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--ash)] uppercase">
                ELSEWHERE
              </p>
              <ul className="mt-4 space-y-2.5">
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

            {/* Col 4: Local Time & Coordinates */}
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--ash)] uppercase">
                LOCAL TIME
              </p>
              <p className="font-mono-tech mt-4 text-base tracking-[0.06em] text-[var(--stark)] tabular-nums">
                {clock} <span className="text-[var(--azure)]">IKN</span>
              </p>
              <p className="font-mono-tech mt-1.5 text-xs leading-relaxed text-[var(--silver)]">
                0.9714° S, 116.7056° E
              </p>
              <p className="font-mono-tech mt-1 text-[10px] tracking-[0.14em] text-[var(--ash)] uppercase">
                WITA · UTC+8
              </p>
            </div>
          </div>

          {/* Middle Copyright & Telemetry Meta Row */}
          <div className="font-mono-tech mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--line-dark)] pt-5 pb-6 text-[10px] tracking-[0.15em] text-[var(--ash)] uppercase sm:flex-row sm:items-center">
            <span>© 2026 MARCELINO M. TURANGAN</span>
            <span>RAW WEBGL2 GLSL · D-PHRYGIAN AUDIO + OST</span>
            <button
              type="button"
              onClick={onScrollTop}
              onMouseEnter={() => foundationAudio.hoverTick()}
              className="hud-chamfer-sm cursor-pointer border border-[var(--line-dark)] bg-[rgba(8,12,23,0.75)] px-3 py-1.5 text-[10px] text-[var(--alabaster)] transition-colors hover:border-[var(--azure)] hover:bg-[var(--cobalt)] hover:text-[var(--stark)]"
            >
              RETURN TO APEX ↑
            </button>
          </div>
        </div>

        {/* Monumental Bleed Endfield Display Wordmark */}
        <div className="f-container relative z-10 overflow-hidden">
          <div
            aria-hidden="true"
            className="font-endfield -mb-[0.14em] bg-gradient-to-b from-[var(--stark)]/55 via-[var(--silver)]/22 to-transparent bg-clip-text text-center text-[clamp(2.1rem,8.3vw,7.75rem)] leading-[0.84] font-bold tracking-[-0.01em] whitespace-nowrap text-transparent uppercase select-none"
          >
            MARCELINO M.T
          </div>
        </div>
      </footer>
    </section>
  );
};
