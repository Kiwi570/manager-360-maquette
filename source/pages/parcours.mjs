/* Le tour d'une commande : ouverture photo avec la ligne des six étapes que la commande parcourt,
   puis six chapitres, avec un sommaire collant (mini-anneau « étape n sur 6 ») sur grand écran. */
import { html, brut } from '../../outils/gabarit.mjs';
import { ecran, icone } from '../gabarits/ecrans.mjs';

export const page = { cle: 'parcours', fichier: 'parcours', imagePartage: 'grok/parcours-ouverture-1280.webp' };

export default (c) => {
  const S = c.donnees.systemes, E = c.donnees.etapes;
  const sys = (cle) => S.find((s) => s.cle === cle);
  return html`
<section class="par-tete sombre" id="debut">
  ${c.media({ nom: 'grok/parcours-ouverture', alt: 'Un colis fraîchement fermé sur la table d’emballage, une étiquette vierge, un scanner à côté', classe: 'par-fond', priorite: true, sizes: '100vw', attrs: 'data-iris-centre' })}
  <div class="conteneur par-tete-contenu">
    <p class="surtitre ouv-apparait" data-anime="gsap">${c.t('parcours.tete.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.t('parcours.tete.titre1')}</span></span><span class="ligne-masque"><span class="ouv-ligne"><em>${c.t('parcours.tete.titre2')}</em></span></span></h1>
    <p class="par-intro ouv-apparait" data-anime="gsap">${c.t('parcours.tete.texte')}</p>
    <p class="par-info ouv-apparait" data-anime="gsap" data-info-cle>${c.t('parcours.tete.info')}</p>
    <p class="par-actions ouv-apparait" data-anime="gsap">${c.lien('demonstration', { classe: 'bouton', texte: c.t('parcours.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<button type="button" class="bouton bouton--contour" data-par-lancer data-libelle-lancer="${c.s('parcours.tete.lancer')}" data-libelle-rejouer="${c.s('parcours.tete.relancer')}">${brut('<svg class="icone-lecture" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>')}<span data-libelle-bouton>${c.t('parcours.tete.lancer')}</span></button></p>
  </div>
  <div class="conteneur par-ligne-cadre">
    <div class="par-ligne-rail" data-effet="ligne-commande">
      <ol class="par-ligne" aria-label="${c.s('parcours.tete.ligne')}" data-anime="cascade">
        ${E.map((e) => html`<li><a href="#etape-${e.n}" data-sans-transition><span class="par-ligne-point">${e.n}</span><span class="par-ligne-nom">${sys(e.systeme).court}</span></a></li>`)}
      </ol>
      <span class="par-ligne-colis" aria-hidden="true"></span>
    </div>
  </div>
</section>

<div class="par-corps clair" data-section>
  <div class="conteneur par-corps-grille">
    <aside class="par-sommaire" data-sommaire aria-label="${c.s('parcours.tete.ligne')}">
      <div class="par-mini" data-effet="anneau-lecture" aria-hidden="true">
        <svg viewBox="0 0 120 120"><circle class="par-mini-piste" cx="60" cy="60" r="50"/><circle class="par-mini-progres" cx="60" cy="60" r="50" pathLength="1" transform="rotate(-90 60 60)"/></svg>
        <span class="par-mini-n"><strong data-par-n>1</strong>/6</span>
      </div>
      <ul>${E.map((e) => html`<li><a href="#etape-${e.n}" data-sans-transition>${e.n}. ${e.titre}</a></li>`)}</ul>
    </aside>
    <div class="par-chapitres">
      ${E.map((e, i) => html`<section class="chapitre${i % 2 ? ' chapitre--inverse' : ''}" id="etape-${e.n}">
        <div class="chapitre-visuel">
          ${c.media({ nom: e.image, alt: e.alt, classe: 'chapitre-photo', sizes: '(max-width: 900px) 92vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
          ${ecran(e.systeme, 'mini')}
        </div>
        <div class="chapitre-texte">
          <p class="chapitre-num" data-anime>${c.t('parcours.etape', { n: e.n })}</p>
          <h2 data-anime="lignes">${e.titre}</h2>
          <p data-anime>${e.texte}</p>
          <p class="chapitre-sys" data-anime>${c.t('parcours.systeme')}${c.lien('systemes', { ancre: e.systeme, classe: 'chapitre-badge', texte: html`${icone(e.systeme)}${sys(e.systeme).nom}` })}${e.n === 6 ? html` ${c.lien('systemes', { ancre: 'crm', classe: 'chapitre-badge', texte: html`${icone('crm')}${sys('crm').nom}` })}` : ''}</p>
        </div>
      </section>`)}
      <p class="note-illustratif">${c.t('commun.illustratif')}</p>
    </div>
  </div>
</div>

<section class="fin sombre par-fin" id="fin">
  ${c.media({ nom: 'grok/accueil-entrepot', alt: 'Allée d’entrepôt vue d’en bas, un trait de lumière cyan au sol', classe: 'fin-fond', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
  <div class="conteneur fin-contenu">
    <h2 class="titre-final" data-anime="lignes">${c.t('parcours.fin.titre1')} <em>${c.t('parcours.fin.titre2')}</em></h2>
    <p data-anime>${c.t('parcours.fin.texte')}</p>
    <p class="fin-actions" data-anime>${c.lien('demonstration', { classe: 'bouton', texte: c.t('parcours.fin.action'), attrs: 'data-survol="magnetique"' })}${c.lien('systemes', { classe: 'bouton bouton--contour', texte: c.t('parcours.fin.second') })}</p>
  </div>
</section>
`;
};
