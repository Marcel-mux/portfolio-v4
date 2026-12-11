import React, { useEffect, useRef, useState } from 'react';
import { MESH_NODES, type MeshNode } from '../data/portfolio';
import { CipherText } from './CipherText';
import { TacticalBrackets } from './SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';
import { useSlidingIndicator } from '../hooks/useSlidingIndicator';
import { SlidingIndicator } from './SlidingIndicator';

interface MeshSchematicProps {
  calmFx?: boolean;
}

/**
 * Interactive Animated 6-Node Tailscale Mesh Constellation (Frames 04, 14, 15, 19)
 * Features:
 * - Counter-rotating sacred orbital rings + live radar sweep
 * - Animated dashed telemetry links + travelling azure/phosphor data packets
 * - Expanding cobalt heartbeat ping on MUXORACLE core
 * - Live RTT ping ticker + gentle auto-scan across nodes (pauses on user hover/tap)
 */
export const MeshSchematic: React.FC<MeshSchematicProps> = ({ calmFx = false }) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [nodeSwitchNonce, setNodeSwitchNonce] = useState<number>(0);
  const [userPinned, setUserPinned] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const mountedRef = useRef(false);

  const motionDisabled = calmFx || reducedMotion;
  const selected: MeshNode = MESH_NODES[selectedIdx] ?? MESH_NODES[0];
  const coreNode = MESH_NODES[0];
  const { containerRef, indicatorRef, setItemRef, rect } = useSlidingIndicator<HTMLButtonElement>(selected.id);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    setNodeSwitchNonce((n) => n + 1);
  }, [selectedIdx]);

  const selectNode = (idx: number, lockSound: boolean) => {
    setUserPinned(true);
    setSelectedIdx(idx);
    if (lockSound) {
      foundationAudio.clickLock();
    } else {
      foundationAudio.hoverTick();
    }
  };

  // Gentle auto-scan across all 6 nodes when motion is enabled and user isn't manually inspecting
  useEffect(() => {
    if (userPinned || motionDisabled) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setSelectedIdx((prev) => (prev + 1) % MESH_NODES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [userPinned, motionDisabled]);

  return (
    <div
      className="relative border border-[var(--line-dark)] bg-[var(--surf-abyss-90)] p-4 shadow-[inset_0_1px_0_var(--line-dark)] sm:p-5"
      onMouseEnter={() => setUserPinned(true)}
      onMouseLeave={() => setUserPinned(false)}
    >
      <TacticalBrackets color="var(--azure)" size={9} />
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-dark)] pb-2.5">
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--azure)] uppercase">
          INFRASTRUCTURE // 6-NODE TAILSCALE MESH
        </span>
        <div className="font-mono-tech flex items-center gap-3 text-[10px] tracking-[0.14em]">
          <span className="text-[var(--silver)]">AP-SINGAPORE-1</span>
          <span className="text-[var(--phosphor)]">
            0{selectedIdx + 1}/0{MESH_NODES.length} NODES
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div className="relative flex items-center justify-center border border-[var(--line-dark)] bg-[var(--surf-void-55)] p-3 sm:p-4">
          <svg
            viewBox="0 0 400 250"
            className="h-auto max-h-[300px] w-full select-none"
            role="img"
            aria-label="Animated Interactive 6-Node Tailscale Mesh Topology"
          >
        <defs>
          <radialGradient id="mesh-radar-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--cobalt)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--cobalt)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle Core Radial Aura */}
        <circle cx="200" cy="120" r="96" fill="url(#mesh-radar-glow)" />

        {/* Counter-Rotating Sacred Orbital Rings & Radar Sweep */}
        <g className="orbit-cw" style={{ transformOrigin: '200px 120px' }}>
          <circle
            cx="200"
            cy="120"
            r="98"
            stroke="var(--line-dark)"
            strokeWidth="1"
            strokeDasharray="4 6"
            fill="none"
          />
          {/* Orbiting telemetry satellite dot */}
          <circle cx="298" cy="120" r="2.6" fill="var(--cobalt-flare)" />
          {/* Radar sweep wedge */}
          <path
            d="M200 120 L200 22 A98 98 0 0 1 258 41 Z"
            fill="var(--cobalt)"
            opacity="0.14"
          />
        </g>

        <g className="orbit-ccw" style={{ transformOrigin: '200px 120px' }}>
          <circle
            cx="200"
            cy="120"
            r="56"
            stroke="var(--cobalt-flare)"
            strokeOpacity="0.52"
            strokeWidth="1"
            strokeDasharray="10 6"
            fill="none"
          />
          <rect x="197" y="61" width="6" height="6" fill="var(--phosphor)" />
        </g>

        {/* Crosshair Axes */}
        <line x1="24" y1="120" x2="376" y2="120" stroke="var(--line-dark)" strokeOpacity="0.65" strokeWidth="0.8" />
        <line x1="200" y1="12" x2="200" y2="238" stroke="var(--line-dark)" strokeOpacity="0.65" strokeWidth="0.8" />

        {/* Core Expanding Heartbeat Ping Ring */}
        <circle
          cx={coreNode.x}
          cy={coreNode.y}
          r="20"
          fill="none"
          stroke="var(--azure)"
          strokeWidth="1.2"
          className="mesh-ping"
          style={{ transformOrigin: `${coreNode.x}px ${coreNode.y}px` }}
        />

        {/* Animated Dashed Mesh Links + Travelling Data Packets */}
        {MESH_NODES.slice(1).map((node, idx) => {
          const isSel = selected.id === node.id || selected.id === coreNode.id;
          const pathD = `M ${coreNode.x} ${coreNode.y} L ${node.x} ${node.y}`;
          const dur = `${2.0 + (idx % 3) * 0.55}s`;
          return (
            <g key={`link-${node.id}`}>
              <path
                d={pathD}
                stroke={isSel ? 'var(--azure)' : 'var(--line-dark)'}
                strokeWidth={isSel ? 1.5 : 0.9}
                strokeDasharray="4 4"
                fill="none"
                className="mesh-flow"
              />
              {/* Outbound data packet pulse */}
              {!motionDisabled && (
                <>
                  <circle r={isSel ? 2.8 : 2.1} fill={isSel ? 'var(--phosphor)' : 'var(--cobalt-flare)'}>
                    <animateMotion dur={dur} repeatCount="indefinite" path={pathD} begin={`${idx * 0.35}s`} />
                  </circle>
                  {/* Inbound acknowledgement packet */}
                  <circle r="1.7" fill="var(--stark)" opacity="0.85">
                    <animateMotion
                      dur={`${2.5 + idx * 0.3}s`}
                      repeatCount="indefinite"
                      path={`M ${node.x} ${node.y} L ${coreNode.x} ${coreNode.y}`}
                      begin={`${idx * 0.5}s`}
                    />
                  </circle>
                </>
              )}
            </g>
          );
        })}

        {/* Interactive Nodes */}
        {MESH_NODES.map((node, idx) => {
          const active = selected.id === node.id;
          return (
            <g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${node.label} node (${node.role})`}
              aria-pressed={active}
              transform={`translate(${node.x}, ${node.y})`}
              className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--azure)]"
              onMouseEnter={() => selectNode(idx, false)}
              onClick={() => selectNode(idx, true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  selectNode(idx, true);
                }
              }}
            >
              {/* Transparent 64-unit hit target so touch taps meet >= 44px even on 375px viewports */}
              <circle r="32" fill="transparent" />
              {/* Active Rotating Lock-On Reticle */}
              {active && (
                <g className="orbit-cw">
                  <circle
                    r={node.core ? 23 : 17}
                    fill="none"
                    stroke="var(--phosphor)"
                    strokeWidth="1.2"
                    strokeDasharray="6 4"
                  />
                </g>
              )}
              <rect
                x={node.core ? -11 : -8}
                y={node.core ? -11 : -8}
                width={node.core ? 22 : 16}
                height={node.core ? 22 : 16}
                transform="rotate(45)"
                fill={active ? 'var(--cobalt)' : node.core ? 'var(--stark)' : 'var(--abyss)'}
                stroke={active ? 'var(--stark)' : 'var(--silver)'}
                strokeWidth="1.4"
              />
              <circle
                r="2.8"
                fill={active ? 'var(--on-accent)' : !node.core ? 'var(--stark)' : 'var(--void)'}
              />
              <text
                y={node.y > 160 ? 25 : -19}
                textAnchor="middle"
                fill={active ? 'var(--stark)' : 'var(--silver)'}
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="0.1em"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
        </div>

        {/* Right Telemetry Console: Active Node Readout + Interactive 6-Node Directory */}
        <div className="flex flex-col gap-4">
          <div className="relative border border-[var(--line-dark-strong)] bg-[var(--surf-void-72)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--ash)] uppercase">
                {selected.role}
              </p>
              <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--phosphor)]">
                {selected.status}
              </p>
            </div>
            <p className="font-display mt-1 text-base font-bold text-[var(--stark)] sm:text-lg">
              <CipherText text={selected.label} calmFx={calmFx} replayKey={nodeSwitchNonce} />{' '}
              <span className="font-mono-tech text-[10.5px] font-normal text-[var(--azure)]">
                ({selected.os})
              </span>
            </p>
            <p className="font-mono-tech mt-1.5 text-[11px] leading-relaxed text-[var(--silver)]">
              {selected.spec}
            </p>
          </div>

          <div ref={containerRef} className="relative grid grid-cols-1 gap-2 sm:grid-cols-2">
            <SlidingIndicator
              indicatorRef={indicatorRef}
              rect={rect}
              calmFx={calmFx}
            />
            {MESH_NODES.map((node, idx) => {
              const active = selected.id === node.id;
              return (
                <button
                  key={`dir-${node.id}`}
                  ref={(el) => setItemRef(node.id, el)}
                  type="button"
                  onMouseEnter={() => selectNode(idx, false)}
                  onClick={() => selectNode(idx, true)}
                  className={`hud-chamfer-sm relative z-10 flex min-h-[44px] cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-left transition-colors ${
                    active
                      ? 'border-transparent bg-transparent text-[var(--stark)]'
                      : 'border-[var(--line-dark)] bg-[var(--surf-void-55)] text-[var(--silver)] hover:border-[var(--line-dark-strong)] hover:text-[var(--stark)]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-mono-tech truncate text-[10px] tracking-[0.12em] uppercase">
                      <span className="text-[var(--ash)]">0{idx + 1}</span> {node.label}
                    </p>
                    <p className="font-mono-tech truncate text-[9px] text-[var(--ash)] uppercase">
                      {node.role}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rotate-45 ${
                      active ? 'bg-[var(--phosphor)]' : 'bg-[var(--line-dark-strong)]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
