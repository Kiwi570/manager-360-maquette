# Rapport d’audit

Projet : `manager-360-maquette` · 03/12/2026 18:55:21 · 7 min · 5 page(s) · audit standard (étapes : fichiers, mesures, films, parcours)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261203-174822-standard-partiel` · version ?v=2
- Échecs : **0**
- À regarder : **6**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (55), balayage (4), films d’ouverture (8), films de transition (8), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (15), liens vers la page en cours (4), changements de hauteur (4)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-173218-standard | standard | toutes | toutes | 70 | 9 | 1 | échecs |
| **20261203-174822-standard-partiel** (celle-ci) | standard | toutes | fichiers, mesures, films, parcours | 0 | 6 | 0 | complet |

## Échecs

Aucun.

## À regarder

### ouverture : changement brusque (1)

- **ouverture : changement brusque** — `/systemes` — à 2117 ms (différence 21 %) (films/ouverture-systemes-1366.png) _(1366×768 film)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/systemes` — à 85 ms (différence 34 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### transition : changement brusque (1)

- **transition : changement brusque** — `/systemes → /parcours` — à 28 ms (différence 33 %) (films/transition-systemes-vers-parcours-1366.png) _(1366×768 film)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (10.5 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/demonstration` — écran différent à la même position après rechargement (6.6 %), voir comparaisons/rechargement-demonstration-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/parcours` — écran différent à la même position après rechargement (6.2 %), voir comparaisons/rechargement-parcours-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 4 étape(s) notée(s), 51 min de travail pour 85 min de budget, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /demonstration, /parcours, /systemes.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2583 ms depuis le premier octet
- film de l'ouverture / 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /demonstration (1366×768) : 2157 ms depuis le premier octet
- Ouverture /parcours (1366×768) : 2388 ms depuis le premier octet
- Ouverture /systemes (1366×768) : 2250 ms depuis le premier octet
- Ouverture / (390×844) : 2518 ms depuis le premier octet
- Ouverture /demonstration (390×844) : 2230 ms depuis le premier octet
- Ouverture /parcours (390×844) : 2290 ms depuis le premier octet
- film de l'ouverture /parcours 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /systemes (390×844) : 2204 ms depuis le premier octet
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
