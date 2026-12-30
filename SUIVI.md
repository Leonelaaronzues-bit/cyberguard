# Suivi global des projets GitHub

Dernière mise à jour : 30 décembre 2026

## Inventaire

| Projet | Catégorie | Travail à faire | Statut | URL |
|---|---|---|---|---|
| CyberGuard | C | Vérifier toutes les pages dans un navigateur, ajouter des tests automatisés, contrôler les liens et l'accessibilité, configurer/vérifier GitHub Pages, publier puis tester l'URL publique. | Corrections préparées sur `work/review-and-release-2026-12-30`; PR brouillon #3 ouverte. `node --check` réussi pour le script JS. Aucun workflow CI n'a été déclenché; tests complets, navigateur et déploiement non vérifiés. | https://leonelaaronzues-bit.github.io/cyberguard/ (non vérifiée) |
| GCE Master 2.0 | C | Auditer README, application, backend preview, tests, workflows, sécurité, droits sur les ressources pédagogiques et architecture de production. Définir un chemin de publication sans exposer de données ni de PDF non autorisés. | En attente de traitement après CyberGuard. Le README indique explicitement que le frontend n'est pas en production et que le backend est en preview. | https://gce-master-api-preview.leonelaaronzues.workers.dev/ (API preview uniquement, pas le site de production) |
| matrix-prank.html | C | Le dépôt est vide : établir son objectif à partir des éléments disponibles avant de créer du code. Lire les instructions éventuelles et ne pas inventer de fonctionnalités. | Bloqué : dépôt GitHub vide et aucun README ni code disponible pour déterminer son but. | Aucune |

## Définitions

- **A** — En ligne et vérifié : URL publique ouverte et pages/fonctions principales testées.
- **B** — Terminé, mais pas encore en ligne : application et tests validés, publication restante.
- **C** — Non terminé ou état non vérifié.

## Ordre de travail

1. CyberGuard
2. GCE Master 2.0
3. matrix-prank.html

## Blocages techniques connus

- Le clonage de CyberGuard depuis l'environnement de travail a échoué : résolution DNS de `github.com` indisponible.
- L'ouverture des URL publiques avec l'outil de consultation disponible n'a pas fourni de réponse exploitable. Aucune URL ne doit donc être déclarée « en ligne et vérifiée » sur cette seule base.
- Les changements CyberGuard sont isolés sur une branche dédiée. Ils ne sont pas fusionnés sur `main` et aucun déploiement n'est déclaré.
