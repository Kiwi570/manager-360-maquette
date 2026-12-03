/* Accueil de Manager 360 : direction « Orbite 360 ».
   Ouverture (anneau et six systèmes en orbite), principe, six systèmes, tour d'une commande (scène collante),
   tableau de bord qui se compose, appli de préparation, composeur de système, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { anneauLogo } from '../gabarits/commun.mjs';
import { ecran, icone, iconeSvg } from '../gabarits/ecrans.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

/* Anneau de la tour : cercle de rayon 200 centré en 250,250 ; stations tous les 60°, en partant du haut. */
const station = (i) => { const a = (-90 + i * 60) * Math.PI / 180; return { x: 250 + 200 * Math.cos(a), y: 250 + 200 * Math.sin(a) }; };

export default (c) => {
  const S = c.donnees.systemes, E = c.donnees.etapes;
  const nomSysteme = (cle) => S.find((s) => s.cle === cle).court;
  return html`
<section class="hero sombre" id="debut">
  ${c.media({ nom: 'grok/accueil-ouverture', alt: 'Entrepôt de préparation de commandes la nuit, allées de rayonnages éclairées de bleu', cadrage: '62% 50%', priorite: true, classe: 'hero-fond', sizes: '100vw' })}
  <div class="conteneur hero-grille">
    <div class="hero-texte">
      <p class="surtitre hero-apparait" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
      <h1 class="hero-titre" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre2a')} <em>${c.t('accueil.hero.titre2b')}</em></span></span></h1>
      <p class="hero-intro hero-apparait" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
      <p class="hero-actions hero-apparait" data-anime="gsap">
        ${c.lien('demonstration', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        ${c.lien('systemes', { classe: 'bouton bouton--contour', texte: c.t('accueil.hero.second') })}
      </p>
      <p class="hero-info hero-apparait" data-anime="gsap" data-info-cle><span class="hero-info-pastille">6</span>${c.t('accueil.hero.info')}</p>
    </div>
    <div class="orbite" role="img" aria-label="${c.s('accueil.hero.anneau')}">
      <svg class="orbite-traces" viewBox="0 0 600 600" aria-hidden="true">
        <ellipse class="orbite-ellipse" cx="300" cy="300" rx="286" ry="250"/>
        <ellipse class="orbite-ellipse orbite-ellipse--2" cx="300" cy="300" rx="230" ry="196" transform="rotate(-24 300 300)"/>
      </svg>
      <div class="orbite-anneau" data-iris-centre="disque">
        <div class="orbite-tourne" data-effet="anneau-defile">${anneauLogo('orbite-svg', false)}</div>
        <span class="orbite-360">360°</span>
      </div>
      <ul class="orbite-modules" data-effet="orbite" aria-hidden="true">
        ${S.map((s, i) => html`<li class="orbite-module" style="--i:${i}">${icone(s.cle, 'orbite-icone')}<span>${s.court}</span></li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="manifeste clair" id="principe">
  <div class="conteneur manifeste-grille">
    <p class="surtitre" data-anime>${c.t('accueil.manifeste.surtitre')}</p>
    <h2 class="manifeste-texte" data-effet="manifeste">${c.t('accueil.manifeste.texte')}</h2>
    <ul class="manifeste-icones" data-visuel data-anime="cascade" aria-hidden="true">${S.map((s) => html`<li>${icone(s.cle)}</li>`)}</ul>
  </div>
</section>

<section class="systemes clair" id="systemes">
  <div class="conteneur">
    <div class="section-tete">
      <p class="surtitre" data-anime>${c.t('accueil.systemes.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.systemes.titre1')} <em>${c.t('accueil.systemes.titre2')}</em></h2>
      <p class="section-intro" data-anime>${c.t('accueil.systemes.texte')}</p>
    </div>
    <ul class="systemes-grille" data-anime="cascade">
      ${S.map((s) => html`<li class="carte-systeme" data-survol="incline" data-survol-force="4">
        <div class="carte-visuel">
          ${c.media({ nom: s.image, alt: s.alt, classe: 'carte-photo', sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 30vw' })}
          ${ecran(s.cle, 'mini')}
        </div>
        <div class="carte-texte">
          <p class="carte-num">${s.num}</p>
          <h3>${s.nom}</h3>
          <p class="carte-sous">${s.sous}</p>
          <p>${s.texte}</p>
          ${c.lien('systemes', { ancre: s.cle, classe: 'lien-fleche', texte: html`${c.t('accueil.systemes.decouvrir')}<span class="visuellement-cache"> : ${s.nom}</span>` })}
        </div>
      </li>`)}
    </ul>
    <p class="note-illustratif">${c.t('commun.illustratif')}</p>
  </div>
</section>

<section class="tour sombre" id="tour" data-scene data-entete-cache data-effet="tour-commande">
  <div class="tour-collant" data-collant>
    <div class="conteneur tour-grille">
      <div class="tour-tete">
        <p class="surtitre">${c.t('accueil.tour.surtitre')}</p>
        <h2 class="titre-section">${c.t('accueil.tour.titre1')} <em>${c.t('accueil.tour.titre2')}</em></h2>
        <p class="tour-intro masque-ecran-bas">${c.t('accueil.tour.texte')}</p>
      </div>
      <div class="tour-anneau" data-visuel>
        <svg viewBox="0 0 500 500" aria-hidden="true">
          <circle class="tour-piste" cx="250" cy="250" r="200"/>
          <circle class="tour-progres" cx="250" cy="250" r="200" pathLength="1" transform="rotate(-90 250 250)"/>
          ${E.map((e, i) => { const p = station(i); return html`<g class="tour-station" data-station="${i}"><circle cx="${p.x}" cy="${p.y}" r="22"/><text x="${p.x}" y="${p.y + 7}" text-anchor="middle">${e.n}</text></g>`; })}
          <circle class="tour-commande" cx="250" cy="50" r="11"/>
        </svg>
        <div class="tour-centre" aria-hidden="true"><span class="tour-centre-n" data-tour-n>1</span><span>${c.t('accueil.tour.sur')}</span></div>
      </div>
      <ol class="tour-etapes">
        ${E.map((e, i) => html`<li class="tour-etape${i === 0 ? ' est-active' : ''}" data-etape="${i}" data-superpose>
          <p class="tour-etape-num">${c.t('accueil.tour.etape')} ${e.n} <span>· ${nomSysteme(e.systeme)}</span></p>
          <h3>${e.titre}</h3>
          <p>${e.texte}</p>
          ${ecran(e.systeme, 'mini')}
        </li>`)}
      </ol>
      <p class="tour-lien">${c.lien('parcours', { classe: 'lien-fleche', texte: c.t('accueil.tour.lien') })}</p>
    </div>
  </div>
</section>

<section class="tableau clair" id="tableau">
  <div class="conteneur tableau-cadre">
    <div class="section-tete section-tete--centre">
      <p class="surtitre" data-anime>${c.t('accueil.tableau.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.tableau.titre1')} <em>${c.t('accueil.tableau.titre2')}</em></h2>
      <p class="section-intro" data-anime>${c.t('accueil.tableau.texte')}</p>
    </div>
    <div class="app" data-visuel data-effet="tableau-compose" aria-hidden="true">
      <div class="app-barre"><span class="em-points"><i></i><i></i><i></i></span><span class="app-marque">${anneauLogo('app-logo')}Manager 360</span><span class="app-recherche">Rechercher une commande, un client…</span></div>
      <div class="app-corps">
        <nav class="app-menu" data-piece>${S.map((s, i) => html`<span class="${i === 1 ? 'est-actif' : ''}">${icone(s.cle)}<b>${s.court}</b></span>`)}</nav>
        <div class="app-principal">
          <div class="app-kpis">
            ${[['Commandes du jour', 48], ['À préparer', 12], ['Colis prêts', 31], ['Appels du jour', 17]].map(([l, v]) => html`<div class="app-kpi" data-piece><span>${l}</span><strong data-chiffre="${v}">${v}</strong></div>`)}
          </div>
          <div class="app-graphe" data-piece>
            <p>Commandes de la semaine</p>
            <svg viewBox="0 0 400 120" preserveAspectRatio="none"><path class="app-aire" d="M0 92 L57 80 L114 86 L171 58 L228 64 L285 34 L342 42 L400 20 L400 120 L0 120 Z"/><path class="app-ligne" pathLength="1" d="M0 92 L57 80 L114 86 L171 58 L228 64 L285 34 L342 42 L400 20"/></svg>
          </div>
          <div class="app-table" data-piece>
            <p>Commandes récentes</p>
            ${[['1046', 'Payée', 'a'], ['1045', 'En préparation', 'b'], ['1044', 'Emballée', 'c'], ['1043', 'Expédiée', 'd']].map(([n, s, k]) => html`<div class="app-rangee"><b>N° ${n}</b><span class="app-statut app-statut--${k}">${s}</span></div>`)}
          </div>
        </div>
      </div>
    </div>
    <p class="note-illustratif note-illustratif--centre">${c.t('accueil.tableau.note')}</p>
  </div>
</section>

<section class="appli sombre" id="appli">
  ${c.media({ nom: 'grok/accueil-entrepot', alt: c.s('accueil.appli.surtitre') ? 'Allée d’entrepôt vue d’en bas, un trait de lumière cyan au sol' : '', classe: 'appli-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur appli-grille">
    <div class="appli-texte">
      <p class="surtitre" data-anime>${c.t('accueil.appli.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.appli.titre1')} <em>${c.t('accueil.appli.titre2')}</em></h2>
      <p data-anime>${c.t('accueil.appli.texte')}</p>
      <ol class="appli-pas" data-anime="cascade">
        <li data-pas="0"><span>1</span>${c.t('accueil.appli.p1')}</li>
        <li data-pas="1"><span>2</span>${c.t('accueil.appli.p2')}</li>
        <li data-pas="2"><span>3</span>${c.t('accueil.appli.p3')}</li>
      </ol>
      <p data-anime>${c.lien('systemes', { ancre: 'preparation', classe: 'lien-fleche', texte: c.t('accueil.appli.lien') })}</p>
    </div>
    <div class="telephone" data-visuel data-effet="telephone-scan" aria-hidden="true">
      <div class="telephone-ecran">
        <div class="tel-vue tel-vue--liste est-active" data-vue="0" data-superpose>
          <p class="tel-titre">Commandes à préparer</p>
          ${[['1042', '3 articles'], ['1043', '1 article'], ['1044', '2 articles'], ['1045', '4 articles']].map(([n, a], i) => html`<div class="tel-ligne${i === 0 ? ' tel-ligne--choisie' : ''}"><b>N° ${n}</b><span>${a}</span></div>`)}
        </div>
        <div class="tel-vue tel-vue--scan" data-vue="1" data-superpose>
          <p class="tel-titre">N° 1042 · article 2 sur 3</p>
          <div class="tel-viseur"><span class="em-code">${brut('<i></i>'.repeat(22))}</span><span class="tel-laser"></span></div>
          <p class="tel-ok">Article scanné</p>
        </div>
        <div class="tel-vue tel-vue--fin" data-vue="2" data-superpose>
          <span class="tel-coche">${brut('<svg viewBox="0 0 48 48"><path d="m12 25 8 8 16-18" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>')}</span>
          <p class="tel-titre">Colis prêt</p>
          <p>N° 1042 · 3 articles emballés</p>
        </div>
      </div>
      <p class="telephone-note">Écrans illustratifs</p>
    </div>
  </div>
</section>

<section class="composer clair" id="composer">
  <div class="conteneur composer-grille">
    <div class="composer-texte">
      <p class="surtitre" data-anime>${c.t('accueil.composer.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.composer.titre1')} <em>${c.t('accueil.composer.titre2')}</em></h2>
      <p data-anime>${c.t('accueil.composer.texte')}</p>
      <fieldset class="composer-choix" data-composer-choix>
        <legend class="visuellement-cache">${c.t('accueil.composer.legende')}</legend>
        ${S.map((s) => html`<button type="button" class="choix" data-systeme="${s.cle}" aria-pressed="true">${icone(s.cle)}<span>${s.court}</span></button>`)}
      </fieldset>
      <p class="composer-action">
        <a class="bouton" href="${c.url('demonstration', '', 'systemes=' + S.map((s) => s.cle).join(','))}" data-libelle="${c.libelle('demonstration')}" data-composer-lien data-survol="magnetique">${c.t('accueil.composer.action')}</a>
      </p>
    </div>
    ${anneauComposer(c, S)}
  </div>
</section>

<section class="fin sombre" id="fin">
  ${c.media({ nom: 'grok/accueil-final', alt: 'Un colis fermé seul sur un convoyeur à rouleaux, éclairé de cyan', classe: 'fin-fond', sizes: '100vw', cadrageMobile: '66% 50%', attrs: 'data-fx="zoom" data-fx-force="12"' })}
  <div class="conteneur fin-contenu">
    <h2 class="titre-final" data-anime="lignes">${c.t('accueil.fin.titre1')} <em>${c.t('accueil.fin.titre2')}</em></h2>
    <p data-anime>${c.t('accueil.fin.texte')}</p>
    <p class="fin-actions" data-anime>
      ${c.lien('demonstration', { classe: 'bouton', texte: c.t('accueil.fin.action'), attrs: 'data-survol="magnetique"' })}
      <span class="fin-client">${c.t('commun.dejaClient')} <a class="lien-connexion" href="${c.site.connexion}" target="_blank" rel="noopener" data-service-reel aria-label="${c.s('commun.connexionAria')}">${c.t('commun.connexion')}</a></span>
    </p>
  </div>
</section>
`;
};

/* Anneau du composeur : six segments de 60°, allumés selon les systèmes choisis (accueil et page démonstration). */
export function anneauComposer(c, S) {
  const r = 150, cx = 200, cy = 200, ecart = 4;
  const arc = (i) => {
    const a0 = (-90 + i * 60 + ecart / 2) * Math.PI / 180, a1 = (-90 + (i + 1) * 60 - ecart / 2) * Math.PI / 180;
    return `M ${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)} A ${r} ${r} 0 0 1 ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}`;
  };
  const etiquette = (i) => { const a = (-90 + i * 60 + 30) * Math.PI / 180; return { x: cx + 190 * Math.cos(a), y: cy + 190 * Math.sin(a) }; };
  return html`<div class="composer-anneau" data-visuel data-effet="anneau-composer">
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <circle class="ca-fond" cx="200" cy="200" r="${r}"/>
      ${S.map((s, i) => html`<path class="ca-segment" data-segment="${s.cle}" d="${arc(i)}"/>`)}
      ${S.map((s, i) => { const p = etiquette(i); return html`<g class="ca-etiquette" data-etiquette="${s.cle}" transform="translate(${(p.x - 17).toFixed(1)} ${(p.y - 17).toFixed(1)})"><circle cx="17" cy="17" r="17"/>${iconeSvg(s.cle, 5, 5, 24)}</g>`; })}
    </svg>
    <p class="ca-centre" aria-live="polite"><strong data-composer-n>6</strong><span data-composer-texte>${c.s('accueil.composer.compte').replace('{n}', '6')}</span></p>
  </div>`;
}
