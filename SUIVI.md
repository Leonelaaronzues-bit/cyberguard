# Suivi global des projets GitHub

Dernière mise à jour : 30 décembre 2026

## Inventaire

| Projet | Catégorie | Travail à faire | Statut | URL |
|---|---|---|---|---|
| CyberGuard (site + Matrix Prank) | C | Vérifier toutes les pages et les deux modes Matrix dans un navigateur, ajouter des tests automatisés, contrôler les liens et l'accessibilité, configurer/vérifier GitHub Pages, publier puis tester l'URL publique. | Site et page Matrix corrigés sur `work/review-and-release-2026-12-30`; PR brouillon #3 ouverte. `node --check` réussi pour les deux scripts. Aucun workflow CI n'a été déclenché; tests complets, navigateur et déploiement non vérifiés. Le dépôt ne contient pas de suite de tests. | https://leonelaaronzues-bit.github.io/cyberguard/ (non vérifiée) |
| GCE Master 2.0 | C | Finaliser la configuration de production : autoriser le déploiement Worker, définir `APP_ORIGIN` sur l'origine HTTPS choisie, déployer la version de la PR #11, vérifier les migrations et l'API, provisionner le premier superadmin de manière sécurisée, puis tester le frontend. Vérifier séparément l'email, le domaine, les paiements et les droits des ressources pédagogiques. | PR #11 contient l'implémentation et sa Quality Gates run #512 est réussie; le workflow a terminé avec `success` (72 tests Node et 14 Python annoncés dans la PR). Revue complémentaire : défaut d'autorisation corrigé sur la route de gestion des examens; le droit `exams:read:any` est désormais réservé aux rôles staff, avec tests de régression ajoutés. Run #518 déclenchée sur la branche de la PR et encore en attente; ne pas fusionner avant son résultat. Vérification Cloudflare en lecture seule : Worker `gce-master-api-preview` lié à D1 et assets; version 8 actuellement déployée à 100 % (18 décembre 2026); `APP_ORIGIN` absent des variables déployées. D1 contient 41 matières et 0 compte, examen, tentative, résultat ou événement d'audit. La PR indique que le Worker déployé est encore l'ancien aperçu et que la connexion Cloudflare ne possède pas `Workers Scripts Write`. Pas de déploiement ni de création de compte effectués. | https://gce-master-api-preview.leonelaaronzues.workers.dev/ (API preview uniquement, pas le site de production) |
| `matrix-prank.html` (dépôt distinct) | C | Vérifier si ce dépôt vide doit recevoir une copie indépendante de la page Matrix déjà présente dans CyberGuard ou s'il s'agit d'un doublon accidentel. | Bloqué : dépôt vide sans contenu; aucune duplication ni nouvelle fonctionnalité créée. | Aucune |

## Définitions

- **A** — En ligne et vérifié : URL publique ouverte et pages/fonctions principales testées.
- **B** — Terminé, mais pas encore en ligne : application et tests validés, publication restante.
- **C** — Non terminé ou état non vérifié.

## Ordre de travail

1. CyberGuard (incluant la page Matrix Prank)
2. GCE Master 2.0
3. Dépôt distinct `matrix-prank.html` (en attente de clarification)

## Blocages techniques connus

- Le clonage de CyberGuard depuis l'environnement de travail a échoué : résolution DNS de `github.com` indisponible. Les scripts modifiés ont passé `node --check` dans le runtime local.
- L'ouverture des URL publiques avec l'outil de consultation disponible n'a pas fourni de réponse exploitable. Aucune URL ne doit donc être déclarée « en ligne et vérifiée » sur cette seule base.
- Les changements CyberGuard sont isolés sur une branche dédiée et la PR #3 reste en brouillon; ils ne sont pas fusionnés sur `main` et aucun déploiement n'est déclaré.
- GCE Master : l'action requise côté compte est de reconnecter Cloudflare avec la permission `Workers Scripts Write`, puis de définir l'origine HTTPS de l'application dans `APP_ORIGIN`. Le premier compte superadmin doit ensuite être provisionné par le propriétaire via le processus sécurisé prévu; aucun mot de passe ne doit être partagé dans le chat.
- Le dépôt séparé `matrix-prank.html` est vide. Une page Matrix Prank existe déjà dans CyberGuard; confirmer si le dépôt distinct doit être indépendant avant toute duplication.
