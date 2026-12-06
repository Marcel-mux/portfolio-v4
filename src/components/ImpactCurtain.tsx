import React from 'react';
import { WaveformSlashSVG } from './SacredVectors';

interface ImpactCurtainProps {
  nonce: number;
  calmFx: boolean;
}

/**
 * Frames 05 & 11 — 240ms Blinding White Impact Cut with horizontal black waveform tear
 */
export const ImpactCurtain: React.FC<ImpactCurtainProps> = ({ nonce, calmFx }) => {
  if (nonce === 0 || calmFx) return null;

  return (
    <div
      key={nonce}
      aria-hidden="true"
      className="impact-curtain-active pointer-events-none fixed inset-0 z-[85] flex items-center justify-center bg-[var(--stark)]"
    >
      <WaveformSlashSVG className="impact-slash-active h-28 max-w-none" />
    </div>
  );
};
