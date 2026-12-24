import type { DomainRecord } from '../data/domains';

interface DomainPreviewProps {
  domain: DomainRecord;
}

export function DomainPreview({ domain }: DomainPreviewProps) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[24px] border border-white/10 bg-[#0b0b0b]">
      {/* Consistent atmospheric scarlet wash */}
      <div
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          background:
            'radial-gradient(circle at 72% 28%, rgba(255,32,32,0.22), transparent 55%), radial-gradient(circle at 18% 85%, rgba(139,0,0,0.25), transparent 50%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle corner index */}
      <div className="pointer-events-none absolute left-5 top-5 z-10 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#BDBDBD]">
        <span className="text-[#FF2020]">{domain.number}</span>
        <span>/</span>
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
      <div className="flex items-end justify-between gap-2 h-[190px] sm:h-[220px]">
        {bars.map((bar, idx) => (
          <div
            key={idx}
            className="anim-sort-bar flex-1 origin-bottom rounded-t-md"
            style={{
              height: bar.h,
              background: bar.active
                ? 'linear-gradient(180deg, #FF2020 0%, #8B0000 100%)'
                : idx % 3 === 0
                  ? 'linear-gradient(180deg, #FFFFFF 0%, #666666 100%)'
                  : 'linear-gradient(180deg, #3a3a3a 0%, #161616 100%)',
              animation: 'sortBarPulse 2.8s ease-in-out infinite',
              animationDelay: bar.delay,
              boxShadow: bar.active ? '0 0 18px rgba(255,32,32,0.4)' : 'none',
            }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-[#BDBDBD]">
        <span>O(n log n)</span>
        <span className="text-[#FF2020]">pivot[6]</span>
        <span>sorted: 12</span>
      </div>
    </div>
  );
}

function CircuitBoardVisual() {
  return (
    <div className="relative h-full w-full min-h-[220px] overflow-hidden rounded-2xl border border-white/10">
      <img
        src="/images/featured-circuit.jpg"
        alt="Macro close-up of a matte-black printed circuit board illuminated in scarlet light"
        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        loading="lazy"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent" />
      <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-white/15 bg-[#050505]/75 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020]" />
        <span>GPIO · I2C · SPI · MQTT</span>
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
      {/* Perimeter ring */}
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
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1"
      />
      {/* Connecting edges */}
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
          stroke={idx % 2 === 0 ? '#FF2020' : 'rgba(255,255,255,0.35)'}
          strokeWidth="1.5"
          strokeDasharray="4 5"
          className="anim-signal-flow"
          style={{ animation: 'signalFlow 3.2s linear infinite' }}
        />
      ))}
      {/* Outer nodes */}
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
            fill={alert ? '#FF2020' : '#181818'}
            stroke={alert ? '#FF2020' : '#FFFFFF'}
            strokeWidth="1.5"
          />
          <circle
            cx={cx as number}
            cy={cy as number}
            r="3"
            fill={alert ? '#FFFFFF' : '#BDBDBD'}
          />
        </g>
      ))}
      {/* Center shield core */}
      <circle cx="210" cy="130" r="24" fill="#141414" stroke="#FF2020" strokeWidth="2" />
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
      {/* Pipeline edges */}
      <path
        d="M68 130 H148 M148 130 L218 68 M148 130 L218 192 M218 68 L302 104 M218 192 L302 156 M302 104 L352 130 M302 156 L352 130"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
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
      {/* Node boxes */}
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
            fill={n.accent ? '#FF2020' : '#141414'}
            stroke={n.accent ? '#FF2020' : 'rgba(255,255,255,0.24)'}
            strokeWidth="1.5"
          />
          <text
            x={n.x + n.w / 2}
            y={n.y + n.h / 2 + 4}
            textAnchor="middle"
            fontSize="11"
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
          stroke={e.hot ? '#FF2020' : 'rgba(255,255,255,0.16)'}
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
              fill={hot ? '#FF2020' : '#141414'}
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
      <div className="w-[156px] rounded-[28px] border border-white/25 bg-[#0e0e0e] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/20" />
        <div className="space-y-2.5 rounded-[20px] bg-[#141414] p-3">
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-12 rounded-full bg-white/80" />
            <span className="h-4 w-4 rounded-full bg-[#FF2020]" />
          </div>
          <div className="h-16 rounded-xl bg-gradient-to-br from-[#FF2020] to-[#8B0000] p-2.5 flex flex-col justify-end">
            <span className="h-2 w-14 rounded-full bg-white/90" />
            <span className="mt-1 h-1.5 w-9 rounded-full bg-white/60" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-11 rounded-xl bg-white p-2 flex items-end">
              <span className="h-1.5 w-8 rounded-full bg-[#050505]" />
            </div>
            <div className="h-11 rounded-xl border border-white/15 bg-[#0b0b0b] p-2 flex items-end">
              <span className="h-1.5 w-8 rounded-full bg-[#BDBDBD]" />
            </div>
          </div>
          <div className="h-7 rounded-full border border-white/15 bg-[#050505] flex items-center justify-around px-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020]" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowserPreviewVisual() {
  return (
    <div className="w-full max-w-[390px] overflow-hidden rounded-2xl border border-white/20 bg-[#0d0d0d] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#141414] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF2020]" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        </div>
        <div className="h-5 w-36 rounded-full bg-[#050505] px-2.5 flex items-center font-mono text-[9px] text-[#BDBDBD]">
          rcctechz.local
        </div>
        <div className="w-6" />
      </div>
      {/* Layout wireframe */}
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <div className="h-3 w-16 rounded-full bg-white/85" />
          <div className="flex gap-1.5">
            <div className="h-3 w-8 rounded-full bg-white/20" />
            <div className="h-3 w-8 rounded-full bg-white/20" />
            <div className="h-3 w-10 rounded-full bg-[#FF2020]" />
          </div>
        </div>
        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-7 rounded-xl border border-white/10 bg-gradient-to-br from-[#1b0808] to-[#0a0a0a] p-3">
            <div className="h-2.5 w-24 rounded-full bg-white" />
            <div className="mt-2 h-2.5 w-16 rounded-full bg-[#FF2020]" />
            <div className="mt-4 h-5 w-16 rounded-full bg-white" />
          </div>
          <div className="col-span-5 rounded-xl bg-white p-3 flex flex-col justify-between">
            <div className="h-2 w-10 rounded-full bg-[#050505]/70" />
            <div className="h-5 w-full rounded-full bg-[#FF2020]" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="h-12 rounded-xl border border-white/10 bg-[#141414]" />
          <div className="h-12 rounded-xl border border-white/10 bg-[#141414]" />
          <div className="h-12 rounded-xl border border-[#FF2020]/50 bg-[#1d0707]" />
        </div>
      </div>
    </div>
  );
}
