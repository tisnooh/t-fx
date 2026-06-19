import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "@/components/tfx/Logo";
import { TELEGRAM_PUBLIC_URL, PAYMENT_BETA_URL } from "@/lib/tfxLinks";

const NAV = [
  { label: "Accueil", id: "hero" },
  { label: "Indicateur", id: "indicateur" },
  { label: "Premium", id: "pricing" },
  { label: "Méthode", id: "methode" },
  { label: "FAQ", id: "faq" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "backdrop-blur-xl bg-[#030712]/70 border-b border-[rgba(59,130,246,0.15)]" : "bg-transparent"
      }`}
      data-testid="tfx-header"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between">
        <button onClick={() => handleNav("hero")} className="flex items-center" data-testid="header-logo-btn">
          <Logo size={26} />
        </button>

        <nav className="hidden lg:flex items-center gap-8" data-testid="header-nav">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className="text-[14px] text-[#94A3B8] hover:text-white transition-colors"
              data-testid={`nav-${item.id}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={TELEGRAM_PUBLIC_URL}
            target="_blank"
            rel="noreferrer"
            className="tfx-btn-secondary px-4 py-2 rounded-full text-[13.5px] font-medium"
            data-testid="header-telegram-btn"
          >
            Telegram gratuit
          </a>
          <a
            href={PAYMENT_BETA_URL}
            target="_blank"
            rel="noreferrer"
            className="tfx-btn-primary px-4 py-2 rounded-full text-[13.5px] font-medium"
            data-testid="header-premium-btn"
          >
            Rejoindre Premium
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden w-10 h-10 grid place-items-center rounded-full border border-[rgba(59,130,246,0.25)] bg-[#0B1120]/70"
          data-testid="header-mobile-toggle"
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-[rgba(59,130,246,0.15)] bg-[#030712]/95 backdrop-blur-xl"
            data-testid="mobile-menu"
          >
            <div className="px-5 py-5 flex flex-col gap-1">
              {NAV.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className="text-left px-3 py-3 rounded-lg text-[15px] text-[#E2E8F0] hover:bg-white/5"
                  data-testid={`mobile-nav-${item.id}`}
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-3 flex flex-col gap-2.5">
                <a
                  href={TELEGRAM_PUBLIC_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="tfx-btn-secondary w-full text-center py-3 rounded-full text-[14px] font-medium"
                  data-testid="mobile-telegram-btn"
                >
                  Telegram gratuit
                </a>
                <a
                  href={PAYMENT_BETA_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="tfx-btn-primary w-full text-center py-3 rounded-full text-[14px] font-medium"
                  data-testid="mobile-premium-btn"
                >
                  Rejoindre Premium
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
