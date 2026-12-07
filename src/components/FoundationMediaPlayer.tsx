import React, { useEffect, useRef, useState } from 'react';
import { foundationAudio } from '../audio/FoundationAudio';
import { CipherText } from './CipherText';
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
  onEnsureMaximal,
}) => {
  const [playing, setPlaying] = useState(() => foundationAudio.getOstState().playing);
  const [currentTime, setCurrentTime] = useState(() => foundationAudio.getOstState().currentTime);
  const [duration, setDuration] = useState(() => foundationAudio.getOstState().duration);
  const [volume, setVolume] = useState(() => foundationAudio.getOstState().volume);
  const [muted, setMuted] = useState(false);
  const [coverFlashNonce, setCoverFlashNonce] = useState(0);
  const [inView, setInView] = useState(true);

  const cardRef = useRef<HTMLDivElement | null>(null);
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

  // Pause spectrum animation when card is scrolled offscreen
  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { rootMargin: '120px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Audio-reactive DOM spectrum animation loop (zero React re-renders per frame)
  useEffect(() => {
    if (!inView) return;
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
          if (el) el.style.height = '3px';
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
        const h = Math.round(Math.min(1, energy + organic) * 14);
        el.style.height = `${Math.max(3, h)}px`;
      }

      for (let i = 0; i < 16; i++) {
        const el = spectrumBarRefs.current[i];
        if (!el) continue;
        const energy = bins[i] ?? 0.18;
        const organic = calmFx ? 0 : Math.abs(Math.sin(t * 1.15 + i * 0.6)) * 0.12;
        const h = Math.round(Math.min(1, energy + organic) * 30);
        el.style.height = `${Math.max(3, h)}px`;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, calmFx, experienceMode, inView]);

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

  const progressRatio = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;
  const isActiveAnim = playing && !calmFx;

  return (
    <div
      ref={cardRef}
      aria-label="The Foundation OST Media Player"
      className="hud-grid-dark relative border border-[var(--line-dark)] bg-[rgba(8,12,23,0.86)] p-4 sm:p-5"
    >
      <TacticalBrackets color="var(--azure)" size={9} />

      {/* Card Header Strip (matches MeshSchematic telemetry header) */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-dark)] pb-2.5">
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--azure)] uppercase">
          <CipherText text="AUDIO DECK // THE FOUNDATION OST" calmFx={calmFx} />
        </span>
        <div className="font-mono-tech flex items-center gap-3 text-[10px] tracking-[0.14em] uppercase">
          <span className="border border-[var(--line-dark)] bg-[rgba(4,6,12,0.72)] px-1.5 py-0.5 text-[9px] text-[var(--silver)]">
            ∞ LOOP
          </span>
          <span className={`flex items-center gap-1.5 ${playing ? 'text-[var(--phosphor)]' : 'text-[var(--ash)]'}`}>
            <span
              className={`inline-block h-1.5 w-1.5 rounded-full ${
                playing
                  ? 'mesh-blink bg-[var(--phosphor)] shadow-[0_0_6px_var(--phosphor)]'
                  : 'bg-[var(--ash)]'
              }`}
            />
            {playing ? 'LIVE STREAM' : 'STANDBY'}
          </span>
        </div>
      </div>

      {/* Main 2-Column Audio Stage & Tactical Controls */}
      <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-7">
        {/* Left: Animated Widescreen Cover Stage (Restored Justice) */}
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
          className="group relative aspect-[16/8.2] w-full cursor-pointer overflow-hidden border border-[var(--line-dark-strong)] bg-[#04060C] sm:aspect-[16/7.4]"
        >
          <img
            src={COVER_SRC}
            alt="The Foundation — Restored Justice artwork"
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover object-center transition-transform duration-500 ${
              isActiveAnim ? 'media-cover-anim' : 'group-hover:scale-[1.03]'
            }`}
          />

          {/* Orbital Eclipse Ring Overlay */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            fill="none"
            className={`pointer-events-none absolute top-[-18%] left-1/2 h-[68%] w-auto -translate-x-1/2 ${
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

          {/* Pulsing Abyssal Cobalt Corona Glow */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(27,66,255,0.28)_0%,transparent_64%)] ${
              isActiveAnim ? 'media-portal-anim' : 'opacity-45'
            }`}
          />

          {/* Diagonal Iridescent Light Sweep */}
          {isActiveAnim && (
            <div
              aria-hidden="true"
              className="media-sweep-anim pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[rgba(56,182,255,0.28)] to-transparent"
            />
          )}

          {/* Interactive Klein Knockout Flash */}
          {!calmFx && coverFlashNonce > 0 && (
            <span
              key={`cov-${coverFlashNonce}`}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[var(--cobalt)] mix-blend-hard-light"
              style={{ animation: 'klein-knockout-flash 260ms var(--ease-cut) forwards' }}
            />
          )}

          {/* Bottom Scrim & Reticles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04060C] via-transparent to-[rgba(4,6,12,0.3)]"
          />
          <YReticles color="rgba(255,255,255,0.82)" />

          {/* Top-left Play Hint */}
          <span className="font-mono-tech pointer-events-none absolute top-2.5 left-7 z-20 border border-[var(--line-dark)] bg-[rgba(4,6,12,0.78)] px-2 py-0.5 text-[8.5px] tracking-[0.14em] text-[var(--alabaster)] uppercase">
            {playing ? 'ACTIVE // CLICK TO PAUSE' : 'READY // CLICK ARTWORK'}
          </span>

          {/* Live 16-Band Audio Spectrum Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-7 bottom-2.5 left-7 z-10 flex h-8 items-end gap-[3px]"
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

        {/* Right: Track Metadata, Scrubber, Transport & Volume */}
        <div className="flex flex-col justify-between gap-4 border border-[var(--line-dark)] bg-[rgba(4,6,12,0.58)] p-4 sm:p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech flex items-center gap-2 text-[9.5px] tracking-[0.15em] text-[var(--azure)] uppercase">
                <span className="inline-flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      ref={(el) => {
                        miniBarRefs.current[i] = el;
                      }}
                      className="w-[2px] bg-[var(--azure)] transition-[height] duration-75"
                      style={{ height: '3px' }}
                    />
                  ))}
                </span>
                <span>{TRACK_SUB}</span>
              </span>
              <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[var(--ash)] uppercase">
                CH::FND-01
              </span>
            </div>

            <h3 className="font-endfield mt-2 text-lg font-bold tracking-[0.02em] text-[var(--stark)] uppercase sm:text-xl">
              {TRACK_TITLE}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--silver)]">
              Ambient cathedral synth &amp; D-Phrygian motif — continues streaming smoothly across all acts while you browse.
            </p>
          </div>

          {/* Interactive Scrubber */}
          <div>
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
              className="group relative flex h-5 cursor-pointer items-center"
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
            <div className="font-mono-tech mt-0.5 flex justify-between text-[10px] tracking-[0.12em] text-[var(--ash)] tabular-nums">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Transport & Volume */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-dark)] pt-3.5">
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
                className="hud-chamfer-sm flex cursor-pointer items-center gap-1.5 bg-[var(--cobalt)] px-4 py-2 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[var(--stark)] uppercase transition-colors hover:bg-[var(--azure)] hover:text-[var(--void)]"
              >
                {playing ? (
                  <>
                    <IconPause className="h-3.5 w-3.5" />
                    <span>PAUSE</span>
                  </>
                ) : (
                  <>
                    <IconPlay className="h-3.5 w-3.5" />
                    <span>PLAY OST</span>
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
                className="cursor-pointer p-1 text-[var(--silver)] hover:text-[var(--stark)]"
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
                className="h-1 w-20 cursor-pointer accent-[var(--cobalt)] sm:w-24"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
