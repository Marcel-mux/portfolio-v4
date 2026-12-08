import React, { useCallback, useEffect, useRef, useState } from 'react';

const CIPHER_POOL = '0189#%ΔΩΨΞΛΣ/+';

interface CipherTextProps {
  text: string;
  className?: string;
  calmFx?: boolean;
  onStep?: () => void;
  triggerOnHover?: boolean;
  ready?: boolean;
  replayKey?: number;
  delayMs?: number;
  durationMs?: number;
  rootMargin?: string;
  replayOnReenter?: boolean;
}

export const CipherText: React.FC<CipherTextProps> = ({
  text,
  className = '',
  calmFx = false,
  onStep,
  triggerOnHover = false,
  ready = true,
  replayKey = 0,
  delayMs = 0,
  durationMs,
  rootMargin = '0px',
  replayOnReenter = false,
}) => {
  const [display, setDisplay] = useState(text);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const hasPlayedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const delayRef = useRef<number | null>(null);
  const onStepRef = useRef(onStep);

  useEffect(() => {
    onStepRef.current = onStep;
  }, [onStep]);

  const stopAnim = useCallback(() => {
    if (delayRef.current !== null) {
      window.clearTimeout(delayRef.current);
      delayRef.current = null;
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const runDecode = useCallback(() => {
    stopAnim();
    if (calmFx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }

    const begin = () => {
      const start = performance.now();
      const duration = durationMs ?? Math.min(1380, Math.max(775, Math.round(text.length * 66)));
      let lastSoundStep = -1;
      let lastSwap = 0;

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        if (progress < 1 && now - lastSwap < 45) {
          rafRef.current = requestAnimationFrame(tick);
          return;
        }
        lastSwap = now;

        const lockedCount = Math.floor(progress * text.length);

        if (onStepRef.current && lockedCount > lastSoundStep && lockedCount % 3 === 0) {
          lastSoundStep = lockedCount;
          onStepRef.current();
        }

        let out = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === ' ' || i < lockedCount) {
            out += ch;
          } else {
            out += CIPHER_POOL[Math.floor(Math.random() * CIPHER_POOL.length)];
          }
        }
        setDisplay(out);

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setDisplay(text);
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    if (delayMs > 0) {
      delayRef.current = window.setTimeout(begin, delayMs);
    } else {
      begin();
    }
  }, [text, calmFx, delayMs, durationMs, stopAnim]);

  useEffect(() => {
    setDisplay(text);
    const node = elRef.current;
    if (!node || calmFx || !ready) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!hasPlayedRef.current) {
            hasPlayedRef.current = true;
            runDecode();
            if (!replayOnReenter) io.disconnect();
          }
        } else if (
          replayOnReenter &&
          hasPlayedRef.current &&
          (entry.boundingClientRect.top >= window.innerHeight ||
            entry.boundingClientRect.bottom <= 0)
        ) {
          hasPlayedRef.current = false;
        }
      },
      { threshold: 0.15, rootMargin }
    );
    io.observe(node);

    return () => {
      io.disconnect();
      stopAnim();
    };
  }, [text, calmFx, ready, rootMargin, replayOnReenter, runDecode, stopAnim]);

  useEffect(() => {
    if (replayKey > 0 && ready && !calmFx) {
      hasPlayedRef.current = true;
      runDecode();
    }
  }, [replayKey, ready, calmFx, runDecode]);

  return (
    <span
      ref={elRef}
      className={`inline-block max-w-full ${className}`}
      onMouseEnter={triggerOnHover ? runDecode : undefined}
    >
      {display}
    </span>
  );
};
