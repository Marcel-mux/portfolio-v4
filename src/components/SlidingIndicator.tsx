import type { RefObject } from 'react';
import { getSlidingIndicatorStyle, type SlidingIndicatorRect } from '../hooks/useSlidingIndicator';

export interface SlidingIndicatorProps {
  indicatorRef: RefObject<HTMLSpanElement | null>;
  rect: SlidingIndicatorRect;
  calmFx: boolean;
  variant?: 'default' | 'inv';
  opacityOverride?: number;
}

/** Two-layer sliding box indicator: outer span glides via translate3d while inner box runs Foundation glitch-invert. */
export function SlidingIndicator({
  indicatorRef,
  rect,
  calmFx,
  variant = 'default',
  opacityOverride,
}: SlidingIndicatorProps) {
  const style = getSlidingIndicatorStyle(rect, calmFx);
  if (opacityOverride !== undefined) {
    style.opacity = opacityOverride;
  }

  return (
    <span
      ref={indicatorRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-0 will-change-[transform,width]"
      style={style}
    >
      <span
        className={`sliding-indicator-box hud-chamfer-sm block h-full w-full ${
          variant === 'inv' ? 'nav-tab-indicator-inv' : 'nav-tab-indicator'
        }`}
      />
    </span>
  );
}
