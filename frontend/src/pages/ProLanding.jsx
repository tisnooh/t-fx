import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, CircleHelp, Clock3, Menu, Play, ShieldCheck, X } from "lucide-react";
import MarketChart from "@/components/tfx/MarketChart";
import Logo from "@/components/tfx/Logo";
import { siteConfig } from "@/lib/siteConfig";
import { trackEvent } from "@/lib/analytics";

const nav = [
  ["Indicateur", "indicator"], ["Analyses", "analyses"], ["Fonctionnement", "process"], ["Tarifs", "pricing"], ["FAQ", "faq"],
];

const indicatorTabs = [
  ["overview", "Vue globale"], ["fvg", "FVG"], ["daily", "Daily"], ["weekly", "Weekly"], ["monthly", "Monthly"], ["equal", "EQH / EQL"],
];

const faqs = [
  ["Qu’est-ce que t_fx Pro ?", "Un accès à l’indicateur TradingView, aux analyses Premium et aux ressources de configuration t_fx."],
  ["Est-ce un service de signaux ?", "Non. t_fx présente des contextes et scénarios de marché pour aider à préparer une analyse ; chacun reste responsable de ses décisions."],
  ["L’indicateur prend-il des trades automatiquement ?", "Non. Il visualise des informations techniques. Il ne passe aucun ordre et ne remplace pas une gestion du risque."],
  ["Sur quels marchés est-il conçu ?", "L’indicateur applique la même lecture SMC/ICT aux marchés disponibles sur TradingView : Forex, indices, crypto, actions, métaux et futures. Les réglages doivent toujours être adaptés à l’actif et à l’unité de temps."],
  ["Comment recevoir les accès ?", "Après confirmation, les instructions d’accès et d’installation sont communiquées selon le parcours défini par t_fx."],
  ["Puis-je arrêter mon abonnement ?", "Les modalités d’annulation et de remboursement sont précisées dans les conditions applicables avant la souscription."],
  ["Les analyses garantissent-elles des résultats ?", "Non. Le trading comporte un risque de perte ; aucune analyse, outil ou scénario ne garantit un résultat."],
  ["Comment contacter le support ?", "Utilisez la page Contact pour préparer votre question, puis envoyez-la depuis votre messagerie."],
];

const quizQuestions = [
  ["Marché principal", ["Forex", "Indices", "Crypto", "Actions", "Métaux / Futures", "Multi-marchés"]],
  ["Rythme d’analyse", ["Intraday", "Swing", "Les deux", "À définir"]],
  ["Niveau actuel", ["Débutant", "Intermédiaire", "Avancé"]],
  ["Principal frein", ["Manque de structure", "Trop d’indicateurs", "Discipline", "Construire un scénario"]],
];

function Cta({ href, children, secondary = false, className = "", eventName = "checkout_clicked" }) {
  return <a href={href} className={`${secondary ? "btn btn--secondary" : "btn btn--primary"} ${className}`} onClick={() => trackEvent(eventName)}>{children}<ArrowRight size={16} /></a>;
}

function SectionTitle({ eyebrow, title, body, center = false }) {
  return <div className={`section-title scroll-reveal ${center ? "section-title--center" : ""}`}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{body && <p>{body}</p>}
  </div>;
}

