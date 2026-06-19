import React from "react";
import { motion } from "framer-motion";
import { XCircle } from "lucide-react";
import SectionHeader from "@/components/tfx/SectionHeader";

const ITEMS = [
  "Pas de promesse de gain",
  "Pas de mentorat privé",
  "Pas de gestion de compte",
];

export default function TransparencySection() {
  return (
    <section className="relative py-24 lg:py-32" data-testid="transparency-section">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="Transparence"
          title="Ce que t_fx n'est pas"
          description="t_fx n'est pas un service de copy trading, ni un robot automatique, ni une promesse de performance. L'objectif est de partager un cadre d'analyse, des zones de marché et un outil visuel pour mieux structurer tes décisions."
          testId="transparency-header"
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {ITEMS.map((it, i) => (
            <motion.div
              key={it}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="tfx-card p-6 flex items-start gap-4"
              data-testid={`transparency-card-${i}`}
            >
              <span className="w-10 h-10 rounded-xl grid place-items-center bg-[#0B1120] border border-[rgba(148,163,184,0.25)] text-[#94A3B8] shrink-0">
                <XCircle size={18} strokeWidth={1.8} />
              </span>
              <p className="text-[15.5px] font-medium text-white leading-snug pt-2">{it}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
