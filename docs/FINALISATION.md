# T-FX — vérification avant mise en service

La passe de lancement suivante est suivie dans [LAUNCH_CHECKS.md](LAUNCH_CHECKS.md). La [revue des dépendances](DEPENDENCY_REVIEW.md) actualise l’audit ci-dessous : 24 alertes restent dans le verrouillage, dont aucune critique, après les correctifs supplémentaires.

Le statut de l’éditeur et les informations légales sont différés à la demande du responsable. Les documents restent préparatoires. Le lien Stripe livré dans `.env.example` est un lien de test.

## Installation et vérification

Depuis `frontend`, utiliser Node et pnpm, puis `pnpm install --frozen-lockfile`, `pnpm test --watchAll=false --runInBand` et `pnpm build`. Le lint des pages et du parcours client se lance avec `pnpm exec eslint src/App.js src/pages src/lib/analytics.js`.
Depuis `backend`, installer `requirements.txt` dans un environnement Python isolé, puis lancer `python -m pytest tests -q`.

Ne jamais versionner `.env`, les jetons Telegram ou les clés privées. Les variables `REACT_APP_*` sont publiques et intégrées au build : les modifier nécessite une nouvelle compilation.

## Configuration du parcours existant

1. Renseigner `REACT_APP_SUPABASE_URL` et la clé publique `REACT_APP_SUPABASE_ANON_KEY` du projet T-FX dans l’environnement de build.
2. Déployer `supabase/functions/activation/index.ts` sur ce même projet et configurer les secrets `TELEGRAM_BOT_TOKEN` et `TELEGRAM_CHAT_ID`. Ne pas réutiliser un projet d’une autre marque sans vérification.
3. Le formulaire transmet une demande d’accès ; il ne valide pas un paiement. Un retour `telegram_sent: true` est requis avant de confirmer l’envoi à l’utilisateur.
4. Dans le Payment Link Stripe de test, configurer la redirection après paiement vers `https://DOMAINE-TFX/activation`.
5. Après réception d’une demande, vérifier le paiement et son email dans Stripe, puis attribuer manuellement les accès TradingView et Telegram. Aucune attribution automatique n’est promise.
6. Vérifier également l’annulation du renouvellement et le retrait des accès à l’échéance lors de la recette commerciale. Ces opérations restent manuelles tant qu’une intégration d’abonnement n’est pas mise en place.

## Recette avec données fictives

- Ouvrir le site sur ordinateur et mobile ; vérifier navigation, vidéo, couches de démonstration, FAQ et liens.
- Terminer le mini-quiz : le guide doit être consultable sans email.
- Préparer un message de contact : le site prépare le brouillon, l’utilisateur l’envoie depuis sa messagerie.
- Effectuer uniquement un paiement Stripe de test ; vérifier le retour sur `/activation`.
- Envoyer une demande fictive ; vérifier le message reçu dans Telegram et la concordance avec le paiement test.
- Désactiver temporairement la notification dans un environnement de test : aucune confirmation de transmission ne doit apparaître. Le contact email reste accessible explicitement.
- Vérifier une page inconnue : afficher une page 404 avec retour à l’accueil.

## Blocages externes constatés

La connexion Stripe a demandé une réauthentification. Le connecteur Vercel ne renvoyait aucun projet et ses lectures directes renvoyaient 404. La CLI Vercel authentifiée localement a permis de retrouver le projet existant `t-fx` (`prj_wEIkxce6ZfVtGJRrndQGNZUzyUqI`) dans l’équipe `team_EP1KRypEAiUxMMuxztHACZDo`. Son adresse publique est `https://t-fx-zft4.vercel.app`.

Les variables Supabase sont de type « sensitive » : Vercel masque leurs valeurs dans les exports locaux, ce qui ne permet pas de déduire qu’elles étaient vides. Elles ont été renseignées avec le projet T-FX et sa clé publique anon pour production et preview. La vérification finale porte sur le build déployé, sans afficher la clé. Aucun secret serveur n’est ajouté au frontend.

Le projet Supabase T-FX a été retrouvé : `qxzvjqqqpklwenmkewkp`. La fonction `activation` corrigée est déployée en version 2. Sa configuration JWT antérieure est conservée. Les vérifications distantes OPTIONS (200) et requêtes invalides (422) passent sans envoyer de message Telegram. L’envoi réel d’une notification n’a pas été vérifié.

## Vérifications du 7 décembre 2026

- Backend : 8 tests réussis sous Python 3.14.
- Fonction d’activation : 6 tests réussis sous Node, avec API Telegram simulée.
- Site : 7 tests réussis, répartis entre le parcours client et l’activation.
- Lint des fichiers du parcours : réussi.
- Compilation de production : réussie.
- Serveur local : accueil, guide, activation et vidéo accessibles en HTTP 200. Le contrôle visuel par navigateur est indisponible dans cette session.
- Audit initial du fichier `pnpm-lock.yaml` : 162 alertes, dont 4 critiques. Après mises à jour ciblées de `proxy-addr`, `shell-quote`, `cross-spawn` et `websocket-driver`, l’audit du verrouillage signale 150 alertes : 13 faibles, 62 modérées, 75 élevées et aucune critique. Les versions sont forcées dans npm et pnpm et le verrouillage est régénéré. Le passage de cross-spawn 6 à 7 et de websocket-driver 0.7 à 0.8 est couvert par la relance des tests et du build.
- L’inventaire inclut les outils de compilation, car `react-scripts` figure dans les dépendances de production. Ce résultat ne prouve pas l’exploitabilité du site statique ; les alertes restantes demandent une analyse distincte. La dette de sécurité n’est pas entièrement résolue.

Le passage au paiement réel nécessite le bon compte Stripe, des conditions commerciales définitives et une recette en environnement connecté. Ne pas présenter une compilation locale ou une notification simulée comme une validation de production.
