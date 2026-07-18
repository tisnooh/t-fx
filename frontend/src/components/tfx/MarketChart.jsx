import React, { useEffect, useMemo, useRef, useState } from "react";

const CANDLES = [
  [34, 218, 203, 228, 196], [52, 204, 211, 196, 220], [70, 210, 190, 216, 184],
  [88, 190, 180, 198, 174], [106, 181, 190, 174, 198], [124, 190, 166, 198, 158],
  [142, 166, 151, 172, 144], [160, 151, 158, 144, 164], [178, 159, 138, 166, 130],
  [196, 138, 126, 144, 118], [214, 127, 137, 120, 145], [232, 136, 150, 128, 157],
  [250, 151, 141, 158, 134], [268, 141, 128, 148, 120], [286, 128, 115, 136, 108],
  [304, 115, 122, 108, 130], [322, 122, 101, 130, 94], [340, 101, 91, 108, 84],
  [358, 92, 104, 84, 112], [376, 104, 79, 112, 72],
];

const TAB_COPY = {
  structure: { eyebrow: "Market Structure", title: "Le contexte avant le signal", description: "Visualise les ruptures et les changements de dynamique pour conserver un scénario cohérent." },
  fvg: { eyebrow: "FVG", title: "Une zone à surveiller, pas une certitude", description: "Isole les déséquilibres pour préparer une zone d’intérêt avec plus de précision." },
  liquidity: { eyebrow: "Liquidity", title: "Identifier les niveaux visibles", description: "Repère les zones où le marché peut chercher de la liquidité avant une continuation ou un retournement." },
  orderBlock: { eyebrow: "Order Block", title: "Cartographier une zone de réaction", description: "Garde les order blocks visibles sans surcharger ton graphique." },
  scenarios: { eyebrow: "Scénarios", title: "Préparer deux lectures du marché", description: "Un scénario principal, une alternative, une invalidation et un objectif théorique — sans automatiser ta décision." },
};

const MARKETS = [
  { id: "forex", label: "Forex", symbol: "EURUSD", timeframe: "H1", price: "1.0842", context: "Session 24/5" },
  { id: "indices", label: "Indices", symbol: "NASDAQ", timeframe: "H1", price: "19 124", context: "Indice US" },
  { id: "crypto", label: "Crypto", symbol: "BTCUSD", timeframe: "H4", price: "67 820", context: "Marché 24/7" },
  { id: "actions", label: "Actions", symbol: "AAPL", timeframe: "D1", price: "224.31", context: "Action US" },
  { id: "metaux", label: "Métaux", symbol: "XAUUSD", timeframe: "H1", price: "2 341", context: "Or spot" },
  { id: "futures", label: "Futures", symbol: "NQ1!", timeframe: "H1", price: "19 086", context: "Contrat CME" },
];

