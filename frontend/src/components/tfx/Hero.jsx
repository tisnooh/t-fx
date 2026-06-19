import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import TradingMockup from "@/components/tfx/TradingMockup";
import { TELEGRAM_PUBLIC_URL, PAYMENT_BETA_URL } from "@/lib/tfxLinks";

const TRUST_POINTS = [
  "Analyses SMC/ICT",
  "Plans de marché",
  "Indicateur privé",
  "Contenu éducatif",
];

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 lg:pt-40 pb-20 lg:pb-28" data-testid="hero-section">
      <div className="absolute inset-0 tfx-grid-bg pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-14 items-center">
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] mono tracking-wider text-[#93C5FD] bg-[#0B1120] border border-[rgba(59,130,246,0.3)]"
            data-testid="hero-badge"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] tfx-pulse-line" />
            SMC/ICT · Forex &amp; indices · TradingView
          </span>

          <h1
            className="mt-6 text-[44px] sm:text-6xl lg:text-[80px] leading-[0.95] tracking-tight font-semibold"
            data-testid="hero-title"
          >
            t<span className="text-[#3B82F6]">_</span>fx
          </h1>

          <p
            className="mt-5 text-[19px] sm:text-2xl text-[#E2E8F0] max-w-xl leading-snug font-medium"
            data-testid="hero-subtitle"
          >
            Analyse SMC/ICT + indicateur TradingView privé.
          </p>

          <p className="mt-5 text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#94A3B8] max-w-xl">
            Accède à mes analyses Forex &amp; indices, mes zones FVG / Order Blocks,
            mes niveaux Fibonacci et mon indicateur TradingView privé pour mieux
            structurer tes plans de marché.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href={TELEGRAM_PUBLIC_URL}
              target="_blank"
              rel="noreferrer"
              className="tfx-btn-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[14.5px] font-medium"
              data-testid="hero-cta-telegram"
            >
              Rejoindre le Telegram gratuit
              <ArrowRight size={16} />
            </a>
            <a
              href="#pricing"
              className="tfx-btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[14.5px] font-medium"
              data-testid="hero-cta-premium"
            >
              Voir t_fx Premium
              <ChevronRight size={16} />
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3" data-testid="hero-trust-points">
            {TRUST_POINTS.map((t) => (
              <li key={t} className="flex items-center gap-2 text-[13px] text-[#94A3B8]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                {t}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right: mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        >
          <TradingMockup />
        </motion.div>
      </div>

      {/* Ticker pairs */}
      <div className="relative mt-16 lg:mt-24 border-y border-[rgba(59,130,246,0.15)] bg-[#050608]/60 overflow-hidden">
        <div className="flex tfx-ticker whitespace-nowrap py-3">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex items-center gap-10 px-6 mono text-[12.5px] text-[#94A3B8]">
              {["EURUSD 1.08423", "GBPUSD 1.27114", "S&P500 5,432.10", "NASDAQ 19,124.5", "USDJPY 156.32", "XAUUSD 2,341.8", "DAX40 18,512", "BTCUSD 67,820"].map((p) => (
                <span key={`${dup}-${p}`} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#3B82F6]" />
                  {p}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
