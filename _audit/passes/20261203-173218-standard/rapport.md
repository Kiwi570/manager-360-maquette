# Rapport d’audit

Projet : `manager-360-maquette` · 03/12/2026 18:46:05 · 14 min · 5 page(s) · audit standard

## Résumé

- Statut : **70 échec(s)**
- Passe : `20261203-173218-standard` · version ?v=2
- Échecs : **70**
- À regarder : **9**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (55), balayage (4), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (15), liens vers la page en cours (4), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (12), souris immobile (3), vitesse (4), captures (1)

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

### zone tactile sous 44 px (10)

- **zone tactile sous 44 px** — `/` — nav:nth-of-type(2) > ul.pied-systemes > li:nth-of-type(2) > a « ERP » — 31 × 44 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/` — nav:nth-of-type(2) > ul.pied-systemes > li:nth-of-type(6) > a « CRM » — 36 × 44 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/404` — nav:nth-of-type(2) > ul.pied-systemes > li:nth-of-type(2) > a « ERP » — 29 × 44 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, +1)_
- **zone tactile sous 44 px** — `/404` — nav:nth-of-type(2) > ul.pied-systemes > li:nth-of-type(6) > a « CRM » — 35 × 44 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, +1)_
- **zone tactile sous 44 px** — `/demonstration` — nav:nth-of-type(2) > ul.pied-systemes > li:nth-of-type(2) > a « ERP » — 29 × 44 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/demonstration` — nav:nth-of-type(2) > ul.pied-systemes > li:nth-of-type(6) > a « CRM » — 35 × 44 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/parcours` — nav:nth-of-type(2) > ul.pied-systemes > li:nth-of-type(2) > a « ERP » — 30 × 44 px _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/parcours` — nav:nth-of-type(2) > ul.pied-systemes > li:nth-of-type(6) > a « CRM » — 35 × 44 px _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/systemes` — nav:nth-of-type(2) > ul.pied-systemes > li:nth-of-type(2) > a « ERP » — 30 × 44 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/systemes` — nav:nth-of-type(2) > ul.pied-systemes > li:nth-of-type(6) > a « CRM » — 35 × 44 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

### texte coupé (18)

- **texte coupé** — `/` — div.rassemble-scene:nth-of-type(2) > div.fenetre:nth-of-type(5) > span.fenetre-corps:nth-of-type(2) > b « Préparation » — coupé par section#principe « Le principe Six outils, un seul système. La comman » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **texte coupé** — `/` — span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-applis > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Appli · Commandes » — coupé par ul.systemes-grille.fx-fini > li.carte-systeme:nth-of-type(3) > a.carte-lien > span.carte-visuel:nth-of-type(1) « Illustration générée Appli · Commandes N° 1042 3 a » _(390×844 normal, 390×844 sansWebgl)_
- **texte coupé** — `/` — div.rassemble-scene:nth-of-type(2) > div.fenetre:nth-of-type(4) > span.fenetre-corps:nth-of-type(2) > b « Applications » — coupé par section#principe « Le principe Six outils, un seul système. La comman » _(320×568 normal)_
- **texte coupé** — `/` — div.rassemble-scene:nth-of-type(2) > div.fenetre:nth-of-type(6) > span.fenetre-corps:nth-of-type(2) > b « Standard VoIP » — coupé par section#principe « Le principe Six outils, un seul système. La comman » _(320×568 normal)_
- **texte coupé** — `/` — div.rassemble-scene:nth-of-type(2) > div.fenetre:nth-of-type(7) > span.fenetre-corps:nth-of-type(2) > b « CRM » — coupé par section#principe « Le principe Six outils, un seul système. La comman » _(320×568 normal)_
- **texte coupé** — `/` — span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » — coupé par ul.systemes-grille.fx-fini > li.carte-systeme:nth-of-type(1) > a.carte-lien > span.carte-visuel:nth-of-type(1) « Illustration générée Boutique en ligne Rechercher  » _(320×568 normal)_
- **texte coupé** — `/` — span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-erp > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « ERP · Activité » — coupé par div.systemes-piste:nth-of-type(2) > ul.systemes-grille.fx-fini > li.carte-systeme:nth-of-type(2) > a.carte-lien « Illustration générée ERP · Activité Commandes 128  » _(320×568 normal)_
- **texte coupé** — `/` — div.ecran-mini.ecran-applis > div.em-corps.em-applis:nth-of-type(2) > div.em-ligne:nth-of-type(1) > b « N° 1042 » — coupé par ul.systemes-grille.fx-fini > li.carte-systeme:nth-of-type(3) > a.carte-lien > span.carte-visuel:nth-of-type(1) « Illustration générée Appli · Commandes N° 1042 3 a » _(320×568 normal)_
- **texte coupé** — `/` — div.ecran-mini.ecran-applis > div.em-corps.em-applis:nth-of-type(2) > div.em-ligne:nth-of-type(1) > span « 3 articles » — coupé par ul.systemes-grille.fx-fini > li.carte-systeme:nth-of-type(3) > a.carte-lien > span.carte-visuel:nth-of-type(1) « Illustration générée Appli · Commandes N° 1042 3 a » _(320×568 normal)_
- **texte coupé** — `/` — span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-preparation > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Préparation · N° 1042 » — coupé par ul.systemes-grille.fx-fini > li.carte-systeme:nth-of-type(4) > a.carte-lien > span.carte-visuel:nth-of-type(1) « Illustration générée Préparation · N° 1042 Article » _(320×568 normal)_
- **texte coupé** — `/` — span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-crm > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « CRM · Fiche client » — coupé par ul.systemes-grille.fx-fini > li.carte-systeme:nth-of-type(6) > a.carte-lien > span.carte-visuel:nth-of-type(1) « Illustration générée CRM · Fiche client Client N°  » _(320×568 normal)_
- **texte coupé** — `/` — span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-applis > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Appli · Commandes » — coupé par ul.systemes-grille > li.carte-systeme:nth-of-type(3) > a.carte-lien > span.carte-visuel:nth-of-type(1) « Illustration générée Appli · Commandes N° 1042 3 a » _(390×844 sansJs)_
- **texte coupé** — `/` — span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » — coupé par ul.systemes-grille > li.carte-systeme:nth-of-type(1) > a.carte-lien > span.carte-visuel:nth-of-type(1) « Illustration générée Boutique en ligne Rechercher  » _(320×568 sansJs)_
- **texte coupé** — `/` — span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-erp > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « ERP · Activité » — coupé par div.systemes-piste:nth-of-type(2) > ul.systemes-grille > li.carte-systeme:nth-of-type(2) > a.carte-lien « Illustration générée ERP · Activité Commandes 128  » _(320×568 sansJs)_
- **texte coupé** — `/` — div.ecran-mini.ecran-applis > div.em-corps.em-applis:nth-of-type(2) > div.em-ligne:nth-of-type(1) > b « N° 1042 » — coupé par ul.systemes-grille > li.carte-systeme:nth-of-type(3) > a.carte-lien > span.carte-visuel:nth-of-type(1) « Illustration générée Appli · Commandes N° 1042 3 a » _(320×568 sansJs)_
- **texte coupé** — `/` — div.ecran-mini.ecran-applis > div.em-corps.em-applis:nth-of-type(2) > div.em-ligne:nth-of-type(1) > span « 3 articles » — coupé par ul.systemes-grille > li.carte-systeme:nth-of-type(3) > a.carte-lien > span.carte-visuel:nth-of-type(1) « Illustration générée Appli · Commandes N° 1042 3 a » _(320×568 sansJs)_
- **texte coupé** — `/` — span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-preparation > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Préparation · N° 1042 » — coupé par ul.systemes-grille > li.carte-systeme:nth-of-type(4) > a.carte-lien > span.carte-visuel:nth-of-type(1) « Illustration générée Préparation · N° 1042 Article » _(320×568 sansJs)_
- **texte coupé** — `/` — span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-crm > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « CRM · Fiche client » — coupé par ul.systemes-grille > li.carte-systeme:nth-of-type(6) > a.carte-lien > span.carte-visuel:nth-of-type(1) « Illustration générée CRM · Fiche client Client N°  » _(320×568 sansJs)_

### textes qui se chevauchent (16)

- **textes qui se chevauchent** — `/` — a.carte-lien > span.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — avec span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/` — a.carte-lien > span.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — avec span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-erp > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « ERP · Activité » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/` — a.carte-lien > span.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — avec div.ecran-mini.ecran-applis > div.em-corps.em-applis:nth-of-type(2) > div.em-ligne:nth-of-type(1) > b « N° 1042 » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/` — a.carte-lien > span.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — avec span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-preparation > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Préparation · N° 1042 » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/` — a.carte-lien > span.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — avec span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-corps.em-site:nth-of-type(2) > div.em-recherche:nth-of-type(1) « Rechercher un produit » _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — a.carte-lien > span.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — avec div.ecran-mini.ecran-erp > div.em-corps.em-erp:nth-of-type(2) > div.em-kpi:nth-of-type(1) > span « Commandes » _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — a.carte-lien > span.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — avec div.ecran-mini.ecran-applis > div.em-corps.em-applis:nth-of-type(2) > div.em-ligne:nth-of-type(1) > em « À préparer » _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — a.carte-lien > span.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — avec span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-standard > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Standard · Appel entrant » _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — a.carte-lien > span.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — avec span.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-crm > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « CRM · Fiche client » _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/systemes` — article#panneau-site > div.sys-panneau-visuel:nth-of-type(1) > figure.media.sys-photo > figcaption.mention-ia « Illustration générée » — avec div.sys-panneau-visuel:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/systemes` — article#panneau-erp > div.sys-panneau-visuel:nth-of-type(1) > figure.media.sys-photo > figcaption.mention-ia « Illustration générée » — avec div.sys-panneau-visuel:nth-of-type(1) > div.ecran-mini.ecran-erp > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « ERP · Activité » _(390×844 sansJs)_
- **textes qui se chevauchent** — `/systemes` — article#panneau-erp > div.sys-panneau-visuel:nth-of-type(1) > figure.media.sys-photo > figcaption.mention-ia « Illustration générée » — avec div.ecran-mini.ecran-erp > div.em-corps.em-erp:nth-of-type(2) > div.em-kpi:nth-of-type(1) > span « Commandes » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/systemes` — article#panneau-erp > div.sys-panneau-visuel:nth-of-type(1) > figure.media.sys-photo > figcaption.mention-ia « Illustration générée » — avec div.ecran-mini.ecran-erp > div.em-corps.em-erp:nth-of-type(2) > div.em-kpi:nth-of-type(1) > strong « 128 » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/systemes` — article#panneau-applis > div.sys-panneau-visuel:nth-of-type(1) > figure.media.sys-photo > figcaption.mention-ia « Illustration générée » — avec div.ecran-mini.ecran-applis > div.em-corps.em-applis:nth-of-type(2) > div.em-ligne:nth-of-type(1) > b « N° 1042 » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/systemes` — article#panneau-preparation > div.sys-panneau-visuel:nth-of-type(1) > figure.media.sys-photo > figcaption.mention-ia « Illustration générée » — avec div.sys-panneau-visuel:nth-of-type(1) > div.ecran-mini.ecran-preparation > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Préparation · N° 1042 » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/systemes` — article#panneau-crm > div.sys-panneau-visuel:nth-of-type(1) > figure.media.sys-photo > figcaption.mention-ia « Illustration générée » — avec div.sys-panneau-visuel:nth-of-type(1) > div.ecran-mini.ecran-crm > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « CRM · Fiche client » _(320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/demonstration` — div.conteneur.demo-grille > div.demo-principal > p.ouv-apparait.demo-commencer:nth-of-type(4) > a.bouton « Commencer la demande » _(320×568 sansJs)_

