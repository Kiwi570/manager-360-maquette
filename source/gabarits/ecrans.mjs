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
  site: (c, e) => html`${barre(e('site.barre'))}
  <div class="em-corps em-site">
    <div class="em-recherche">${e('site.recherche')}</div>
    <div class="em-produits">${[1, 2, 3, 4].map((i) => html`<span class="em-produit em-p${i}"><i></i><b>${e('site.ajouter')}</b></span>`)}</div>
    <ul class="em-etapes">
      <li style="--d:0">${ok}${e('site.panier')}</li><li style="--d:1">${ok}${e('site.livraison')}</li><li style="--d:2">${ok}${e('site.paiement')}</li><li class="em-fin" style="--d:3">${ok}${e('site.terminee')}</li>
    </ul>
  </div>`,
  erp: (c, e) => html`${barre(e('erp.barre'))}
  <div class="em-corps em-erp">
    <div class="em-kpi"><span>${e('erp.commandes')}</span><strong>128</strong></div>
    <div class="em-kpi"><span>${e('erp.clients')}</span><strong>342</strong></div>
    <div class="em-barres">${[38, 62, 48, 80, 70].map((h, i) => html`<span style="--h:${h}%;--d:${i}"><i></i><em>${e('erp.j' + (i + 1))}</em></span>`)}</div>
  </div>`,
  applis: (c, e) => html`${barre(e('applis.barre'))}
  <div class="em-corps em-applis">
    ${[['1042', 'a3', 'aPreparer'], ['1043', 'a1', 'aPreparer'], ['1041', 'a2', 'maj']].map(([n, a, st], i) => html`<div class="em-ligne${i === 2 ? ' em-ligne--maj' : ''}" style="--d:${i}"><b>${c.t('commun.numero', { n })}</b><span>${e('applis.' + a)}</span><em>${e('applis.' + st)}</em></div>`)}
  </div>`,
  preparation: (c, e) => html`${barre(e('preparation.barre'))}
  <div class="em-corps em-prepa">
    <div class="em-carton"><span class="em-code" aria-hidden="true">${brut('<i></i>'.repeat(18))}</span><span class="em-laser" aria-hidden="true"></span></div>
    <ul class="em-etapes">
      <li style="--d:0">${ok}${e('preparation.scanne')}</li><li style="--d:1">${ok}${e('preparation.complete')}</li><li class="em-fin" style="--d:2">${ok}${e('preparation.emballe')}</li>
    </ul>
  </div>`,
  standard: (c, e) => html`${barre(e('standard.barre'))}
  <div class="em-corps em-standard">
    <div class="em-appel"><span class="em-onde" aria-hidden="true"></span>${icone('standard', 'em-appel-icone')}<b>${e('standard.appel')}</b></div>
    <svg class="em-routes" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true"><path class="em-route" d="M2 30 C 40 30, 60 12, 118 12"/><path class="em-route em-route--active" d="M2 30 C 40 30, 60 48, 118 48"/></svg>
    <div class="em-services"><span>${e('standard.ventes')}</span><span class="em-service--actif">${e('standard.service')}</span></div>
  </div>`,
  crm: (c, e) => html`${barre(e('crm.barre'))}
  <div class="em-corps em-crm">
    <div class="em-fiche"><span class="em-avatar" aria-hidden="true">${icone('crm')}</span><div><b>${e('crm.client')}</b><span>${e('crm.relation')}</span></div></div>
    <ol class="em-fil">
      <li style="--d:0"><i></i>${e('crm.commande')}</li><li style="--d:1"><i></i>${e('crm.expedie')}</li><li style="--d:2"><i></i>${e('crm.appel')}</li>
    </ol>
  </div>`,
};

/* Écran d'un système. taille : 'mini' (cartes de l'accueil) ou 'grand' (page des systèmes). */
export const ecran = (c, cle, taille = 'mini', note = '') => html`<div class="ecran-mini ecran-${cle} ecran--${taille}" data-ecran data-visuel aria-hidden="true">${CORPS[cle](c, (k) => c.t('ecrans.' + k))}${note ? html`<p class="em-note">${note}</p>` : ''}</div>`;
