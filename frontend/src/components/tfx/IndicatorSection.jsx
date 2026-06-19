import React from "react";
import { motion } from "framer-motion";
import { Check, Info } from "lucide-react";
import SectionHeader from "@/components/tfx/SectionHeader";
import DashboardMockup from "@/components/tfx/DashboardMockup";

const FEATURES = [
  "Détection des FVG",
  "Zones Order Blocks",
  "Structure BOS / CHoCH",
  "Zones Premium / Discount",
  "Fibonacci sur impulsion",
  "Sessions London / New York",
  "Alertes de retour en zone",
  "Dashboard tendance : Bullish / Bearish / Range",
];

export default function IndicatorSection() {
  return (
    <section id="indicateur" className="relative py-24 lg:py-32" data-testid="indicator-section">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="L'indicateur"
          title="Un indicateur conçu pour une lecture SMC/ICT claire."
          description="L'indicateur t_fx ne remplace pas ton analyse. Il sert à visualiser plus clairement les zones importantes et à mieux structurer tes décisions."
          testId="indicator-header"
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-start">
          {/* Features list */}
          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            data-testid="indicator-features"
          >
            {FEATURES.map((f, i) => (
              <li
                key={f}
                className="tfx-card px-4 py-3.5 flex items-start gap-3"
                data-testid={`indicator-feature-${i}`}
              >
                <span className="mt-0.5 w-5 h-5 rounded-md grid place-items-center bg-[#1E3A8A]/40 border border-[rgba(59,130,246,0.4)] text-[#60A5FA] shrink-0">
                  <Check size={12} strokeWidth={2.4} />
                </span>
                <span className="text-[14px] text-[#E2E8F0] leading-snug">{f}</span>
              </li>
            ))}
          </motion.ul>

          {/* Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            <DashboardMockup />
          </motion.div>
        </div>

        {/* Important note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 inline-flex items-start gap-3 px-5 py-4 rounded-2xl bg-[#0B1120] border border-[rgba(59,130,246,0.25)] max-w-2xl"
          data-testid="indicator-note"
        >
          <span className="w-8 h-8 rounded-lg grid place-items-center bg-[#1E3A8A]/40 text-[#60A5FA] shrink-0">
            <Info size={16} />
          </span>
          <p className="text-[14.5px] text-[#CBD5E1] leading-relaxed">
            {"Ce n'est pas un robot de trading. C'est un outil d'aide à l'analyse."}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
