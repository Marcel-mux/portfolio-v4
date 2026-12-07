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
}

export const CipherText: React.FC<CipherTextProps> = ({
  text,
  className = '',
  calmFx = false,
  onStep,
  triggerOnHover = false,
  ready = true,
  replayKey = 0,
}) => {
  const [display, setDisplay] = useState(text);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const hasPlayedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const onStepRef = useRef(onStep);

  useEffect(() => {
    onStepRef.current = onStep;
  }, [onStep]);

  const runDecode = useCallback(() => {
    if (calmFx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const start = performance.now();
    const duration = Math.min(1104, Math.max(576, text.length * 53));
    let lastSoundStep = -1;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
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
  }, [text, calmFx]);

  useEffect(() => {
    setDisplay(text);
    const node = elRef.current;
    if (!node || calmFx || !ready) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          runDecode();
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(node);

    return () => {
      io.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [text, calmFx, ready, runDecode]);

  useEffect(() => {
    if (replayKey > 0 && ready && !calmFx) {
      hasPlayedRef.current = true;
      runDecode();
    }
  }, [replayKey, ready, calmFx, runDecode]);

  return (
    <span
      ref={elRef}
      className={className}
      onMouseEnter={triggerOnHover ? runDecode : undefined}
    >
      {display}
    </span>
  );
};
