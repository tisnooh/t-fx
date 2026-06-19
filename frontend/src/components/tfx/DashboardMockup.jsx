import React from "react";

/**
 * t_fx dashboard mock used in the Indicator section.
 * Shows live-like values + a compact chart.
 */
export default function DashboardMockup() {
  const candles = [
    { x: 16, o: 120, c: 105, h: 98, l: 128, b: true },
    { x: 32, o: 105, c: 112, h: 98, l: 118, b: false },
    { x: 48, o: 112, c: 96, h: 90, l: 118, b: true },
    { x: 64, o: 96, c: 88, h: 82, l: 102, b: true },
    { x: 80, o: 88, c: 94, h: 84, l: 100, b: false },
    { x: 96, o: 94, c: 80, h: 74, l: 100, b: true },
    { x: 112, o: 80, c: 70, h: 64, l: 86, b: true },
    { x: 128, o: 70, c: 76, h: 64, l: 84, b: false },
    { x: 144, o: 76, c: 60, h: 54, l: 84, b: true },
    { x: 160, o: 60, c: 50, h: 44, l: 70, b: true },
    { x: 176, o: 50, c: 58, h: 46, l: 64, b: false },
    { x: 192, o: 58, c: 44, h: 38, l: 66, b: true },
  ];

  const rows = [
    { k: "HTF Bias", v: "Bullish", c: "#22C55E" },
    { k: "Trend", v: "Uptrend", c: "#22C55E" },
    { k: "FVG Zone", v: "Active", c: "#3B82F6" },
    { k: "OB Zone", v: "Waiting", c: "#94A3B8" },
    { k: "Fib Area", v: "0.5 – 0.79", c: "#F59E0B" },
    { k: "Session", v: "New York", c: "#06B6D4" },
    { k: "Setup", v: "Waiting", c: "#94A3B8" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-[1fr_220px] gap-5" data-testid="indicator-mockup">
      {/* Chart card */}
      <div className="tfx-glass rounded-2xl p-4 sm:p-5 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] tfx-pulse-line" />
            <span className="mono text-[11px] text-[#94A3B8] tracking-wider">NAS100 · H4</span>
          </div>
          <span className="mono text-[10.5px] text-[#3B82F6]">t_fx · LIVE</span>
        </div>
        <svg viewBox="0 0 220 160" className="w-full h-[200px] mt-3" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="fvgGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="obGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          {[...Array(5)].map((_, i) => (
            <line key={i} x1="0" y1={20 + i * 28} x2="220" y2={20 + i * 28} stroke="rgba(148,163,184,0.07)" strokeWidth="1" />
          ))}
          <rect x="44" y="84" width="60" height="14" fill="url(#fvgGrad2)" stroke="rgba(59,130,246,0.5)" strokeDasharray="3 2" />
          <text x="48" y="82" fill="#3B82F6" fontSize="7.5" className="mono">FVG</text>
          <rect x="120" y="56" width="76" height="14" fill="url(#obGrad2)" stroke="rgba(6,182,212,0.55)" strokeDasharray="3 2" />
          <text x="124" y="54" fill="#06B6D4" fontSize="7.5" className="mono">OB</text>
          {[
            { y: 52, label: "0.79" },
            { y: 70, label: "0.618" },
            { y: 92, label: "0.5" },
          ].map((f) => (
            <g key={f.label}>
              <line x1="10" y1={f.y} x2="210" y2={f.y} stroke="#F59E0B" strokeOpacity="0.35" strokeDasharray="2 3" />
              <text x="200" y={f.y - 2} fontSize="7" fill="#F59E0B" className="mono">{f.label}</text>
            </g>
          ))}
          {candles.map((c, i) => {
            const color = c.b ? "#22C55E" : "#EF4444";
            const top = Math.min(c.o, c.c);
            const h = Math.abs(c.o - c.c) || 2;
            return (
              <g key={i}>
                <line x1={c.x + 3} y1={c.h} x2={c.x + 3} y2={c.l} stroke={color} strokeWidth="1" />
                <rect x={c.x} y={top} width="6" height={h} fill={color} rx="1" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Stats card */}
      <div className="tfx-glass rounded-2xl p-5">
        <p className="mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">t_fx Dashboard</p>
        <div className="mt-4 space-y-3">
          {rows.map((r) => (
            <div key={r.k} className="flex items-center justify-between text-[13px]">
              <span className="text-[#94A3B8]">{r.k}</span>
              <span className="font-medium" style={{ color: r.c }}>{r.v}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 pt-4 border-t border-[rgba(59,130,246,0.15)] flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] tfx-pulse-line" />
          <span className="mono text-[10.5px] text-[#94A3B8]">Indicator active</span>
        </div>
      </div>
    </div>
  );
}
