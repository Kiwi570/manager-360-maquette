# Rapport d’audit

Projet : `manager-360-maquette` · 03/12/2026 16:08:42 · 10 min · 3 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /systemes,/parcours,/demonstration

## Résumé

- Statut : **70 échec(s)**
- Passe : `20261203-145835-rapide-cible` · version ?v=1
- Échecs : **70**
- À regarder : **42**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (18), films d’ouverture (6), films de transition (6), bords de l’écran (3), intro accélérable et passable (7), menu (1), clavier (3), liens et boutons (3), liens profonds (15), liens vers la page en cours (3), changements de hauteur (3), fluidité (6), défilement selon l’appareil (5), mouvement (6), effets du plan (13), souris immobile (2), vitesse (3), captures (1)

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

## Échecs

### image de partage (4)

- **image de partage** — `demonstration.html` — fichier introuvable : /assets/partage/demonstration-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `parcours.html` — fichier introuvable : /assets/partage/parcours-fr.jpg
- **image de partage** — `systemes.html` — fichier introuvable : /assets/partage/systemes-fr.jpg

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/demonstration` — div.conteneur.demo-grille > div.demo-principal > p.ouv-apparait.demo-commencer:nth-of-type(4) > a.bouton « Commencer la demande » _(844×390 normal)_

### texte coupé (1)

- **texte coupé** — `/demonstration` — h1.ouv-titre > span.ligne-masque:nth-of-type(2) > span.ouv-ligne > em « une démonstration. » — coupé par div.conteneur.demo-grille > div.demo-principal > h1.ouv-titre > span.ligne-masque:nth-of-type(2) « une démonstration. » _(320×568 sansJs)_

### photo faible affichée en grand (2)

- **photo faible affichée en grand** — `/parcours` — div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > picture > img « Mains tenant un téléphone au-dessus d'un bureau, u » — grok/systeme-site (4/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/systemes` — div.sys-visuel:nth-of-type(2) > figure.media.sys-photo > picture > img « Mains tenant un téléphone au-dessus d'un bureau, u » — grok/systeme-site (4/5, faible, 30 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### textes qui se chevauchent (12)

- **textes qui se chevauchent** — `/parcours` — section#etape-3 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — avec div.ecran-mini.ecran-applis > div.em-corps.em-applis:nth-of-type(2) > div.em-ligne.em-ligne--maj:nth-of-type(3) > span « 2 articles » _(844×390 normal)_
- **textes qui se chevauchent** — `/parcours` — section#etape-5 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — avec div.ecran-mini.ecran-applis > div.em-corps.em-applis:nth-of-type(2) > div.em-ligne.em-ligne--maj:nth-of-type(3) > span « 2 articles » _(844×390 normal)_
- **textes qui se chevauchent** — `/parcours` — section#etape-1 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — avec div.ecran-mini.ecran-site > div.em-corps.em-site:nth-of-type(2) > ul.em-etapes > li:nth-of-type(3) « Paiement » _(1366×768 normal)_
- **textes qui se chevauchent** — `/parcours` — section#etape-1 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — avec div.chapitre-visuel:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/parcours` — section#etape-3 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — avec div.chapitre-visuel:nth-of-type(1) > div.ecran-mini.ecran-applis > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Appli · Commandes » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/parcours` — section#etape-4 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — avec div.chapitre-visuel:nth-of-type(1) > div.ecran-mini.ecran-preparation > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Préparation · N° 1042 » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/parcours` — section#etape-5 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — avec div.chapitre-visuel:nth-of-type(1) > div.ecran-mini.ecran-applis > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Appli · Commandes » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/parcours` — section#etape-6 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — avec div.chapitre-visuel:nth-of-type(1) > div.ecran-mini.ecran-standard > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Standard · Appel entrant » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/systemes` — div.conteneur.sys-grille > div.sys-visuel:nth-of-type(2) > figure.media.sys-photo > figcaption.mention-ia « Illustration générée » — avec div.ecran-mini.ecran-site > div.em-corps.em-site:nth-of-type(2) > ul.em-etapes > li.em-fin:nth-of-type(4) « Commande terminée » _(1366×768 normal)_
- **textes qui se chevauchent** — `/systemes` — div.conteneur.sys-grille > div.sys-visuel:nth-of-type(2) > figure.media.sys-photo > figcaption.mention-ia « Illustration générée » — avec div.sys-visuel:nth-of-type(2) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/systemes` — div.conteneur.sys-grille > div.sys-visuel:nth-of-type(2) > figure.media.sys-photo > figcaption.mention-ia « Illustration générée » — avec div.sys-visuel:nth-of-type(2) > div.ecran-mini.ecran-preparation > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Préparation · N° 1042 » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/systemes` — div.conteneur.sys-grille > div.sys-visuel:nth-of-type(2) > figure.media.sys-photo > figcaption.mention-ia « Illustration générée » — avec div.sys-visuel:nth-of-type(2) > div.ecran-mini.ecran-standard > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Standard · Appel entrant » _(320×568 sansJs)_

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/parcours` — section#debut > div.conteneur.par-ligne-cadre:nth-of-type(2) > p.par-ligne-info « 6 étapes, de la commande au service client » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/systemes` — section#debut > nav.conteneur.sys-index « Site de vente ERP Applications Préparation Standar » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/systemes` — section#debut > nav.conteneur.sys-index « 01 Site de vente 02 ERP 03 Applications 04 Prépara » _(320×568 sansJs)_

