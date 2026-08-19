import React from "react";
import Logo from "@/components/tfx/Logo";
import { TELEGRAM_PUBLIC_URL, CONTACT_URL, INSTAGRAM_URL } from "@/lib/tfxLinks";

const LINKS = [
  { label: "Telegram gratuit", href: TELEGRAM_PUBLIC_URL, external: true },
  { label: "Instagram", href: INSTAGRAM_URL, external: true },
  { label: "Premium", href: "#pricing", external: false },
  { label: "FAQ", href: "#faq", external: false },
  { label: "Avertissement risque", href: "#risk", external: false },
  { label: "Contact", href: CONTACT_URL, external: true },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[rgba(59,130,246,0.15)] bg-[#030712]" data-testid="footer">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-12">
          <div>
            <Logo size={28} />
            <p className="mt-5 text-[14.5px] text-[#94A3B8] leading-relaxed max-w-md">
              Analyses SMC/ICT, indicateur TradingView privé et plans de marché
              Forex &amp; indices.
            </p>
          </div>

          <div>
            <p className="mono text-[11px] uppercase tracking-[0.18em] text-[#64748B]">Navigation</p>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.external ? "_blank" : undefined}
                    rel={l.external ? "noreferrer" : undefined}
                    className="text-[14px] text-[#CBD5E1] hover:text-white transition-colors"
                    data-testid={`footer-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[rgba(59,130,246,0.12)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[12.5px] text-[#64748B]">© 2026 t_fx. Tous droits réservés.</p>
          <p className="text-[11.5px] text-[#475569] mono">
            Trading = risque de perte en capital. Contenus éducatifs.
          </p>
        </div>
      </div>
    </footer>
  );
}
