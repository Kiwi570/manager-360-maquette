/* Écrans illustratifs dessinés en code (aucune capture du vrai logiciel n'existe sur le site actuel).
   Chaque écran reprend la fonction décrite par le site du client, avec des données fictives,
   et joue sa petite animation quand il entre dans l'écran (classe .joue posée par site.js). */
import { html, brut } from '../../outils/gabarit.mjs';

const ICONES = {
  site: '<path d="M4 6h2l2.2 9.2a1 1 0 0 0 1 .8h7.6a1 1 0 0 0 1-.8L19.5 9H7.2" /><circle cx="10" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
  erp: '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  applis: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M10.5 18h3"/><path d="M10 8h4M10 11h4"/>',
  preparation: '<path d="M4 6v12M7 6v12M10 6v12M14 6v12M16.5 6v12M20 6v12"/>',
  standard: '<path d="M5 13v-1a7 7 0 0 1 14 0v1"/><rect x="3.5" y="13" width="4" height="6" rx="1.5"/><rect x="16.5" y="13" width="4" height="6" rx="1.5"/><path d="M18.5 19a3 3 0 0 1-3 2.5h-2"/>',
  crm: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.5-5.5 7-5.5s6.2 1.9 7 5.5"/>',
};
export const icone = (cle, classe = 'icone') => brut(`<svg class="${classe}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONES[cle] || ''}</svg>`);

/* Icône placée dans un dessin SVG (svg imbriqué, positionné en x, y). */
export const iconeSvg = (cle, x, y, t) => brut(`<svg class="icone" x="${x}" y="${y}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONES[cle] || ''}</svg>`);
const barre = (titre) => html`<div class="em-barre"><span class="em-points" aria-hidden="true"><i></i><i></i><i></i></span><span class="em-titre">${titre}</span></div>`;
const ok = brut('<svg class="em-ok" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>');

const CORPS = {
  site: () => html`${barre('Boutique en ligne')}
  <div class="em-corps em-site">
    <div class="em-recherche">Rechercher un produit</div>
    <div class="em-produits">${[1, 2, 3, 4].map((i) => html`<span class="em-produit em-p${i}"><i></i><b>Ajouter</b></span>`)}</div>
    <ul class="em-etapes">
      <li style="--d:0">${ok}Panier</li><li style="--d:1">${ok}Livraison</li><li style="--d:2">${ok}Paiement</li><li class="em-fin" style="--d:3">${ok}Commande terminée</li>
    </ul>
  </div>`,
  erp: () => html`${barre('ERP · Activité')}
  <div class="em-corps em-erp">
    <div class="em-kpi"><span>Commandes</span><strong>128</strong></div>
    <div class="em-kpi"><span>Clients</span><strong>342</strong></div>
    <div class="em-barres">${[38, 62, 48, 80, 70].map((h, i) => html`<span style="--h:${h}%;--d:${i}"><i></i><em>${['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'][i]}</em></span>`)}</div>
  </div>`,
  applis: () => html`${barre('Appli · Commandes')}
  <div class="em-corps em-applis">
    ${[['1042', '3 articles', 'À préparer'], ['1043', '1 article', 'À préparer'], ['1041', '2 articles', 'Mise à jour envoyée']].map(([n, a, s], i) => html`<div class="em-ligne${i === 2 ? ' em-ligne--maj' : ''}" style="--d:${i}"><b>N° ${n}</b><span>${a}</span><em>${s}</em></div>`)}
  </div>`,
  preparation: () => html`${barre('Préparation · N° 1042')}
  <div class="em-corps em-prepa">
    <div class="em-carton"><span class="em-code" aria-hidden="true">${brut('<i></i>'.repeat(18))}</span><span class="em-laser" aria-hidden="true"></span></div>
    <ul class="em-etapes">
      <li style="--d:0">${ok}Article scanné</li><li style="--d:1">${ok}Commande complète</li><li class="em-fin" style="--d:2">${ok}Colis emballé</li>
    </ul>
  </div>`,
  standard: () => html`${barre('Standard · Appel entrant')}
  <div class="em-corps em-standard">
    <div class="em-appel"><span class="em-onde" aria-hidden="true"></span>${icone('standard', 'em-appel-icone')}<b>Appel entrant</b></div>
    <svg class="em-routes" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true"><path class="em-route" d="M2 30 C 40 30, 60 12, 118 12"/><path class="em-route em-route--active" d="M2 30 C 40 30, 60 48, 118 48"/></svg>
    <div class="em-services"><span>Ventes</span><span class="em-service--actif">Service client</span></div>
  </div>`,
  crm: () => html`${barre('CRM · Fiche client')}
  <div class="em-corps em-crm">
    <div class="em-fiche"><span class="em-avatar" aria-hidden="true">${icone('crm')}</span><div><b>Client N° 2187</b><span>Relation suivie</span></div></div>
    <ol class="em-fil">
      <li style="--d:0"><i></i>Commande passée</li><li style="--d:1"><i></i>Colis expédié</li><li style="--d:2"><i></i>Appel au service client</li>
    </ol>
  </div>`,
};

/* Écran d'un système. taille : 'mini' (cartes de l'accueil) ou 'grand' (page des systèmes). */
export const ecran = (cle, taille = 'mini', note = '') => html`<div class="ecran-mini ecran-${cle} ecran--${taille}" data-ecran data-visuel aria-hidden="true">${CORPS[cle]()}${note ? html`<p class="em-note">${note}</p>` : ''}</div>`;
