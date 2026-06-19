import React from "react";
import { motion } from "framer-motion";
import { LineChart, MessageCircle, FileText, CalendarCheck } from "lucide-react";
import SectionHeader from "@/components/tfx/SectionHeader";

const ITEMS = [
  {
    icon: LineChart,
    title: "Indicateur TradingView privé",
    desc: "Visualise structure, FVG, Order Blocks, Fibonacci et sessions clés.",
  },
  {
    icon: MessageCircle,
    title: "Canal Telegram Premium",
    desc: "Reçois mes plans de marché, zones à surveiller et scénarios possibles.",
  },
  {
    icon: FileText,
    title: "Débriefs écrits",
    desc: "Comprends pourquoi un setup était valide, invalide ou à éviter.",
  },
  {
    icon: CalendarCheck,
    title: "Bilan hebdomadaire",
    desc: "Revue des zones, opportunités, erreurs fréquentes et conditions de marché.",
  },
];

export default function SolutionSection() {
  return (
    <section className="relative py-24 lg:py-32 bg-[#050608]/60 border-y border-[rgba(59,130,246,0.10)]" data-testid="solution-section">
      <div className="absolute inset-0 tfx-grid-bg-soft opacity-50 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="La structure"
          title="t_fx t'aide à structurer ton analyse."
          description="t_fx combine un indicateur TradingView privé, des analyses SMC/ICT et un canal Telegram Premium pour suivre un processus de lecture du marché plus clair."
          testId="solution-header"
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
                className="tfx-card p-6 relative overflow-hidden"
                data-testid={`solution-card-${i}`}
              >
                <div className="absolute -right-12 -top-12 w-32 h-32 rounded-full bg-[#3B82F6] opacity-10 blur-2xl" />
                <div className="relative w-11 h-11 rounded-xl grid place-items-center bg-gradient-to-br from-[#1E3A8A]/40 to-[#0B1120] border border-[rgba(59,130,246,0.4)] text-[#60A5FA]">
                  <Icon size={19} strokeWidth={1.8} />
                </div>
                <h3 className="relative mt-5 text-[17px] font-semibold tracking-tight text-white">{it.title}</h3>
                <p className="relative mt-2 text-[14.5px] text-[#94A3B8] leading-relaxed">{it.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
