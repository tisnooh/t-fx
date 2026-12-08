# T-FX — recette de lancement

Le statut de l’éditeur et l’email d’invitation sont différés. Ne pas confondre la publication du site de test avec l’ouverture des ventes réelles.

## Paiement Stripe

- La connexion Stripe du chat exige une réauthentification.
- Le site conserve le Payment Link de test existant.
- À vérifier dans le bon compte : prix affiché, devise EUR, périodicité mensuelle, redirection après paiement vers `/activation`, notifications de paiement et portail client.
- Ne pas remplacer le lien de test par un lien réel avant validation du parcours, des conditions et de la configuration de facturation. La fiscalité dépend du statut et des inscriptions applicables ; aucune collecte automatique de TVA n’est activée par supposition.

## Parcours et accès

- Un appel réel de recette a reçu HTTP 202 et `telegram_sent: true`, avec le pseudo explicite `TEST_NE_PAS_ACTIVER` et l’email fictif `qa.tfx@example.com`.
- Cette recette confirme l’acceptation de la notification par Telegram, pas un paiement ni un accès TradingView.
- Pour terminer la recette : paiement de test confirmé, réception de la notification, vérification dans Stripe, autorisation manuelle d’un compte TradingView de test et vérification de son accès à l’indicateur et au groupe Premium.
- Le lien exact du script privé et le pseudo du compte client de recette sont attendus.

## Gestion de l’abonnement

- `/subscription` fournit l’entrée du portail Stripe hébergé.
- La variable publique `REACT_APP_CUSTOMER_PORTAL_URL` attend le lien de connexion du portail `https://billing.stripe.com/p/login/...`.
- Sans lien configuré, la page indique honnêtement que la gestion n’est pas connectée et propose le support, sans annoncer de résiliation effectuée.
- La connexion au portail repose sur la vérification d’email par Stripe. Le site ne collecte ni identifiant client Stripe, ni carte bancaire, ni mot de passe.
- La configuration Stripe doit autoriser les fonctions annoncées : moyen de paiement, factures et arrêt du renouvellement. Vérifier la confirmation et la date d’effet de résiliation.
- Les événements d’abonnement doivent être reçus par un webhook signé et traité durablement. L’attribution et le retrait des accès TradingView restent manuels ; une notification opérationnelle n’est pas une attribution automatique.

## Conditions de l’offre

Le site affiche actuellement 29 EUR par mois. La confirmation du prix, le délai d’activation garanti et l’éventuel geste commercial de remboursement sont attendus du responsable. Ces engagements ne sont pas inventés ni publiés comme définitivement approuvés.

## Mobile

La navigation de retour, le libellé et l’icône des pages simples sont désormais disposés sur des lignes distinctes. Le contrôle visuel par navigateur est indisponible dans cette session : aucun navigateur accessible n’a été retourné par l’inventaire. Les tests de composants ne remplacent pas ce contrôle visuel.

## Dépendances

La qualification, les versions corrigées et les alertes restantes sont consignées dans `DEPENDENCY_REVIEW.md`. Aucun audit de dépendances n’est présenté comme un audit complet de sécurité applicative.

## Vérifications du 8 décembre 2026

- 13 tests frontend réussis, avec le routeur installé et les routes guide, activation, abonnement et page inconnue.
- 14 tests des fonctions d’activation et de suivi Stripe réussis ; 8 tests backend réussis. Total : 35 tests.
- Lint du parcours client et compilation de production réussis après installation des mises à jour.
- Audit du verrouillage répété : 24 alertes (3 faibles, 13 modérées, 8 élevées, aucune critique).
- Stockage Stripe appliqué dans Supabase et vérifié : concurrence, rejeu, reprise après échec/expiration, jetons et permissions. L’accès anonyme à la RPC est refusé ; les données synthétiques ont été nettoyées.
- Le webhook Stripe n’est pas encore déployé ni inscrit dans un compte Stripe. Son secret, son mode et le périmètre produit doivent être confirmés après reconnexion.
- Le portail reste désactivé tant que son véritable lien Stripe n’est pas configuré. Le paiement reste en test. Les engagements commerciaux et la recette TradingView attendent les informations du responsable.
