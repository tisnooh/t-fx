import React from "react";
import Logo from "@/components/tfx/Logo";

export default function Guide() {
  return <main className="legal-page"><header className="legal-page__header"><a href="/" className="simple-page__brand"><Logo size={28} /></a></header><article className="legal-document"><a href="/">Retour à l’accueil</a><span className="eyebrow">t_fx Context</span><h1>Guide de démarrage</h1><p>Une routine simple pour configurer votre environnement et préparer une lecture de marché. Les exemples du site sont illustratifs et ne constituent pas des signaux.</p>
    <section><h2>1. Demander son accès</h2><p>Après votre paiement, transmettez votre pseudo TradingView exact et votre email de paiement sur la <a href="/activation">page d’activation</a>. Ne communiquez jamais vos mots de passe. L’équipe vérifie le paiement et accorde manuellement l’accès à l’indicateur privé.</p></section>
    <section><h2>2. Ajouter l’indicateur</h2><p>Connectez-vous au compte TradingView dont vous avez transmis le pseudo. Une fois l’accès confirmé, ouvrez un graphique et recherchez t_fx Context dans les scripts sur invitation du menu Indicateurs. Si l’accès n’apparaît pas, vérifiez le compte connecté puis <a href="/contact">contactez le support</a>.</p></section>
    <section><h2>3. Garder une vue lisible</h2><p>Choisissez un actif et une unité de temps. Commencez par le dashboard Daily et Weekly. Ajoutez progressivement les FVG, les niveaux de liquidité HTF puis les EQH/EQL. Adaptez les réglages au marché et vérifiez les horaires et les données de votre fournisseur.</p></section>
    <section><h2>4. Préparer sa session</h2><ul><li>Noter le contexte et les niveaux importants avant la session.</li><li>Définir un scénario principal, son invalidation et une alternative.</li><li>Déterminer votre risque maximal avant toute décision.</li><li>Attendre vos confirmations et conserver une trace de vos observations.</li></ul></section>
    <section><h2>5. Tester avant d’utiliser en réel</h2><p>Explorez les réglages sur un environnement de démonstration et relisez vos observations. L’indicateur ne passe aucun ordre et ne garantit aucun résultat. Consultez l’<a href="/risk-warning">avertissement sur les risques</a>.</p></section>
  </article></main>;
}
