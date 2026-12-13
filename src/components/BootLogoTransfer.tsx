import React, { useLayoutEffect, useRef } from 'react';
import { MuxBrandLogo } from './SacredVectors';

export interface LogoOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface BootLogoTransferProps {
  originRect: LogoOriginRect;
  onComplete: () => void;
}

const TRANSFER_MS = 650;

/**
 * Chromatic Foundation glitch portal carrying the MT monogram from its fullscreen boot
 * position directly into the navbar's MARCEL-MUX brand slot via hardware-composited WAAPI.
 */
export const BootLogoTransfer: React.FC<BootLogoTransferProps> = ({
  originRect,
  onComplete,
}) => {
  const coreRef = useRef<HTMLDivElement | null>(null);
  const echoCRef = useRef<HTMLDivElement | null>(null);
  const echoMRef = useRef<HTMLDivElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const doneRef = useRef(onComplete);
  doneRef.current = onComplete;

  useLayoutEffect(() => {
    const coreEl = coreRef.current;
    const echoCEl = echoCRef.current;
    const echoMEl = echoMRef.current;
    const reticleEl = reticleRef.current;
    const target = document.getElementById('navbar-brand-logo');
    const to = target?.getBoundingClientRect();

    if (!coreEl || !to || to.width < 4 || to.height < 4) {
      doneRef.current();
      return;
    }

    const fromCx = originRect.left + originRect.width * 0.5;
    const fromCy = originRect.top + originRect.height * 0.5;
    const toCx = to.left + to.width * 0.5;
    const toCy = to.top + to.height * 0.5;
    const dx = toCx - fromCx;
    const dy = toCy - fromCy;
    const halfW = originRect.width * 0.5;
    const halfH = originRect.height * 0.5;
    const endScale = to.height / originRect.height;

    const frameAt = (progress: number, jitterX = 0, jitterY = 0, scaleMult = 1): string => {
      const tx = fromCx + dx * progress + jitterX - halfW;
      const ty = fromCy + dy * progress + jitterY - halfH;
      const sc = (1 + (endScale - 1) * progress) * scaleMult;
      return `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
    };

    const anims: Animation[] = [];
    let finished = false;
    const finishOnce = () => {
      if (finished) return;
      finished = true;
      doneRef.current();
    };

    const coreAnim = coreEl.animate(
      [
        { offset: 0.0, transform: frameAt(0), opacity: 1, filter: 'none' },
        {
          offset: 0.09,
          transform: frameAt(0, -16, 4, 1.06),
          opacity: 1,
          filter: 'brightness(1.32) drop-shadow(-5px 0 0 rgba(0,229,255,0.95)) drop-shadow(5px 0 0 rgba(255,20,87,0.9))',
        },
        {
          offset: 0.17,
          transform: frameAt(0.06, 12, -3, 0.96),
          opacity: 0.92,
          filter: 'drop-shadow(-4px 0 0 rgba(0,229,255,0.9)) drop-shadow(4px 0 0 rgba(27,66,255,0.95))',
        },
        {
          offset: 0.42,
          transform: frameAt(0.44, -12, 4, 1.05),
          opacity: 0.96,
          filter: 'brightness(1.24) drop-shadow(-4px 0 0 rgba(0,229,255,0.88)) drop-shadow(4px 0 0 rgba(255,20,87,0.85))',
        },
        {
          offset: 0.68,
          transform: frameAt(0.84, 7, -2, 1.08),
          opacity: 1,
          filter: 'drop-shadow(-3px 0 0 rgba(0,229,255,0.85)) drop-shadow(3px 0 0 rgba(27,66,255,0.9))',
        },
        {
          offset: 0.85,
          transform: frameAt(0.99, -3, 1, 1.15),
          opacity: 1,
          filter: 'brightness(1.2) drop-shadow(2px 0 0 rgba(27,66,255,0.9))',
        },
        {
          offset: 0.93,
          transform: frameAt(1.0, 2, 0, 0.96),
          opacity: 1,
          filter: 'brightness(1.1)',
        },
        { offset: 1.0, transform: frameAt(1.0), opacity: 1, filter: 'none' },
      ],
      { duration: TRANSFER_MS, easing: 'linear', fill: 'forwards' }
    );
    anims.push(coreAnim);
    coreAnim.onfinish = finishOnce;

    if (echoCEl) {
      anims.push(
        echoCEl.animate(
          [
            { offset: 0.0, transform: frameAt(0), opacity: 0 },
            { offset: 0.1, transform: frameAt(0, -28, 8, 1.1), opacity: 0.78 },
            { offset: 0.28, transform: frameAt(0.16, -22, 6, 1.06), opacity: 0.66 },
            { offset: 0.54, transform: frameAt(0.5, -16, 4, 1.06), opacity: 0.54 },
            { offset: 0.76, transform: frameAt(0.8, -10, 2, 1.12), opacity: 0.4 },
            { offset: 0.92, transform: frameAt(0.98, -4, 0, 1.16), opacity: 0.24 },
            { offset: 1.0, transform: frameAt(1.0), opacity: 0 },
          ],
          { duration: TRANSFER_MS, easing: 'linear', fill: 'forwards' }
        )
      );
    }

    if (echoMEl) {
      anims.push(
        echoMEl.animate(
          [
            { offset: 0.0, transform: frameAt(0), opacity: 0 },
            { offset: 0.12, transform: frameAt(0, 26, -7, 1.08), opacity: 0.72 },
            { offset: 0.32, transform: frameAt(0.2, 20, -5, 1.04), opacity: 0.6 },
            { offset: 0.58, transform: frameAt(0.54, 15, -3, 1.05), opacity: 0.48 },
            { offset: 0.8, transform: frameAt(0.84, 9, -2, 1.1), opacity: 0.34 },
            { offset: 0.94, transform: frameAt(0.99, 4, 0, 1.12), opacity: 0.22 },
            { offset: 1.0, transform: frameAt(1.0), opacity: 0 },
          ],
          { duration: TRANSFER_MS, easing: 'linear', fill: 'forwards' }
        )
      );
    }

    if (reticleEl) {
      const rx = (toCx - 22).toFixed(2);
      const ry = (toCy - 17).toFixed(2);
      anims.push(
        reticleEl.animate(
          [
            { offset: 0.0, transform: `translate3d(${rx}px, ${ry}px, 0) scale(1.85)`, opacity: 0 },
            { offset: 0.62, transform: `translate3d(${rx}px, ${ry}px, 0) scale(1.85)`, opacity: 0 },
            { offset: 0.76, transform: `translate3d(${rx}px, ${ry}px, 0) scale(0.92)`, opacity: 0.95 },
            { offset: 0.88, transform: `translate3d(${rx}px, ${ry}px, 0) scale(1.06)`, opacity: 0.75 },
            { offset: 1.0, transform: `translate3d(${rx}px, ${ry}px, 0) scale(1)`, opacity: 0 },
          ],
          { duration: TRANSFER_MS, easing: 'linear', fill: 'forwards' }
        )
      );
    }

    // Generous safety fallback only if WAAPI stays suspended; primary completion is coreAnim.onfinish
    const safetyId = window.setTimeout(finishOnce, TRANSFER_MS + 900);

    return () => {
      window.clearTimeout(safetyId);
      anims.forEach((a) => a.cancel());
    };
  }, [originRect]);

  const baseSize = Math.max(24, Math.round(originRect.height));
  const boxStyle: React.CSSProperties = {
    left: 0,
    top: 0,
    width: `${originRect.width}px`,
    height: `${originRect.height}px`,
    transform: `translate3d(${originRect.left.toFixed(2)}px, ${originRect.top.toFixed(2)}px, 0)`,
    transformOrigin: 'center center',
  };

  return (
    <div
      aria-hidden="true"
      data-logo-transfer="active"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      <div
        ref={echoCRef}
        className="boot-logo-warp-echo-c absolute flex items-center justify-center opacity-0 will-change-transform"
        style={boxStyle}
      >
        <div style={{ filter: 'brightness(1.25) drop-shadow(0 0 18px rgba(0, 229, 255, 0.85))' }}>
          <MuxBrandLogo size={baseSize} />
        </div>
      </div>

      <div
        ref={echoMRef}
        className="boot-logo-warp-echo-m absolute flex items-center justify-center opacity-0 will-change-transform"
        style={boxStyle}
      >
        <div style={{ filter: 'brightness(1.15) drop-shadow(0 0 18px rgba(27, 66, 255, 0.9))' }}>
          <MuxBrandLogo size={baseSize} />
        </div>
      </div>

      <div
        ref={coreRef}
        className="boot-logo-warp-core absolute flex items-center justify-center will-change-transform"
        style={boxStyle}
      >
        <MuxBrandLogo size={baseSize} />
      </div>

      <div
        ref={reticleRef}
        className="boot-logo-dock-reticle absolute top-0 left-0 h-[34px] w-[44px] border border-[#38B6FF] opacity-0 will-change-transform"
        style={{
          transformOrigin: 'center center',
          boxShadow: '0 0 18px rgba(27, 66, 255, 0.72), inset 0 0 8px rgba(0, 229, 255, 0.35)',
        }}
      >
        <span className="absolute top-1/2 -left-4 h-px w-10 -translate-y-1/2 bg-[#00E5FF]" />
        <span className="absolute -right-4 top-1/2 h-px w-8 -translate-y-1/2 bg-[#FF1457]" />
      </div>
    </div>
  );
};
