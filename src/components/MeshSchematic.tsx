import React, { useState } from 'react';
import { MESH_NODES, type MeshNode } from '../data/portfolio';
import { foundationAudio } from '../audio/FoundationAudio';

/**
 * Interactive 6-Node Tailscale Mesh Constellation (Frames 04, 14, 15, 19)
 */
export const MeshSchematic: React.FC = () => {
  const [selected, setSelected] = useState<MeshNode>(MESH_NODES[0]);

  const coreNode = MESH_NODES[0];

  return (
    <div className="border border-[var(--line-dark)] bg-[rgba(8,12,23,0.82)] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between border-b border-[var(--line-dark)] pb-2.5">
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--azure)] uppercase">
          TELEMETRY // 6-NODE ZERO-TRUST MESH
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--phosphor)]">
          ● TAILSCALE ACTIVE
        </span>
      </div>

      <svg
        viewBox="0 0 400 250"
        className="h-auto w-full select-none"
        role="img"
        aria-label="Interactive 6-Node Tailscale Mesh Topology"
      >
        {/* Concentric Sacred Orbital Rings */}
        <circle cx="200" cy="120" r="98" stroke="rgba(242,244,248,0.12)" strokeWidth="1" strokeDasharray="3 4" fill="none" />
        <circle cx="200" cy="120" r="56" stroke="rgba(27,66,255,0.34)" strokeWidth="1" fill="none" />
        <line x1="28" y1="120" x2="372" y2="120" stroke="rgba(242,244,248,0.08)" strokeWidth="0.8" />
        <line x1="200" y1="14" x2="200" y2="236" stroke="rgba(242,244,248,0.08)" strokeWidth="0.8" />

        {/* Orbital Dotted Links to Core */}
        {MESH_NODES.slice(1).map((node) => {
          const isSel = selected.id === node.id || selected.id === coreNode.id;
          return (
            <line
              key={`link-${node.id}`}
              x1={coreNode.x}
              y1={coreNode.y}
              x2={node.x}
              y2={node.y}
              stroke={isSel ? '#38B6FF' : 'rgba(242,244,248,0.22)'}
              strokeWidth={isSel ? 1.4 : 0.9}
              strokeDasharray="3 3"
            />
          );
        })}

        {/* Interactive Nodes */}
        {MESH_NODES.map((node) => {
          const active = selected.id === node.id;
          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              className="cursor-pointer"
              onMouseEnter={() => {
                setSelected(node);
                foundationAudio.hoverTick();
              }}
              onClick={() => {
                setSelected(node);
                foundationAudio.clickLock();
              }}
            >
              {active && (
                <circle
                  r={node.core ? 22 : 16}
                  fill="none"
                  stroke="#1B42FF"
                  strokeWidth="1.4"
                  opacity="0.9"
                />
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
              <circle r="2.6" fill={active || !node.core ? '#FFFFFF' : '#04060C'} />
              <text
                y={node.y > 160 ? 24 : -18}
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

      {/* Active Node Telemetry Readout */}
      <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[var(--line-dark)] pt-3 sm:grid-cols-2">
        <div>
          <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--ash)] uppercase">
            {selected.role}
          </p>
          <p className="font-display mt-0.5 text-sm font-semibold text-[var(--stark)]">
            {selected.label} <span className="font-mono-tech text-[10px] text-[var(--azure)]">({selected.os})</span>
          </p>
        </div>
        <div className="sm:text-right">
          <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--phosphor)]">
            {selected.status}
          </p>
          <p className="font-mono-tech mt-0.5 text-[10.5px] text-[var(--silver)]">
            {selected.spec}
          </p>
        </div>
      </div>
    </div>
  );
};
