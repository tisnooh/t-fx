# t_fx

Le bilan des vérifications et la procédure de mise en service sont dans [docs/FINALISATION.md](docs/FINALISATION.md).

Landing page React pour une offre d'analyses SMC/ICT, complétée par une API FastAPI optionnelle pour les contrôles de statut.

## Démarrage

### Frontend

1. Copiez `frontend/.env.example` vers `frontend/.env` et renseignez les quatre liens de conversion.
2. Dans `frontend`, installez les dépendances puis démarrez l'application avec votre gestionnaire de paquets habituel.
3. Pour la production, générez le build puis déployez le dossier généré sur un hébergeur statique.

Les URLs `REACT_APP_*` sont incluses lors du build : relancez celui-ci après toute modification.

### Backend (optionnel)

1. Copiez `backend/.env.example` vers `backend/.env`.
2. Renseignez MongoDB seulement si vous utilisez les endpoints `/api/status`.
3. Démarrez FastAPI avec Uvicorn depuis `backend`.

`GET /api/health` fonctionne même sans MongoDB. Les endpoints d'écriture renvoient `503` tant que la base n'est pas configurée.

## Vérification

- Frontend : exécutez le build de production.
- Backend : exécutez `pytest tests` depuis le répertoire `backend`.

## À compléter avant mise en ligne

- Fournir les URLs Telegram, paiement et contact réelles dans `frontend/.env`.
- Définir les domaines autorisés dans `CORS_ORIGINS`.
- Ajouter les mentions légales, la politique de confidentialité et les coordonnées de l'éditeur. Ces informations doivent être fournies par le responsable du service.
- Définir une politique de remboursement et les conditions d'abonnement si les offres Premium sont commercialisées.

L'analytique tierce et l'enregistrement de session ont été retirés de la page afin qu'aucune donnée ne soit collectée avant qu'une solution de consentement conforme ne soit choisie.
