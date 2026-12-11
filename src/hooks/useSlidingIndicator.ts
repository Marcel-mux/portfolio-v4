import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

export interface SlidingIndicatorRect {
  left: number;
  top: number;
  width: number;
  height: number;
  ready: boolean;
}

/** Measures active item bounds inside a relative grid/flex container for smooth 2D sliding indicators. */
export function useSlidingIndicator<T extends HTMLElement>(
  activeKey: string,
  extraDep?: unknown
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const itemRefs = useRef<Record<string, T | null>>({});
  const prevKeyRef = useRef<string>(activeKey);
  const slideTimerRef = useRef<number | null>(null);
  const [rect, setRect] = useState<SlidingIndicatorRect>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const setItemRef = useCallback((key: string, el: T | null) => {
    itemRefs.current[key] = el;
  }, []);

  const measure = useCallback(() => {
    const activeEl = itemRefs.current[activeKey];
    if (!activeEl || activeEl.offsetWidth <= 0) return;
    setRect({
      left: activeEl.offsetLeft,
      top: activeEl.offsetTop,
      width: activeEl.offsetWidth,
      height: activeEl.offsetHeight,
      ready: true,
    });
  }, [activeKey]);

  useLayoutEffect(() => {
    measure();
  }, [measure, extraDep]);

  useEffect(() => {
    if (prevKeyRef.current === activeKey) return;
    prevKeyRef.current = activeKey;

    const el = indicatorRef.current;
    if (!el) return;

    if (slideTimerRef.current !== null) {
      window.clearTimeout(slideTimerRef.current);
    }
    delete el.dataset.sliding;
    void el.offsetWidth;
    el.dataset.sliding = 'true';
    slideTimerRef.current = window.setTimeout(() => {
      delete el.dataset.sliding;
      slideTimerRef.current = null;
    }, 210);
  }, [activeKey]);

  useEffect(() => {
    return () => {
      if (slideTimerRef.current !== null) {
        window.clearTimeout(slideTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const containerEl = containerRef.current;
    const ro =
      containerEl && typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(measure)
        : null;
    if (containerEl && ro) ro.observe(containerEl);
    window.addEventListener('resize', measure, { passive: true });
    let cancelled = false;
    document.fonts?.ready
      .then(() => {
        if (!cancelled) measure();
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  return { containerRef, indicatorRef, setItemRef, rect };
}

/** Shared GPU-composited glide style for sliding pill indicators. */
export function getSlidingIndicatorStyle(
  rect: SlidingIndicatorRect,
  calmFx: boolean
): CSSProperties {
  return {
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    transform: `translate3d(${rect.left}px, ${rect.top}px, 0)`,
    opacity: rect.ready ? 1 : 0,
    transition: calmFx
      ? 'none'
      : 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1), width 300ms cubic-bezier(0.22, 1, 0.36, 1), height 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease',
  };
}