export function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const answer = (value) => { if (step === 0) trackEvent("quiz_started"); const next = [...answers, value]; setAnswers(next); setStep((current) => Math.min(current + 1, quizQuestions.length)); if (next.length === quizQuestions.length) trackEvent("quiz_completed"); };
  const complete = step === quizQuestions.length;
  const recommendation = answers[3] === "Trop d’indicateurs" ? "Commence par la vue Structure et active seulement les couches utiles à ton actif." : answers[3] === "Discipline" ? "Prépare un scénario principal et son invalidation avant chaque session, puis utilise t_fx comme support visuel." : "Commence par la démonstration Structure, puis ajoute FVG et Liquidité progressivement pour garder une lecture claire.";
  return <section id="quiz" className="section section--quiz"><div className="quiz-shell scroll-reveal"><div className="quiz-intro"><span className="eyebrow">Mini-quiz</span><h2>Quel environnement t_fx correspond à ton trading ?</h2><p>Quatre réponses pour recevoir une recommandation de démarrage. Aucun résultat de trading n’est promis.</p><div className="quiz-progress"><span style={{ width: `${Math.min(100, (step / quizQuestions.length) * 100)}%` }} /></div></div><div className="quiz-card">{!complete ? <><span className="quiz-step">0{step + 1} / 0{quizQuestions.length}</span><h3>{quizQuestions[step][0]}</h3><div className="quiz-options">{quizQuestions[step][1].map((option) => <button key={option} onClick={() => answer(option)}>{option}<ArrowRight size={16} /></button>)}</div></> : <><span className="quiz-step">Recommandation</span><h3>Un environnement progressif, centré sur la clarté.</h3><p>{recommendation}</p><a className="btn btn--primary" href="/guide" onClick={() => trackEvent("guide_opened")}>Lire le guide de démarrage<ArrowRight size={16} /></a><button className="btn btn--secondary" onClick={() => { setAnswers([]); setStep(0); }}>Recommencer</button></>}</div></div></section>;
}

