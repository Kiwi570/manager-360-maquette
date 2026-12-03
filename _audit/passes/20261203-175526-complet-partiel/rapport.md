# Rapport d’audit

Projet : `manager-360-maquette` · 03/12/2026 18:59:54 · 4 min · 5 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261203-175526-complet-partiel` · version ?v=2
- Échecs : **6**
- À regarder : **0**
- Non lancé : **0**
- Contrôles passés : mesures (195), balayage (4)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-173218-standard | standard | toutes | toutes | 70 | 9 | 1 | échecs |
| 20261203-174822-standard-partiel | standard | toutes | fichiers, mesures, films, parcours | 0 | 6 | 0 | complet |
| **20261203-175526-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 6 | 0 | 0 | échecs |

## Échecs

### texte coupé (5)

- **texte coupé** — `/` — nav > ul > li:nth-of-type(3) > a « Démonstration » — coupé par header > div.entete-rangee > nav > ul « Les six systèmes Le tour d'une commande Démonstrat » _(1000×560 normal, 1000×560 sansWebgl)_
- **texte coupé** — `/404` — nav > ul > li:nth-of-type(3) > a « Démonstration » — coupé par header > div.entete-rangee > nav > ul « Les six systèmes Le tour d'une commande Démonstrat » _(1000×560 normal, 1000×560 sansWebgl)_
- **texte coupé** — `/demonstration` — nav > ul > li:nth-of-type(3) > a « Démonstration » — coupé par header > div.entete-rangee > nav > ul « Les six systèmes Le tour d'une commande Démonstrat » _(1000×560 normal, 1000×560 sansWebgl)_
- **texte coupé** — `/parcours` — nav > ul > li:nth-of-type(3) > a « Démonstration » — coupé par header > div.entete-rangee > nav > ul « Les six systèmes Le tour d'une commande Démonstrat » _(1000×560 normal, 1000×560 sansWebgl)_
- **texte coupé** — `/systemes` — nav > ul > li:nth-of-type(3) > a « Démonstration » — coupé par header > div.entete-rangee > nav > ul « Les six systèmes Le tour d'une commande Démonstrat » _(1000×560 normal, 1000×560 sansWebgl)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/systemes` — section#debut > figure.media.sys-fond > figcaption.mention-ia « Illustration générée » — avec section#debut > div.conteneur.sys-tete-grille:nth-of-type(1) > div.sys-tete-cote.ouv-apparait:nth-of-type(2) > p « Chacun a son rôle, tous vivent dans Manager 360. C » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

## À regarder

Rien.

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /demonstration : aucune section épinglée ou plein écran.
- Tient dans l'écran /parcours : aucune section épinglée ou plein écran.
- Tient dans l'écran /systemes : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/404,/demonstration,/parcours,/systemes --seulement=fichiers,mesures
```
