import React, { useState } from "react";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import Logo from "@/components/tfx/Logo";
import { siteConfig } from "@/lib/siteConfig";
import { trackEvent } from "@/lib/analytics";

export default function Activation() {
  const [form, setForm] = useState({ tradingview: "", email: "", telegram: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const update = (name) => (event) => setForm({ ...form, [name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    if (!form.tradingview.trim() || !form.email.includes("@")) {
      setError("Indique ton pseudo TradingView exact et l’adresse email utilisée lors du paiement.");
      return;
    }
    setError("");
    setSent(true);
    trackEvent("activation_form_submitted");
    if (siteConfig.contactUrl.startsWith("mailto:")) {
      const subject = encodeURIComponent(`Activation t_fx Pro — ${form.tradingview}`);
      const body = encodeURIComponent(
        `Pseudo TradingView : ${form.tradingview}\nEmail utilisé au paiement : ${form.email}\nPseudo Telegram : ${form.telegram || "(non renseigné)"}`
      );
      window.location.assign(`${siteConfig.contactUrl}?subject=${subject}&body=${body}`);
    }
  };

  return (
    <main className="simple-page">
      <a href="/" className="simple-page__brand"><Logo size={28} /></a>
      <section>
        <a href="/" className="simple-page__back"><ArrowLeft size={16} />Retour à l’accueil</a>
        <span className="eyebrow">Confirmation de paiement</span>
        <CheckCircle2 size={34} className="simple-page__icon" />
        <h1>Merci pour ton abonnement t_fx Pro !</h1>
        <p>
          L’indicateur t_fx Context est en accès sur invitation sur TradingView. Indique ton pseudo
          TradingView exact ci-dessous pour recevoir ton accès. L’activation est faite manuellement,
          compte quelques heures.
        </p>
        {!sent ? (
          <form className="contact-form" onSubmit={submit} noValidate>
            <label>
              Pseudo TradingView (exact)
              <input value={form.tradingview} onChange={update("tradingview")} autoComplete="off" placeholder="ex: t2o130" />
            </label>
            <label>
              Email utilisé au paiement
              <input type="email" value={form.email} onChange={update("email")} autoComplete="email" />
            </label>
            <label>
              Pseudo Telegram <span>facultatif — pour l’accès au groupe Premium</span>
              <input value={form.telegram} onChange={update("telegram")} autoComplete="off" placeholder="ex: @tonpseudo" />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="btn btn--primary" type="submit">
              Envoyer mes informations d’activation <Send size={16} />
            </button>
          </form>
        ) : (
          <p className="form-success">
            Ton client email va s’ouvrir pour envoyer tes informations. Si rien ne se passe, écris-nous
            directement à <a href={siteConfig.contactUrl}>{siteConfig.contactUrl.replace("mailto:", "")}</a>.
          </p>
        )}
      </section>
    </main>
  );
}
