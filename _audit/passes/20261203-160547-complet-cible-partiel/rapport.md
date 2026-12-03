# Rapport d’audit

Projet : `manager-360-maquette` · 03/12/2026 17:07:57 · 2 min · 2 page(s) · audit complet ciblé sur /,/parcours (étapes : fichiers, mesures)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261203-160547-complet-cible-partiel` · version ?v=1
- Échecs : **2**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (78), balayage (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-145835-rapide-cible | rapide | /systemes,/parcours,/demonstration | toutes | 70 | 42 | 1 | échecs |
| 20261203-151059-standard | standard | toutes | toutes | 182 | 76 | 2 | échecs |
| 20261203-152756-standard | standard | toutes | toutes | 10 | 9 | 1 | échecs |
| 20261203-154514-standard-cible-partiel | standard | /,/systemes,/parcours | fichiers, mesures, films, parcours, mouvement | 1 | 4 | 0 | échecs |
| 20261203-155440-standard-cible-partiel | standard | /,/parcours | fichiers, films | 0 | 1 | 0 | complet |
| 20261203-155806-complet-partiel | complet | toutes | mesures, ecran | 4 | 1 | 0 | échecs |
| **20261203-160547-complet-cible-partiel** (celle-ci) | complet | /,/parcours | fichiers, mesures | 2 | 2 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.conteneur.hero-grille > div.hero-texte:nth-of-type(1) > p.hero-info.hero-apparait:nth-of-type(4) « 6 6 systèmes réunis » _(1000×560 sansJs)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/parcours` — section#debut > figure.media.par-fond > figcaption.mention-ia « Illustration générée » — avec section#debut > div.conteneur.par-tete-contenu:nth-of-type(1) > p.surtitre.ouv-apparait:nth-of-type(1) « Le tour d'une commande » _(320×568 normal, 320×568 sansJs, 320×568 sansWebgl)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `demonstration.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (1)

- **section sans visuel** — `/` — section#principe « Le principe La commande arrive sur le site. L'ERP  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, 1280×720 normal, +27)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 43 min de travail pour 115 min de budget, 5 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/parcours --seulement=fichiers,mesures
```
