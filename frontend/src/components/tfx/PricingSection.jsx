import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/tfx/SectionHeader";
import { TELEGRAM_PUBLIC_URL, PAYMENT_BETA_URL, PAYMENT_PREMIUM_URL } from "@/lib/tfxLinks";

const PLANS = [
  {
    name: "Telegram gratuit",
    badge: null,
    price: "0",
    period: "€",
    description: "Découvre mon style d'analyse avant de rejoindre le Premium.",
    features: ["Analyses simples", "Biais du jour", "Résultats publics", "Contenu éducatif"],
    cta: "Rejoindre gratuitement",
    href: TELEGRAM_PUBLIC_URL,
    variant: "ghost",
    testId: "pricing-free",
  },
  {
    name: "t_fx Premium Beta",
    badge: "20 premiers membres",
    price: "19",
    period: "€/mois",
    description: "Accès bêta pour les premiers membres pendant le lancement.",
    features: [
      "Canal Telegram privé",
      "Indicateur TradingView privé",
      "Analyses détaillées",
      "Zones FVG / Order Blocks",
      "Plans Forex & indices",
      "Débriefs écrits",
      "Bilan hebdomadaire",
    ],
    cta: "Rejoindre la Beta",
    href: PAYMENT_BETA_URL,
    variant: "primary",
    testId: "pricing-beta",
  },
  {
    name: "t_fx Premium",
    badge: "Offre standard",
    price: "29",
    period: "€/mois",
    description: "L'offre complète après la période bêta.",
    features: [
      "Accès Telegram Premium",
      "Accès indicateur TradingView",
      "Analyses SMC/ICT",
      "Alertes de zones",
      "Bilan hebdomadaire",
      "Mises à jour de l'indicateur",
    ],
    cta: "Rejoindre Premium",
    href: PAYMENT_PREMIUM_URL,
    variant: "outline",
    testId: "pricing-premium",
  },
];

function PlanCard({ plan, index }) {
  const isFeatured = plan.variant === "primary";
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`relative rounded-2xl p-7 sm:p-8 flex flex-col ${
        isFeatured
          ? "tfx-glow-blue border-2 border-[rgba(59,130,246,0.65)] bg-gradient-to-b from-[#0B1B3D] to-[#0B1120]"
          : "tfx-card"
      }`}
      data-testid={plan.testId}
    >
      {plan.badge && (
        <span
          className={`absolute -top-3 left-7 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] mono uppercase tracking-wider ${
            isFeatured
              ? "bg-[#3B82F6] text-white border border-[#60A5FA]"
              : "bg-[#0B1120] text-[#94A3B8] border border-[rgba(148,163,184,0.25)]"
          }`}
        >
          {isFeatured && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
          {plan.badge}
        </span>
      )}

      <div>
        <h3 className="text-[17px] font-medium tracking-tight text-white">{plan.name}</h3>
        <div className="mt-4 flex items-baseline gap-1.5">
          <span className="text-5xl lg:text-[56px] font-semibold tracking-tight text-white leading-none">
            {plan.price}
          </span>
          <span className="text-[15px] text-[#94A3B8] mono">{plan.period}</span>
        </div>
        <p className="mt-3 text-[14px] text-[#94A3B8] leading-relaxed">{plan.description}</p>
      </div>

      <ul className="mt-7 space-y-3 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-[14px] text-[#E2E8F0]">
            <span
              className={`mt-0.5 w-4.5 h-4.5 w-[18px] h-[18px] rounded-md grid place-items-center shrink-0 ${
                isFeatured
                  ? "bg-[#3B82F6]/25 text-[#93C5FD] border border-[rgba(59,130,246,0.5)]"
                  : "bg-[#0B1120] text-[#60A5FA] border border-[rgba(59,130,246,0.3)]"
              }`}
            >
              <Check size={11} strokeWidth={2.6} />
            </span>
            <span className="leading-snug">{f}</span>
          </li>
        ))}
      </ul>

      <a
        href={plan.href}
        target="_blank"
        rel="noreferrer"
        className={`mt-8 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-[14px] font-medium ${
          isFeatured ? "tfx-btn-primary" : "tfx-btn-secondary"
        }`}
        data-testid={`${plan.testId}-cta`}
      >
        {plan.cta}
        <ArrowRight size={15} />
      </a>
    </motion.div>
  );
}

export default function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32" data-testid="pricing-section">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="Les offres"
          title="Choisis ton accès"
          description="Commence gratuitement sur Telegram, puis passe en Premium si tu veux accéder à l'indicateur privé et aux analyses détaillées."
          testId="pricing-header"
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((p, i) => (
            <PlanCard key={p.name} plan={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
