# Rapport d’audit

Projet : `manager-360-maquette` · 03/12/2026 16:42:49 · 15 min · 5 page(s) · audit standard

## Résumé

- Statut : **10 échec(s)**
- Passe : `20261203-152756-standard` · version ?v=1
- Échecs : **10**
- À regarder : **9**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (55), balayage (4), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (15), liens vers la page en cours (4), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (12), souris immobile (4), vitesse (4), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 4 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-145835-rapide-cible | rapide | /systemes,/parcours,/demonstration | toutes | 70 | 42 | 1 | échecs |
| 20261203-151059-standard | standard | toutes | toutes | 182 | 76 | 2 | échecs |
| **20261203-152756-standard** (celle-ci) | standard | toutes | toutes | 10 | 9 | 1 | échecs |

## Échecs

### texte coupé (4)

- **texte coupé** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » — coupé par section#systemes > div.conteneur > ul.systemes-grille.fx-fini > li.carte-systeme:nth-of-type(1) « Illustration générée Boutique en ligne Rechercher  » _(320×568 normal)_
- **texte coupé** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-preparation > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Préparation · N° 1042 » — coupé par section#systemes > div.conteneur > ul.systemes-grille.fx-fini > li.carte-systeme:nth-of-type(4) « Illustration générée Préparation · N° 1042 Article » _(320×568 normal)_
- **texte coupé** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » — coupé par section#systemes > div.conteneur > ul.systemes-grille > li.carte-systeme:nth-of-type(1) « Illustration générée Boutique en ligne Rechercher  » _(320×568 sansJs)_
- **texte coupé** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-preparation > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Préparation · N° 1042 » — coupé par section#systemes > div.conteneur > ul.systemes-grille > li.carte-systeme:nth-of-type(4) « Illustration générée Préparation · N° 1042 Article » _(320×568 sansJs)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/` — li.carte-systeme:nth-of-type(3) > div.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — avec div.ecran-mini.ecran-applis > div.em-corps.em-applis:nth-of-type(2) > div.em-ligne:nth-of-type(1) > b « N° 1042 » _(320×568 normal)_
- **textes qui se chevauchent** — `/` — li.carte-systeme:nth-of-type(3) > div.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — avec div.ecran-mini.ecran-applis > div.em-corps.em-applis:nth-of-type(2) > div.em-ligne:nth-of-type(1) > em « À préparer » _(320×568 normal)_

### débordement horizontal (1)

- **débordement horizontal** — `/systemes` — page large de 356 px — largeurs : 320, 360, 400, 440, 480, 520 px _(balayage 320–1920 normal)_

### ouverture : plus de 3 s (1)

- **ouverture : plus de 3 s** — `/parcours` — 3335 ms depuis le premier octet _(1366×768 film)_

### positions non recalculées après un changement de hauteur (2)

- **positions non recalculées après un changement de hauteur** — `/` — Site de vente — décalage de 14 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/` — ERP — décalage de 12 px _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `demonstration.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/demonstration` — 312 × 0 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### section sans visuel (1)

- **section sans visuel** — `/` — section#principe « Le principe La commande arrive sur le site. L'ERP  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +3)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/parcours` — écran différent à la même position après rechargement (6.0 %), voir comparaisons/rechargement-parcours-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/systemes` — écran différent à la même position après rechargement (7.5 %), voir comparaisons/rechargement-systemes-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 43 min de travail pour 115 min de budget, 5 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /demonstration, /parcours, /systemes.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2639 ms depuis le premier octet
- Ouverture /demonstration (1366×768) : 2450 ms depuis le premier octet
- Ouverture /systemes (1366×768) : 2556 ms depuis le premier octet
- Ouverture / (390×844) : 2613 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /demonstration (390×844) : 2463 ms depuis le premier octet
- Ouverture /parcours (390×844) : 2522 ms depuis le premier octet
- film de l'ouverture /parcours 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /systemes (390×844) : 2510 ms depuis le premier octet
- film de l'ouverture /systemes 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /demonstration 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 280 images d’intro, 30 de voile et 93 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /demonstration : aucune section épinglée ou plein écran.
- Tient dans l'écran /parcours : aucune section épinglée ou plein écran.
- Tient dans l'écran /systemes : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 3 % d'images lentes sur 460, tâche la plus longue 51 ms
- Fluidité /demonstration 1366×768 (molette) : 0 % d'images lentes sur 122, tâche la plus longue 0 ms
- Fluidité /parcours 1366×768 (molette) : 0 % d'images lentes sur 243, tâche la plus longue 0 ms
- Fluidité /systemes 1366×768 (molette) : 0 % d'images lentes sur 333, tâche la plus longue 73 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1421, tâche la plus longue 0 ms
- Fluidité /demonstration 390×844 (doigt) : 0 % d'images lentes sur 1335, tâche la plus longue 0 ms
- Fluidité /parcours 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /systemes 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Vitesse / : 0.58 s de calcul au chargement (téléphone ralenti).
- Vitesse /demonstration : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /parcours : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /systemes : 0.48 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/systemes,/parcours --seulement=fichiers,mesures,films,parcours
```
