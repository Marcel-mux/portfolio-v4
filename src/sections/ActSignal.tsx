import React, { useEffect, useRef, useState } from 'react';
import { CipherText } from '../components/CipherText';
import { TerminalTypewriter } from '../components/TerminalTypewriter';
import type { ThemeVariant } from '../components/CinemaFrame';
import { FoundationCipherSVG, KleinSigilTile, MuxBrandLogo } from '../components/SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';
import { useSlidingIndicator } from '../hooks/useSlidingIndicator';
import { SlidingIndicator } from '../components/SlidingIndicator';

interface ActSignalProps {
  calmFx: boolean;
  theme?: ThemeVariant;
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

export const ActSignal: React.FC<ActSignalProps> = ({
  calmFx,
  theme = 'foundation',
  onNavigate,
  onScrollTop,
}) => {
  const isCyber = theme === 'cybernetic';
  const [copiedState, setCopiedState] = useState<'idle' | 'ok' | 'error'>('idle');
  const [selectedScope, setSelectedScope] = useState(SCOPES[0]);
  const [channel, setChannel] = useState<'email' | 'whatsapp'>('email');
  const [submitted, setSubmitted] = useState(false);
  const scopeTabs = useSlidingIndicator<HTMLButtonElement>(selectedScope, submitted);
  const channelTabs = useSlidingIndicator<HTMLButtonElement>(channel, submitted);
  const scopeBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const channelBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; brief?: string }>({});
  const [briefCopiedState, setBriefCopiedState] = useState<'idle' | 'ok' | 'error'>('idle');
  const [clock, setClock] = useState('--:--:--');
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const briefInputRef = useRef<HTMLTextAreaElement | null>(null);
  const copyEmailTimerRef = useRef<number | null>(null);
  const copyBriefTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyEmailTimerRef.current !== null) window.clearTimeout(copyEmailTimerRef.current);
      if (copyBriefTimerRef.current !== null) window.clearTimeout(copyBriefTimerRef.current);
    };
  }, []);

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

  const copyText = async (value: string): Promise<boolean> => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        return true;
      }
    } catch {
      // Fall through to legacy selection copy
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyEmail = async () => {
    const ok = await copyText('marcelturangan2@gmail.com');
    setCopiedState(ok ? 'ok' : 'error');
    if (ok) foundationAudio.signalOrdained();
    else foundationAudio.clickLock();
    if (copyEmailTimerRef.current !== null) window.clearTimeout(copyEmailTimerRef.current);
    copyEmailTimerRef.current = window.setTimeout(() => {
      copyEmailTimerRef.current = null;
      setCopiedState('idle');
    }, 2800);
  };

  const trimmedEmail = email.trim();
  const emailRequired = channel === 'email';
  const briefLen = brief.trim().length;

  const formattedBrief = [
    `Scope: ${selectedScope}`,
    `Name: ${name.trim()}`,
    trimmedEmail ? `Email: ${trimmedEmail}` : null,
    '',
    brief.trim(),
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const mailtoHref = `mailto:marcelturangan2@gmail.com?subject=${encodeURIComponent(
    `[Project Brief] ${selectedScope} / ${name.trim()}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  const whatsappHref = `https://wa.me/628979360724?text=${encodeURIComponent(
    `Hi Marcel, I'd like to discuss a project.\n\n${formattedBrief}`
  )}`;

  const handleCopyBrief = async () => {
    const ok = await copyText(formattedBrief);
    setBriefCopiedState(ok ? 'ok' : 'error');
    if (ok) foundationAudio.signalOrdained();
    else foundationAudio.clickLock();
    if (copyBriefTimerRef.current !== null) window.clearTimeout(copyBriefTimerRef.current);
    copyBriefTimerRef.current = window.setTimeout(() => {
      copyBriefTimerRef.current = null;
      setBriefCopiedState('idle');
    }, 2800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; brief?: string } = {};
    if (!name.trim()) {
      nextErrors.name = 'Enter your name or team.';
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (emailRequired && !emailValid) {
      nextErrors.email = 'Enter a valid email address.';
    } else if (!emailRequired && trimmedEmail && !emailValid) {
      nextErrors.email = 'Enter a valid email format or leave blank.';
    }
    if (briefLen < 10) {
      nextErrors.brief = `Describe your project in at least 10 characters (${briefLen}/10).`;
    }
    if (nextErrors.name || nextErrors.email || nextErrors.brief) {
      setFieldErrors(nextErrors);
      foundationAudio.clickLock();
      if (nextErrors.name) nameInputRef.current?.focus();
      else if (nextErrors.email) emailInputRef.current?.focus();
      else briefInputRef.current?.focus();
      return;
    }
    setFieldErrors({});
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
      className="relative z-10 scroll-mt-[var(--bar-top)] border-t border-[var(--line-dark)]"
    >
      {/* Frame 19 Inspired 50/50 Dark Surface vs Solid Inverse Polarity Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT HALF: CONTINUOUS OBSIDIAN / OFF-WHITE SURFACE */}
        <div className="relative overflow-hidden border-b border-[var(--line-dark)] px-[var(--gutter)] py-[var(--sec-pad)] shadow-[inset_0_1px_0_var(--line-dark)] lg:border-r lg:border-b-0 lg:pr-14 lg:pl-[max(var(--gutter),calc((100vw-var(--container-max))/2+var(--gutter)))]">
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
                  text="ACT V // SIGNAL"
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
            <div
              className={`hud-chamfer-sm relative mt-10 border border-[var(--line-dark-strong)] bg-[var(--surf-abyss-90)] p-5 ${
                isCyber
                  ? 'shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_14px_34px_rgba(26,51,214,0.08)]'
                  : 'shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_14px_34px_rgba(4,6,12,0.35)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--ash)] uppercase">
                  DIRECT EMAIL
                </p>
                <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[var(--azure)] uppercase">
                  DIRECT TERMINAL
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                onMouseEnter={() => foundationAudio.hoverTick()}
                className="font-mono-tech rgb-hover mt-1 flex min-h-[44px] w-full cursor-pointer items-center text-left text-lg break-all text-[var(--stark)] transition-colors hover:text-[var(--azure)] sm:text-2xl"
              >
                marcelturangan2@gmail.com
              </button>
              <p
                role="status"
                aria-live="polite"
                className={`font-mono-tech mt-1 text-[10.5px] tracking-[0.15em] uppercase ${
                  copiedState === 'ok'
                    ? 'text-[var(--phosphor)]'
                    : copiedState === 'error'
                      ? 'text-[var(--inv-error)]'
                      : 'text-[var(--ash)]'
                }`}
              >
                {copiedState === 'ok'
                  ? '● COPIED TO CLIPBOARD'
                  : copiedState === 'error'
                    ? 'CLIPBOARD BLOCKED: SELECT ADDRESS ABOVE TO COPY'
                    : 'CLICK ADDRESS TO COPY'}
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
                  className="font-mono-tech btn-tactile hud-chamfer-sm flex min-h-[44px] items-center justify-between border border-[var(--line-dark)] bg-[var(--surf-void-84)] px-3 py-2.5 text-[10.5px] tracking-[0.14em] text-[var(--silver)] uppercase transition-colors hover:border-[var(--cobalt)] hover:bg-[var(--cobalt)] hover:text-[var(--on-accent)]"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT HALF: SOLID POLARITY SPEC SHEET FORM */}
        <div
          className="relative overflow-hidden bg-[var(--inv-bg)] px-[var(--gutter)] py-[var(--sec-pad)] text-[var(--inv-ink-strong)] lg:pr-[max(var(--gutter),calc((100vw-var(--container-max))/2+var(--gutter)))] lg:pl-14"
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

            <div className="relative mt-6 border border-[var(--inv-line-strong)] bg-[var(--inv-surface)] p-5 shadow-[0_18px_45px_var(--inv-shadow)] sm:p-6">
              {submitted ? (
                <div role="status" aria-live="polite" className="space-y-4">
                  <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--inv-accent)] uppercase">
                    ● READY TO SEND // {selectedScope}
                  </p>
                  <p className="font-display text-xl font-bold text-[var(--inv-ink-strong)]">
                    Brief prepared for {name.trim()}.
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--inv-ink-body)]">
                    Your selected channel ({channel === 'whatsapp' ? 'WhatsApp' : 'Email'}) was
                    launched with your prefilled specifications. If your browser blocked the handoff,
                    use any direct option below:
                  </p>
                  <pre className="font-mono-tech overflow-x-auto border border-[var(--inv-line)] bg-[var(--inv-bg)] p-3.5 text-[11px] leading-relaxed whitespace-pre-wrap text-[var(--inv-ink-body)]">
                    {formattedBrief}
                  </pre>
                  <div className="flex flex-wrap gap-3 pt-1">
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
                      className="btn-tactile-inv hud-chamfer-sm inline-flex min-h-[44px] items-center gap-2 border border-[var(--inv-line-strong)] bg-[var(--inv-input-bg)] px-5 py-3 font-mono-tech text-[length:var(--text-micro)] tracking-[0.16em] text-[var(--inv-ink-strong)] uppercase transition-colors hover:border-[var(--inv-accent)] hover:bg-[var(--inv-btn-bg)] hover:text-[var(--on-accent)]"
                    >
                      <span>Send via WhatsApp</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="font-mono-tech btn-tactile-inv min-h-[44px] cursor-pointer border border-[var(--inv-line-strong)] px-4 py-2.5 text-[10.5px] tracking-[0.15em] text-[var(--inv-ink-strong)] uppercase hover:border-[var(--inv-accent)]"
                    >
                      {briefCopiedState === 'ok'
                        ? '● Copied Brief'
                        : briefCopiedState === 'error'
                          ? 'Copy Failed'
                          : 'Copy Brief'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setBriefCopiedState('idle');
                      }}
                      className="font-mono-tech btn-tactile-inv min-h-[44px] cursor-pointer border border-[var(--inv-line)] px-4 py-2.5 text-[10.5px] tracking-[0.15em] text-[var(--inv-ink-muted)] uppercase hover:border-[var(--inv-accent)] hover:text-[var(--inv-ink-strong)]"
                    >
                      Edit Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Symmetrical 2x2 Scope Selector Grid */}
                  <div>
                    <span className="font-mono-tech block text-[10px] tracking-[0.16em] text-[var(--inv-ink-muted)] uppercase">
                      ENGAGEMENT SCOPE
                    </span>
                    <div
                      ref={scopeTabs.containerRef}
                      role="radiogroup"
                      aria-label="Engagement scope"
                      className="relative mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2"
                    >
                      <SlidingIndicator
                        indicatorRef={scopeTabs.indicatorRef}
                        rect={scopeTabs.rect}
                        calmFx={calmFx}
                        variant="inv"
                      />
                      {SCOPES.map((sc, idx) => {
                        const active = selectedScope === sc;
                        return (
                          <button
                            key={sc}
                            ref={(el) => {
                              scopeTabs.setItemRef(sc, el);
                              scopeBtnRefs.current[idx] = el;
                            }}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => {
                              setSelectedScope(sc);
                              foundationAudio.clickLock();
                            }}
                            onKeyDown={(e) => {
                              let nextIdx: number | null = null;
                              if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                                nextIdx = (idx + 1) % SCOPES.length;
                              } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                                nextIdx = (idx - 1 + SCOPES.length) % SCOPES.length;
                              }
                              if (nextIdx === null) return;
                              e.preventDefault();
                              setSelectedScope(SCOPES[nextIdx]);
                              foundationAudio.clickLock();
                              scopeBtnRefs.current[nextIdx]?.focus();
                            }}
                            className={`font-mono-tech hud-chamfer-sm relative z-10 flex min-h-[44px] cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-left text-[10px] tracking-[0.1em] uppercase transition-colors ${
                              active
                                ? `border-transparent bg-transparent text-[var(--on-accent)] ${calmFx ? '' : 'delay-100'}`
                                : 'border-[var(--inv-line-strong)] bg-transparent text-[var(--inv-ink-strong)] hover:border-[var(--inv-accent)]'
                            }`}
                          >
                            <span className="truncate">{sc}</span>
                            <span
                              aria-hidden="true"
                              className={`shrink-0 text-[8.5px] ${
                                active ? 'opacity-80' : 'text-[var(--inv-ink-muted)]'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="signal-name"
                        className="font-mono-tech block text-[10px] tracking-[0.16em] text-[var(--inv-ink-muted)] uppercase"
                      >
                        NAME *
                      </label>
                      <input
                        id="signal-name"
                        ref={nameInputRef}
                        type="text"
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? 'signal-name-error' : undefined}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (fieldErrors.name) setFieldErrors((fe) => ({ ...fe, name: undefined }));
                        }}
                        placeholder="Your name or team"
                        className={`mt-1.5 min-h-[44px] w-full border bg-[var(--inv-input-bg)] px-3.5 py-2.5 text-sm text-[var(--inv-ink-strong)] placeholder:text-[var(--inv-placeholder)] focus-visible:outline-2 focus-visible:outline-offset-2 ${
                          fieldErrors.name
                            ? 'border-[var(--inv-error)] focus-visible:outline-[var(--inv-error)]'
                            : 'border-[var(--inv-line-strong)] focus:border-[var(--inv-accent)] focus-visible:outline-[var(--inv-accent)]'
                        }`}
                      />
                      {fieldErrors.name && (
                        <span
                          id="signal-name-error"
                          role="alert"
                          className="font-mono-tech mt-1 block text-[10px] text-[var(--inv-error)]"
                        >
                          ! {fieldErrors.name}
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="signal-email"
                        className="font-mono-tech block text-[10px] tracking-[0.16em] text-[var(--inv-ink-muted)] uppercase"
                      >
                        EMAIL {emailRequired ? '*' : '(OPTIONAL)'}
                      </label>
                      <input
                        id="signal-email"
                        ref={emailInputRef}
                        type="email"
                        autoComplete="email"
                        required={emailRequired}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? 'signal-email-error' : undefined}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (fieldErrors.email) setFieldErrors((fe) => ({ ...fe, email: undefined }));
                        }}
                        placeholder={emailRequired ? 'you@domain.com' : 'Optional for WhatsApp'}
                        className={`mt-1.5 min-h-[44px] w-full border bg-[var(--inv-input-bg)] px-3.5 py-2.5 text-sm text-[var(--inv-ink-strong)] placeholder:text-[var(--inv-placeholder)] focus-visible:outline-2 focus-visible:outline-offset-2 ${
                          fieldErrors.email
                            ? 'border-[var(--inv-error)] focus-visible:outline-[var(--inv-error)]'
                            : 'border-[var(--inv-line-strong)] focus:border-[var(--inv-accent)] focus-visible:outline-[var(--inv-accent)]'
                        }`}
                      />
                      {fieldErrors.email && (
                        <span
                          id="signal-email-error"
                          role="alert"
                          className="font-mono-tech mt-1 block text-[10px] text-[var(--inv-error)]"
                        >
                          ! {fieldErrors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="signal-brief"
                      className="flex items-center justify-between gap-2 font-mono-tech text-[10px] tracking-[0.16em] text-[var(--inv-ink-muted)] uppercase"
                    >
                      <span>PROJECT BRIEF *</span>
                      <span
                        className={`tabular-nums ${
                          briefLen >= 10
                            ? 'font-semibold text-[var(--inv-accent)]'
                            : 'text-[var(--inv-ink-muted)]'
                        }`}
                      >
                        {briefLen >= 10 ? `● READY · ${briefLen} CHARS` : `${briefLen}/10+ CHARS`}
                      </span>
                    </label>
                    <textarea
                      id="signal-brief"
                      ref={briefInputRef}
                      rows={4}
                      required
                      aria-invalid={Boolean(fieldErrors.brief)}
                      aria-describedby={fieldErrors.brief ? 'signal-brief-error' : undefined}
                      value={brief}
                      onChange={(e) => {
                        setBrief(e.target.value);
                        if (fieldErrors.brief) setFieldErrors((fe) => ({ ...fe, brief: undefined }));
                      }}
                      placeholder="What are you building, timeline, and key technical constraints..."
                      className={`mt-1.5 w-full resize-y border bg-[var(--inv-input-bg)] px-3.5 py-2.5 text-sm text-[var(--inv-ink-strong)] placeholder:text-[var(--inv-placeholder)] focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        fieldErrors.brief
                          ? 'border-[var(--inv-error)] focus-visible:outline-[var(--inv-error)]'
                          : 'border-[var(--inv-line-strong)] focus:border-[var(--inv-accent)] focus-visible:outline-[var(--inv-accent)]'
                      }`}
                    />
                    {fieldErrors.brief && (
                      <span
                        id="signal-brief-error"
                        role="alert"
                        className="font-mono-tech mt-1 block text-[10px] text-[var(--inv-error)]"
                      >
                        ! {fieldErrors.brief}
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="font-mono-tech block text-[10px] tracking-[0.16em] text-[var(--inv-ink-muted)] uppercase">
                      SEND VIA
                    </span>
                    <div
                      ref={channelTabs.containerRef}
                      role="radiogroup"
                      aria-label="Send via channel"
                      className="relative mt-2 grid grid-cols-2 gap-2.5"
                    >
                      <SlidingIndicator
                        indicatorRef={channelTabs.indicatorRef}
                        rect={channelTabs.rect}
                        calmFx={calmFx}
                        variant="inv"
                      />
                      {[
                        { id: 'email' as const, label: 'Email Client' },
                        { id: 'whatsapp' as const, label: 'WhatsApp' },
                      ].map((opt, cIdx) => {
                        const active = channel === opt.id;
                        return (
                          <button
                            key={opt.id}
                            ref={(el) => {
                              channelTabs.setItemRef(opt.id, el);
                              channelBtnRefs.current[cIdx] = el;
                            }}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => {
                              setChannel(opt.id);
                              if (opt.id === 'whatsapp' && !email.trim()) {
                                setFieldErrors((fe) => ({ ...fe, email: undefined }));
                              }
                              foundationAudio.clickLock();
                            }}
                            onKeyDown={(e) => {
                              if (
                                e.key === 'ArrowRight' ||
                                e.key === 'ArrowLeft' ||
                                e.key === 'ArrowUp' ||
                                e.key === 'ArrowDown'
                              ) {
                                e.preventDefault();
                                const nextIdx = cIdx === 0 ? 1 : 0;
                                const nextId = nextIdx === 0 ? 'email' : 'whatsapp';
                                setChannel(nextId);
                                if (nextId === 'whatsapp' && !email.trim()) {
                                  setFieldErrors((fe) => ({ ...fe, email: undefined }));
                                }
                                foundationAudio.clickLock();
                                channelBtnRefs.current[nextIdx]?.focus();
                              }
                            }}
                            className={`font-mono-tech hud-chamfer-sm relative z-10 min-h-[44px] cursor-pointer border px-3 py-2 text-[10px] tracking-[0.14em] uppercase transition-colors ${
                              active
                                ? `border-transparent bg-transparent text-[var(--on-accent)] ${calmFx ? '' : 'delay-100'}`
                                : 'border-[var(--inv-line-strong)] bg-transparent text-[var(--inv-ink-strong)] hover:border-[var(--inv-accent)]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    onMouseEnter={() => foundationAudio.hoverTick()}
                    className="btn-foundation btn-foundation-dark w-full justify-center"
                  >
                    <span>
                      {channel === 'whatsapp' ? 'Send Brief via WhatsApp' : 'Send Brief via Email'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Endfield Tactical Frosted Glass Footer + Outlined Wordmark */}
      <footer className="relative border-t border-[var(--line-dark-strong)] pt-12 pb-[max(2rem,env(safe-area-inset-bottom))] sm:pt-16 sm:pb-[max(1.75rem,env(safe-area-inset-bottom))]">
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
                <MuxBrandLogo size={20} />
                <FoundationCipherSVG
                  text={isCyber ? 'ENF-05' : 'FND-05'}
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
              <ul className="mt-2 space-y-0.5">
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
                      className="nav-link-glitch group inline-flex min-h-[44px] items-center gap-2 text-sm text-[var(--alabaster)] transition-colors hover:text-[var(--azure)]"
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
              <ul className="mt-2 space-y-0.5">
                {FOOTER_UPLINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => foundationAudio.hoverTick()}
                      className="nav-link-glitch group inline-flex min-h-[44px] items-center gap-1.5 text-sm text-[var(--alabaster)] transition-colors hover:text-[var(--azure)]"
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
              <div className="mt-3.5 text-sm text-[var(--alabaster)]">
                Available for projects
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
              {isCyber ? 'ENFIELD 2.0' : 'THE FOUNDATION'}
            </div>
          </div>

          {/* Bottom Copyright, Engine & Apex Return Row */}
          <div className="font-mono-tech mt-5 flex flex-col gap-3 border-t border-[var(--line-dark)] pt-5 text-[9.5px] tracking-[0.14em] text-[var(--ash)] uppercase sm:flex-row sm:items-center sm:justify-between sm:text-[10px]">
            <span>© 2026 MARCELINO M. TURANGAN</span>
            <div className="flex items-center justify-between gap-4 sm:contents">
              <span>{isCyber ? 'ENDFIELD SPECTRUM · SIGNAL PRELINK' : 'RAW WEBGL2 GLSL · D-PHRYGIAN OST'}</span>
              <button
                type="button"
                onClick={onScrollTop}
                onMouseEnter={() => foundationAudio.hoverTick()}
                className="btn-tactile hud-chamfer-sm inline-flex min-h-[44px] cursor-pointer items-center border border-[var(--line-dark)] bg-[var(--surf-abyss-90)] px-3 py-2 text-[9.5px] text-[var(--alabaster)] transition-colors hover:border-[var(--azure)] hover:bg-[var(--cobalt)] hover:text-[var(--on-accent)] sm:px-3.5 sm:text-[10px]"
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
