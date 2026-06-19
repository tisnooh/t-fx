import React from "react";
import { motion } from "framer-motion";
import { CreditCard, ShoppingCart, AtSign, MessageCircle, KeyRound, Mail, Send, LineChart } from "lucide-react";
import SectionHeader from "@/components/tfx/SectionHeader";

const STEPS = [
  { icon: ShoppingCart, title: "Choisis ton offre" },
  { icon: CreditCard, title: "Effectue ton abonnement" },
  { icon: AtSign, title: "Envoie ton pseudo Telegram et TradingView" },
  { icon: MessageCircle, title: "Reçois l'accès au canal privé" },
  { icon: KeyRound, title: "Ton accès à l'indicateur est activé manuellement" },
];

export default function HowItWorks() {
  return (
    <section className="relative py-24 lg:py-32 bg-[#050608]/60 border-y border-[rgba(59,130,246,0.10)]" data-testid="how-section">
      <div className="absolute inset-0 tfx-grid-bg-soft opacity-40 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="Le process"
          title="Comment accéder à t_fx Premium ?"
          testId="how-header"
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-12 items-start">
          {/* Steps */}
          <ol className="space-y-4" data-testid="how-steps">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="tfx-card p-5 flex items-center gap-5"
                  data-testid={`how-step-${i}`}
                >
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="mono text-[12px] text-[#3B82F6] w-7">0{i + 1}</span>
                    <span className="w-11 h-11 rounded-xl grid place-items-center bg-[#0B1120] border border-[rgba(59,130,246,0.35)] text-[#60A5FA]">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                  </div>
                  <p className="text-[15px] sm:text-[15.5px] text-[#E2E8F0] leading-snug">{s.title}</p>
                </motion.li>
              );
            })}
          </ol>

          {/* Prepare card (visual only) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="tfx-glass rounded-2xl p-6 sm:p-7"
            data-testid="how-prepare"
          >
            <p className="mono text-[10.5px] uppercase tracking-[0.2em] text-[#3B82F6]">
              {"Après paiement, prépare :"}
            </p>
            <div className="mt-5 space-y-3.5">
              {[
                { Icon: Mail, label: "Email", value: "ton@email.com" },
                { Icon: Send, label: "Pseudo Telegram", value: "@ton_pseudo" },
                { Icon: LineChart, label: "Pseudo TradingView", value: "ton_pseudo_tv" },
              ].map(({ Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0B1120] border border-[rgba(59,130,246,0.2)]"
                >
                  <Icon size={15} className="text-[#60A5FA]" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] mono text-[#64748B] uppercase tracking-wider">{label}</p>
                    <p className="text-[14px] text-[#E2E8F0] mono truncate">{value}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[12.5px] text-[#94A3B8] leading-relaxed">
              {"Tes informations restent confidentielles et servent uniquement à activer ton accès au canal et à l'indicateur TradingView."}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
