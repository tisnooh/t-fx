# Suivi Stripe — intégration préparée, non activée

Le webhook `supabase/functions/stripe-webhook` est préparé pour avertir l’opérateur des paiements, renouvellements, impayés, changements/fin d’abonnement, remboursements, litiges et alertes fraude. Il n’accorde ni ne retire d’accès TradingView/Telegram et ne réalise aucune opération financière. Le mail d’invitation reste différé.

## Sécurité et traitement

La signature HMAC v1 est vérifiée sur le corps brut avec WebCrypto, avec une tolérance de cinq minutes. Le mode test/live doit correspondre à `STRIPE_LIVEMODE`. Les retours Checkout non payés ne déclenchent pas de notification. Les types non pris en charge sont ignorés.

Le stockage conserve seulement l’ID/type d’événement, mode, empreinte du corps et dates techniques. Aucune charge brute ni coordonnée client n’est enregistrée. Les RPC sont `security invoker`, accessibles uniquement à `service_role`, sur une table privée sans accès anon/authenticated et avec RLS activée. Une transaction réclame l’événement avec verrou de deux minutes ; un événement déjà terminé n’est pas renotifié. Une indisponibilité du stockage ou de Telegram renvoie 503 pour permettre la reprise Stripe.

La livraison est **au moins une fois** : si Telegram reçoit le message puis que la confirmation en base échoue, un nouvel essai peut produire un doublon. L’ID d’événement dans le message permet de le reconnaître. Aucun retrait d’accès ne doit être décidé uniquement à partir d’un événement ancien : consulter l’état courant de Stripe. Il n’existe pas ici de registre d’habilitations automatiques.

## Étapes nécessaires avant activation

1. Reconnecter le bon compte Stripe T-FX et confirmer la formule/prix concernés. Si ce compte facture d’autres produits, définir un filtrage explicite des produits/abonnements T-FX avant de brancher l’endpoint.
2. Le schéma a été inspecté puis `storage.sql` a été appliqué au projet T-FX par la migration `tfx_stripe_delivery_tracking`. Les contrôles réels de concurrence, rejeu, reprise après échec/expiration, jeton périmé et accès service-only sont passés. Ne pas rejouer ce fichier sur la base déjà migrée.
3. Configurer côté serveur seulement `STRIPE_WEBHOOK_SECRET`, `STRIPE_LIVEMODE=false` (puis une configuration séparée pour live), `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `SUPABASE_URL` et `SUPABASE_SERVICE_ROLE_KEY`. Aucune clé serveur ne va dans `REACT_APP_*`.
4. Déployer l’endpoint avec la vérification JWT Supabase désactivée **uniquement pour ce webhook**, puisque Stripe s’authentifie par sa signature. Ne pas modifier l’authentification des autres fonctions.
5. Inscrire dans Stripe uniquement les événements de la table `actions` du handler. Utiliser des événements snapshot. Tester le paiement initial, le paiement différé, le renouvellement, l’impayé, la fin d’abonnement, un remboursement et un litige/fraude en environnement de test. Vérifier la notification effectivement reçue et le statut durable.
6. Vérifier le traitement opérateur et le retrait des accès à l’échéance, puis seulement envisager live avec le bon secret d’endpoint. Le portail client et la fiscalité se configurent séparément selon l’offre retenue ; ne pas activer automatiquement Stripe Tax sans vérifier les paramètres et immatriculations concernés.

## Validation du stockage hébergé

La recette en base a été exécutée le 7 décembre 2026 : deux appels concurrents ont renvoyé `claimed` et `busy`. Sous le rôle `service_role`, les assertions ont confirmé la libération après échec, la reprise d’un verrou expiré, le refus d’un ancien jeton, la finalisation, la détection d’un rejeu et le refus d’un corps différent pour le même ID. Le rôle anon a reçu HTTP 401 en appelant la RPC via la Data API. Les rôles anon/authenticated n’ont ni accès au schéma privé ni permission d’exécution des RPC ; RLS est activée. Les enregistrements synthétiques ont été nettoyés. Le contrôle sécurité Supabase au seuil warning a terminé sans problème signalé.

Ces contrôles ne valident pas encore la configuration d’un endpoint Stripe, son secret, un paiement ou une attribution d’accès réelle.

## Tests du handler

`node --test supabase/functions/stripe-webhook/handler.test.mjs`

Ces tests exécutent le vrai handler sous Node avec un stockage et Telegram simulés. Ils ne valident pas Postgres, les secrets, la réception Telegram, un paiement ou un déploiement réel. La connexion Stripe étant indisponible au moment de la préparation, aucune intégration commerciale complète n’est revendiquée.

Sources primaires : [webhooks d’abonnement Stripe](https://docs.stripe.com/billing/subscriptions/webhooks), [signatures et reprises](https://docs.stripe.com/events/manage-webhook-endpoints#signature-errors).
