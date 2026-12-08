import React from "react";
import { ArrowLeft, ArrowRight, CreditCard } from "lucide-react";
import Logo from "@/components/tfx/Logo";
import { siteConfig } from "@/lib/siteConfig";

export default function Subscription() {
  const portalUrl = siteConfig.customerPortalUrl;
  return (
    <main className="simple-page">
      <a href="/" className="simple-page__brand"><Logo size={28} /></a>
      <section>
        <a href="/" className="simple-page__back"><ArrowLeft size={16} />Retour à l’accueil</a>
        <span className="eyebrow">Mon abonnement</span>
        <CreditCard size={34} className="simple-page__icon" aria-hidden="true" />
        <h1>Gérer mon abonnement t_fx Pro</h1>
        {portalUrl ? <>
          <p>Ouvrez le portail sécurisé Stripe et utilisez l’adresse email de votre paiement. Suivez la vérification de votre adresse email proposée par Stripe pour retrouver votre abonnement.</p>
          <p>Vous pourrez consulter les options de gestion disponibles, mettre à jour votre moyen de paiement et demander l’arrêt du renouvellement. Vérifiez la date d’effet et la confirmation affichées par Stripe.</p>
          <a className="btn btn--primary" href={portalUrl}>Ouvrir mon espace Stripe <ArrowRight size={16} /></a>
        </> : <>
          <p role="status">La gestion en ligne de l’abonnement n’est pas encore connectée. Aucun changement de paiement ni aucune résiliation ne peut être effectué sur cette page pour le moment.</p>
          <p>Pour une demande concernant votre abonnement, contactez le support avec l’adresse email utilisée lors du paiement. Un message de contact ne constitue pas une confirmation de résiliation : attendez la confirmation et la date d’effet communiquées par le support.</p>
        </>}
        <p>Ne transmettez jamais votre numéro complet de carte bancaire ni vos mots de passe.</p>
        <p><a href={siteConfig.contactUrl}>Contacter le support</a> · <a href="/refund-policy">Annulation et remboursement</a></p>
      </section>
    </main>
  );
}
