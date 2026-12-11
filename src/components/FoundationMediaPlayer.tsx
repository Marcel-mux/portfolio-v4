import React, { useEffect, useRef, useState } from 'react';
import { foundationAudio } from '../audio/FoundationAudio';
import type { ThemeVariant } from './CinemaFrame';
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
  theme?: ThemeVariant;
  soundEnabled: boolean;
  onEnableSound: () => void;
}

const OST_TRACKS: Record<
  ThemeVariant,
  {
    cover: string;
    coverAlt: string;
    coverPos: string;
    deckLabel: string;
    trackTag: string;
    title: string;
    subtitle: string;
    caption: string;
  }
> = {
  foundation: {
    cover: '/assets/media/foundation-cover.webp',
    coverAlt: 'The Foundation: Restored Justice artwork',
    coverPos: 'object-center',
    deckLabel: 'AUDIO DECK // THE FOUNDATION OST',
    trackTag: 'TRACK 01',
    title: 'The Foundation Theme',
    subtitle: 'Arknights: Endfield OST · Inst.',
    caption: 'Continuous ambient synth and D-Phrygian soundtrack that keeps playing as you scroll.',
  },
  cybernetic: {
    cover: '/assets/media/enfield-2-cover.webp',
    coverAlt: 'Enfield 2.0: Ensemble SIGNAL PRELINK artwork',
    coverPos: 'object-[50%_24%]',
    deckLabel: 'AUDIO DECK // ENFIELD 2.0 OST',
    trackTag: 'TRACK 02',
    title: 'Ensemble SIGNAL PRELINK',
    subtitle: 'Arknights: Endfield · Operator Footage',
    caption: 'Enfield 2.0 theme soundtrack that keeps playing continuously as you browse.',
  },
};

