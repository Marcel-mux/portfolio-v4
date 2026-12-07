import React, { useEffect, useRef, useState } from 'react';
import { foundationAudio } from '../audio/FoundationAudio';
import { TacticalBrackets, YReticles } from './SacredVectors';

const IconPlay = ({ className = 'h-3.5 w-3.5' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
    <path d="M4 2.8 L13.5 8 L4 13.2 Z" />
  </svg>
);

const IconPause = ({ className = 'h-3.5 w-3.5' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
    <rect x="3.2" y="2.8" width="3.2" height="10.4" />
    <rect x="9.6" y="2.8" width="3.2" height="10.4" />
  </svg>
);

const IconChevronUp = ({ className = 'h-3.5 w-3.5' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
    <path d="M3.5 10 L8 5.5 L12.5 10" strokeLinecap="square" />
  </svg>
);

const IconChevronDown = ({ className = 'h-3.5 w-3.5' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
    <path d="M3.5 6 L8 10.5 L12.5 6" strokeLinecap="square" />
  </svg>
);

const IconSeekBack = ({ className = 'h-3.5 w-3.5' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
    <path d="M8.5 3.5 L4 7 L8.5 10.5" strokeLinecap="square" />
    <path d="M13 3.5 L8.5 7 L13 10.5" strokeLinecap="square" />
  </svg>
);

const IconSeekFwd = ({ className = 'h-3.5 w-3.5' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
    <path d="M3 3.5 L7.5 7 L3 10.5" strokeLinecap="square" />
    <path d="M7.5 3.5 L12 7 L7.5 10.5" strokeLinecap="square" />
  </svg>
);

const IconVolume = ({ muted, className = 'h-3.5 w-3.5' }: { muted: boolean; className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
    <path d="M2.5 6 H5.2 L8.8 3 V13 L5.2 10 H2.5 Z" fill="currentColor" strokeLinejoin="miter" />
    {muted ? (
      <path d="M11 5.5 L14.5 10.5 M14.5 5.5 L11 10.5" strokeWidth="1.6" />
    ) : (
      <>
        <path d="M11 5.5 Q12.8 8 11 10.5" />
        <path d="M12.8 3.8 Q15.4 8 12.8 12.2" />
      </>
    )}
  </svg>
);

interface FoundationMediaPlayerProps {
  calmFx: boolean;
  experienceMode: 'maximal' | 'minimal';
  hidden?: boolean;
  onEnsureMaximal: () => void;
}

const COVER_SRC = '/assets/media/foundation-cover.webp';
const TRACK_TITLE = 'The Foundation Theme';
const TRACK_SUB = 'Arknights: Endfield OST · Inst.';

const formatTime = (sec: number): string => {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const FoundationMediaPlayer: React.FC<FoundationMediaPlayerProps> = ({
  calmFx,
  experienceMode,
  hidden = false,
  onEnsureMaximal,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(() => foundationAudio.getOstState().playing);
  const [currentTime, setCurrentTime] = useState(() => foundationAudio.getOstState().currentTime);
  const [duration, setDuration] = useState(() => foundationAudio.getOstState().duration);
  const [volume, setVolume] = useState(() => foundationAudio.getOstState().volume);
  const [muted, setMuted] = useState(false);
  const [coverFlashNonce, setCoverFlashNonce] = useState(0);

  const prevVolumeRef = useRef(0.72);
  const miniBarRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const spectrumBarRefs = useRef<Array<HTMLSpanElement | null>>([]);

  // Sync track state from FoundationAudioEngine
  useEffect(() => {
    const sync = () => {
      const s = foundationAudio.getOstState();
      setPlaying(s.playing);
      setCurrentTime(s.currentTime);
      setDuration(s.duration);
      setVolume(s.volume);
    };
    sync();
    return foundationAudio.subscribeOst(sync);
  }, []);

  // Close expanded deck on Escape
  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        foundationAudio.clickLock();
        setExpanded(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  // Collapse deck if player becomes hidden (e.g. CaseStudyDrawer opens)
  useEffect(() => {
    if (hidden && expanded) {
      setExpanded(false);
    }
  }, [hidden, expanded]);

  // Audio-reactive DOM spectrum animation loop (zero React re-renders per frame)
  useEffect(() => {
    if (hidden) return;
    let raf = 0;
    let lastDraw = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) return;
      if (now - lastDraw < 44) return;
      lastDraw = now;

      if (!playing || experienceMode === 'minimal') {
        for (let i = 0; i < 4; i++) {
          const el = miniBarRefs.current[i];
          if (el) el.style.height = '2px';
        }
        for (let i = 0; i < 16; i++) {
          const el = spectrumBarRefs.current[i];
          if (el) el.style.height = '3px';
        }
        return;
      }

      const bins = foundationAudio.getSpectrumBars(16);
      const t = now * 0.004;

      for (let i = 0; i < 4; i++) {
        const el = miniBarRefs.current[i];
        if (!el) continue;
        const energy = bins[i * 3] ?? 0.2;
        const organic = calmFx ? 0 : Math.abs(Math.sin(t + i * 1.1)) * 0.16;
        const h = Math.round(Math.min(1, energy + organic) * 12);
        el.style.height = `${Math.max(2, h)}px`;
      }

      if (expanded) {
        for (let i = 0; i < 16; i++) {
          const el = spectrumBarRefs.current[i];
          if (!el) continue;
          const energy = bins[i] ?? 0.18;
          const organic = calmFx ? 0 : Math.abs(Math.sin(t * 1.15 + i * 0.6)) * 0.12;
          const h = Math.round(Math.min(1, energy + organic) * 26);
          el.style.height = `${Math.max(3, h)}px`;
        }
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, calmFx, experienceMode, expanded, hidden]);

  const handleTogglePlay = async () => {
    if (playing) {
      foundationAudio.clickLock();
      foundationAudio.pauseOst(true);
      return;
    }
    if (experienceMode === 'minimal') {
      onEnsureMaximal();
    }
    const ok = await foundationAudio.playOst(true);
    if (ok) {
      foundationAudio.clickLock();
    }
  };

  const handleCoverTrigger = () => {
    if (!calmFx) {
      setCoverFlashNonce((n) => n + 1);
      foundationAudio.glitchFlicker();
    }
    void handleTogglePlay();
  };

  const handleSeekClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || duration <= 0) return;
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    foundationAudio.seekOst(ratio * duration);
  };

  const handleToggleMute = () => {
    if (muted || volume <= 0.01) {
      const restore = prevVolumeRef.current > 0.05 ? prevVolumeRef.current : 0.72;
      setMuted(false);
      foundationAudio.setOstVolume(restore);
    } else {
      prevVolumeRef.current = volume;
      setMuted(true);
      foundationAudio.setOstVolume(0);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setMuted(v <= 0.01);
    if (v > 0.05) prevVolumeRef.current = v;
    foundationAudio.setOstVolume(v);
  };

  const toggleExpanded = () => {
    foundationAudio.clickLock();
    setExpanded((prev) => !prev);
  };

  if (hidden) return null;

  const progressRatio = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;
  const isActiveAnim = playing && !calmFx;

  return (
    <>
      {/* Click-outside scrim when expanded deck is open */}
      {expanded && (
        <div
          aria-hidden="true"
          onClick={() => {
            foundationAudio.clickLock();
            setExpanded(false);
          }}
          className="fixed inset-0 bottom-[var(--bar-bot)] z-[54] bg-[rgba(4,6,12,0.58)] backdrop-blur-[2px] sm:bg-[rgba(4,6,12,0.22)] sm:backdrop-blur-none"
        />
      )}

      {/* EXPANDED ARTWORK CONSOLE POPOVER (anchored above bottom cinema bar) */}
      {expanded && (
        <section
          aria-label="Expanded OST Deck Console"
          className={`fixed inset-x-3 bottom-[calc(var(--bar-bot)+8px)] z-[56] sm:inset-x-auto sm:right-[var(--gutter)] sm:w-[390px] ${
            !calmFx ? 'boot-deck-enter' : ''
          }`}
        >
          <div className="hud-grid-dark relative overflow-hidden border border-[var(--line-dark-strong)] bg-[rgba(4,6,12,0.97)] text-[var(--alabaster)] shadow-[0_24px_80px_rgba(0,0,0,0.88)] sm:backdrop-blur-md">
            <TacticalBrackets color="var(--azure)" size={8} />

            {/* Top Console Bar */}
            <div className="flex items-center justify-between border-b border-[var(--line-dark)] px-3.5 py-2">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    playing
                      ? 'bg-[var(--azure)] shadow-[0_0_8px_var(--azure)]'
                      : 'bg-[var(--ash)]'
                  }`}
                />
                <span className="font-mono-tech text-[9.5px] tracking-[0.16em] text-[var(--silver)] uppercase">
                  OST DECK // FND-THEME
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[var(--azure)] uppercase">
                  {playing ? 'LIVE STREAM' : 'STANDBY'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    foundationAudio.clickLock();
                    setExpanded(false);
                  }}
                  aria-label="Minimize media player"
                  className="cursor-pointer border border-[var(--line-dark)] p-1 text-[var(--silver)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--stark)]"
                >
                  <IconChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Animated Widescreen Cover Stage (Restored Justice) */}
            <div
              onClick={handleCoverTrigger}
              role="button"
              tabIndex={0}
              aria-label={`${playing ? 'Pause' : 'Play'} ${TRACK_TITLE}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCoverTrigger();
                }
              }}
              className="group relative aspect-[16/6.5] w-full cursor-pointer overflow-hidden border-b border-[var(--line-dark)] bg-[#04060C] sm:aspect-[16/7]"
            >
              <img
                src={COVER_SRC}
                alt="The Foundation — Restored Justice artwork"
                className={`h-full w-full object-cover object-center transition-transform duration-500 ${
                  isActiveAnim ? 'media-cover-anim' : 'group-hover:scale-[1.03]'
                }`}
              />

              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                fill="none"
                className={`pointer-events-none absolute top-[-18%] left-1/2 h-[66%] w-auto -translate-x-1/2 ${
                  isActiveAnim ? 'boot-spin-cw opacity-85' : 'opacity-40'
                }`}
              >
                <circle
                  cx="60"
                  cy="60"
                  r="46"
                  stroke="#38B6FF"
                  strokeWidth="1.2"
                  strokeDasharray="24 14 8 18"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="38"
                  stroke="#FFFFFF"
                  strokeOpacity="0.6"
                  strokeWidth="0.8"
                  strokeDasharray="6 10"
                />
              </svg>

              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(27,66,255,0.28)_0%,transparent_64%)] ${
                  isActiveAnim ? 'media-portal-anim' : 'opacity-45'
                }`}
              />

              {isActiveAnim && (
                <div
                  aria-hidden="true"
                  className="media-sweep-anim pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[rgba(56,182,255,0.28)] to-transparent"
                />
              )}

              {!calmFx && coverFlashNonce > 0 && (
                <span
                  key={`cov-${coverFlashNonce}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[var(--cobalt)] mix-blend-hard-light"
                  style={{ animation: 'klein-knockout-flash 260ms var(--ease-cut) forwards' }}
                />
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04060C] via-transparent to-[rgba(4,6,12,0.3)]"
              />
              <YReticles color="rgba(255,255,255,0.82)" />

              {/* Live 16-Band Audio Spectrum Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-7 bottom-2.5 left-7 z-10 flex h-7 items-end gap-[3px]"
              >
                {Array.from({ length: 16 }).map((_, i) => (
                  <span
                    key={i}
                    ref={(el) => {
                      spectrumBarRefs.current[i] = el;
                    }}
                    className="flex-1 bg-gradient-to-t from-[var(--cobalt)] to-[var(--azure)] opacity-85 transition-[height] duration-75"
                    style={{ height: '3px' }}
                  />
                ))}
              </div>
            </div>

            {/* Track Metadata, Seek Bar & Transport */}
            <div className="p-3.5 sm:p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-endfield truncate text-sm font-bold tracking-[0.02em] text-[var(--stark)] uppercase">
                    {TRACK_TITLE}
                  </h3>
                  <p className="font-mono-tech mt-0.5 truncate text-[10px] tracking-[0.12em] text-[var(--silver)] uppercase">
                    {TRACK_SUB}
                  </p>
                </div>
                <span className="font-mono-tech shrink-0 border border-[var(--line-dark-strong)] px-1.5 py-0.5 text-[9px] tracking-[0.12em] text-[var(--azure)] uppercase">
                  ∞ LOOP
                </span>
              </div>

              {/* Interactive Scrubber */}
              <div className="mt-3">
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Seek track position"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration)}
                  aria-valuenow={Math.round(currentTime)}
                  onClick={handleSeekClick}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') foundationAudio.skipOst(5);
                    if (e.key === 'ArrowLeft') foundationAudio.skipOst(-5);
                  }}
                  className="group relative flex h-4 cursor-pointer items-center"
                >
                  <div className="relative h-[3px] w-full overflow-hidden bg-white/15">
                    <div
                      className="h-full origin-left bg-gradient-to-r from-[var(--cobalt)] to-[var(--azure)] transition-transform duration-75"
                      style={{ transform: `scaleX(${Math.max(0.005, progressRatio)})` }}
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute h-2.5 w-2.5 -translate-x-1/2 border border-[var(--stark)] bg-[var(--cobalt)] transition-transform group-hover:scale-125"
                    style={{ left: `${progressRatio * 100}%` }}
                  />
                </div>
                <div className="font-mono-tech mt-0.5 flex justify-between text-[9.5px] tracking-[0.12em] text-[var(--ash)] tabular-nums">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Transport & Volume */}
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      foundationAudio.clickLock();
                      foundationAudio.skipOst(-10);
                    }}
                    aria-label="Rewind 10 seconds"
                    className="cursor-pointer border border-[var(--line-dark-strong)] p-2 text-[var(--silver)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--stark)]"
                  >
                    <IconSeekBack className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleTogglePlay()}
                    aria-label={playing ? 'Pause soundtrack' : 'Play soundtrack'}
                    className="hud-chamfer-sm flex cursor-pointer items-center gap-1.5 bg-[var(--cobalt)] px-3.5 py-2 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[var(--stark)] uppercase transition-colors hover:bg-[var(--azure)] hover:text-[var(--void)]"
                  >
                    {playing ? (
                      <>
                        <IconPause className="h-3.5 w-3.5" />
                        <span>PAUSE</span>
                      </>
                    ) : (
                      <>
                        <IconPlay className="h-3.5 w-3.5" />
                        <span>PLAY</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      foundationAudio.clickLock();
                      foundationAudio.skipOst(10);
                    }}
                    aria-label="Forward 10 seconds"
                    className="cursor-pointer border border-[var(--line-dark-strong)] p-2 text-[var(--silver)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--stark)]"
                  >
                    <IconSeekFwd className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={muted ? 'Unmute track' : 'Mute track'}
                    className="cursor-pointer text-[var(--silver)] hover:text-[var(--stark)]"
                  >
                    <IconVolume muted={muted || volume <= 0.01} className="h-3.5 w-3.5" />
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={muted ? 0 : volume}
                    onChange={handleVolumeChange}
                    aria-label="Track volume"
                    className="h-1 w-16 cursor-pointer accent-[var(--cobalt)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* DOCKED BOTTOM CINEMA TELEMETRY BAR (zero content overlap on mobile & desktop) */}
      <aside
        aria-label="The Foundation OST Media Player"
        className={`fixed inset-x-0 bottom-0 z-[55] border-t border-[var(--line-dark)] bg-[rgba(4,6,12,0.96)] pb-[env(safe-area-inset-bottom,0px)] sm:bg-[rgba(4,6,12,0.92)] sm:backdrop-blur-md ${
          !calmFx ? 'boot-deck-enter' : ''
        }`}
      >
        {/* Top-Edge Interactive Hairline Scrub Rail */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Seek track position"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          onClick={handleSeekClick}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') foundationAudio.skipOst(5);
            if (e.key === 'ArrowLeft') foundationAudio.skipOst(-5);
          }}
          className="group absolute inset-x-0 -top-[5px] z-20 flex h-[10px] cursor-pointer items-center"
        >
          <div className="relative h-[2px] w-full overflow-hidden bg-white/10 transition-[height] duration-150 group-hover:h-[3px]">
            <div
              className="h-full origin-left bg-gradient-to-r from-[var(--cobalt)] to-[var(--azure)] transition-transform duration-75"
              style={{ transform: `scaleX(${Math.max(0.002, progressRatio)})` }}
            />
          </div>
        </div>

        <div className="f-container flex h-[45px] items-center justify-between gap-2.5 sm:h-[43px] sm:gap-4">
          {/* Left: Cover Thumb + Live EQ + Track Title */}
          <button
            type="button"
            onClick={toggleExpanded}
            aria-expanded={expanded}
            aria-label={expanded ? 'Collapse OST artwork console' : 'Expand OST artwork console'}
            className="group flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-left sm:flex-initial"
          >
            <span className="relative h-7 w-7 shrink-0 overflow-hidden border border-[var(--line-dark-strong)] bg-[#04060C] sm:h-7.5 sm:w-7.5">
              <img
                src={COVER_SRC}
                alt="The Foundation Cover"
                className={`h-full w-full object-cover object-[50%_22%] ${
                  isActiveAnim ? 'media-cover-anim' : ''
                }`}
              />
              {isActiveAnim && (
                <span
                  aria-hidden="true"
                  className="boot-spin-cw pointer-events-none absolute inset-0.5 rounded-full border border-dashed border-[rgba(56,182,255,0.68)]"
                />
              )}
            </span>

            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5">
                <span className="inline-flex h-2.5 items-end gap-[1.5px]" aria-hidden="true">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      ref={(el) => {
                        miniBarRefs.current[i] = el;
                      }}
                      className="w-[2px] bg-[var(--azure)] transition-[height] duration-75"
                      style={{ height: '2px' }}
                    />
                  ))}
                </span>
                <span
                  className={`font-mono-tech text-[8.5px] tracking-[0.14em] uppercase ${
                    playing ? 'text-[var(--azure)]' : 'text-[var(--silver)]'
                  }`}
                >
                  {playing ? 'LIVE' : 'OST'}
                </span>
                <span className="font-mono-tech hidden text-[8.5px] tracking-[0.14em] text-[var(--ash)] uppercase md:inline">
                  // FND-THEME
                </span>
              </span>

              <span className="mt-0.5 flex items-baseline gap-2">
                <span className="font-endfield truncate text-[11px] font-bold tracking-[0.02em] text-[var(--stark)] uppercase transition-colors group-hover:text-[var(--azure)] sm:text-[11.5px]">
                  {TRACK_TITLE}
                </span>
                <span className="font-mono-tech hidden truncate text-[9px] tracking-[0.1em] text-[var(--ash)] uppercase lg:inline">
                  · ENDFIELD INST.
                </span>
              </span>
            </span>
          </button>

          {/* Center (Desktop md+): Inline Scrub Track + Timecode */}
          <div className="hidden max-w-[340px] flex-1 items-center gap-2.5 md:flex">
            <span className="font-mono-tech w-9 text-right text-[9.5px] tracking-[0.1em] text-[var(--silver)] tabular-nums">
              {formatTime(currentTime)}
            </span>
            <div
              role="slider"
              tabIndex={0}
              aria-label="Seek soundtrack"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              onClick={handleSeekClick}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') foundationAudio.skipOst(5);
                if (e.key === 'ArrowLeft') foundationAudio.skipOst(-5);
              }}
              className="group relative flex h-5 flex-1 cursor-pointer items-center"
            >
              <div className="relative h-[2px] w-full overflow-hidden bg-white/15">
                <div
                  className="h-full origin-left bg-gradient-to-r from-[var(--cobalt)] to-[var(--azure)] transition-transform duration-75"
                  style={{ transform: `scaleX(${Math.max(0.005, progressRatio)})` }}
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute h-2 w-2 -translate-x-1/2 border border-[var(--stark)] bg-[var(--cobalt)] transition-transform group-hover:scale-125"
                style={{ left: `${progressRatio * 100}%` }}
              />
            </div>
            <span className="font-mono-tech w-9 text-[9.5px] tracking-[0.1em] text-[var(--ash)] tabular-nums">
              {formatTime(duration)}
            </span>
          </div>

          {/* Right: Transport, Volume (xl+), and Deck Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Mobile Compact Timecode */}
            <span className="font-mono-tech text-[9px] tracking-[0.08em] text-[var(--ash)] tabular-nums md:hidden">
              {formatTime(currentTime)}
            </span>

            {/* Rewind -10s (sm+) */}
            <button
              type="button"
              onClick={() => {
                foundationAudio.clickLock();
                foundationAudio.skipOst(-10);
              }}
              aria-label="Rewind 10 seconds"
              className="hidden h-7 w-7 cursor-pointer items-center justify-center border border-[var(--line-dark)] text-[var(--silver)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--stark)] sm:flex"
            >
              <IconSeekBack className="h-3 w-3" />
            </button>

            {/* Primary Play / Pause */}
            <button
              type="button"
              onClick={() => void handleTogglePlay()}
              aria-label={playing ? 'Pause The Foundation OST' : 'Play The Foundation OST'}
              className={`hud-chamfer-sm flex h-8 cursor-pointer items-center justify-center gap-1.5 px-2.5 font-mono-tech text-[9.5px] font-semibold tracking-[0.12em] uppercase transition-colors sm:h-7 sm:px-3 ${
                playing
                  ? 'bg-[var(--cobalt)] text-[var(--stark)] hover:bg-[var(--azure)] hover:text-[var(--void)]'
                  : 'border border-[var(--line-dark-strong)] bg-[var(--abyss)] text-[var(--stark)] hover:border-[var(--cobalt)] hover:bg-[var(--cobalt)]'
              }`}
            >
              {playing ? (
                <>
                  <IconPause className="h-3 w-3" />
                  <span className="hidden sm:inline">PAUSE</span>
                </>
              ) : (
                <>
                  <IconPlay className="h-3 w-3 translate-x-[0.5px]" />
                  <span className="hidden sm:inline">PLAY</span>
                </>
              )}
            </button>

            {/* Forward +10s (sm+) */}
            <button
              type="button"
              onClick={() => {
                foundationAudio.clickLock();
                foundationAudio.skipOst(10);
              }}
              aria-label="Forward 10 seconds"
              className="hidden h-7 w-7 cursor-pointer items-center justify-center border border-[var(--line-dark)] text-[var(--silver)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--stark)] sm:flex"
            >
              <IconSeekFwd className="h-3 w-3" />
            </button>

            {/* Inline Volume (xl+) */}
            <div className="hidden items-center gap-1.5 border-l border-[var(--line-dark)] pl-2.5 xl:flex">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={muted ? 'Unmute track' : 'Mute track'}
                className="cursor-pointer text-[var(--silver)] hover:text-[var(--stark)]"
              >
                <IconVolume muted={muted || volume <= 0.01} className="h-3.5 w-3.5" />
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={muted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Track volume"
                className="h-1 w-14 cursor-pointer accent-[var(--cobalt)]"
              />
            </div>

            {/* Expand / Collapse Artwork Deck */}
            <button
              type="button"
              onClick={toggleExpanded}
              aria-expanded={expanded}
              aria-label={expanded ? 'Minimize OST player' : 'Expand OST player'}
              className={`flex h-8 cursor-pointer items-center justify-center gap-1 border px-2 font-mono-tech text-[9px] tracking-[0.12em] uppercase transition-colors sm:h-7 ${
                expanded
                  ? 'border-[var(--azure)] bg-[rgba(56,182,255,0.14)] text-[var(--azure)]'
                  : 'border-[var(--line-dark)] text-[var(--silver)] hover:border-[var(--cobalt)] hover:text-[var(--stark)]'
              }`}
            >
              <span className="hidden lg:inline">DECK</span>
              {expanded ? (
                <IconChevronDown className="h-3.5 w-3.5" />
              ) : (
                <IconChevronUp className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
