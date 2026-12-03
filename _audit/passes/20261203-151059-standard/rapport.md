# Rapport d’audit

Projet : `manager-360-maquette` · 03/12/2026 16:25:22 · 14 min · 5 page(s) · audit standard

## Résumé

- Statut : **182 échec(s)**
- Passe : `20261203-151059-standard` · version ?v=1
- Échecs : **182**
- À regarder : **76**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (55), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (15), liens vers la page en cours (4), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (13), souris immobile (4), vitesse (4), captures (1)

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
| **20261203-151059-standard** (celle-ci) | standard | toutes | toutes | 182 | 76 | 2 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/` — div.conteneur.hero-grille > div.hero-texte:nth-of-type(1) > p.hero-actions.hero-apparait:nth-of-type(3) > a.bouton:nth-of-type(1) « Demander une démonstration » _(320×568 normal, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/404` — div.conteneur.introuvable-grille > div:nth-of-type(2) > p.introuvable-actions:nth-of-type(2) > a.bouton:nth-of-type(1) « Revenir à l'accueil » _(320×568 normal, 844×390 normal, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.conteneur.hero-grille > div.hero-texte:nth-of-type(1) > p.hero-info.hero-apparait:nth-of-type(4) « 6 6 systèmes réunis » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.introuvable-grille > div:nth-of-type(2) > p.hero-info:nth-of-type(3) « Le tour d'une commande » _(320×568 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### textes qui se chevauchent (169)

- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > div.tour-anneau:nth-of-type(2) > div.tour-centre > span.tour-centre-n:nth-of-type(1) « 1 » — avec div.conteneur.tour-grille > div.tour-anneau:nth-of-type(2) > div.tour-centre > span:nth-of-type(2) « sur 6 » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +2)_
- **textes qui se chevauchent** — `/` — div.conteneur.hero-grille > div.orbite.orbite--js:nth-of-type(2) > div.orbite-anneau > span.orbite-360 « 360° » — avec div.orbite.orbite--js:nth-of-type(2) > ul.orbite-modules > li.orbite-module:nth-of-type(5) > span « Standard VoIP » _(320×568 normal)_
- **textes qui se chevauchent** — `/` — div.telephone-ecran > div.tel-vue.tel-vue--liste:nth-of-type(1) > div.tel-ligne:nth-of-type(4) > b « N° 1045 » — avec div.telephone:nth-of-type(2) > div.telephone-ecran > div.tel-vue.tel-vue--fin:nth-of-type(3) > p.tel-titre:nth-of-type(1) « Colis prêt » _(320×568 normal)_
- **textes qui se chevauchent** — `/` — div.telephone-ecran > div.tel-vue.tel-vue--liste:nth-of-type(1) > div.tel-ligne:nth-of-type(4) > span « 4 articles » — avec div.telephone:nth-of-type(2) > div.telephone-ecran > div.tel-vue.tel-vue--fin:nth-of-type(3) > p.tel-titre:nth-of-type(1) « Colis prêt » _(320×568 normal)_
- **textes qui se chevauchent** — `/` — div.conteneur.composer-grille > div.composer-anneau:nth-of-type(2) > p.ca-centre > strong « 6 » — avec div.conteneur.composer-grille > div.composer-anneau:nth-of-type(2) > p.ca-centre > span « 6 systèmes sur 6 » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) « Étape 1 · Site de vente » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(2) > p.tour-etape-num:nth-of-type(1) « Étape 2 · ERP » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) « Étape 1 · Site de vente » — avec ol.tour-etapes > li.tour-etape:nth-of-type(2) > p.tour-etape-num:nth-of-type(1) > span « · ERP » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) « Étape 1 · Site de vente » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(3) > p.tour-etape-num:nth-of-type(1) « Étape 3 · Applications » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) « Étape 1 · Site de vente » — avec ol.tour-etapes > li.tour-etape:nth-of-type(3) > p.tour-etape-num:nth-of-type(1) > span « · Applications » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) « Étape 1 · Site de vente » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(4) > p.tour-etape-num:nth-of-type(1) « Étape 4 · Préparation » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) « Étape 1 · Site de vente » — avec ol.tour-etapes > li.tour-etape:nth-of-type(4) > p.tour-etape-num:nth-of-type(1) > span « · Préparation » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) « Étape 1 · Site de vente » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(5) > p.tour-etape-num:nth-of-type(1) « Étape 5 · Applications » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) « Étape 1 · Site de vente » — avec ol.tour-etapes > li.tour-etape:nth-of-type(5) > p.tour-etape-num:nth-of-type(1) > span « · Applications » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) « Étape 1 · Site de vente » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(6) > p.tour-etape-num:nth-of-type(1) « Étape 6 · Standard VoIP » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) « Étape 1 · Site de vente » — avec ol.tour-etapes > li.tour-etape:nth-of-type(6) > p.tour-etape-num:nth-of-type(1) > span « · Standard VoIP » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) > span « · Site de vente » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(2) > p.tour-etape-num:nth-of-type(1) « Étape 2 · ERP » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) > span « · Site de vente » — avec ol.tour-etapes > li.tour-etape:nth-of-type(2) > p.tour-etape-num:nth-of-type(1) > span « · ERP » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) > span « · Site de vente » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(3) > p.tour-etape-num:nth-of-type(1) « Étape 3 · Applications » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) > span « · Site de vente » — avec ol.tour-etapes > li.tour-etape:nth-of-type(3) > p.tour-etape-num:nth-of-type(1) > span « · Applications » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) > span « · Site de vente » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(4) > p.tour-etape-num:nth-of-type(1) « Étape 4 · Préparation » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) > span « · Site de vente » — avec ol.tour-etapes > li.tour-etape:nth-of-type(4) > p.tour-etape-num:nth-of-type(1) > span « · Préparation » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) > span « · Site de vente » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(5) > p.tour-etape-num:nth-of-type(1) « Étape 5 · Applications » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) > span « · Site de vente » — avec ol.tour-etapes > li.tour-etape:nth-of-type(5) > p.tour-etape-num:nth-of-type(1) > span « · Applications » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) > span « · Site de vente » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(6) > p.tour-etape-num:nth-of-type(1) « Étape 6 · Standard VoIP » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p.tour-etape-num:nth-of-type(1) > span « · Site de vente » — avec ol.tour-etapes > li.tour-etape:nth-of-type(6) > p.tour-etape-num:nth-of-type(1) > span « · Standard VoIP » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > h3 « Le client commande » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(2) > h3 « La commande entre dans l'ERP » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > h3 « Le client commande » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(3) > h3 « L'équipe la reçoit » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > h3 « Le client commande » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(4) > h3 « On scanne, on emballe » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > h3 « Le client commande » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(5) > h3 « Le client est tenu au courant » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > h3 « Le client commande » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(6) > h3 « Il appelle ? Tout est relié. » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p:nth-of-type(2) « Il trouve le produit, remplit son panier, indique  » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(2) > h3 « La commande entre dans l'ERP » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p:nth-of-type(2) « Il trouve le produit, remplit son panier, indique  » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(2) > p:nth-of-type(2) « Elle rejoint la gestion de l'entreprise et ses don » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p:nth-of-type(2) « Il trouve le produit, remplit son panier, indique  » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(3) > p:nth-of-type(2) « La commande arrive dans l'appli de préparation, pr » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p:nth-of-type(2) « Il trouve le produit, remplit son panier, indique  » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(4) > p:nth-of-type(2) « Chaque article est scanné, puis la commande est em » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p:nth-of-type(2) « Il trouve le produit, remplit son panier, indique  » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(5) > h3 « Le client est tenu au courant » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p:nth-of-type(2) « Il trouve le produit, remplit son panier, indique  » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(5) > p:nth-of-type(2) « Les mises à jour de sa commande lui parviennent pa » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape.est-active:nth-of-type(1) > p:nth-of-type(2) « Il trouve le produit, remplit son panier, indique  » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(6) > p:nth-of-type(2) « Le standard dirige l'appel vers le bon service, et » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — li.tour-etape.est-active:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(2) > p:nth-of-type(2) « Elle rejoint la gestion de l'entreprise et ses don » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — li.tour-etape.est-active:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » — avec li.tour-etape:nth-of-type(3) > div.ecran-mini.ecran-applis > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Appli · Commandes » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — li.tour-etape.est-active:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » — avec div.conteneur.tour-grille > ol.tour-etapes > li.tour-etape:nth-of-type(5) > p:nth-of-type(2) « Les mises à jour de sa commande lui parviennent pa » _(1366×768 sansJs)_
- … et 129 autres (rapport.json)

