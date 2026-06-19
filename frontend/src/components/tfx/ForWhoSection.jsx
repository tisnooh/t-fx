import React from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import SectionHeader from "@/components/tfx/SectionHeader";

const YES = [
  "Tu trades Forex ou indices",
  "Tu utilises SMC / ICT",
  "Tu veux mieux structurer tes analyses",
  "Tu veux suivre des plans de marché clairs",
  "Tu veux un outil visuel sur TradingView",
  "Tu acceptes que le risque fait partie du trading",
];

const NO = [
  "Tu veux un bouton magique",
  "Tu veux copier sans réfléchir",
  "Tu veux une garantie de gains",
  "Tu cherches du mentorat privé",
  "Tu refuses de gérer ton risque",
  "Tu veux trader sans plan",
];

export default function ForWhoSection() {
  return (
    <section className="relative py-24 lg:py-32" data-testid="forwho-section">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="Pour qui"
          title="Pour qui est fait t_fx ?"
          testId="forwho-header"
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="tfx-card p-7 sm:p-8"
            data-testid="forwho-yes"
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl grid place-items-center bg-[#22C55E]/15 border border-[#22C55E]/40 text-[#22C55E]">
                <Check size={18} strokeWidth={2.2} />
              </span>
              <h3 className="text-[17px] font-semibold tracking-tight text-white">{"C'est pour toi si :"}</h3>
            </div>
            <ul className="mt-6 space-y-3.5">
              {YES.map((i, idx) => (
                <li key={i} className="flex items-start gap-3 text-[14.5px] text-[#E2E8F0]" data-testid={`forwho-yes-${idx}`}>
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#22C55E] shrink-0" />
                  <span className="leading-snug">{i}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="tfx-card p-7 sm:p-8 border-[rgba(239,68,68,0.18)]"
            data-testid="forwho-no"
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl grid place-items-center bg-[#EF4444]/12 border border-[#EF4444]/35 text-[#F87171]">
                <X size={18} strokeWidth={2.2} />
              </span>
              <h3 className="text-[17px] font-semibold tracking-tight text-white">{"Ce n'est pas pour toi si :"}</h3>
            </div>
            <ul className="mt-6 space-y-3.5">
              {NO.map((i, idx) => (
                <li key={i} className="flex items-start gap-3 text-[14.5px] text-[#CBD5E1]" data-testid={`forwho-no-${idx}`}>
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#EF4444]/70 shrink-0" />
                  <span className="leading-snug">{i}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