### stabilité au chargement (CLS) (1)

- **stabilité au chargement (CLS)** — `/systemes` — article#panneau-crm.sys-panneau ; span ; span — 0.423 (0 visé, 0,05 au plus) _(1366×768 premier chargement)_

### transition : élément visible, caché puis réaffiché (flash) (18)

- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /systemes` — ol.console-onglets > li > a.console-onglet « Site de vente » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /systemes` — ol.console-onglets > li > a.console-onglet « ERP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /systemes` — ol.console-onglets > li > a.console-onglet « Applications » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /systemes` — ol.console-onglets > li > a.console-onglet « Préparation » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /systemes` — ol.console-onglets > li > a.console-onglet « Standard VoIP » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /systemes` — ol.console-onglets > li > a.console-onglet « CRM » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — ol.console-onglets > li > a.console-onglet « Site de vente » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — ol.console-onglets > li > a.console-onglet « ERP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — ol.console-onglets > li > a.console-onglet « Applications » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — ol.console-onglets > li > a.console-onglet « Préparation » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — ol.console-onglets > li > a.console-onglet « Standard VoIP » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/demonstration → /systemes` — ol.console-onglets > li > a.console-onglet « CRM » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — ol.console-onglets > li > a.console-onglet « Site de vente » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — ol.console-onglets > li > a.console-onglet « ERP » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — ol.console-onglets > li > a.console-onglet « Applications » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — ol.console-onglets > li > a.console-onglet « Préparation » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — ol.console-onglets > li > a.console-onglet « Standard VoIP » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/parcours → /systemes` — ol.console-onglets > li > a.console-onglet « CRM » _(1366×768 film)_

