/* Les six systèmes : ouverture « grand titre, index des six, bandeau photo », puis une section par système
   en trois compositions qui alternent (photo et texte, nuit, plein cadre), puis l'appel vers le tour d'une commande. */
import { html } from '../../outils/gabarit.mjs';
import { ecran, icone } from '../gabarits/ecrans.mjs';

export const page = { cle: 'systemes', fichier: 'systemes', imagePartage: 'grok/systemes-ouverture-1280.webp' };

const COMPOSITIONS = ['photo', 'nuit', 'plein', 'photo photo--inverse', 'nuit', 'plein'];

export default (c) => {
  const S = c.donnees.systemes;
  return html`
<section class="sys-tete sombre" id="debut">
  <div class="conteneur sys-tete-grille">
    <div class="sys-tete-texte">
      <p class="surtitre ouv-apparait" data-anime="gsap" data-info-cle>${c.t('systemes.tete.surtitre')}</p>
      <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.t('systemes.tete.titre1')}</span></span><span class="ligne-masque"><span class="ouv-ligne"><em>${c.t('systemes.tete.titre2')}</em></span></span></h1>
    </div>
    <div class="sys-tete-cote ouv-apparait" data-anime="gsap">
      <p>${c.t('systemes.tete.texte')}</p>
      ${c.lien('demonstration', { classe: 'bouton', texte: c.t('systemes.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
    </div>
  </div>
  <nav class="conteneur sys-index" aria-label="${c.s('systemes.tete.index')}">
    <ol data-anime="cascade">${S.map((s) => html`<li><a href="#${s.cle}" data-sans-transition><span class="sys-index-num">${s.num}</span>${icone(s.cle)}<span>${s.court}</span><i class="sys-index-trait" aria-hidden="true"></i></a></li>`)}</ol>
  </nav>
  <div class="sys-bandeau-cadre">
    ${c.media({ nom: 'grok/systemes-ouverture', alt: 'Espace ouvert où le bureau rejoint le stock : écrans, rayonnages et table d’emballage', classe: 'sys-bandeau', priorite: true, sizes: '100vw', attrs: 'data-iris-centre data-effet="bandeau-ouvre"' })}
  </div>
</section>

${S.map((s, i) => {
  const comp = COMPOSITIONS[i];
  const theme = comp.startsWith('photo') ? 'clair' : 'sombre';
  return html`<section class="sys sys--${comp} ${theme}" id="${s.cle}">
  ${comp === 'plein' ? c.media({ nom: s.image, alt: s.alt, classe: 'sys-plein-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="10"' }) : ''}
  <div class="conteneur sys-grille">
    <div class="sys-texte">
      <p class="sys-num" data-anime>${s.num}<span> / 06</span></p>
      <h2 class="titre-section" data-anime="lignes">${s.nom}</h2>
      <p class="sys-sous" data-anime>${icone(s.cle)}${s.sous}</p>
      <p class="sys-long" data-anime>${s.long}</p>
      <ul class="sys-liens" data-anime>
        <li>${c.lien('parcours', { ancre: 'etape-' + s.etape, classe: 'lien-fleche', texte: c.t('systemes.dansLeTour', { n: s.etape }) })}</li>
        <li>${c.lien('demonstration', { params: 'systemes=' + s.cle, classe: 'lien-fleche', texte: c.t('systemes.demo') })}</li>
      </ul>
    </div>
    <div class="sys-visuel">
      ${comp === 'plein' ? '' : c.media({ nom: s.image, alt: s.alt, classe: 'sys-photo', sizes: '(max-width: 900px) 92vw, 50vw', attrs: 'data-anime="rideau"' })}
      ${ecran(s.cle, 'grand', c.s('commun.illustratif'))}
    </div>
  </div>
</section>`;
})}

<section class="sys-suite clair" id="ensemble">
  <div class="conteneur sys-suite-grille">
    <div class="sys-suite-anneau" data-visuel data-effet="suite-anneau" aria-hidden="true">
      ${S.map((s, i) => html`<span class="sys-suite-icone" style="--i:${i}">${icone(s.cle)}</span>`)}
      <span class="sys-suite-centre">360°</span>
    </div>
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.t('systemes.suite.titre1')} <em>${c.t('systemes.suite.titre2')}</em></h2>
      <p class="section-intro" data-anime>${c.t('systemes.suite.texte')}</p>
      <p class="fin-actions" data-anime>${c.lien('parcours', { classe: 'bouton', texte: c.t('systemes.suite.action'), attrs: 'data-survol="magnetique"' })}${c.lien('demonstration', { classe: 'bouton bouton--contour', texte: c.t('commun.actionEntete') })}</p>
    </div>
  </div>
</section>
`;
};
