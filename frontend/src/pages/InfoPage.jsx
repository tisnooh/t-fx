import React, { useState } from "react";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import Logo from "@/components/tfx/Logo";
import { siteConfig } from "@/lib/siteConfig";
import { trackEvent } from "@/lib/analytics";

const pages = {
  indicator: ["L’indicateur t_fx", "Une démonstration pédagogique de l’environnement visuel t_fx. Les zones et scénarios affichés restent des supports d’analyse ; ils ne constituent ni un ordre ni une recommandation personnalisée."],
  pro: ["t_fx Pro", "L’accès Pro réunit l’indicateur TradingView, les analyses Premium, les guides et les mises à jour selon les conditions applicables."],
  "legal-notice": ["Mentions légales", "Les informations relatives à l’éditeur, l’hébergeur et aux modalités de contact doivent être complétées et validées avant commercialisation."],
  terms: ["Conditions générales", "Les conditions d’accès, d’abonnement, d’annulation et de fourniture du service doivent être validées juridiquement avant publication."],
  privacy: ["Politique de confidentialité", "Aucune donnée personnelle n’est transmise par cette démonstration. Configurez votre outil d’emailing et votre politique de conservation avant toute collecte."],
  "risk-warning": ["Avertissement sur les risques", "Le trading comporte un risque de perte. Les contenus t_fx sont éducatifs et informatifs : ils ne constituent pas un conseil en investissement ni une garantie de performance."],
  "refund-policy": ["Politique de remboursement", "Les modalités de remboursement applicables doivent être définies par le responsable du service avant toute vente."],
};

export function InfoPage({ page }) {
  const [title, copy] = pages[page] || pages.pro;
  return <main className="simple-page"><a href="/" className="simple-page__brand"><Logo size={28} /></a><section><a href="/" className="simple-page__back"><ArrowLeft size={16} />Retour à l’accueil</a><span className="eyebrow">t_fx / information</span><h1>{title}</h1><p>{copy}</p>{page === "pro" && <a className="btn btn--primary" href={siteConfig.proCheckoutUrl}>Accéder à t_fx Pro</a>}</section></main>;
}

export function ThankYouPage() {
  return <main className="simple-page"><a href="/" className="simple-page__brand"><Logo size={28} /></a><section><CheckCircle2 size={34} className="simple-page__icon" /><span className="eyebrow">Confirmation</span><h1>Merci, votre demande a bien été prise en compte.</h1><p>Les étapes suivantes dépendent du parcours configuré par t_fx. Vérifiez votre messagerie et les informations communiquées lors de l’inscription.</p><a href="/" className="btn btn--primary">Revenir à l’accueil</a></section></main>;
}

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const update = (name) => (event) => setForm({ ...form, [name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.includes("@") || !form.message.trim()) { setError("Indiquez votre nom, une adresse email valide et votre message."); return; }
    setError(""); setSent(true); trackEvent("contact_form_submitted");
    if (siteConfig.contactUrl.startsWith("mailto:")) {
      const subject = encodeURIComponent(`Question t_fx — ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\nRéponse à : ${form.email}`);
      window.location.assign(`${siteConfig.contactUrl}?subject=${subject}&body=${body}`);
    }
  };
  return <main className="simple-page"><a href="/" className="simple-page__brand"><Logo size={28} /></a><section><a href="/" className="simple-page__back"><ArrowLeft size={16} />Retour à l’accueil</a><span className="eyebrow">Contact</span><h1>Une question avant de rejoindre t_fx Pro ?</h1><p>Ce formulaire ouvre votre client email lorsque l’adresse de contact est configurée. Aucun message n’est stocké par le site.</p><form className="contact-form" onSubmit={submit} noValidate><label>Nom<input value={form.name} onChange={update("name")} autoComplete="name" /></label><label>Email<input type="email" value={form.email} onChange={update("email")} autoComplete="email" /></label><label>Message<textarea value={form.message} onChange={update("message")} rows="5" /></label>{error && <p className="form-error" role="alert">{error}</p>}{sent && <p className="form-success">Votre client email va s’ouvrir si une adresse est configurée.</p>}<button className="btn btn--primary" type="submit">Envoyer ma question <Send size={16} /></button></form></section></main>;
}
