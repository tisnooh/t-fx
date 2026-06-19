import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "@/components/tfx/SectionHeader";

const STEPS = [
  { n: "01", title: "Biais HTF", desc: "Identifier la tendance principale et le contexte du marché." },
  { n: "02", title: "Impulsion claire", desc: "Attendre un déplacement propre avec structure visible." },
  { n: "03", title: "Fibonacci sur l'impulsion", desc: "Repérer la zone de retracement intéressante." },
  { n: "04", title: "Zone FVG / Order Block", desc: "Chercher une confluence avec une zone institutionnelle." },
  { n: "05", title: "Invalidation + gestion du risque", desc: "Définir où le scénario est faux avant de penser au gain." },
];

export default function MethodSection() {
  return (
    <section id="methode" className="relative py-24 lg:py-32 bg-[#050608]/60 border-y border-[rgba(59,130,246,0.10)]" data-testid="method-section">
      <div className="absolute inset-0 tfx-grid-bg-soft opacity-40 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="La méthode"
          title="Ma méthode de lecture du marché"
          description="Mon approche repose sur le SMC/ICT, le suivi de tendance, les FVG, les Order Blocks et les retracements Fibonacci sur impulsion. L'objectif est d'attendre des zones propres, pas de multiplier les trades."
          testId="method-header"
        />

        {/* Desktop horizontal timeline */}
        <div className="mt-16 hidden lg:block">
          <div className="relative">
            {/* connecting line */}
            <div className="absolute top-7 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(59,130,246,0.45)] to-transparent" />
            <div className="grid grid-cols-5 gap-5">
              {STEPS.map((s, i) => (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="relative"
                  data-testid={`method-step-${i}`}
                >
                  <div className="mx-auto w-14 h-14 rounded-full grid place-items-center bg-[#0B1120] border border-[rgba(59,130,246,0.45)] text-[#60A5FA] mono text-[13px] tfx-glow-soft">
                    {s.n}
                  </div>
                  <h3 className="mt-5 text-center text-[16px] font-semibold tracking-tight text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-center text-[13.5px] text-[#94A3B8] leading-relaxed px-2">
                    {s.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="mt-12 lg:hidden relative">
          <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[rgba(59,130,246,0.4)] to-transparent" />
          <div className="space-y-6">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="relative pl-20"
                data-testid={`method-step-mobile-${i}`}
              >
                <div className="absolute left-0 top-0 w-14 h-14 rounded-full grid place-items-center bg-[#0B1120] border border-[rgba(59,130,246,0.45)] text-[#60A5FA] mono text-[12.5px]">
                  {s.n}
                </div>
                <h3 className="text-[17px] font-semibold tracking-tight text-white">{s.title}</h3>
                <p className="mt-1.5 text-[14.5px] text-[#94A3B8] leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
