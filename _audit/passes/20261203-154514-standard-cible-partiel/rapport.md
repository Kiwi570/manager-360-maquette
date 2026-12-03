# Rapport d’audit

Projet : `manager-360-maquette` · 03/12/2026 16:52:16 · 7 min · 3 page(s) · audit standard ciblé sur /,/systemes,/parcours (étapes : fichiers, mesures, films, parcours, mouvement)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261203-154514-standard-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (33), balayage (3), films d’ouverture (6), films de transition (6), intro accélérable et passable (7), menu (1), clavier (3), liens et boutons (3), liens profonds (15), liens vers la page en cours (3), changements de hauteur (3), mouvement (6), effets du plan (12), souris immobile (4)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-145835-rapide-cible | rapide | /systemes,/parcours,/demonstration | toutes | 70 | 42 | 1 | échecs |
| 20261203-151059-standard | standard | toutes | toutes | 182 | 76 | 2 | échecs |
| 20261203-152756-standard | standard | toutes | toutes | 10 | 9 | 1 | échecs |
| **20261203-154514-standard-cible-partiel** (celle-ci) | standard | /,/systemes,/parcours | fichiers, mesures, films, parcours, mouvement | 1 | 4 | 0 | échecs |

## Échecs

### ouverture : plus de 3 s (1)

- **ouverture : plus de 3 s** — `/parcours` — 3127 ms depuis le premier octet _(1366×768 film)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `demonstration.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (1)

- **section sans visuel** — `/` — section#principe « Le principe La commande arrive sur le site. L'ERP  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +3)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/parcours` — écran différent à la même position après rechargement (6.1 %), voir comparaisons/rechargement-parcours-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/systemes` — écran différent à la même position après rechargement (5.6 %), voir comparaisons/rechargement-systemes-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 43 min de travail pour 115 min de budget, 5 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /parcours, /systemes.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2545 ms depuis le premier octet
- Ouverture /systemes (1366×768) : 2432 ms depuis le premier octet
- Ouverture / (390×844) : 2468 ms depuis le premier octet
- Ouverture /parcours (390×844) : 2349 ms depuis le premier octet
- Ouverture /systemes (390×844) : 2331 ms depuis le premier octet
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/parcours --seulement=fichiers,films
```