### texte coupé (4)

- **texte coupé** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-preparation > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Préparation · N° 1042 » — le contenu dépasse de son cadre _(320×568 normal, 320×568 sansJs)_
- **texte coupé** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-standard > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Standard · Appel entrant » — le contenu dépasse de son cadre _(320×568 normal, 320×568 sansJs)_
- **texte coupé** — `/` — div.ecran-mini.ecran-standard > div.em-corps.em-standard:nth-of-type(2) > div.em-services:nth-of-type(2) > span.em-service--actif:nth-of-type(2) « Service client » — coupé par ul.systemes-grille.fx-fini > li.carte-systeme:nth-of-type(5) > div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-standard « Standard · Appel entrant Appel entrant Ventes Serv » _(320×568 normal)_
- **texte coupé** — `/` — div.ecran-mini.ecran-standard > div.em-corps.em-standard:nth-of-type(2) > div.em-services:nth-of-type(2) > span.em-service--actif:nth-of-type(2) « Service client » — coupé par ul.systemes-grille > li.carte-systeme:nth-of-type(5) > div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-standard « Standard · Appel entrant Appel entrant Ventes Serv » _(320×568 sansJs)_

### premier écran : titre h1 invisible (1)

- **premier écran : titre h1 invisible** — `/404` — section#debut > div.conteneur.introuvable-grille > div:nth-of-type(2) > h1.titre-section « Cette page a fait un tour de trop. » _(844×390 normal)_

### contraste insuffisant (2)

