import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import SectionHeader from "@/components/tfx/SectionHeader";

const QA = [
  { q: "Est-ce que t_fx est un robot de trading ?", a: "Non. t_fx est un outil d'aide à l'analyse. Il ne trade pas automatiquement." },
  { q: "Est-ce que je dois copier les trades ?", a: "Non. Les analyses sont éducatives et informatives. Chaque utilisateur reste responsable de ses décisions." },
  { q: "Est-ce qu'il y a du mentorat ?", a: "Non. L'offre ne contient pas de coaching privé ni d'appels individuels." },
  { q: "Quels marchés sont suivis ?", a: "Principalement Forex et indices, notamment EURUSD, S&P500 et NASDAQ selon les opportunités." },
  { q: "Est-ce compatible avec TradingView ?", a: "Oui, l'indicateur est prévu pour TradingView." },
  { q: "Comment obtenir l'accès à l'indicateur ?", a: "Après abonnement, tu transmets ton pseudo TradingView. L'accès est ensuite activé manuellement." },
  { q: "Est-ce qu'il y a une garantie de résultats ?", a: "Non. Le trading comporte un risque de perte en capital." },
  { q: "Puis-je commencer gratuitement ?", a: "Oui. Le canal Telegram gratuit permet de découvrir les analyses avant de rejoindre le Premium." },
];

function Item({ item, isOpen, onToggle, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: index * 0.03 }}
      className={`tfx-card overflow-hidden ${isOpen ? "border-[rgba(59,130,246,0.55)]" : ""}`}
      data-testid={`faq-item-${index}`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left"
        aria-expanded={isOpen}
        data-testid={`faq-toggle-${index}`}
      >
        <span className="text-[15.5px] sm:text-[16px] font-medium text-white pr-2">{item.q}</span>
        <span
          className={`shrink-0 w-8 h-8 rounded-full grid place-items-center border transition-transform duration-300 ${
            isOpen
              ? "bg-[#3B82F6] border-[#60A5FA] text-white rotate-45"
              : "bg-[#0B1120] border-[rgba(59,130,246,0.3)] text-[#94A3B8]"
          }`}
        >
          <Plus size={15} strokeWidth={2.2} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <div className="px-5 sm:px-6 pb-6 text-[14.5px] text-[#94A3B8] leading-relaxed">
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative py-24 lg:py-32 bg-[#050608]/60 border-y border-[rgba(59,130,246,0.10)]" data-testid="faq-section">
      <div className="relative max-w-4xl mx-auto px-5 lg:px-8">
        <SectionHeader eyebrow="Questions" title="FAQ" testId="faq-header" />

        <div className="mt-12 space-y-3" data-testid="faq-list">
          {QA.map((item, i) => (
            <Item
              key={item.q}
              item={item}
              index={i}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
