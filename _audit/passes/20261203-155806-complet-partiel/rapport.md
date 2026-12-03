# Rapport d’audit

Projet : `manager-360-maquette` · 03/12/2026 17:02:57 · 5 min · 5 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261203-155806-complet-partiel` · version ?v=1
- Échecs : **4**
- À regarder : **1**
- Non lancé : **0**
- Contrôles passés : mesures (195), balayage (4)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-145835-rapide-cible | rapide | /systemes,/parcours,/demonstration | toutes | 70 | 42 | 1 | échecs |
| 20261203-151059-standard | standard | toutes | toutes | 182 | 76 | 2 | échecs |
| 20261203-152756-standard | standard | toutes | toutes | 10 | 9 | 1 | échecs |
| 20261203-154514-standard-cible-partiel | standard | /,/systemes,/parcours | fichiers, mesures, films, parcours, mouvement | 1 | 4 | 0 | échecs |
| 20261203-155440-standard-cible-partiel | standard | /,/parcours | fichiers, films | 0 | 1 | 0 | complet |
| **20261203-155806-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 4 | 1 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.conteneur.hero-grille > div.hero-texte:nth-of-type(1) > p.hero-info.hero-apparait:nth-of-type(4) « 6 6 systèmes réunis » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/` — div.conteneur.hero-grille > div.orbite.orbite--js:nth-of-type(2) > div.orbite-anneau > span.orbite-360 « 360° » — avec div.orbite.orbite--js:nth-of-type(2) > ul.orbite-modules > li.orbite-module:nth-of-type(5) > span « Standard VoIP » _(1000×560 normal, 1000×560 sansWebgl)_
- **textes qui se chevauchent** — `/parcours` — section#debut > figure.media.par-fond > figcaption.mention-ia « Illustration générée » — avec ol.par-ligne.fx-fini > li:nth-of-type(6) > a > span.par-ligne-nom:nth-of-type(2) « Standard VoIP » _(1024×768 normal, 1000×560 normal, 1024×768 sansWebgl, 1000×560 sansWebgl)_
- **textes qui se chevauchent** — `/parcours` — section#debut > figure.media.par-fond > figcaption.mention-ia « Illustration générée » — avec ol.par-ligne > li:nth-of-type(6) > a > span.par-ligne-nom:nth-of-type(2) « Standard VoIP » _(1024×768 sansJs, 1000×560 sansJs)_

## À regarder

### section sans visuel (1)

- **section sans visuel** — `/` — section#principe « Le principe La commande arrive sur le site. L'ERP  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, 1280×720 normal, +27)_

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
node _audit/audit.mjs --complet --pages=/,/parcours --seulement=fichiers,mesures
```
