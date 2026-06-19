import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Clock, Target, ShieldOff } from "lucide-react";
import SectionHeader from "@/components/tfx/SectionHeader";

const ITEMS = [
  {
    icon: AlertTriangle,
    title: "Mauvais biais HTF",
    desc: "Tu trades parfois contre la tendance principale.",
  },
  {
    icon: Clock,
    title: "Entrée trop tôt",
    desc: "Tu entres avant que le prix valide réellement la zone.",
  },
  {
    icon: Target,
    title: "Zones mal définies",
    desc: "FVG, Order Blocks ou niveaux Fibonacci mal placés.",
  },
  {
    icon: ShieldOff,
    title: "Gestion du risque floue",
    desc: "Stop, invalidation et objectifs pas assez clairs.",
  },
];

export default function ProblemSection() {
  return (
    <section className="relative py-24 lg:py-32" data-testid="problem-section">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="Le constat"
          title="Tu as peut-être une bonne stratégie, mais pas encore un cadre clair."
          description="Mauvais biais HTF, FVG mal sélectionné, Fibonacci tracé sur une impulsion faible, entrée trop tôt, stop émotionnel… Beaucoup d'erreurs viennent d'un manque de structure, pas seulement d'un manque de connaissances."
          testId="problem-header"
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ITEMS.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="tfx-card p-6"
                data-testid={`problem-card-${i}`}
              >
                <div className="w-10 h-10 rounded-xl grid place-items-center bg-[#0B1120] border border-[rgba(59,130,246,0.3)] text-[#3B82F6]">
                  <Icon size={18} strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 text-[17px] font-semibold tracking-tight text-white">{it.title}</h3>
                <p className="mt-2 text-[14.5px] text-[#94A3B8] leading-relaxed">{it.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