const formatTime = (sec: number): string => {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const FoundationMediaPlayer: React.FC<FoundationMediaPlayerProps> = ({
  calmFx,
  theme = 'foundation',
  soundEnabled,
  onEnableSound,
}) => {
  const track = OST_TRACKS[theme];
  const isCyber = theme === 'cybernetic';
  const [playing, setPlaying] = useState(() => foundationAudio.getOstState().playing);
  const [currentTime, setCurrentTime] = useState(() => foundationAudio.getOstState().currentTime);
  const [duration, setDuration] = useState(() => foundationAudio.getOstState().duration);
  const [volume, setVolume] = useState(() => foundationAudio.getOstState().volume);
  const [muted, setMuted] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [coverFlashNonce, setCoverFlashNonce] = useState(0);
  const [inView, setInView] = useState(true);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const prevVolumeRef = useRef(0.72);
  const prevThemeRef = useRef(theme);
  const miniBarRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const spectrumBarRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (prevThemeRef.current !== theme) {
      prevThemeRef.current = theme;
      if (!calmFx) setCoverFlashNonce((n) => n + 1);
    }
  }, [theme, calmFx]);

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

      if (!playing || !soundEnabled) {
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
  }, [playing, calmFx, soundEnabled, inView]);

  const handleTogglePlay = async () => {
    setAudioError(null);
    if (playing && soundEnabled) {
      foundationAudio.clickLock();
      foundationAudio.pauseOst(true);
      return;
    }
    if (!soundEnabled) {
      onEnableSound();
    }
    const ok = await foundationAudio.playOst(true);
    if (ok) {
      foundationAudio.clickLock();
    } else {
      setAudioError('Playback was blocked by browser audio policy or media failed to load. Click Play OST again.');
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
      if (!soundEnabled) onEnableSound();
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
    if (v > 0.01 && !soundEnabled) onEnableSound();
    if (v > 0.05) prevVolumeRef.current = v;
    foundationAudio.setOstVolume(v);
  };

  const progressRatio = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;
  const isPlaying = playing && soundEnabled;
  const isActiveAnim = isPlaying && !calmFx;

  return (
    <div
      ref={cardRef}
      aria-label={`${isCyber ? 'Enfield 2.0' : 'The Foundation'} OST Media Player`}
      className="relative border border-[var(--line-dark)] bg-[var(--surf-abyss-90)] p-4 shadow-[inset_0_1px_0_var(--line-dark)] sm:p-5"
    >
      <TacticalBrackets color="var(--azure)" size={9} />

      {/* Card Header Strip (matches MeshSchematic telemetry header) */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-dark)] pb-2.5">
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--azure)] uppercase">
          {track.deckLabel}
        </span>
        <div className="font-mono-tech flex items-center gap-3 text-[10px] tracking-[0.14em] uppercase">
          <span className="border border-[var(--line-dark)] bg-[var(--surf-void-72)] px-1.5 py-0.5 text-[9px] text-[var(--silver)]">
            ∞ LOOP
          </span>
          <span className={`flex items-center gap-1.5 ${isPlaying ? 'text-[var(--phosphor)]' : 'text-[var(--ash)]'}`}>
            <span
              className={`inline-block h-1.5 w-1.5 rounded-full ${
                isPlaying ? 'bg-[var(--phosphor)]' : 'bg-[var(--ash)]'
              }`}
            />
            {isPlaying ? 'PLAYING' : soundEnabled ? 'PAUSED' : 'AUDIO OFF'}
          </span>
        </div>
      </div>

      {/* Main 2-Column Audio Stage & Tactical Controls */}
      <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-7">
        {/* Left: Animated Widescreen Cover Stage (Restored Justice) */}
        <button
          type="button"
          onClick={handleCoverTrigger}
          aria-label={`${isPlaying ? 'Pause' : 'Play'} ${track.title}`}
          className="group relative block aspect-[16/8.2] w-full cursor-pointer overflow-hidden border border-[var(--line-dark-strong)] bg-[#0B0C10] text-left sm:aspect-[16/7.4]"
        >
          <img
            src={track.cover}
            alt={track.coverAlt}
            width={isCyber ? 2000 : 1280}
            height={isCyber ? 900 : 536}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover ${track.coverPos} transition-transform duration-500 ${
              isActiveAnim ? 'media-cover-anim' : 'group-hover:scale-[1.03]'
            }`}
          />

          {/* Pulsing Corona Glow */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${
              isCyber
                ? 'bg-[radial-gradient(circle_at_50%_42%,rgba(162,189,255,0.22)_0%,transparent_64%)]'
                : 'bg-[radial-gradient(circle_at_50%_42%,rgba(27,66,255,0.28)_0%,transparent_64%)]'
            } ${isActiveAnim ? 'media-portal-anim' : 'opacity-45'}`}
          />

          {/* Diagonal Iridescent Light Sweep */}
          {isActiveAnim && (
            <div
              aria-hidden="true"
              className="media-sweep-anim pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[rgba(162,189,255,0.28)] to-transparent"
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
            className={`pointer-events-none absolute inset-0 ${
              isCyber
                ? 'bg-gradient-to-t from-[#0B0C10]/75 via-transparent to-transparent'
                : 'bg-gradient-to-t from-[#04060C] via-transparent to-[rgba(4,6,12,0.3)]'
            }`}
          />
          <YReticles color={isCyber ? 'rgba(11,12,16,0.58)' : 'rgba(255,255,255,0.82)'} />

          {/* Top-left Play Hint */}
          <span className="font-mono-tech pointer-events-none absolute top-2.5 left-7 z-20 border border-white/20 bg-[rgba(4,6,12,0.78)] px-2 py-0.5 text-[8.5px] tracking-[0.14em] text-[#F2F4F8] uppercase">
            {isPlaying ? 'PLAYING · CLICK TO PAUSE' : soundEnabled ? 'PAUSED · CLICK TO PLAY' : 'SOUND OFF · CLICK TO PLAY'}
          </span>

          {/* Live 16-Band Audio Spectrum Overlay */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-7 bottom-2.5 left-7 z-10 flex h-8 items-end gap-[3px]"
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <span
                key={i}
                ref={(el) => {
                  spectrumBarRefs.current[i] = el;
                }}
                className="flex-1 bg-gradient-to-t from-[var(--cobalt)] to-[var(--ambient-ice)] opacity-85 transition-[height] duration-75"
                style={{ height: '3px' }}
              />
            ))}
          </span>
        </button>

        {/* Right: Track Metadata, Scrubber, Transport & Volume */}
        <div className="flex flex-col justify-between gap-4 border border-[var(--line-dark)] bg-[var(--surf-void-55)] p-4 sm:p-5">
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
                <span>{track.subtitle}</span>
              </span>
              <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[var(--ash)] uppercase">
                {track.trackTag}
              </span>
            </div>

            <h3 className="font-endfield mt-2 text-lg font-bold tracking-[0.02em] text-[var(--stark)] uppercase sm:text-xl">
              {track.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--silver)]">
              {track.caption}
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
              aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
              onClick={handleSeekClick}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  foundationAudio.skipOst(5);
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  foundationAudio.skipOst(-5);
                } else if (e.key === 'Home') {
                  e.preventDefault();
                  foundationAudio.seekOst(0);
                } else if (e.key === 'End' && duration > 0) {
                  e.preventDefault();
                  foundationAudio.seekOst(duration);
                }
              }}
              className="group relative flex min-h-[44px] cursor-pointer items-center"
            >
              <div className="relative h-[3px] w-full overflow-hidden bg-[var(--line-dark)]">
                <div
                  className="h-full origin-left bg-gradient-to-r from-[var(--cobalt)] to-[var(--cobalt-flare)] transition-transform duration-75"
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
                className="btn-tactile inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[var(--line-dark-strong)] p-2 text-[var(--silver)] hover:border-[var(--cobalt)] hover:text-[var(--stark)]"
              >
                <IconSeekBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => void handleTogglePlay()}
                aria-label={isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
                className="btn-tactile hud-chamfer-sm flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-transparent bg-[var(--cobalt)] px-4 py-2 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[var(--on-accent)] uppercase hover:bg-[var(--cobalt-flare)] hover:text-[var(--on-accent)]"
              >
                {isPlaying ? (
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
                className="btn-tactile inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[var(--line-dark-strong)] p-2 text-[var(--silver)] hover:border-[var(--cobalt)] hover:text-[var(--stark)]"
              >
                <IconSeekFwd className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex min-h-[44px] items-center gap-2">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={!soundEnabled || muted || volume <= 0.01 ? 'Unmute track' : 'Mute track'}
                className="btn-tactile inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-transparent p-1 text-[var(--silver)] hover:text-[var(--stark)]"
              >
                <IconVolume muted={!soundEnabled || muted || volume <= 0.01} className="h-3.5 w-3.5" />
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={muted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Track volume"
                className="h-11 w-20 cursor-pointer accent-[var(--cobalt)] sm:w-24"
              />
            </div>
          </div>
          {audioError && (
            <p role="alert" className="font-mono-tech text-[10px] text-[var(--inv-error)]">
              {audioError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
