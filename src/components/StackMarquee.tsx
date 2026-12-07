import React, { useState } from 'react';
import {
  TECH_STACK_ROW_A,
  TECH_STACK_ROW_B,
  type StackItem,
} from '../data/portfolio';
import { CipherText } from './CipherText';
import { foundationAudio } from '../audio/FoundationAudio';

interface StackMarqueeProps {
  calmFx: boolean;
}

const DOMAIN_DOT_CLASS: Record<StackItem['domain'], string> = {
  CORE: 'bg-[var(--stark)]',
  WEB: 'bg-[var(--azure)] shadow-[0_0_6px_var(--azure)]',
  AI: 'bg-[var(--phosphor)] shadow-[0_0_6px_var(--phosphor)]',
  OPS: 'bg-[var(--cobalt)] shadow-[0_0_8px_var(--cobalt)]',
};

const DOMAIN_TAG_CLASS: Record<StackItem['domain'], string> = {
  CORE: 'text-[var(--silver)]',
  WEB: 'text-[var(--azure)]',
  AI: 'text-[var(--phosphor)]',
  OPS: 'text-[var(--cobalt-flare)]',
};

const ALL_ITEMS = [...TECH_STACK_ROW_A, ...TECH_STACK_ROW_B];

/**
 * Infinite Dual-Track Core & Tech Stack Telemetry Marquee (Foundation Style)
 * - Counter-scrolling GPU-accelerated tracks with edge fade masks & pause-on-hover
 * - Klein-Blue knockout hover flash, RGB split hover & interactive module lock readout
 * - Falls back to a static wrapped grid in MINIMAL (calmFx) or reduced-motion mode
 */
export const StackMarquee: React.FC<StackMarqueeProps> = ({ calmFx }) => {
  const [selected, setSelected] = useState<StackItem>(TECH_STACK_ROW_A[0]);
  const [selectNonce, setSelectNonce] = useState(0);

  const handleSelect = (item: StackItem) => {
    setSelected(item);
    setSelectNonce((n) => n + 1);
    foundationAudio.clickLock();
  };

  const renderChip = (item: StackItem, keyPrefix: string, ariaHidden = false) => {
    const active = selected.id === item.id;
    return (
      <button
        key={`${keyPrefix}-${item.id}`}
        type="button"
        tabIndex={ariaHidden ? -1 : undefined}
        aria-hidden={ariaHidden || undefined}
        onClick={() => handleSelect(item)}
        onMouseEnter={() => foundationAudio.hoverTick()}
        className={`stack-chip invert-interactive group/chip relative flex shrink-0 cursor-pointer items-center gap-3 overflow-hidden border px-3.5 py-2 text-left transition-colors duration-200 ${
          active
            ? 'border-[var(--cobalt)] bg-[rgba(27,66,255,0.18)] text-[var(--stark)]'
            : 'border-[var(--line-dark)] bg-[rgba(4,6,12,0.88)] text-[var(--alabaster)] hover:border-[var(--cobalt)] hover:bg-[rgba(27,66,255,0.12)]'
        }`}
      >
        {/* Klein-Blue knockout flash layer on hover/focus */}
        <span aria-hidden="true" className="klein-flash-layer stack-chip-flash" />

        <span
          aria-hidden="true"
          className={`relative z-10 inline-block h-1.5 w-1.5 shrink-0 rotate-45 transition-transform duration-200 group-hover/chip:scale-125 ${
            DOMAIN_DOT_CLASS[item.domain]
          }`}
        />

        <span
          className={`font-mono-tech relative z-10 text-[9px] tracking-[0.16em] uppercase ${
            DOMAIN_TAG_CLASS[item.domain]
          }`}
        >
          {item.domain}
        </span>

        <span className="font-mono-tech rgb-hover relative z-10 text-xs font-medium tracking-[0.08em] text-[var(--stark)] uppercase whitespace-nowrap">
          {item.name}
        </span>
      </button>
    );
  };

  return (
    <div className="border border-[var(--line-dark)] bg-[rgba(8,12,23,0.84)] p-4 sm:p-5">
      {/* Header Bar */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-dark)] pb-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--azure)] uppercase">
            ARSENAL // CORE &amp; TECH STACK
          </span>
          <span className="font-mono-tech border border-[var(--line-dark)] bg-[rgba(4,6,12,0.8)] px-2 py-0.5 text-[9px] tracking-[0.14em] text-[var(--silver)] uppercase">
            {ALL_ITEMS.length} MODULES
          </span>
        </div>

        <div className="font-mono-tech flex items-center gap-3 text-[10px] tracking-[0.14em] uppercase">
          <span className="hidden text-[var(--ash)] sm:inline">
            {calmFx ? 'STATIC MATRIX' : 'HOVER: PAUSE · TAP: INSPECT'}
          </span>
          <span className="flex items-center gap-1.5 text-[var(--phosphor)]">
            <span className="mesh-blink inline-block h-1.5 w-1.5 rounded-full bg-[var(--phosphor)] shadow-[0_0_6px_var(--phosphor)]" />
            BUS LIVE
          </span>
        </div>
      </div>

      {/* Marquee Tracks (or static wrap in calmFx) */}
      {calmFx ? (
        <div className="flex flex-wrap gap-2">
          {ALL_ITEMS.map((item) => renderChip(item, 'calm'))}
        </div>
      ) : (
        <div className="marquee-shell relative space-y-2.5 overflow-hidden py-1">
          {/* Edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-[rgba(8,12,23,0.98)] to-transparent sm:w-14"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-[rgba(8,12,23,0.98)] to-transparent sm:w-14"
          />

          {/* Track A -> Left */}
          <div className="marquee-row overflow-hidden">
            <div className="marquee-track marquee-track-fwd flex w-max gap-2.5 pr-2.5">
              {TECH_STACK_ROW_A.map((item) => renderChip(item, 'a1'))}
              {TECH_STACK_ROW_A.map((item) => renderChip(item, 'a2', true))}
            </div>
          </div>

          {/* Track B -> Right */}
          <div className="marquee-row overflow-hidden">
            <div className="marquee-track marquee-track-rev flex w-max gap-2.5 pr-2.5">
              {TECH_STACK_ROW_B.map((item) => renderChip(item, 'b1'))}
              {TECH_STACK_ROW_B.map((item) => renderChip(item, 'b2', true))}
            </div>
          </div>
        </div>
      )}

      {/* Selected Module Telemetry Footer */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line-dark)] pt-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="font-mono-tech shrink-0 border border-[var(--cobalt)] bg-[var(--cobalt-soft)] px-2 py-0.5 text-[9px] tracking-[0.14em] text-[var(--stark)] uppercase">
            <CipherText
              text={selected.name}
              calmFx={calmFx}
              replayKey={selectNonce}
            />
          </span>
          <p className="truncate font-mono-tech text-[10.5px] tracking-[0.06em] text-[var(--silver)]">
            {selected.detail}
          </p>
        </div>

        <span className="font-mono-tech shrink-0 text-[9.5px] tracking-[0.14em] text-[var(--azure)] uppercase">
          DOMAIN // {selected.domain}
        </span>
      </div>
    </div>
  );
};
