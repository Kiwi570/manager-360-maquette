# Manager 360 · maquette

Maquette de présentation d'un nouveau site pour **Manager 360** (site actuel : https://manager-360.com/, une page de connexion au logiciel).
Direction « Orbite 360 » : nuit bleue et sections claires qui alternent, l'anneau 360° du logo relie l'intro, le voile de transition et le tour d'une commande.

- Adresse de la maquette : https://manager-360-maquette.vercel.app
- Langues : français (adresse principale), anglais (`/en`) et hébreu (`/he`, lu de droite à gauche). Le site actuel est en hébreu : la version hébraïque reprend ses propres mots (« מערכת אחת לכל הפעילות », « לתיאום הדגמה », « כניסה למערכת », noms des six systèmes).
- Pages : accueil, Les six systèmes, Le tour d'une commande, Demander une démonstration, 404.
- Version : v3 (4 décembre 2026) : anglais et hébreu ajoutés. Historique dans `CHANGELOG.md`.

## Fiche des informations à fournir par le client

À compléter avant la mise en ligne définitive :

- **Mentions légales** : raison sociale, adresse, numéro d'immatriculation (ou équivalent), directeur de la publication. *À compléter.*
- **Politique de confidentialité** (formulaire de démonstration) : données collectées, finalité, durée de conservation, droits. *À compléter* (lien à ajouter sous le formulaire, à côté de la phrase « Vos données servent uniquement à organiser la démonstration »).
- **Hébergeur** : Vercel Inc. (adresse à vérifier sur le site de Vercel au moment de la mise en ligne). *À compléter.*
- **Coordonnées** : téléphone, e-mail, adresse. Le site actuel n'en montre aucune ; la maquette n'en affiche donc pas (le menu et la barre du téléphone proposent « Demander une démo » et « Se connecter »).
- **Crédits des images** : toutes les photos de la maquette sont des illustrations générées par IA (Grok), marquées « Illustration générée ». *Mention à garder sur le site final.*

Retiré ou remplacé faute d'information sur le site actuel :

| Élément | Page | Ce que montre la maquette |
|---|---|---|
| Captures du vrai logiciel | toutes | Écrans illustratifs dessinés en code, marqués « Écran illustratif · données fictives » |
| Liste détaillée des fonctionnalités de chaque système | Les six systèmes | Textes fidèles aux mots du site actuel (ex. ERP : « gestion de l'entreprise et des données »), sans fonction inventée |
| Tarifs, chiffres, clients, témoignages, équipe | toutes | Retirés (aucun sur le site actuel) |
| Coordonnées et horaires | Démonstration | Retirés : la page propose la demande de démonstration (simulée) et le lien de connexion |
| Logos de clients, certifications | toutes | Retirés |

## À retirer ou remplacer à la mise en ligne définitive

- `noindex` : balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`.
- Écrans illustratifs et leurs données fictives (tableau de bord, écrans des systèmes) : à remplacer par de vraies captures du logiciel si le client le souhaite.
- Formulaire de démonstration simulé : à brancher sur un vrai envoi.
- Mentions « à compléter » du pied de page.

À garder : la mention « Illustration générée » sur les images créées par IA.

## Notes techniques

- Site statique (HTML, CSS, JavaScript), prêt pour Vercel sans étape de construction (`vercel.json` avec `cleanUrls`).
- Pages générées depuis `donnees/` (textes dans `donnees/textes/fr.json`, `en.json` et `he.json`, systèmes dans `donnees/systemes.json`, étapes dans `donnees/etapes.json`) par `node outils/generer.mjs`. Ne jamais modifier les pages `.html` à la main.
- Images : `plan-images.json` puis le pipeline de la bibliothèque des maquettes (`produire.mjs`).
- Le lien « Se connecter » mène à la vraie page de connexion (https://manager-360.com/), dans un nouvel onglet. Il porte `data-service-reel` : l'audit du projet l'accepte comme service prévu, et non comme lien vers l'ancien site.
- Langues : le choix (en-tête, menu, pied de page) est mémorisé ; une visite suivante arrive directement dans la langue choisie. Pages en `en/` et `he/` ; la page 404 reste en français (Vercel la sert pour toute adresse inconnue) avec un lien vers l'accueil anglais et hébreu. Hébreu : `dir="rtl"`, polices Rubik et Heebo en version hébraïque, propriétés CSS logiques et quelques retournements dans `assets/css/site.css` (fin du fichier).
- Traductions anglaise et hébraïque : à faire relire par le client avant la mise en ligne définitive (en particulier les textes hébreux qui ne viennent pas du site actuel).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).
- Interactions v2 : orbite de l'accueil (pastilles cliquables, rotation au glisser), console des systèmes (onglets, adresse `#site`, `#erp`… à jour), tour d'une commande lancé par un bouton, statuts du tableau de bord qui avancent au clic, anneau à composer (accueil et étape 1 de la démonstration), colis et tampon à l'envoi du formulaire.
