import React, { useEffect, useRef, useState } from 'react';
import { MESH_NODES, type MeshNode } from '../data/portfolio';
import { CipherText } from './CipherText';
import { TacticalBrackets } from './SacredVectors';
import { foundationAudio } from '../audio/FoundationAudio';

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
  const [rttMs, setRttMs] = useState<number>(12);
  const mountedRef = useRef(false);

  const selected: MeshNode = MESH_NODES[selectedIdx] ?? MESH_NODES[0];
  const coreNode = MESH_NODES[0];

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

  // Gentle auto-scan across all 6 nodes when user isn't manually inspecting
  useEffect(() => {
    if (userPinned) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setSelectedIdx((prev) => (prev + 1) % MESH_NODES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [userPinned]);

  // Live subtle RTT telemetry oscillation
  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.hidden) return;
      const base = selected.core ? 4 : selected.id === 'termux' ? 28 : 13;
      setRttMs(base + Math.floor(Math.random() * 6));
    }, 1200);
    return () => window.clearInterval(id);
  }, [selected]);

  return (
    <div
      className="hud-grid-dark relative border border-[var(--line-dark)] bg-[rgba(8,12,23,0.86)] p-4 sm:p-5"
      onMouseEnter={() => setUserPinned(true)}
      onMouseLeave={() => setUserPinned(false)}
    >
      <TacticalBrackets color="var(--azure)" size={9} />
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-dark)] pb-2.5">
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--azure)] uppercase">
          <CipherText text="TELEMETRY // 6-NODE ZERO-TRUST MESH" calmFx={calmFx} />
        </span>
        <div className="font-mono-tech flex items-center gap-3 text-[10px] tracking-[0.14em]">
          <span className="text-[var(--silver)]">RTT {String(rttMs).padStart(2, '0')}ms</span>
          <span className="flex items-center gap-1.5 text-[var(--phosphor)]">
            <span className="mesh-blink inline-block h-1.5 w-1.5 rounded-full bg-[var(--phosphor)] shadow-[0_0_6px_var(--phosphor)]" />
            TAILSCALE LIVE
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div className="relative flex items-center justify-center border border-[var(--line-dark)] bg-[rgba(4,6,12,0.55)] p-3 sm:p-4">
          <TacticalBrackets color="var(--cobalt-flare)" size={7} />
          <svg
            viewBox="0 0 400 250"
            className="h-auto max-h-[300px] w-full select-none"
            role="img"
            aria-label="Animated Interactive 6-Node Tailscale Mesh Topology"
          >
        <defs>
          <radialGradient id="mesh-radar-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1B42FF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#1B42FF" stopOpacity="0" />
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
            stroke="rgba(242,244,248,0.16)"
            strokeWidth="1"
            strokeDasharray="4 6"
            fill="none"
          />
          {/* Orbiting telemetry satellite dot */}
          <circle cx="298" cy="120" r="2.6" fill="#38B6FF" />
          {/* Radar sweep wedge */}
          <path
            d="M200 120 L200 22 A98 98 0 0 1 258 41 Z"
            fill="#1B42FF"
            opacity="0.14"
          />
        </g>

        <g className="orbit-ccw" style={{ transformOrigin: '200px 120px' }}>
          <circle
            cx="200"
            cy="120"
            r="56"
            stroke="rgba(56,182,255,0.42)"
            strokeWidth="1"
            strokeDasharray="10 6"
            fill="none"
          />
          <rect x="197" y="61" width="6" height="6" fill="#2CF2C4" />
        </g>

        {/* Crosshair Axes */}
        <line x1="24" y1="120" x2="376" y2="120" stroke="rgba(242,244,248,0.08)" strokeWidth="0.8" />
        <line x1="200" y1="12" x2="200" y2="238" stroke="rgba(242,244,248,0.08)" strokeWidth="0.8" />

        {/* Core Expanding Heartbeat Ping Ring */}
        <circle
          cx={coreNode.x}
          cy={coreNode.y}
          r="20"
          fill="none"
          stroke="#38B6FF"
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
                stroke={isSel ? '#38B6FF' : 'rgba(242,244,248,0.22)'}
                strokeWidth={isSel ? 1.5 : 0.9}
                strokeDasharray="4 4"
                fill="none"
                className="mesh-flow"
              />
              {/* Outbound data packet pulse */}
              <circle r={isSel ? 2.8 : 2.1} fill={isSel ? '#2CF2C4' : '#38B6FF'}>
                <animateMotion dur={dur} repeatCount="indefinite" path={pathD} begin={`${idx * 0.35}s`} />
              </circle>
              {/* Inbound acknowledgement packet */}
              <circle r="1.7" fill="#FFFFFF" opacity="0.85">
                <animateMotion
                  dur={`${2.5 + idx * 0.3}s`}
                  repeatCount="indefinite"
                  path={`M ${node.x} ${node.y} L ${coreNode.x} ${coreNode.y}`}
                  begin={`${idx * 0.5}s`}
                />
              </circle>
            </g>
          );
        })}

        {/* Interactive Nodes */}
        {MESH_NODES.map((node, idx) => {
          const active = selected.id === node.id;
          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              className="cursor-pointer"
              onMouseEnter={() => selectNode(idx, false)}
              onClick={() => selectNode(idx, true)}
            >
              {/* Active Rotating Lock-On Reticle */}
              {active && (
                <g className="orbit-cw">
                  <circle
                    r={node.core ? 23 : 17}
                    fill="none"
                    stroke="#2CF2C4"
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
                fill={active ? '#1B42FF' : node.core ? '#FFFFFF' : '#080C17'}
                stroke={active ? '#FFFFFF' : '#B8C2D8'}
                strokeWidth="1.4"
              />
              <circle
                r="2.8"
                fill={active ? '#2CF2C4' : !node.core ? '#FFFFFF' : '#04060C'}
              />
              <text
                y={node.y > 160 ? 25 : -19}
                textAnchor="middle"
                fill={active ? '#FFFFFF' : '#9AA6C0'}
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
          <div className="relative border border-[var(--line-dark-strong)] bg-[rgba(4,6,12,0.72)] p-4">
            <TacticalBrackets color="var(--azure)" size={7} />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--ash)] uppercase">
                <CipherText text={selected.role} calmFx={calmFx} replayKey={nodeSwitchNonce} />
              </p>
              <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--phosphor)]">
                <CipherText text={selected.status} calmFx={calmFx} replayKey={nodeSwitchNonce} />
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

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {MESH_NODES.map((node, idx) => {
              const active = selected.id === node.id;
              return (
                <button
                  key={`dir-${node.id}`}
                  type="button"
                  onMouseEnter={() => selectNode(idx, false)}
                  onClick={() => selectNode(idx, true)}
                  className={`flex cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-left transition-colors ${
                    active
                      ? 'border-[var(--cobalt)] bg-[rgba(27,66,255,0.2)] text-[var(--stark)]'
                      : 'border-[var(--line-dark)] bg-[rgba(4,6,12,0.5)] text-[var(--silver)] hover:border-[var(--line-dark-strong)] hover:text-[var(--stark)]'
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
                      active
                        ? 'bg-[var(--phosphor)] shadow-[0_0_6px_var(--phosphor)]'
                        : 'bg-[var(--line-dark-strong)]'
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
