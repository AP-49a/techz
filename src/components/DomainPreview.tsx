import { useEffect, useState } from 'react';
import type { DomainRecord } from '../data/domains';

interface DomainPreviewProps {
  domain: DomainRecord;
}

const CIRCUIT_IMG_SRC = '/images/featured-circuit.jpg';

export function DomainPreview({ domain }: DomainPreviewProps) {
  // Preload circuit board preview once so domain swaps never flash blank
  useEffect(() => {
    const img = new Image();
    img.src = CIRCUIT_IMG_SRC;
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[24px] border border-[#F7F3F0]/10 bg-[#0C0B0B] isolation-isolate">
      {/* Consistent eased crimson atmospheric wash */}
      <div className="scrim-preview-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Subtle corner index with slashed zeros */}
      <div className="pointer-events-none absolute left-5 top-5 z-10 flex items-center gap-2 type-label font-medium uppercase tracking-[0.12em] text-[#BDB8B5]">
        <span className="font-mono num-code text-[#FF2020]">{domain.number}</span>
        <span aria-hidden="true">/</span>
        <span>{domain.previewLabel}</span>
      </div>

      {/* Domain-specific visual */}
      <div className="relative flex h-full w-full items-center justify-center p-6 pt-12">
        {domain.previewType === 'sorting-bars' && <SortingBarsVisual />}
        {domain.previewType === 'circuit-board' && <CircuitBoardVisual />}
        {domain.previewType === 'network-diagram' && <NetworkDiagramVisual />}
        {domain.previewType === 'infrastructure-nodes' && <InfrastructureNodesVisual />}
        {domain.previewType === 'neural-network' && <NeuralNetworkVisual />}
        {domain.previewType === 'phone-interface' && <PhoneInterfaceVisual />}
        {domain.previewType === 'browser-preview' && <BrowserPreviewVisual />}
      </div>
    </div>
  );
}

function SortingBarsVisual() {
  const bars = [
    { h: '34%', active: false, delay: '0s' },
    { h: '68%', active: true, delay: '0.18s' },
    { h: '48%', active: false, delay: '0.32s' },
    { h: '88%', active: true, delay: '0.12s' },
    { h: '28%', active: false, delay: '0.45s' },
    { h: '76%', active: false, delay: '0.28s' },
    { h: '58%', active: true, delay: '0.08s' },
    { h: '94%', active: false, delay: '0.4s' },
    { h: '42%', active: false, delay: '0.22s' },
    { h: '62%', active: true, delay: '0.35s' },
    { h: '82%', active: false, delay: '0.16s' },
    { h: '52%', active: false, delay: '0.5s' },
  ];

  return (
    <div className="flex h-full w-full max-w-[440px] flex-col justify-end gap-4 pb-2">
      <div className="flex h-[190px] items-end justify-between gap-2 sm:h-[220px]">
        {bars.map((bar, idx) => (
          <div
            key={idx}
            className="anim-sort-bar flex-1 origin-bottom rounded-t-md"
            style={{
              height: bar.h,
              background: bar.active
                ? 'linear-gradient(180deg, #FF2020 0%, #C41212 50%, #8B0000 100%)'
                : idx % 3 === 0
                  ? 'linear-gradient(180deg, #FFFFFF 0%, #BDB8B5 55%, #5C5552 100%)'
                  : 'linear-gradient(180deg, #423D3B 0%, #24201F 60%, #141212 100%)',
              animation: 'sortBarPulse 2.8s ease-in-out infinite',
              animationDelay: bar.delay,
              boxShadow: bar.active ? '0 0 18px rgba(180, 12, 12, 0.36)' : 'none',
            }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-[#F7F3F0]/10 pt-3 font-mono num-code type-label text-[#BDB8B5]">
        <span>O(n log n)</span>
        <span className="text-[#FF2020]">pivot[06]</span>
        <span>sorted: 12</span>
      </div>
    </div>
  );
}

function CircuitBoardVisual() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full w-full min-h-[220px] overflow-hidden rounded-2xl border border-[#F7F3F0]/10 bg-[#141212]">
      <img
        src={CIRCUIT_IMG_SRC}
        alt="Macro close-up of a matte-black printed circuit board illuminated in scarlet light"
        width={1000}
        height={750}
        decoding="sync"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-500 hover:scale-[1.03] ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="scrim-card-bottom pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Subtle sweeping crimson diagnostic scan band */}
      <div
        className="anim-pcb-scan pointer-events-none absolute inset-x-0 top-0 h-16"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,32,32,0) 0%, rgba(255,32,32,0.16) 50%, rgba(255,32,32,0) 100%)',
          animation: 'pcbScanLine 4.2s ease-in-out infinite',
        }}
        aria-hidden="true"
      />

      {/* Animated SVG circuit traces & telemetry node pulses overlaid on the PCB */}
      <svg
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Trace paths radiating from the central microchip */}
        {[
          { d: 'M200 130 L138 130 L108 96 L46 96', delay: '0s' },
          { d: 'M200 130 L264 130 L294 82 L364 82', delay: '0.6s' },
          { d: 'M200 130 L200 176 L248 212 L346 212', delay: '1.15s' },
          { d: 'M200 130 L152 162 L92 162 L58 202', delay: '1.7s' },
        ].map((trace, idx) => (
          <path
            key={idx}
            d={trace.d}
            fill="none"
            stroke="#FF2020"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="24 96"
            className="anim-pcb-trace"
            style={{
              animation: 'pcbTraceSweep 3.2s linear infinite',
              animationDelay: trace.delay,
              filter: 'drop-shadow(0 0 6px rgba(255,32,32,0.85))',
            }}
          />
        ))}

        {/* Pulsing pin pads / sensor nodes */}
        {[
          { cx: 108, cy: 96, delay: '0.2s' },
          { cx: 294, cy: 82, delay: '0.8s' },
          { cx: 248, cy: 212, delay: '1.3s' },
          { cx: 92, cy: 162, delay: '1.9s' },
        ].map((node, idx) => (
          <g key={idx}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r="7"
              fill="none"
              stroke="#FF2020"
              strokeWidth="1.5"
              className="anim-node-pulse"
              style={{
                transformOrigin: `${node.cx}px ${node.cy}px`,
                animation: 'nodePulse 2.4s ease-in-out infinite',
                animationDelay: node.delay,
              }}
            />
            <circle cx={node.cx} cy={node.cy} r="2.8" fill="#FFFFFF" />
          </g>
        ))}

        {/* Central chip heartbeat reticle */}
        <circle
          cx="200"
          cy="130"
          r="18"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle
          cx="200"
          cy="130"
          r="6"
          fill="#FF2020"
          className="anim-node-pulse"
          style={{
            transformOrigin: '200px 130px',
            animation: 'nodePulse 1.8s ease-in-out infinite',
          }}
        />
      </svg>

      <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-[#F7F3F0]/16 bg-[#050505]/82 px-3 py-1 font-mono num-code type-label text-white backdrop-blur-sm">
        <span
          className="anim-node-pulse h-1.5 w-1.5 rounded-full bg-[#FF2020]"
          style={{ animation: 'nodePulse 1.6s ease-in-out infinite' }}
          aria-hidden="true"
        />
        <span>GPIO · I2C · SPI · MQTT</span>
      </div>

      <div className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-[#F7F3F0]/14 bg-[#050505]/82 px-2.5 py-1 font-mono num-code type-label text-[#BDB8B5] backdrop-blur-sm">
        3.3V
      </div>
    </div>
  );
}

function NetworkDiagramVisual() {
  return (
    <svg
      viewBox="0 0 420 260"
      className="h-full w-full max-w-[440px]"
      role="img"
      aria-label="Cybersecurity network topology diagram showing guarded perimeter nodes"
    >
      <circle
        cx="210"
        cy="130"
        r="96"
        fill="none"
        stroke="rgba(255,32,32,0.28)"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
      <circle
        cx="210"
        cy="130"
        r="58"
        fill="rgba(139,0,0,0.12)"
        stroke="rgba(247,243,240,0.16)"
        strokeWidth="1"
      />
      {[
        [72, 70, 210, 130],
        [72, 190, 210, 130],
        [348, 70, 210, 130],
        [348, 190, 210, 130],
        [210, 26, 210, 130],
        [210, 234, 210, 130],
      ].map(([x1, y1, x2, y2], idx) => (
        <line
          key={idx}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={idx % 2 === 0 ? '#FF2020' : 'rgba(247,243,240,0.34)'}
          strokeWidth="1.5"
          strokeDasharray="4 5"
          className="anim-signal-flow"
          style={{ animation: 'signalFlow 3.2s linear infinite' }}
        />
      ))}
      {[
        [72, 70, false],
        [72, 190, true],
        [348, 70, true],
        [348, 190, false],
        [210, 26, false],
        [210, 234, false],
      ].map(([cx, cy, alert], idx) => (
        <g key={idx}>
          <circle
            cx={cx as number}
            cy={cy as number}
            r="11"
            fill={alert ? '#FF2020' : '#1C1919'}
            stroke={alert ? '#FF2020' : '#FFFFFF'}
            strokeWidth="1.5"
          />
          <circle
            cx={cx as number}
            cy={cy as number}
            r="3"
            fill={alert ? '#FFFFFF' : '#BDB8B5'}
          />
        </g>
      ))}
      <circle cx="210" cy="130" r="24" fill="#141212" stroke="#FF2020" strokeWidth="2" />
      <path
        d="M210 116 L221 121 V131 C221 138 216 143 210 146 C204 143 199 138 199 131 V121 Z"
        fill="rgba(255,32,32,0.22)"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfrastructureNodesVisual() {
  return (
    <svg
      viewBox="0 0 420 260"
      className="h-full w-full max-w-[440px]"
      role="img"
      aria-label="Connected cloud and DevOps infrastructure nodes diagram"
    >
      <path
        d="M68 130 H148 M148 130 L218 68 M148 130 L218 192 M218 68 L302 104 M218 192 L302 156 M302 104 L352 130 M302 156 L352 130"
        fill="none"
        stroke="rgba(247,243,240,0.26)"
        strokeWidth="2"
      />
      <path
        d="M68 130 H148 L218 68 L302 104 L352 130"
        fill="none"
        stroke="#FF2020"
        strokeWidth="2"
        strokeDasharray="6 6"
        className="anim-signal-flow"
        style={{ animation: 'signalFlow 2.6s linear infinite' }}
      />
      {[
        { x: 40, y: 108, w: 56, h: 44, label: 'GIT', accent: false },
        { x: 120, y: 108, w: 56, h: 44, label: 'CI', accent: true },
        { x: 190, y: 46, w: 56, h: 44, label: 'IMG', accent: false },
        { x: 190, y: 170, w: 56, h: 44, label: 'TEST', accent: false },
        { x: 274, y: 82, w: 56, h: 44, label: 'K8S', accent: true },
        { x: 274, y: 134, w: 56, h: 44, label: 'DB', accent: false },
        { x: 334, y: 108, w: 56, h: 44, label: 'EDGE', accent: false },
      ].map((n) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y={n.y}
            width={n.w}
            height={n.h}
            rx="10"
            fill={n.accent ? '#FF2020' : '#141212'}
            stroke={n.accent ? '#FF2020' : 'rgba(247,243,240,0.24)'}
            strokeWidth="1.5"
          />
          <text
            x={n.x + n.w / 2}
            y={n.y + n.h / 2 + 4}
            textAnchor="middle"
            fontSize="12"
            fontFamily="ui-monospace, monospace"
            fontWeight="600"
            fill="#FFFFFF"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function NeuralNetworkVisual() {
  const layers = [
    { x: 64, ys: [66, 130, 194] },
    { x: 162, ys: [42, 100, 158, 216] },
    { x: 262, ys: [66, 130, 194] },
    { x: 356, ys: [98, 162] },
  ];

  const edges: { x1: number; y1: number; x2: number; y2: number; hot: boolean }[] = [];
  for (let i = 0; i < layers.length - 1; i++) {
    for (let a = 0; a < layers[i].ys.length; a++) {
      for (let b = 0; b < layers[i + 1].ys.length; b++) {
        edges.push({
          x1: layers[i].x,
          y1: layers[i].ys[a],
          x2: layers[i + 1].x,
          y2: layers[i + 1].ys[b],
          hot: (i + a + b) % 4 === 0,
        });
      }
    }
  }

  return (
    <svg
      viewBox="0 0 420 260"
      className="h-full w-full max-w-[440px]"
      role="img"
      aria-label="Layered neural network architecture diagram"
    >
      {edges.map((e, idx) => (
        <line
          key={idx}
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          stroke={e.hot ? '#FF2020' : 'rgba(247,243,240,0.16)'}
          strokeWidth={e.hot ? '1.6' : '1'}
        />
      ))}
      {layers.map((layer, lIdx) =>
        layer.ys.map((y, nIdx) => {
          const hot = (lIdx + nIdx) % 3 === 0;
          return (
            <circle
              key={`${lIdx}-${nIdx}`}
              cx={layer.x}
              cy={y}
              r={lIdx === layers.length - 1 ? 11 : 9}
              fill={hot ? '#FF2020' : '#141212'}
              stroke={hot ? '#FF2020' : '#FFFFFF'}
              strokeWidth="1.5"
              className={hot ? 'anim-node-pulse' : undefined}
              style={
                hot
                  ? {
                      transformOrigin: `${layer.x}px ${y}px`,
                      animation: 'nodePulse 2.6s ease-in-out infinite',
                      animationDelay: `${lIdx * 0.25}s`,
                    }
                  : undefined
              }
            />
          );
        }),
      )}
    </svg>
  );
}

function PhoneInterfaceVisual() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Subtle floating red glow halo behind the phone */}
      <div
        className="anim-node-pulse pointer-events-none absolute h-44 w-44 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,32,32,0.28) 0%, rgba(139,0,0,0.08) 48%, rgba(5,5,5,0) 72%)',
          animation: 'nodePulse 3.6s ease-in-out infinite',
        }}
        aria-hidden="true"
      />

      <div
        className="anim-phone-float relative w-[160px] rounded-[28px] border border-[#F7F3F0]/22 bg-[#0C0B0B] p-2.5 shadow-[0_24px_56px_rgba(24,8,8,0.62)]"
        style={{ animation: 'phoneFloat 4.2s ease-in-out infinite' }}
      >
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[#F7F3F0]/24" />
        <div className="space-y-2.5 rounded-[20px] bg-[#141212] p-3">
          {/* Header with live pulsing avatar dot */}
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-12 rounded-full bg-white/85" />
            <span className="relative flex h-4 w-4 items-center justify-center">
              <span
                className="anim-tap-ripple absolute inset-0 rounded-full bg-[#FF2020]/60"
                style={{ animation: 'tapRipple 2.8s ease-out infinite' }}
                aria-hidden="true"
              />
              <span className="relative h-3.5 w-3.5 rounded-full bg-[#FF2020]" />
            </span>
          </div>

          {/* Animated gradient hero widget card with tap ripple */}
          <div
            className="relative flex h-16 flex-col justify-end overflow-hidden rounded-xl p-2.5"
            style={{
              background:
                'linear-gradient(135deg, #FF2020 0%, #D41616 42%, #8B0000 100%)',
            }}
          >
            <span
              className="anim-web-progress pointer-events-none absolute inset-y-0 left-0 w-10"
              style={{
                background:
                  'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0) 100%)',
                animation: 'webProgressSlide 3.4s ease-in-out infinite',
              }}
              aria-hidden="true"
            />
            <span className="relative h-2 w-14 rounded-full bg-white/92" />
            <span className="relative mt-1 h-1.5 w-9 rounded-full bg-white/65" />
          </div>

          {/* Two alternating interactive widget tiles */}
          <div className="grid grid-cols-2 gap-2">
            <div
              className="anim-ui-card relative flex h-11 items-end overflow-hidden rounded-xl bg-white p-2"
              style={{ animation: 'uiCardPulse 2.8s ease-in-out infinite' }}
            >
              <span
                className="anim-tap-ripple pointer-events-none absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF2020]"
                style={{
                  animation: 'tapRipple 3.2s ease-out infinite',
                  animationDelay: '0.6s',
                }}
                aria-hidden="true"
              />
              <span className="h-1.5 w-8 rounded-full bg-[#050505]" />
            </div>
            <div
              className="anim-ui-card flex h-11 items-end rounded-xl border border-[#F7F3F0]/14 bg-[#0C0B0B] p-2"
              style={{
                animation: 'uiCardPulse 2.8s ease-in-out infinite',
                animationDelay: '1.4s',
              }}
            >
              <span className="h-1.5 w-8 rounded-full bg-[#BDB8B5]" />
            </div>
          </div>

          {/* Bottom tab bar with smooth sliding active indicator */}
          <div className="relative flex h-7 items-center justify-between rounded-full border border-[#F7F3F0]/14 bg-[#050505] px-4">
            <span
              className="anim-phone-tab absolute left-[13px] h-4 w-4 rounded-full bg-[#FF2020]/25"
              style={{ animation: 'phoneTabSlide 4.5s cubic-bezier(0.22, 1, 0.36, 1) infinite' }}
              aria-hidden="true"
            />
            <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-[#F7F3F0]/55" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-[#F7F3F0]/55" />
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowserPreviewVisual() {
  return (
    <div className="w-full max-w-[390px] overflow-hidden rounded-2xl border border-[#F7F3F0]/18 bg-[#0C0B0B] shadow-[0_24px_56px_rgba(24,8,8,0.62)]">
      {/* Window chrome + live loading bar */}
      <div className="relative flex items-center justify-between border-b border-[#F7F3F0]/10 bg-[#141212] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span
            className="anim-node-pulse h-2.5 w-2.5 rounded-full bg-[#FF2020]"
            style={{ animation: 'nodePulse 2s ease-in-out infinite' }}
          />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F7F3F0]/28" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F7F3F0]/28" />
        </div>
        <div className="flex h-5 items-center gap-0.5 rounded-full bg-[#050505] px-3 font-mono num-code type-label text-[#BDB8B5]">
          <span>rcctechz.local</span>
          <span
            className="anim-web-cursor inline-block h-3 w-[1.5px] bg-[#FF2020]"
            style={{ animation: 'webCursorBlink 1.1s steps(1) infinite' }}
            aria-hidden="true"
          />
        </div>
        <div className="w-6" />
        {/* Thin crimson progress sweep along chrome border */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden bg-transparent">
          <div
            className="anim-web-progress h-full w-24"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,32,32,0) 0%, #FF2020 55%, rgba(255,32,32,0) 100%)',
              animation: 'webProgressSlide 3s cubic-bezier(0.22, 1, 0.36, 1) infinite',
            }}
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="space-y-3 p-4">
        {/* Mini navbar */}
        <div className="flex items-center justify-between">
          <div className="h-3 w-16 rounded-full bg-white/85" />
          <div className="flex gap-1.5">
            <div className="h-3 w-8 rounded-full bg-[#F7F3F0]/20" />
            <div className="h-3 w-8 rounded-full bg-[#F7F3F0]/20" />
            <div
              className="anim-ui-card h-3 w-10 rounded-full bg-[#FF2020]"
              style={{ animation: 'uiCardPulse 2.4s ease-in-out infinite' }}
            />
          </div>
        </div>

        {/* Hero grid */}
        <div className="grid grid-cols-12 gap-2.5">
          <div
            className="relative col-span-7 overflow-hidden rounded-xl border border-[#F7F3F0]/10 p-3"
            style={{
              background:
                'linear-gradient(135deg, #240A0A 0%, #140808 55%, #0C0B0B 100%)',
            }}
          >
            <div className="h-2.5 w-24 rounded-full bg-white" />
            <div
              className="anim-ui-card mt-2 h-2.5 w-16 rounded-full bg-[#FF2020]"
              style={{
                animation: 'uiCardPulse 2.2s ease-in-out infinite',
                animationDelay: '0.35s',
              }}
            />
            <div className="relative mt-4 h-5 w-16 overflow-hidden rounded-full bg-white">
              <span
                className="anim-web-progress pointer-events-none absolute inset-y-0 left-0 w-7"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,32,32,0) 0%, rgba(255,32,32,0.32) 50%, rgba(255,32,32,0) 100%)',
                  animation: 'webProgressSlide 3.2s ease-in-out infinite',
                  animationDelay: '0.8s',
                }}
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between rounded-xl bg-white p-3">
            <div className="h-2 w-10 rounded-full bg-[#050505]/70" />
            <div className="relative h-5 w-full overflow-hidden rounded-full bg-[#FF2020]">
              <span
                className="anim-web-progress pointer-events-none absolute inset-y-0 left-0 w-10"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 100%)',
                  animation: 'webProgressSlide 3.2s ease-in-out infinite',
                  animationDelay: '0.2s',
                }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Sequential spotlight across the three layout cards */}
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="anim-web-card h-12 rounded-xl border border-[#FF2020]/55 bg-[#1C1212] p-2"
              style={{
                animation: 'webCardHighlight 3.6s ease-in-out infinite',
                animationDelay: `${idx * 1.2}s`,
              }}
            >
              <div className="h-1.5 w-8 rounded-full bg-white/75" />
              <div className="mt-1.5 h-1.5 w-5 rounded-full bg-[#FF2020]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
