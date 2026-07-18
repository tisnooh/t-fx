import React, { useEffect, useMemo, useRef, useState } from "react";

const CANDLES = [
  [32, 216, 201, 224, 194], [50, 201, 208, 193, 216], [68, 208, 187, 214, 181],
  [86, 187, 176, 194, 169], [104, 176, 185, 169, 192], [122, 185, 160, 192, 153],
  [140, 160, 147, 167, 139], [158, 147, 157, 139, 164], [176, 157, 134, 164, 126],
  [194, 134, 121, 141, 114], [212, 121, 133, 114, 140], [230, 133, 146, 126, 153],
  [248, 146, 137, 153, 130], [266, 137, 123, 144, 116], [284, 123, 111, 130, 104],
  [302, 111, 120, 104, 127], [320, 120, 98, 127, 91], [338, 98, 89, 105, 81],
  [356, 89, 102, 81, 109], [374, 102, 76, 109, 69],
];

const MARKETS = [
  { id: "forex", label: "Forex", symbol: "EURUSD", timeframe: "H1", price: "1.0842" },
  { id: "indices", label: "Indices", symbol: "NASDAQ", timeframe: "H1", price: "19 124" },
  { id: "crypto", label: "Crypto", symbol: "BTCUSD", timeframe: "H4", price: "67 820" },
  { id: "actions", label: "Actions", symbol: "AAPL", timeframe: "D1", price: "224.31" },
  { id: "metaux", label: "Métaux", symbol: "XAUUSD", timeframe: "H1", price: "2 341" },
  { id: "futures", label: "Futures", symbol: "NQ1!", timeframe: "H1", price: "19 086" },
];

const TAB_COPY = {
  overview: { eyebrow: "t_fx Context", title: "Le contexte multi-timeframe en un regard", description: "Réunis les biais précédents, les FVG et les niveaux de liquidité utiles dans une seule interface TradingView." },
  fvg: { eyebrow: "Fair Value Gaps", title: "Suivre les déséquilibres encore actifs", description: "Affiche les FVG bullish et bearish, avec longueur, couleurs et mitigation par clôture ou par mèches." },
  daily: { eyebrow: "Daily Liquidity", title: "Previous Day High / Low", description: "Projette PDH et PDL depuis leur bougie d’origine afin de visualiser la liquidité journalière précédente." },
  weekly: { eyebrow: "Weekly Liquidity", title: "Previous Week High / Low", description: "Affiche PWH et PWL avec leurs couleurs, styles et épaisseurs personnalisables." },
  monthly: { eyebrow: "Monthly Liquidity", title: "Previous Month High / Low", description: "Active PMH et PML lorsque tu veux ajouter le contexte de liquidité mensuel au graphique." },
  equal: { eyebrow: "Equal Highs / Equal Lows", title: "Le dernier EQH et EQL actifs", description: "Repère les derniers niveaux d’égalité encore valides avec une tolérance réglable en ticks ou en ATR." },
};

const isVisible = (activeTab, layer) => activeTab === "overview" || activeTab === layer;

