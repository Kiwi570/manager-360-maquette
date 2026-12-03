/* Les six systèmes · v2 : une console à six onglets au lieu de six sections à la suite (environ 3 écrans au lieu de 8).
   Ouverture « grand titre sur la photo de l'espace de travail », puis la console (onglets, photo, écran du système, texte),
   puis l'appel vers le tour d'une commande. Sans JavaScript, les six panneaux se suivent et les onglets sont des ancres. */
import { html } from '../../outils/gabarit.mjs';
import { ecran, icone } from '../gabarits/ecrans.mjs';

export const page = { cle: 'systemes', fichier: 'systemes', imagePartage: 'grok/systemes-ouverture-1280.webp' };

export default (c) => {
  const S = c.donnees.systemes;
  return html`
<section class="sys-tete sombre" id="debut">
  ${c.media({ nom: 'grok/systemes-ouverture', alt: 'Espace ouvert où le bureau rejoint le stock : écrans, rayonnages et table d’emballage', classe: 'sys-fond', priorite: true, sizes: '100vw' })}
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

  <div class="conteneur">
    <div class="console" data-console data-effet="console-systemes" data-iris-centre>
      <nav class="console-barre" aria-label="${c.s('systemes.tete.index')}">
        <span class="em-points" aria-hidden="true"><i></i><i></i><i></i></span>
        <ol class="console-onglets" data-onglets>
          ${S.map((s) => html`<li><a class="console-onglet" href="#${s.cle}" data-onglet="${s.cle}" data-sans-transition>${icone(s.cle)}<span>${s.court}</span></a></li>`)}
        </ol>
        <span class="console-indicateur" aria-hidden="true"></span>
      </nav>
      <div class="console-panneaux">
        ${S.map((s, i) => { const suivant = S[(i + 1) % S.length]; return html`<article class="sys-panneau" id="panneau-${s.cle}" data-panneau="${s.cle}">
          <span class="sys-ancre" id="${s.cle}"></span>
          <div class="sys-panneau-visuel">
            ${c.media({ nom: s.image, alt: s.alt, classe: 'sys-photo', sizes: '(max-width: 900px) 92vw, 46vw' })}
            ${ecran(s.cle, 'grand', c.s('commun.illustratif'))}
          </div>
          <div class="sys-panneau-texte">
            <p class="sys-num">${s.num}<span> / 06</span></p>
            <h2 class="sys-nom">${s.nom}</h2>
            <p class="sys-sous">${icone(s.cle)}${s.sous}</p>
            <p class="sys-long">${s.long}</p>
            <ul class="sys-liens">
              <li>${c.lien('parcours', { ancre: 'etape-' + s.etape, classe: 'lien-fleche', texte: c.t('systemes.dansLeTour', { n: s.etape }) })}</li>
              <li>${c.lien('demonstration', { params: 'systemes=' + s.cle, classe: 'lien-fleche', texte: c.t('systemes.demo') })}</li>
            </ul>
            <a class="sys-suivant" href="#${suivant.cle}" data-suivant="${suivant.cle}" data-sans-transition><span>${c.t('systemes.suivant')}</span><strong>${suivant.court}</strong>${icone(suivant.cle)}</a>
          </div>
        </article>`; })}
      </div>
    </div>
  </div>
</section>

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