- **contraste insuffisant** — `/demonstration` — div.demo-anneau:nth-of-type(1) > div.composer-anneau > p.ca-centre > strong « 6 » — 1.00:1 (minimum 3:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/demonstration` — div.demo-anneau:nth-of-type(1) > div.composer-anneau > p.ca-centre > span « 6 systèmes sur 6 » — 2.56:1 (minimum 4.5:1) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### positions non recalculées après un changement de hauteur (2)

- **positions non recalculées après un changement de hauteur** — `/` — Site de vente — décalage de 40 px _(1366×768)_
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

### texte de contenu sous 13 px (ordinateur) (65)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > figure.media.hero-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.carte-systeme:nth-of-type(1) > div.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Boutique en ligne » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-site > div.em-corps.em-site:nth-of-type(2) > div.em-recherche:nth-of-type(1) « Rechercher un produit » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-mini.ecran-site > div.em-corps.em-site:nth-of-type(2) > ul.em-etapes > li.em-fin:nth-of-type(4) « Commande terminée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.carte-systeme:nth-of-type(2) > div.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-erp > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « ERP · Activité » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.carte-systeme:nth-of-type(3) > div.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-applis > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Appli · Commandes » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-mini.ecran-applis > div.em-corps.em-applis:nth-of-type(2) > div.em-ligne.em-ligne--maj:nth-of-type(3) > em « Mise à jour envoyée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.carte-systeme:nth-of-type(4) > div.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-preparation > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Préparation · N° 1042 » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-mini.ecran-preparation > div.em-corps.em-prepa:nth-of-type(2) > ul.em-etapes > li:nth-of-type(1) « Article scanné » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-mini.ecran-preparation > div.em-corps.em-prepa:nth-of-type(2) > ul.em-etapes > li:nth-of-type(2) « Commande complète » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-mini.ecran-preparation > div.em-corps.em-prepa:nth-of-type(2) > ul.em-etapes > li.em-fin:nth-of-type(3) « Colis emballé » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.carte-systeme:nth-of-type(5) > div.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-standard > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « Standard · Appel entrant » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-mini.ecran-standard > div.em-corps.em-standard:nth-of-type(2) > div.em-appel:nth-of-type(1) > b « Appel entrant » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-mini.ecran-standard > div.em-corps.em-standard:nth-of-type(2) > div.em-services:nth-of-type(2) > span.em-service--actif:nth-of-type(2) « Service client » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.carte-systeme:nth-of-type(6) > div.carte-visuel:nth-of-type(1) > figure.media.carte-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.carte-visuel:nth-of-type(1) > div.ecran-mini.ecran-crm > div.em-barre:nth-of-type(1) > span.em-titre:nth-of-type(2) « CRM · Fiche client » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.em-corps.em-crm:nth-of-type(2) > div.em-fiche > div > b « Client N° 2187 » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.em-corps.em-crm:nth-of-type(2) > div.em-fiche > div > span « Relation suivie » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-mini.ecran-crm > div.em-corps.em-crm:nth-of-type(2) > ol.em-fil > li:nth-of-type(1) « Commande passée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ecran-mini.ecran-crm > div.em-corps.em-crm:nth-of-type(2) > ol.em-fil > li:nth-of-type(2) « Colis expédié » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- … et 40 autres (rapport.json)

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/parcours` — écran différent à la même position après rechargement (6.0 %), voir comparaisons/rechargement-parcours-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/systemes` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-systemes-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/` — 3 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/systemes` — nav.conteneur.sys-index — index-systemes : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **mesures:balayage** : page.evaluate: TypeError: Cannot read properties of undefined (reading 'visible')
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
- Ouverture / (1366×768) : 2584 ms depuis le premier octet
- Ouverture /demonstration (1366×768) : 2450 ms depuis le premier octet
- Ouverture /parcours (1366×768) : 2691 ms depuis le premier octet
- Ouverture /systemes (1366×768) : 2662 ms depuis le premier octet
- Ouverture / (390×844) : 2657 ms depuis le premier octet
- Ouverture /demonstration (390×844) : 2468 ms depuis le premier octet
- Ouverture /parcours (390×844) : 2487 ms depuis le premier octet
- Ouverture /systemes (390×844) : 2522 ms depuis le premier octet
- bords de l’écran /demonstration 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 330 images d’intro, 24 de voile et 92 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /demonstration : aucune section épinglée ou plein écran.
- Tient dans l'écran /parcours : aucune section épinglée ou plein écran.
- Tient dans l'écran /systemes : aucune section épinglée ou plein écran.
- Fluidité /demonstration 1366×768 (molette) : 0 % d'images lentes sur 121, tâche la plus longue 0 ms
- Fluidité /parcours 1366×768 (molette) : 0 % d'images lentes sur 249, tâche la plus longue 0 ms
- Fluidité /systemes 1366×768 (molette) : 0 % d'images lentes sur 343, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1412, tâche la plus longue 62 ms
- Fluidité /demonstration 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /parcours 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /systemes 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Vitesse / : 0.63 s de calcul au chargement (téléphone ralenti).
- Vitesse /demonstration : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /parcours : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /systemes : 0.51 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours
```