export default function MarketChart({ activeTab = "structure", hero = false }) {
  const chartRef = useRef(null);
  const [marketIndex, setMarketIndex] = useState(0);
  const selectedMarket = MARKETS[marketIndex];
  const content = TAB_COPY[activeTab];
  const active = useMemo(() => ({
    structure: activeTab === "structure" || activeTab === "scenarios",
    fvg: activeTab === "fvg" || activeTab === "scenarios",
    liquidity: activeTab === "liquidity" || activeTab === "scenarios",
    orderBlock: activeTab === "orderBlock" || activeTab === "scenarios",
  }), [activeTab]);

  useEffect(() => {
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const interval = window.setInterval(() => setMarketIndex((current) => (current + 1) % MARKETS.length), 3600);
    return () => window.clearInterval(interval);
  }, [hero]);

  useEffect(() => {
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let cancelled = false;
    let context;
    (async () => {
      const { gsap } = await import("gsap");
      if (cancelled || !chartRef.current) return;
      context = gsap.context(() => {
        const timeline = gsap.timeline({ delay: 0.25 });
        timeline
          .fromTo("[data-chart-grid]", { opacity: 0 }, { opacity: 1, duration: 0.45 })
          .fromTo("[data-candle]", { opacity: 0, scaleY: 0.2, transformOrigin: "center bottom" }, { opacity: 1, scaleY: 1, duration: 0.06, stagger: 0.055 })
          .fromTo("[data-structure]", { opacity: 0, strokeDashoffset: 240 }, { opacity: 1, strokeDashoffset: 0, duration: 0.65 })
          .fromTo("[data-break]", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.3 })
          .fromTo("[data-fvg]", { opacity: 0, scaleX: 0.25, transformOrigin: "left" }, { opacity: 1, scaleX: 1, duration: 0.4 })
          .fromTo("[data-ob]", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35 })
          .fromTo("[data-liquidity]", { opacity: 0 }, { opacity: 1, duration: 0.3 })
          .fromTo("[data-scenarios]", { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.45 })
          .fromTo("[data-chart-panel]", { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: 0.45 });
        gsap.to("[data-price-dot]", { opacity: 0.45, duration: 1.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }, chartRef);
    })();
    return () => { cancelled = true; context?.revert(); };
  }, [hero]);

  return (
    <div ref={chartRef} className={`market-chart ${hero ? "market-chart--hero" : ""}`} aria-label="Interface de démonstration t_fx">
      <div className="market-chart__markets" role="group" aria-label="Choisir un exemple de marché">
        {MARKETS.map((market, index) => (
          <button key={market.id} type="button" className={index === marketIndex ? "is-active" : ""} onClick={() => setMarketIndex(index)} aria-pressed={index === marketIndex}>
            {market.label}
          </button>
        ))}
      </div>
      <div className="market-chart__bar">
        <div className="market-chart__window"><i /><i /><i /></div>
        <span className="market-chart__asset">{selectedMarket.symbol} <b>•</b> {selectedMarket.timeframe}</span>
        <span className="market-chart__demo">Interface de démonstration</span>
      </div>
      <div className="market-chart__body">
        <div className="market-chart__canvas">
          <svg viewBox="0 0 430 270" role="img" aria-label={`Graphique de démonstration ${selectedMarket.symbol} avec structure, FVG et order block`}>
            <defs>
              <linearGradient id="fvg-area" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#3b82f6" stopOpacity=".42"/><stop offset="1" stopColor="#3b82f6" stopOpacity=".04"/></linearGradient>
              <linearGradient id="ob-area" x1="0" x2="1" y1="0" y2="0"><stop stopColor="#7c3aed" stopOpacity=".34"/><stop offset="1" stopColor="#7c3aed" stopOpacity=".07"/></linearGradient>
            </defs>
            <g data-chart-grid>
              {[42, 78, 114, 150, 186, 222].map((y) => <line key={y} x1="18" x2="414" y1={y} y2={y} className="chart-grid" />)}
              {[48, 108, 168, 228, 288, 348].map((x) => <line key={x} x1={x} x2={x} y1="24" y2="244" className="chart-grid chart-grid--vertical" />)}
            </g>
            <g data-liquidity style={{ opacity: active.liquidity ? 1 : 0.16 }} className="chart-layer">
              <line x1="26" x2="400" y1="72" y2="72" className="chart-liquidity" />
              <text x="30" y="66" className="chart-label chart-label--violet">Liquidity</text>
              <line x1="26" x2="370" y1="216" y2="216" className="chart-liquidity" />
            </g>
            <g data-fvg style={{ opacity: active.fvg ? 1 : 0.13 }} className="chart-layer">
              <rect x="112" y="171" width="102" height="23" rx="2" fill="url(#fvg-area)" className="chart-zone" />
              <text x="118" y="166" className="chart-label chart-label--blue">FVG</text>
            </g>
            <g data-ob style={{ opacity: active.orderBlock ? 1 : 0.13 }} className="chart-layer">
              <rect x="244" y="130" width="94" height="23" rx="2" fill="url(#ob-area)" className="chart-zone chart-zone--violet" />
              <text x="250" y="125" className="chart-label chart-label--violet">Order Block</text>
            </g>
            <g data-structure style={{ opacity: active.structure ? 1 : 0.15 }}>
              <path d="M34 228 L70 184 L124 198 L178 130 L214 145 L268 120 L322 94 L376 72" className="chart-structure" />
              <text x="192" y="118" className="chart-label chart-label--blue">Market Structure</text>
            </g>
            <g data-break style={{ opacity: active.structure ? 1 : 0.15 }}>
              <circle cx="322" cy="94" r="5" className="chart-break" />
              <text x="330" y="90" className="chart-label chart-label--green">BOS</text>
            </g>
            <g>
              {CANDLES.map(([x, open, close, high, low], index) => {
                const up = close < open;
                return <g key={x} data-candle><line x1={x + 4} x2={x + 4} y1={high} y2={low} className={up ? "chart-wick chart-wick--up" : "chart-wick chart-wick--down"} /><rect x={x} y={Math.min(open, close)} width="8" height={Math.max(3, Math.abs(open - close))} rx="1" className={up ? "chart-candle chart-candle--up" : "chart-candle chart-candle--down"} /></g>;
              })}
            </g>
            <g data-scenarios style={{ opacity: activeTab === "scenarios" ? 1 : 0.22 }}>
              <path d="M312 108 C338 96 360 76 398 62" className="chart-scenario chart-scenario--main" />
              <path d="M312 108 C344 132 363 151 399 164" className="chart-scenario chart-scenario--alt" />
              <text x="365" y="58" className="chart-label chart-label--green">Target</text>
              <text x="365" y="177" className="chart-label chart-label--red">Invalidation</text>
              <text x="288" y="119" className="chart-label chart-label--blue">Entry Zone</text>
            </g>
            <g data-price-dot><rect x="374" y="72" width="42" height="15" rx="3" className="chart-price" /><text x="395" y="83" textAnchor="middle" className="chart-price-text">{selectedMarket.price}</text></g>
          </svg>
        </div>
        <aside className="market-chart__panel" data-chart-panel>
          <span className="eyebrow">t_fx / dashboard</span>
          <div><span>Bias</span><strong>Haussier</strong></div>
          <div><span>Zone</span><strong>Discount</strong></div>
          <div><span>Contexte</span><strong>{selectedMarket.context}</strong></div>
          <div><span>Setup</span><strong>En attente</strong></div>
          <p><i /> Démonstration illustrative</p>
        </aside>
      </div>
      <p className="market-chart__notice">Même logique visuelle sur plusieurs classes d’actifs. Les prix affichés sont illustratifs.</p>
      {!hero && <div className="market-chart__caption"><span>{content.eyebrow}</span><strong>{content.title}</strong><p>{content.description}</p></div>}
    </div>
  );
}
