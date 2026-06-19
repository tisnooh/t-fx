import React from "react";

/**
 * Highly-stylized fake trading chart used in the Hero section.
 * Pure SVG: candles, FVG zones, Order Block, Fibonacci levels.
 */
export default function TradingMockup() {
  // Pre-computed candles (x, openY, closeY, highY, lowY, bullish)
  const candles = [
    { x: 40, o: 220, c: 200, h: 192, l: 228, b: true },
    { x: 58, o: 210, c: 215, h: 200, l: 222, b: false },
    { x: 76, o: 215, c: 198, h: 192, l: 222, b: true },
    { x: 94, o: 200, c: 190, h: 182, l: 208, b: true },
    { x: 112, o: 190, c: 195, h: 184, l: 202, b: false },
    { x: 130, o: 195, c: 175, h: 168, l: 200, b: true },
    { x: 148, o: 178, c: 165, h: 158, l: 184, b: true },
    { x: 166, o: 165, c: 170, h: 158, l: 178, b: false },
    { x: 184, o: 170, c: 152, h: 146, l: 176, b: true },
    { x: 202, o: 152, c: 140, h: 132, l: 158, b: true },
    { x: 220, o: 140, c: 148, h: 134, l: 154, b: false },
    { x: 238, o: 148, c: 156, h: 140, l: 162, b: false },
    { x: 256, o: 158, c: 168, h: 150, l: 172, b: false },
    { x: 274, o: 168, c: 158, h: 152, l: 174, b: true },
    { x: 292, o: 158, c: 148, h: 142, l: 164, b: true },
    { x: 310, o: 148, c: 140, h: 134, l: 154, b: true },
    { x: 328, o: 140, c: 145, h: 134, l: 152, b: false },
    { x: 346, o: 145, c: 128, h: 120, l: 152, b: true },
    { x: 364, o: 128, c: 115, h: 108, l: 134, b: true },
    { x: 382, o: 115, c: 122, h: 108, l: 130, b: false },
  ];

  return (
    <div className="relative w-full" data-testid="hero-mockup">
      {/* Outer glass shell */}
      <div className="tfx-glass tfx-glow-blue rounded-2xl overflow-hidden">
        {/* Top toolbar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-[rgba(59,130,246,0.15)]">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]/70" />
            </div>
            <span className="mono text-[11px] text-[#94A3B8] tracking-wider">EURUSD · H1</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] mono text-[#94A3B8]">
            <span className="px-2 py-1 rounded-md border border-[rgba(59,130,246,0.25)] bg-[#0B1120]">t_fx Indicator</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_180px]">
          {/* Chart */}
          <div className="relative p-2 sm:p-3">
            <svg viewBox="0 0 420 280" className="w-full h-[260px] sm:h-[320px]" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="fvgGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="obGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.05" />
                </linearGradient>
              </defs>

              {/* faint grid */}
              {[...Array(7)].map((_, i) => (
                <line key={`gh-${i}`} x1="0" y1={40 + i * 36} x2="420" y2={40 + i * 36} stroke="rgba(148,163,184,0.07)" strokeWidth="1" />
              ))}

              {/* FVG zone */}
              <rect x="92" y="178" width="116" height="22" fill="url(#fvgGrad)" stroke="rgba(59,130,246,0.5)" strokeDasharray="4 3" />
              <text x="96" y="174" fill="#3B82F6" fontSize="9" className="mono">FVG</text>

              {/* Order Block */}
              <rect x="220" y="138" width="120" height="20" fill="url(#obGrad)" stroke="rgba(6,182,212,0.55)" strokeDasharray="4 3" />
              <text x="224" y="134" fill="#06B6D4" fontSize="9" className="mono">OB</text>

              {/* Fibonacci levels */}
              {[
                { y: 132, label: "0.79", color: "#F59E0B" },
                { y: 158, label: "0.618", color: "#F59E0B" },
                { y: 188, label: "0.5", color: "#F59E0B" },
              ].map((f) => (
                <g key={f.label}>
                  <line x1="40" y1={f.y} x2="400" y2={f.y} stroke={f.color} strokeOpacity="0.4" strokeDasharray="2 3" />
                  <text x="404" y={f.y + 3} fontSize="9" fill={f.color} className="mono">{f.label}</text>
                </g>
              ))}

              {/* Candles */}
              {candles.map((c, i) => {
                const color = c.b ? "#22C55E" : "#EF4444";
                const top = Math.min(c.o, c.c);
                const h = Math.abs(c.o - c.c) || 2;
                return (
                  <g key={i}>
                    <line x1={c.x + 4} y1={c.h} x2={c.x + 4} y2={c.l} stroke={color} strokeWidth="1.2" />
                    <rect x={c.x} y={top} width="8" height={h} fill={color} rx="1" />
                  </g>
                );
              })}

              {/* Price label */}
              <g>
                <rect x="368" y="108" width="44" height="16" rx="3" fill="#3B82F6" />
                <text x="390" y="120" fontSize="9.5" fill="#fff" textAnchor="middle" className="mono">1.08423</text>
              </g>
            </svg>
          </div>

          {/* Side dashboard */}
          <div className="border-t md:border-t-0 md:border-l border-[rgba(59,130,246,0.15)] p-4 sm:p-5 flex flex-col gap-3 bg-[#0B1120]/60">
            <p className="mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">t_fx Dashboard</p>
            {[
              { k: "HTF Bias", v: "Bullish", c: "#22C55E" },
              { k: "Zone", v: "Discount", c: "#3B82F6" },
              { k: "Setup", v: "Waiting", c: "#94A3B8" },
              { k: "Session", v: "New York", c: "#06B6D4" },
            ].map((row) => (
              <div key={row.k} className="flex items-center justify-between text-[12.5px]">
                <span className="text-[#94A3B8]">{row.k}</span>
                <span className="font-medium" style={{ color: row.c }}>{row.v}</span>
              </div>
            ))}
            <div className="mt-2 pt-3 border-t border-[rgba(59,130,246,0.15)]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] tfx-pulse-line" />
                <span className="text-[11px] text-[#94A3B8] mono">Indicator active</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tiny floating label */}
      <div className="absolute -top-3 left-6 px-2.5 py-1 rounded-full bg-[#0B1120] border border-[rgba(59,130,246,0.4)] text-[10px] mono tracking-wider text-[#3B82F6]">
        t_fx Indicator
      </div>
    </div>
  );
}
