import React, { useState } from "react";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import Logo from "@/components/tfx/Logo";
import { siteConfig } from "@/lib/siteConfig";
import { trackEvent } from "@/lib/analytics";

const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY || "";
const ACTIVATION_ENDPOINT = SUPABASE_URL ? `${SUPABASE_URL}/functions/v1/activation` : "";

export default function Activation() {
  const [form, setForm] = useState({ tradingview: "", email: "", telegram: "" });
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const update = (name) => (event) => setForm({ ...form, [name]: event.target.value });

  const sendByEmailFallback = () => {
    if (!siteConfig.contactUrl.startsWith("mailto:")) return;
    const subject = encodeURIComponent(`Activation t_fx Pro — ${form.tradingview}`);
    const body = encodeURIComponent(
      `Pseudo TradingView : ${form.tradingview}\nEmail utilisé au paiement : ${form.email}\nPseudo Telegram : ${form.telegram || "(non renseigné)"}`
    );
    window.location.assign(`${siteConfig.contactUrl}?subject=${subject}&body=${body}`);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!form.tradingview.trim() || form.tradingview.trim().length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) || form.email.trim().length > 254 || form.telegram.trim().length > 100) {
      setError("Indique ton pseudo TradingView exact et l’adresse email utilisée lors du paiement.");
      return;
    }
    setError("");
    setStatus("sending");
    trackEvent("activation_form_submitted");
    try {
      if (!ACTIVATION_ENDPOINT) throw new Error("Activation endpoint not configured");
      const response = await fetch(ACTIVATION_ENDPOINT, {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: {
          "Content-Type": "application/json",
          ...(SUPABASE_ANON_KEY ? { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } : {}),
        },
        body: JSON.stringify({
          tradingview_username: form.tradingview.trim(),
          email: form.email.trim(),
          telegram_username: form.telegram.trim() || null,
        }),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      const result = await response.json();
      if (result?.telegram_sent !== true) throw new Error("Notification not delivered");
      setStatus("sent");
    } catch (err) {
      setStatus("error");

    }
  };

  return (
    <main className="simple-page">
      <a href="/" className="simple-page__brand"><Logo size={28} /></a>
      <section>
        <a href="/" className="simple-page__back"><ArrowLeft size={16} />Retour à l’accueil</a>
        <span className="eyebrow">Demande d’activation</span>
        <CheckCircle2 size={34} className="simple-page__icon" />
        <h1>Active ton accès t_fx Pro</h1>
        <p>
          L’indicateur t_fx Context est en accès sur invitation sur TradingView. Indique ton pseudo
          TradingView exact ci-dessous pour recevoir ton accès. L’activation est faite manuellement,
          après vérification de ton paiement. Ce formulaire ne confirme pas le paiement.
        </p>
        {status !== "sent" ? (
          <form className="contact-form" onSubmit={submit} noValidate>
            <label>
              Pseudo TradingView (exact)
              <input value={form.tradingview} onChange={update("tradingview")} maxLength={100} required autoComplete="off" placeholder="ex: t2o130" />
            </label>
            <label>
              Email utilisé au paiement
              <input type="email" maxLength={254} required value={form.email} onChange={update("email")} autoComplete="email" />
            </label>
            <label>
              Pseudo Telegram <span>facultatif — pour l’accès au groupe Premium</span>
              <input value={form.telegram} onChange={update("telegram")} maxLength={100} autoComplete="off" placeholder="ex: @tonpseudo" />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            {status === "error" && (
              <p className="form-error" role="alert">
                Envoi impossible pour le moment. Réessaie ou utilise le bouton de contact ci-dessous.
              </p>
            )}
            {status === "error" && <button className="btn btn--secondary" type="button" onClick={siteConfig.contactUrl.startsWith("mailto:") ? sendByEmailFallback : () => window.location.assign(siteConfig.contactUrl)}>Contacter le support</button>}
            <button className="btn btn--primary" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Envoi en cours…" : "Envoyer mes informations d’activation"} <Send size={16} />
            </button>
          </form>
        ) : (
          <p className="form-success">
            Ta demande a été transmise ! Ton accès sera activé manuellement après vérification du paiement. Une question en attendant ? Écris
            à <a href={siteConfig.contactUrl}>{siteConfig.contactUrl.replace("mailto:", "")}</a>.
          </p>
        )}
      </section>
    </main>
  );
}