### clavier (6)

- **clavier** — `/demonstration` — button « Site de vente en ligne » — le focus arrive sur un élément caché _(1366×768)_
- **clavier** — `/demonstration` — button « ERP » — le focus arrive sur un élément caché _(1366×768)_
- **clavier** — `/demonstration` — button « Applications clients et prépar » — le focus arrive sur un élément caché _(1366×768)_
- **clavier** — `/demonstration` — button « Préparation de commandes » — le focus arrive sur un élément caché _(1366×768)_
- **clavier** — `/demonstration` — button « Standard téléphonique (VoIP) » — le focus arrive sur un élément caché _(1366×768)_
- **clavier** — `/demonstration` — button « CRM et service client » — le focus arrive sur un élément caché _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `demonstration.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/demonstration` — 358 × 0 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 73 ms (différence 22 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### lien vers la page en cours (1)

- **lien vers la page en cours** — `/systemes` — adresse non mise à jour ( au lieu de #site)

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (10.5 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/demonstration` — écran différent à la même position après rechargement (6.6 %), voir comparaisons/rechargement-demonstration-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/parcours` — écran différent à la même position après rechargement (6.1 %), voir comparaisons/rechargement-parcours-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 4 étape(s) notée(s), 51 min de travail pour 85 min de budget, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /demonstration, /parcours, /systemes.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2523 ms depuis le premier octet
- Ouverture /demonstration (1366×768) : 2225 ms depuis le premier octet
- Ouverture /parcours (1366×768) : 2380 ms depuis le premier octet
- Ouverture /systemes (1366×768) : 2508 ms depuis le premier octet
- film de l'ouverture /systemes 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2542 ms depuis le premier octet
- Ouverture /demonstration (390×844) : 2217 ms depuis le premier octet
- Ouverture /parcours (390×844) : 2297 ms depuis le premier octet
- Ouverture /systemes (390×844) : 2356 ms depuis le premier octet
- Bords de l’écran : 267 images d’intro, 30 de voile et 112 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /demonstration : aucune section épinglée ou plein écran.
- Tient dans l'écran /parcours : aucune section épinglée ou plein écran.
- Tient dans l'écran /systemes : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 272, tâche la plus longue 0 ms
- Fluidité /demonstration 1366×768 (molette) : 0 % d'images lentes sur 128, tâche la plus longue 0 ms
- Fluidité /parcours 1366×768 (molette) : 0 % d'images lentes sur 241, tâche la plus longue 0 ms
- Fluidité /systemes 1366×768 (molette) : 0 % d'images lentes sur 132, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1382, tâche la plus longue 0 ms
- Fluidité /demonstration 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /parcours 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /systemes 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Vitesse / : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /demonstration : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /parcours : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /systemes : 0.43 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,films,parcours
```
