# Revue des dépendances — 7 décembre 2026

## Plan et périmètre

Conserver React, CRACO et le design. Mettre à jour le routeur dans sa branche 7 et Axios dans sa branche 1, puis imposer des correctifs transitifs restant dans la même version majeure. Ne supprimer aucune dépendance ni bibliothèque UI dans cette passe. Les tests existants du parcours client et d’activation protègent le comportement ; la compilation et les tests doivent être relancés après installation par l’intégrateur.

Le graphe accessible depuis `src/index.js` et `App.js` utilise React/React DOM, React Router, Lucide et GSAP. Les requêtes d’activation utilisent `fetch`. Axios, Zod, SWR et Lodash ne sont pas importés dans les sources actuelles ; les composants UI conservés utilisent d’autres bibliothèques mais ne sont pas tous accessibles depuis les pages publiées. L’absence d’import n’est pas assimilée à une suppression de risque dans la chaîne d’installation.

## Sources primaires et choix

- [Historique React Router](https://reactrouter.com/changelog) : conserver 7.18.7, sans migration vers 8.
- [Versions Axios](https://github.com/axios/axios/releases) : mise à jour 1.8.4 → 1.22.0, sans changement de branche majeure.
- [Versions cross-spawn](https://github.com/moxystudio/node-cross-spawn/releases) : 7.1.2, sans passage à 8 qui impose Node 22.13.
- L’inventaire d’avis est celui retourné par `pnpm audit` depuis le registre npm. Les versions exactes sélectionnées ont été vérifiées dans les métadonnées du registre officiel avant modification.

Les overrides de cette passe ne forcent pas les migrations incompatibles PostCSS 7→8, webpack-dev-server 4→5, SVGO 1→2, nth-check 1→2, serialize-javascript 6→7, uuid 8→11 ou Zod 3→4. Ces branches anciennes doivent être analysées et remplacées avec leurs dépendants directs plutôt que maquillées par une substitution majeure globale.

## Vérification

Le verrouillage a été régénéré sans installer de modules, avec pnpm 11.25.0. Les contrôles de politique de chaîne d’approvisionnement sont passés ; pnpm signale encore des incompatibilités de peer dependencies existantes dans la chaîne CRA.

| Audit du verrouillage (`--prod`) | Faibles | Modérées | Élevées | Critiques | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Avant cette passe | 13 | 62 | 75 | 0 | 150 |
| Après cette passe | 3 | 13 | 8 | 0 | 24 |

Les avis visant React Router et Axios ne figurent plus dans l’audit final. Le rapport brut de cette vérification est local : `.omx/pnpm-audit-final-triage.json`. `git diff --check` passe pour les fichiers modifiés.

Le nombre d’avis porte sur le graphe verrouillé, y compris les outils de construction rangés en `dependencies` par le projet ; il ne représente pas autant de failles exploitables démontrées du site statique. La validation applicative après installation (tests, lint et build) appartient à l’intégration ; cette revue ne prétend pas l’avoir exécutée avec les nouvelles versions.

## Alertes restantes qualifiées

L’intégration du 8 décembre a validé 13 tests frontend avec les nouvelles versions, 14 tests de fonctions, 8 tests backend, le lint du parcours et la compilation de production. L’audit du verrouillage répété confirme les mêmes 24 alertes. Jest 27 a nécessité une résolution explicite de l’export CommonJS `react-router/dom` ; le routeur réel est testé, sans remplacement par un faux composant.

- `nth-check`, `svgo` : traitement SVG dans la chaîne `react-scripts → @svgr/webpack`, et non un service SVG exposé par le site. Corriger proprement demande la migration coordonnée de SVGR/SVGO et de leurs options.
- PostCSS restant : branche 7 apportée par `resolve-url-loader`, distincte du PostCSS 8 direct corrigé. Ne pas forcer arbitrairement l’API 8 dans ce loader.
- `serialize-javascript` : minification CSS et ancien environnement Jest ; le correctif nécessite la branche 7, à valider avec les plugins dépendants.
- `webpack-dev-server`, `webpack-dev-middleware`, `uuid`, `glob` : serveur de développement et outils CRA. Le déploiement Vercel publié sert des fichiers statiques ; il ne démarre pas ces serveurs. La migration vers les nouvelles branches reste nécessaire pour la chaîne de développement, sans exposer celle-ci publiquement.
- `@eslint/plugin-kit`, `@tootallnate/once` : outillage ESLint/Jest.
- Zod 3 : dépendance directe conservée mais aucun import trouvé dans `frontend/src`. Le correctif impose Zod 4. Une suppression de la dépendance inutilisée ou une migration peut être faite dans une passe dédiée ; aucun composant actif n’est présenté ici comme utilisateur de Zod.

Cette liste décrit l’emplacement et les limites de l’analyse. Elle ne constitue pas un certificat d’absence de vulnérabilité exploitable et n’annonce pas la résolution complète de la dette CRA.
