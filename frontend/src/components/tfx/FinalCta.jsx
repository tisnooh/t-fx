import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { TELEGRAM_PUBLIC_URL } from "@/lib/tfxLinks";

export default function FinalCta() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" data-testid="finalcta-section">
      {/* Abstract chart background */}
      <div className="absolute inset-x-0 bottom-0 h-full pointer-events-none opacity-60">
        <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id="ctaLine" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.0" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="ctaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 320 L60 300 L120 310 L200 260 L280 270 L360 220 L440 240 L520 180 L600 200 L680 150 L760 170 L840 120 L920 140 L1000 90 L1080 110 L1200 60"
            stroke="url(#ctaLine)"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M0 320 L60 300 L120 310 L200 260 L280 270 L360 220 L440 240 L520 180 L600 200 L680 150 L760 170 L840 120 L920 140 L1000 90 L1080 110 L1200 60 L1200 400 L0 400 Z"
            fill="url(#ctaFill)"
          />
        </svg>
      </div>

      <div className="relative max-w-4xl mx-auto px-5 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="text-3xl sm:text-5xl lg:text-[60px] tracking-tight font-semibold text-white leading-[1.05]"
        >
          Commence par le <span className="text-[#3B82F6]">Telegram</span> gratuit.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 text-[16px] sm:text-[17px] text-[#94A3B8] leading-relaxed max-w-2xl mx-auto"
        >
          Rejoins le canal public pour découvrir mes analyses, mon style de
          trading et la façon dont je structure mes plans de marché.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center"
        >
          <a
            href={TELEGRAM_PUBLIC_URL}
            target="_blank"
            rel="noreferrer"
            className="tfx-btn-primary inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-[15px] font-medium"
            data-testid="finalcta-telegram"
          >
            Rejoindre le Telegram gratuit
            <ArrowRight size={16} />
          </a>
          <a
            href="#pricing"
            className="tfx-btn-secondary inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-[15px] font-medium"
            data-testid="finalcta-premium"
          >
            Voir t_fx Premium
            <ChevronRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
