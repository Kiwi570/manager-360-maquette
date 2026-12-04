/* Page 404 : l'anneau du logo qui tourne sur lui-même, un tour de trop. Une seule version (français, servie par Vercel pour toute adresse inconnue), avec un lien vers l'accueil en anglais et en hébreu. */
import { html } from '../../outils/gabarit.mjs';
import { anneauLogo } from '../gabarits/commun.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable sombre" id="debut">
  <div class="conteneur introuvable-grille">
    <div class="introuvable-anneau" data-visuel data-iris-centre="disque" data-effet="tour-de-trop" aria-hidden="true">${anneauLogo('introuvable-svg', false)}<span>404</span></div>
    <div>
      <h1 class="titre-section" data-anime="lignes">${c.t('introuvable.titre1')} <em>${c.t('introuvable.titre2')}</em></h1>
      <p data-anime data-info-cle>${c.t('introuvable.texte')}</p>
      <p class="introuvable-actions" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}${c.lien('systemes', { classe: 'bouton bouton--contour' })}</p>
      <p class="hero-info" data-anime>${c.lien('parcours', { classe: 'lien-fleche' })}</p>
      <p class="introuvable-langues" data-anime data-typo-ignorer>${['en', 'he'].map((l) => html`<a href="/${l}" hreflang="${l}" lang="${l}" data-langue="${l}" data-libelle="${c.s('introuvable.langues.' + l)}">${c.t('introuvable.langues.' + l)}</a>`)}</p>
    </div>
  </div>
</section>
`;