export default function MarketChart({ activeTab = "overview", hero = false }) {
  const chartRef = useRef(null);
  const [marketIndex, setMarketIndex] = useState(0);
  const selectedMarket = MARKETS[marketIndex];
  const content = TAB_COPY[activeTab] || TAB_COPY.overview;
  const layerOpacity = useMemo(() => ({
    fvg: isVisible(activeTab, "fvg") ? 1 : 0.12,
    daily: isVisible(activeTab, "daily") ? 1 : 0.12,
    weekly: isVisible(activeTab, "weekly") ? 1 : 0.12,
    monthly: isVisible(activeTab, "monthly") ? 1 : 0.12,
    equal: isVisible(activeTab, "equal") ? 1 : 0.12,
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
        const timeline = gsap.timeline({ delay: 0.2 });
        timeline
          .fromTo("[data-chart-grid]", { opacity: 0 }, { opacity: 1, duration: 0.4 })
          .fromTo("[data-candle]", { opacity: 0, scaleY: 0.2, transformOrigin: "center bottom" }, { opacity: 1, scaleY: 1, duration: 0.06, stagger: 0.045 })
          .fromTo("[data-fvg]", { opacity: 0, scaleX: 0.25, transformOrigin: "left" }, { opacity: 1, scaleX: 1, duration: 0.4 })
          .fromTo("[data-daily]", { opacity: 0, strokeDashoffset: 120 }, { opacity: 1, strokeDashoffset: 0, duration: 0.35 })
          .fromTo("[data-weekly]", { opacity: 0 }, { opacity: 1, duration: 0.3 })
          .fromTo("[data-monthly]", { opacity: 0 }, { opacity: 1, duration: 0.3 })
          .fromTo("[data-equal]", { opacity: 0 }, { opacity: 1, duration: 0.3 })
          .fromTo("[data-chart-panel]", { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: 0.4 });
        gsap.to("[data-price-dot]", { opacity: 0.5, duration: 1.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }, chartRef);
    })();
    return () => { cancelled = true; context?.revert(); };
  }, [hero]);

  return (
    <div ref={chartRef} className={`market-chart ${hero ? "market-chart--hero" : ""}`} aria-label="Démonstration de l’indicateur t_fx Context">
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
        <span className="market-chart__demo">t_fx Context — démonstration</span>
      </div>
      <div className="market-chart__body">
        <div className="market-chart__canvas">
          <svg viewBox="0 0 430 270" role="img" aria-label={`Démonstration ${selectedMarket.symbol} avec FVG, PDH, PDL, PWH, PWL, PMH, PML, EQH et EQL`}>
            <g data-chart-grid>
              {[42, 78, 114, 150, 186, 222].map((y) => <line key={y} x1="18" x2="414" y1={y} y2={y} className="chart-grid" />)}
              {[48, 108, 168, 228, 288, 348].map((x) => <line key={x} x1={x} x2={x} y1="24" y2="244" className="chart-grid chart-grid--vertical" />)}
            </g>
            <g data-monthly style={{ opacity: layerOpacity.monthly }} className="chart-layer">
              <line x1="20" x2="414" y1="42" y2="42" className="context-level context-level--monthly" />
              <text x="24" y="37" className="context-label context-label--monthly">PMH</text>
              <line x1="20" x2="414" y1="232" y2="232" className="context-level context-level--monthly" />
              <text x="24" y="227" className="context-label context-label--monthly">PML</text>
            </g>
            <g data-weekly style={{ opacity: layerOpacity.weekly }} className="chart-layer">
              <line x1="58" x2="414" y1="65" y2="65" className="context-level context-level--weekly" />
              <text x="62" y="60" className="context-label context-label--weekly">PWH</text>
              <line x1="50" x2="414" y1="210" y2="210" className="context-level context-level--weekly" />
              <text x="54" y="205" className="context-label context-label--weekly">PWL</text>
            </g>
            <g data-daily style={{ opacity: layerOpacity.daily }} className="chart-layer">
              <line x1="118" x2="414" y1="91" y2="91" className="context-level context-level--daily" />
              <text x="122" y="86" className="context-label context-label--daily">PDH</text>
              <line x1="92" x2="414" y1="184" y2="184" className="context-level context-level--daily" />
              <text x="96" y="179" className="context-label context-label--daily">PDL</text>
            </g>
            <g data-fvg style={{ opacity: layerOpacity.fvg }} className="chart-layer">
              <rect x="116" y="153" width="102" height="22" rx="2" className="context-fvg context-fvg--bullish" />
              <text x="190" y="167" className="context-fvg-label context-fvg-label--bullish">FVG</text>
              <rect x="254" y="104" width="94" height="20" rx="2" className="context-fvg context-fvg--bearish" />
              <text x="322" y="117" className="context-fvg-label context-fvg-label--bearish">FVG</text>
            </g>
            <g data-equal style={{ opacity: layerOpacity.equal }} className="chart-layer">
              <line x1="248" x2="414" y1="78" y2="78" className="context-level context-level--eqh" />
              <text x="385" y="73" className="context-label context-label--eqh">EQH</text>
              <line x1="36" x2="238" y1="199" y2="199" className="context-level context-level--eql" />
              <text x="208" y="194" className="context-label context-label--eql">EQL</text>
            </g>
            <g>
              {CANDLES.map(([x, open, close, high, low]) => {
                const up = close < open;
                return <g key={x} data-candle><line x1={x + 4} x2={x + 4} y1={high} y2={low} className={up ? "chart-wick chart-wick--up" : "chart-wick chart-wick--down"} /><rect x={x} y={Math.min(open, close)} width="8" height={Math.max(3, Math.abs(open - close))} rx="1" className={up ? "chart-candle chart-candle--up" : "chart-candle chart-candle--down"} /></g>;
              })}
            </g>
            <g data-price-dot><rect x="372" y="126" width="44" height="15" rx="3" className="chart-price" /><text x="394" y="137" textAnchor="middle" className="chart-price-text">{selectedMarket.price}</text></g>
          </svg>
        </div>
        <aside className="market-chart__panel context-dashboard" data-chart-panel>
          <strong className="context-dashboard__title">t_fx CONTEXT</strong>
          <div><span>Previous Daily Bias</span><strong className="is-bullish">Bullish</strong></div>
          <div><span>Previous Weekly Bias</span><strong className="is-bearish">Bearish</strong></div>
          <div><span>Global Context</span><strong className="is-mixed">Mixed</strong></div>
        </aside>
      </div>
      <p className="market-chart__notice">Reproduction visuelle de t_fx Context. Données et prix illustratifs, aucun signal d’achat ou de vente.</p>
      {!hero && <div className="market-chart__caption"><span>{content.eyebrow}</span><strong>{content.title}</strong><p>{content.description}</p></div>}
    </div>
  );
}
