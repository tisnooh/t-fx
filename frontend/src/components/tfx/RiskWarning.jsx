import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export default function RiskWarning() {
  return (
    <section id="risk" className="relative py-20 lg:py-24" data-testid="risk-section">
      <div className="max-w-5xl mx-auto px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl p-7 sm:p-9 bg-[#0B1120] border border-[rgba(239,68,68,0.35)] overflow-hidden"
        >
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#EF4444] opacity-10 blur-3xl pointer-events-none" />
          <div className="relative flex items-start gap-4 sm:gap-5">
            <span className="w-11 h-11 rounded-xl grid place-items-center bg-[#EF4444]/15 border border-[#EF4444]/40 text-[#F87171] shrink-0">
              <AlertTriangle size={20} strokeWidth={1.8} />
            </span>
            <div>
              <h3 className="text-[20px] sm:text-2xl font-semibold tracking-tight text-white">
                Avertissement important
              </h3>
              <p className="mt-4 text-[15px] text-[#CBD5E1] leading-relaxed">
                Les contenus, analyses et outils proposés par t_fx sont fournis à
                titre éducatif et informatif uniquement. Ils ne constituent pas un
                conseil en investissement personnalisé. Le trading comporte un
                risque de perte en capital. Chaque utilisateur reste responsable
                de ses décisions.
              </p>
              <p className="mt-3 text-[13.5px] text-[#94A3B8] leading-relaxed">
                Aucune performance passée, analyse ou scénario de marché ne
                garantit un résultat futur.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