export default function ProLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [openFaq, setOpenFaq] = useState(0);
  const [cookieChoice, setCookieChoice] = useState(() => { try { return localStorage.getItem("tfx-cookie-choice"); } catch { return null; } });
  const [showMobileCta, setShowMobileCta] = useState(false);
  const pageRef = useRef(null);
  const heroVisualRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setShowMobileCta(window.scrollY > 620);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const pricing = document.getElementById("pricing");
    if (!pricing || !window.IntersectionObserver) return undefined;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { trackEvent("pricing_viewed"); observer.disconnect(); } }, { threshold: 0.35 });
    observer.observe(pricing); return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;
    let disposed = false; let context;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed || !pageRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        gsap.utils.toArray(".scroll-reveal").forEach((element) => {
          gsap.fromTo(element, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out", scrollTrigger: { trigger: element, start: "top 86%", once: true } });
        });
        gsap.utils.toArray(".stagger-reveal").forEach((element) => {
          gsap.fromTo(element.children, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.52, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: element, start: "top 84%", once: true } });
        });
      }, pageRef);
    })().catch(() => { context?.revert(); });
    return () => { disposed = true; context?.revert(); };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const handleMove = (event) => { if (!media.matches || !heroVisualRef.current) return; const rect = heroVisualRef.current.getBoundingClientRect(); const x = (event.clientX - rect.left) / rect.width - 0.5; const y = (event.clientY - rect.top) / rect.height - 0.5; heroVisualRef.current.style.transform = `perspective(1000px) rotateY(${x * 1.2}deg) rotateX(${y * -1.2}deg) translate3d(${x * 4}px, ${y * 4}px, 0)`; };
    const reset = () => { if (heroVisualRef.current) heroVisualRef.current.style.transform = ""; };
    window.addEventListener("mousemove", handleMove); window.addEventListener("mouseleave", reset);
    return () => { window.removeEventListener("mousemove", handleMove); window.removeEventListener("mouseleave", reset); };
  }, []);

  const chooseCookie = (value) => { try { localStorage.setItem("tfx-cookie-choice", value); } catch { /* The choice remains effective for this visit. */ } setCookieChoice(value); };
  const closeMenu = () => setMenuOpen(false);

  return <div ref={pageRef} className="pro-site">
    <div className="site-aurora" aria-hidden="true" />
    <header className="pro-header"><a href="#top" className="brand" aria-label="t_fx accueil"><Logo size={28} /></a><nav>{nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><div className="header-actions"><Cta href={siteConfig.telegramUrl} secondary eventName="telegram_free_clicked">Canal gratuit</Cta><Cta href={siteConfig.proCheckoutUrl}>Accéder à t_fx Pro</Cta></div><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button></header>
    {menuOpen && <div className="mobile-menu">{nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}<Cta href={siteConfig.proCheckoutUrl} className="mobile-menu__cta">Accéder à t_fx Pro</Cta></div>}
    <main id="top">
      <section className="hero section"><div className="hero-copy"><span className="hero-badge"><i /> t_fx Context · Indicateur multi-marchés</span><h1>Lis chaque marché avec <em>plus de contexte.</em></h1><p>t_fx Context rassemble les biais Daily et Weekly, le contexte global, les Fair Value Gaps et les principaux niveaux de liquidité dans une interface TradingView adaptable à chaque marché.</p><div className="hero-actions"><Cta href={siteConfig.proCheckoutUrl}>Accéder à t_fx Pro</Cta><Cta href="#indicator" secondary eventName="indicator_demo_opened">Tester la démonstration</Cta></div><ul className="trust-row">{siteConfig.trustPoints.map((point) => <li key={point}><Check size={15} />{point}</li>)}</ul></div><div className="hero-visual" ref={heroVisualRef}><MarketChart hero activeTab="overview" /></div></section>
      <div className="trust-strip" aria-label="Marchés compatibles avec la démonstration t_fx">{["Forex", "Indices", "Crypto", "Actions", "Métaux", "Futures", "TradingView", "SMC / ICT"].map((item) => <span key={item}>{item}</span>)}</div>
      <section className="section problem"><SectionTitle eyebrow="Une méthode, pas du bruit" title="Le problème n’est pas toujours ton analyse. C’est souvent son manque de structure." body="t_fx ne remplace pas ton jugement. Il t’aide à mieux organiser les informations avant de prendre une décision." /><div className="problem-grid stagger-reveal">{[["01", "Entrer sans scénario précis", "Préparer les niveaux et l’invalidation avant de suivre le mouvement."], ["02", "Changer de biais au moindre mouvement", "Garder une lecture claire du contexte et des confirmations attendues."], ["03", "Multiplier les indicateurs", "Afficher les couches utiles sans transformer le graphique en tableau illisible."], ["04", "Confondre signal et confirmation", "Distinguer une zone d’intérêt, une entrée potentielle et une validation." ]].map(([number, title, copy]) => <article key={number} className="problem-card"><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
      <section id="indicator" className="section indicator"><SectionTitle eyebrow="t_fx Context" title="La démonstration fidèle de ton indicateur." body="Choisis un marché puis isole chaque couche réelle de t_fx Context : dashboard de biais, FVG, PDH/PDL, PWH/PWL, PMH/PML et derniers EQH/EQL actifs." /><div className="indicator-layout"><div className="indicator-tabs scroll-reveal" role="group" aria-label="Couches de l’indicateur">{indicatorTabs.map(([id, label]) => <button key={id} aria-pressed={activeTab === id} onClick={() => setActiveTab(id)}>{label}</button>)}</div><div className="scroll-reveal"><MarketChart activeTab={activeTab} /></div></div><div className="feature-grid stagger-reveal">{[["Dashboard t_fx Context", "Previous Daily Bias, Previous Weekly Bias et Global Context réunis dans un tableau lisible."], ["Fair Value Gaps", "FVG bullish et bearish, longueur réglable et mitigation par clôture ou par mèches."], ["Liquidité HTF", "PDH, PDL, PWH, PWL, PMH et PML avec couleurs, styles et épaisseurs personnalisables."], ["Equal Highs / Lows", "Derniers EQH et EQL actifs avec tolérance en ticks ou ATR et suppression après prise de liquidité."]].map(([title, copy]) => <article key={title}><span className="feature-mark" /><h3>{title}</h3><p>{copy}</p></article>)}</div><div className="demo-video scroll-reveal"><video controls preload="metadata" poster="/assets/tfx-demo-poster.png" onPlay={() => trackEvent("indicator_demo_opened")} aria-label="Démonstration vidéo de t_fx Context"><source src={siteConfig.demoUrl} type="video/mp4" />Votre navigateur ne prend pas en charge cette vidéo.</video><div><Play size={18} fill="currentColor" /><span><strong>Voir t_fx Context en action</strong>Démonstration pédagogique multi-marchés — aucune promesse de résultat.</span></div></div></section>
      <section id="analyses" className="section analysis"><div className="analysis-copy"><SectionTitle eyebrow="Analyses Premium" title="Des scénarios préparés, pas des ordres à copier aveuglément." body="Sur chaque marché étudié, les publications présentent un contexte, une zone d’intérêt, une invalidation et une lecture alternative — jamais une promesse de résultat." /><Cta href={siteConfig.proCheckoutUrl}>Accéder à t_fx Pro</Cta></div><article className="analysis-card scroll-reveal"><div className="analysis-card__top"><span>EXEMPLE MULTI-MARCHÉS</span><span>Unité de temps adaptée</span></div><h3>Plan de marché — exemple pédagogique</h3><dl><div><dt>Biais principal</dt><dd className="positive">Haussier</dd></div><div><dt>Zone d’intérêt</dt><dd>Zone technique illustrée</dd></div><div><dt>Invalidation</dt><dd>Clôture sous la structure</dd></div><div><dt>Scénario alternatif</dt><dd>Prise de liquidité avant continuation</dd></div></dl><div className="analysis-blur"><span>Mise à jour : attendre les confirmations définies dans le plan.</span></div><p><CircleHelp size={15} />Exemple pédagogique sans données de marché réelles. Ceci ne constitue pas un conseil en investissement.</p></article></section>
      <section id="process" className="section process"><SectionTitle eyebrow="Comment ça fonctionne" title="Un parcours simple pour organiser ton environnement." center /><div className="process-grid stagger-reveal">{[["01", "Choisis ton accès", "Sélectionne l’offre t_fx Pro lorsque les conditions te conviennent."], ["02", "Reçois tes accès", "Après confirmation, reçois les instructions pour TradingView et Telegram."], ["03", "Configure chaque marché", "Adapte les paramètres de l’indicateur à tes actifs, tes unités de temps et ton style."]].map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div><div className="onboarding-preview scroll-reveal"><span className="eyebrow">Onboarding t_fx</span><div><span>Marchés <b>Multi-actifs</b></span><span>Actifs <b>Au choix</b></span><span>Niveau <b>Personnalisé</b></span><span>Temporalité <b>Intraday / Swing</b></span><span>Méthode <b>SMC / ICT</b></span><span>Notifications <b>Zones clés</b></span></div></div></section>
      <Quiz />
      <section id="free" className="section free-channel"><div className="free-channel__grid"><div><span className="eyebrow">Canal gratuit</span><h2>Découvre l’approche t_fx avant de passer au Premium.</h2><p>Observations de marché, contenu éducatif et annonces : une première lecture de l’univers t_fx, sans le placer au centre de l’offre.</p><Cta href={siteConfig.telegramUrl} secondary eventName="telegram_free_clicked">Rejoindre le canal gratuit</Cta></div><ul className="scroll-reveal">{["Analyses ponctuelles", "Observations de marché", "Contenu éducatif", "Exemples d’utilisation"].map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul></div></section>
      <section className="section comparison"><SectionTitle eyebrow="Une offre centrale" title="Choisis le niveau de détail dont tu as besoin." center /><div className="comparison-table scroll-reveal"><div className="comparison-row comparison-row--head"><span>Fonctionnalité</span><strong>Canal gratuit</strong><strong>t_fx Pro</strong></div>{[["Analyses ponctuelles", "Oui", "Oui"], ["Analyses complètes", "Limitées", "Oui"], ["Indicateur TradingView", "—", "Oui"], ["Scénarios alternatifs", "Limité", "Oui"], ["Communauté privée", "—", "Oui"], ["Guides et configuration", "—", "Oui"]].map(([name, free, pro]) => <div className="comparison-row" key={name}><span>{name}</span><span>{free}</span><strong>{pro}</strong></div>)}</div></section>
      <section id="pricing" className="section pricing"><div className="pricing-card scroll-reveal"><div><span className="eyebrow">Accès Premium</span><h2>t_fx Pro</h2><p>Un seul accès pour garder une offre lisible : indicateur, analyses et environnement Premium.</p><ul>{siteConfig.proFeatures.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul></div><div className="price-box"><span>Tarif de lancement</span>{siteConfig.proCheckoutUrl.includes("buy.stripe.com/test_") && <p role="note">Mode test : aucun abonnement réel ni accès payant ne sera activé par ce paiement de démonstration.</p>}<strong>{siteConfig.proPrice}<small>€ / mois</small></strong><p>Tarif fondateur : susceptible d’évoluer pour les nouveaux membres.</p><Cta href={siteConfig.proCheckoutUrl}>Rejoindre t_fx Pro</Cta><small><ShieldCheck size={14} />Paiement sécurisé • accès personnel • aucune promesse de rendement</small></div></div></section>
      <section className="section difference"><SectionTitle eyebrow="Pourquoi t_fx" title="Une approche pensée pour structurer, pas pour vendre du rêve." /><div className="difference-grid stagger-reveal">{[["Approche structurée", "Préparer le contexte avant le mouvement."], ["Outil + analyse", "Relier une interface claire à des scénarios expliqués."], ["Pensé pour TradingView", "Partir de l’environnement déjà utilisé par beaucoup de traders."], ["Risques transparents", "Ne pas confondre pédagogie, information et conseil personnalisé."]].map(([title, copy]) => <article key={title}><span className="feature-mark" /><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
      <section id="faq" className="section faq"><SectionTitle eyebrow="Questions fréquentes" title="Les informations essentielles, sans promesse excessive." center /><div className="faq-list scroll-reveal">{faqs.map(([question, answer], index) => <article key={question} className={openFaq === index ? "is-open" : ""}><button onClick={() => { setOpenFaq(openFaq === index ? -1 : index); if (openFaq !== index) trackEvent("faq_opened", { question }); }} aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`}>{question}<ChevronDown /></button><div id={`faq-answer-${index}`} aria-hidden={openFaq !== index}><p>{answer}</p></div></article>)}</div></section>
      <section id="contact" className="section contact"><div className="contact-card scroll-reveal"><Clock3 size={24} /><div><span className="eyebrow">Avant de t’abonner</span><h2>Une question sur l’accès ou l’indicateur ?</h2><p>Consulte les conditions puis contacte t_fx avant toute souscription si un point doit être clarifié.</p></div><Cta href="/contact" secondary eventName="contact_opened">Contacter t_fx</Cta></div></section>
      <section id="risk" className="risk"><div><span className="eyebrow">Avertissement sur les risques</span><h2>Le trading comporte un risque de perte.</h2><p>Les informations, analyses, indicateurs et contenus proposés par t_fx sont fournis à titre éducatif et informatif. Ils ne constituent pas un conseil en investissement, une recommandation personnalisée ou une garantie de performance. Chaque utilisateur reste responsable de ses décisions et de sa gestion du risque.</p></div></section>
    </main>
    <footer className="pro-footer"><div><Logo size={28} /><p>Une interface et une méthode pour préparer le marché avec plus de structure.</p></div><div><strong>Accès</strong><a href={siteConfig.telegramUrl}>Canal gratuit</a><a href="/pro">t_fx Pro</a><a href="/guide">Guide de démarrage</a><a href="/activation">Activer mon accès</a><a href="/subscription">Gérer mon abonnement</a><a href="/contact">Contact</a></div><div><strong>Informations</strong><a href="/risk-warning">Avertissement sur les risques</a><a href="/legal-notice">Mentions légales</a><a href="/terms">Conditions générales</a><a href="/privacy">Confidentialité</a><button type="button" onClick={() => setCookieChoice(null)}>Choix de confidentialité</button><a href="/refund-policy">Remboursement</a></div><small>© {new Date().getFullYear()} t_fx. Les documents juridiques et coordonnées de l’éditeur doivent être ajoutés avant commercialisation.</small></footer>
    {showMobileCta && <div className="mobile-sticky"><Cta href={siteConfig.proCheckoutUrl}>Accéder à t_fx Pro</Cta></div>}
    {!cookieChoice && <aside className="cookie-banner"><p><strong>Vos choix de confidentialité.</strong> Ce site n’active aucun suivi non essentiel avant votre consentement.</p><div><button onClick={() => chooseCookie("essential")}>Essentiels uniquement</button><button onClick={() => chooseCookie("accepted")}>Accepter</button></div></aside>}
  </div>;
}
