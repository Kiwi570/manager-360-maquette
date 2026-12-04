# Rapport d’audit

Projet : `manager-360-maquette` · 04/12/2026 15:15:21 · 20 min · 13 page(s) · audit standard

## Résumé

- Statut : **21 échec(s)**
- Passe : `20261204-135544-standard` · version ?v=3
- Échecs : **21**
- À regarder : **7**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (143), balayage (12), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (13), liens et boutons (13), liens profonds (16), liens vers la page en cours (12), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (12), souris immobile (3), vitesse (12), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 4 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✓ présent | sur /demonstration |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### zone tactile sous 44 px (20)

- **zone tactile sous 44 px** — `/` — div:nth-of-type(2) > ul > li.pied-langues:nth-of-type(5) > a:nth-of-type(3) « עברית » — 43 × 44 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/demonstration` — div:nth-of-type(2) > ul > li.pied-langues:nth-of-type(5) > a:nth-of-type(3) « עברית » — 43 × 44 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/en` — nav:nth-of-type(1) > ul > li:nth-of-type(4) > a « Demo » — 43 × 44 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/en` — div:nth-of-type(2) > ul > li.pied-langues:nth-of-type(5) > a:nth-of-type(3) « עברית » — 41 × 44 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/en` — nav:nth-of-type(1) > ul > li:nth-of-type(1) > a « Home » — 43 × 44 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/en/demonstration` — nav:nth-of-type(1) > ul > li:nth-of-type(1) > a « Home » — 43 × 44 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/en/demonstration` — nav:nth-of-type(1) > ul > li:nth-of-type(4) > a « Demo » — 43 × 44 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/en/demonstration` — div:nth-of-type(2) > ul > li.pied-langues:nth-of-type(5) > a:nth-of-type(3) « עברית » — 41 × 44 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/en/parcours` — nav:nth-of-type(1) > ul > li:nth-of-type(4) > a « Demo » — 43 × 44 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/en/parcours` — div:nth-of-type(2) > ul > li.pied-langues:nth-of-type(5) > a:nth-of-type(3) « עברית » — 41 × 44 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/en/parcours` — nav:nth-of-type(1) > ul > li:nth-of-type(1) > a « Home » — 43 × 44 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/en/systemes` — nav:nth-of-type(1) > ul > li:nth-of-type(1) > a « Home » — 43 × 44 px _(320×568 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/en/systemes` — nav:nth-of-type(1) > ul > li:nth-of-type(4) > a « Demo » — 43 × 44 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/en/systemes` — div:nth-of-type(2) > ul > li.pied-langues:nth-of-type(5) > a:nth-of-type(3) « עברית » — 41 × 44 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/he` — div:nth-of-type(2) > ul > li.pied-langues:nth-of-type(5) > a:nth-of-type(3) « עברית » — 43 × 44 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/he/demonstration` — div:nth-of-type(2) > ul > li.pied-langues:nth-of-type(5) > a:nth-of-type(3) « עברית » — 43 × 44 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/he/parcours` — div:nth-of-type(2) > ul > li.pied-langues:nth-of-type(5) > a:nth-of-type(3) « עברית » — 43 × 44 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/he/systemes` — div:nth-of-type(2) > ul > li.pied-langues:nth-of-type(5) > a:nth-of-type(3) « עברית » — 43 × 44 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/parcours` — div:nth-of-type(2) > ul > li.pied-langues:nth-of-type(5) > a:nth-of-type(3) « עברית » — 41 × 44 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/systemes` — div:nth-of-type(2) > ul > li.pied-langues:nth-of-type(5) > a:nth-of-type(3) « עברית » — 41 × 44 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

### positions non recalculées après un changement de hauteur (1)

- **positions non recalculées après un changement de hauteur** — `/demonstration` — FRLangue : Français — décalage de 19 px _(1366×768)_

## À regarder

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 3 de donnees/site.json

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/demonstration` — 358 × 0 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (9.5 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/demonstration` — écran différent à la même position après rechargement (6.6 %), voir comparaisons/rechargement-demonstration-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/parcours` — écran différent à la même position après rechargement (6.3 %), voir comparaisons/rechargement-parcours-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=3
- Audit standard : étapes lourdes sur /, /demonstration, /parcours, /systemes.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2527 ms depuis le premier octet
- Ouverture /demonstration (1366×768) : 2179 ms depuis le premier octet
- Ouverture /parcours (1366×768) : 2290 ms depuis le premier octet
- Ouverture /systemes (1366×768) : 2233 ms depuis le premier octet
- Ouverture / (390×844) : 2515 ms depuis le premier octet
- Ouverture /demonstration (390×844) : 2207 ms depuis le premier octet
- Ouverture /parcours (390×844) : 2333 ms depuis le premier octet
- Ouverture /systemes (390×844) : 2229 ms depuis le premier octet
- film de l'ouverture /systemes 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /systemes 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 296 images d’intro, 29 de voile et 112 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /demonstration : aucune section épinglée ou plein écran.
- Tient dans l'écran /en : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/demonstration : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/parcours : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/systemes : aucune section épinglée ou plein écran.
- Tient dans l'écran /he : aucune section épinglée ou plein écran.
- Tient dans l'écran /he/demonstration : aucune section épinglée ou plein écran.
- Tient dans l'écran /he/parcours : aucune section épinglée ou plein écran.
- Tient dans l'écran /he/systemes : aucune section épinglée ou plein écran.
- Tient dans l'écran /parcours : aucune section épinglée ou plein écran.
- Tient dans l'écran /systemes : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 273, tâche la plus longue 54 ms
- Fluidité /demonstration 1366×768 (molette) : 0 % d'images lentes sur 111, tâche la plus longue 0 ms
- Fluidité /parcours 1366×768 (molette) : 0 % d'images lentes sur 236, tâche la plus longue 0 ms
- Fluidité /systemes 1366×768 (molette) : 0 % d'images lentes sur 131, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1395, tâche la plus longue 0 ms
- Fluidité /demonstration 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /parcours 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /systemes 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Vitesse / : 0.58 s de calcul au chargement (téléphone ralenti).
- Vitesse /demonstration : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /en : 0.53 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/demonstration : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/parcours : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/systemes : 0.56 s de calcul au chargement (téléphone ralenti).
- Vitesse /he : 0.56 s de calcul au chargement (téléphone ralenti).
- Vitesse /he/demonstration : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /he/parcours : 0.52 s de calcul au chargement (téléphone ralenti).
- Vitesse /he/systemes : 0.45 s de calcul au chargement (téléphone ralenti).
- Vitesse /parcours : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /systemes : 0.49 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/demonstration,/en,/en/demonstration,/en/parcours,/en/systemes,/he,/he/demonstration,/he/parcours,/he/systemes,/parcours,/systemes --seulement=fichiers,mesures,parcours
```