### contraste sur image (9)

- **contraste sur image** — `/systemes` — section#debut > div.conteneur.sys-tete-grille:nth-of-type(1) > div.sys-tete-texte:nth-of-type(1) > p.surtitre.ouv-apparait « Les six systèmes » — 1.97:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/systemes` — div.sys-tete-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(1) > span.ouv-ligne « Six systèmes. » — 2.01:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/systemes` — section#debut > div.conteneur.sys-tete-grille:nth-of-type(1) > div.sys-tete-cote.ouv-apparait:nth-of-type(2) > p « Chacun a son rôle, tous vivent dans Manager 360. C » — 2.78:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/systemes` — ol > li:nth-of-type(1) > a > span.sys-index-num:nth-of-type(1) « 01 » — 2.43:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/systemes` — ol > li:nth-of-type(2) > a > span.sys-index-num:nth-of-type(1) « 02 » — 2.43:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/systemes` — ol > li:nth-of-type(3) > a > span.sys-index-num:nth-of-type(1) « 03 » — 2.43:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/systemes` — ol > li:nth-of-type(4) > a > span.sys-index-num:nth-of-type(1) « 04 » — 2.43:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/systemes` — ol > li:nth-of-type(5) > a > span.sys-index-num:nth-of-type(1) « 05 » — 2.35:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/systemes` — ol > li:nth-of-type(6) > a > span.sys-index-num:nth-of-type(1) « 06 » — 2.35:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### ouverture : plus de 3 s (1)

- **ouverture : plus de 3 s** — `/systemes` — 3515 ms depuis le premier octet _(1366×768 film)_

### transition : élément visible, caché puis réaffiché (flash) (37)

- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — nav.conteneur.sys-index > ol > li « 01Site de vente » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — ol > li > a « 01Site de vente » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — nav.conteneur.sys-index > ol > li « 02ERP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — ol > li > a « 02ERP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — nav.conteneur.sys-index > ol > li « 03Applications » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — ol > li > a « 03Applications » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — nav.conteneur.sys-index > ol > li « 04Préparation » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — ol > li > a « 04Préparation » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — nav.conteneur.sys-index > ol > li « 05Standard VoIP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — ol > li > a « 05Standard VoIP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — nav.conteneur.sys-index > ol > li « 06CRM » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — ol > li > a « 06CRM » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — nav.conteneur.sys-index > ol > li « 01Site de vente » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — ol > li > a « 01Site de vente » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — nav.conteneur.sys-index > ol > li « 02ERP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — ol > li > a « 02ERP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — nav.conteneur.sys-index > ol > li « 03Applications » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — ol > li > a « 03Applications » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — nav.conteneur.sys-index > ol > li « 04Préparation » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — ol > li > a « 04Préparation » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — nav.conteneur.sys-index > ol > li « 05Standard VoIP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — ol > li > a « 05Standard VoIP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — nav.conteneur.sys-index > ol > li « 06CRM » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — ol > li > a « 06CRM » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — div.conteneur.par-ligne-cadre > ol.par-ligne > li « 1Site de vente » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — ol.par-ligne > li > a « 1Site de vente » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — div.conteneur.par-ligne-cadre > ol.par-ligne > li « 2ERP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — ol.par-ligne > li > a « 2ERP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — div.conteneur.par-ligne-cadre > ol.par-ligne > li « 3Applications » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — ol.par-ligne > li > a « 3Applications » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — div.conteneur.par-ligne-cadre > ol.par-ligne > li « 4Préparation » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — ol.par-ligne > li > a « 4Préparation » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — div.conteneur.par-ligne-cadre > ol.par-ligne > li « 5Applications » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — ol.par-ligne > li > a « 5Applications » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — div.conteneur.par-ligne-cadre > ol.par-ligne > li « 6Standard VoIP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — ol.par-ligne > li > a « 6Standard VoIP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/systemes → /parcours` — div.conteneur.par-ligne-cadre > ol.par-ligne > li.par-ligne-colis _(1366×768 film)_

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

### texte de contenu sous 13 px (ordinateur) (31)

- **texte de contenu sous 13 px (ordinateur)** — `/demonstration` — div.conteneur.demo-suite-grille > article.demo-carte:nth-of-type(1) > figure.media.demo-carte-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/demonstration` — div.conteneur.demo-suite-grille > article.demo-carte:nth-of-type(2) > figure.media.demo-carte-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — section#debut > figure.media.par-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — section#etape-1 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — div.chapitre-visuel:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — section#etape-2 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — div.chapitre-visuel:nth-of-type(1) > div.ecran-mini.ecran-erp > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « ERP · Activité » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — section#etape-3 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — div.chapitre-visuel:nth-of-type(1) > div.ecran-mini.ecran-applis > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Appli · Commandes » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — section#etape-4 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — div.chapitre-visuel:nth-of-type(1) > div.ecran-mini.ecran-preparation > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Préparation · N° 1042 » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — section#etape-5 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — section#etape-6 > div.chapitre-visuel:nth-of-type(1) > figure.media.chapitre-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — div.chapitre-visuel:nth-of-type(1) > div.ecran-mini.ecran-standard > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Standard · Appel entrant » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/parcours` — section#fin > figure.media.fin-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/systemes` — section#debut > div.sys-bandeau-cadre:nth-of-type(2) > figure.media.sys-bandeau > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/systemes` — div.conteneur.sys-grille > div.sys-visuel:nth-of-type(2) > figure.media.sys-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/systemes` — div.sys-visuel:nth-of-type(2) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/systemes` — div.conteneur.sys-grille > div.sys-visuel:nth-of-type(2) > div.ecran-mini.ecran-site > p.em-note « Écran illustratif · données fictives » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/systemes` — div.sys-visuel:nth-of-type(2) > div.ecran-mini.ecran-erp > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « ERP · Activité » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/systemes` — div.conteneur.sys-grille > div.sys-visuel:nth-of-type(2) > div.ecran-mini.ecran-erp > p.em-note « Écran illustratif · données fictives » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/systemes` — section#applis > figure.media.sys-plein-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/systemes` — div.sys-visuel:nth-of-type(2) > div.ecran-mini.ecran-applis > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Appli · Commandes » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/systemes` — div.conteneur.sys-grille > div.sys-visuel:nth-of-type(2) > div.ecran-mini.ecran-applis > p.em-note « Écran illustratif · données fictives » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/systemes` — div.sys-visuel:nth-of-type(2) > div.ecran-mini.ecran-preparation > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Préparation · N° 1042 » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- … et 6 autres (rapport.json)

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/systemes` — à 88 ms (différence 23 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/systemes` — à 72 ms (différence 35 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/demonstration` — à 77 ms (différence 31 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/parcours` — écran différent à la même position après rechargement (5.9 %), voir comparaisons/rechargement-parcours-*.png _(1366×768)_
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
- Journal v1 : 5 étape(s) notée(s), 31 min de travail pour 115 min de budget, 5 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /demonstration, /parcours, /systemes.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /demonstration (1366×768) : 2594 ms depuis le premier octet
- Ouverture /parcours (1366×768) : 2715 ms depuis le premier octet
- Ouverture /demonstration (390×844) : 2675 ms depuis le premier octet
- Ouverture /parcours (390×844) : 2733 ms depuis le premier octet
- Ouverture /systemes (390×844) : 2894 ms depuis le premier octet
- Bords de l’écran : 203 images d’intro, 17 de voile et 57 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /demonstration : aucune section épinglée ou plein écran.
- Tient dans l'écran /parcours : aucune section épinglée ou plein écran.
- Tient dans l'écran /systemes : aucune section épinglée ou plein écran.
- Fluidité /demonstration 1366×768 (molette) : 0 % d'images lentes sur 121, tâche la plus longue 0 ms
- Fluidité /parcours 1366×768 (molette) : 0 % d'images lentes sur 231, tâche la plus longue 0 ms
- Fluidité /systemes 1366×768 (molette) : 0 % d'images lentes sur 334, tâche la plus longue 0 ms
- Fluidité /demonstration 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /parcours 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /systemes 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Vitesse /demonstration : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /parcours : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /systemes : 0.44 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,films
```
