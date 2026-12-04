/* Gabarit commun : head, en-tête, menu, pied de page, barre fixe du téléphone, voile.
   Les conventions data-* sont celles que lisent le socle JavaScript et l'audit (voir le README). */
import { html, brut } from '../../outils/gabarit.mjs';

/* Lien vers la vraie page de connexion de Manager 360 : service réel, nouvel onglet (validé par l'utilisateur). */
const fleche = brut('<svg class="fleche-ext" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');
const connexion = (c, classe = 'lien-connexion', texte) => html`<a class="${classe}" href="${c.site.connexion}" target="_blank" rel="noopener" data-service-reel aria-label="${c.s('commun.connexionAria')}">${texte ?? c.t('commun.connexion')}${fleche}</a>`;
/* Anneau du logo en SVG en ligne (intro, en-tête) : deux arcs et leurs pointes, comme le logo d'origine. */
export const anneauLogo = (classe = '', texte = true) => brut(`<svg class="${classe}" viewBox="0 0 120 120" aria-hidden="true"><path class="arc arc-haut" d="M25 42a40 40 0 0 1 68-16" fill="none" stroke="#1687ed" stroke-width="10" stroke-linecap="round"/><path class="arc arc-bas" d="M95 78a40 40 0 0 1-68 16" fill="none" stroke="#21c7ed" stroke-width="10" stroke-linecap="round"/><path class="pointe pointe-haut" d="m87 18 9 9-13 2" fill="none" stroke="#1687ed" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="pointe pointe-bas" d="m33 102-9-9 13-2" fill="none" stroke="#21c7ed" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${texte ? '<text x="60" y="69" text-anchor="middle" font-family="Rubik, Arial, sans-serif" font-size="29" font-weight="800" fill="currentColor">360</text>' : ''}</svg>`);

const globe = brut('<svg class="icone-globe" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M12 3c2.6 2.8 3.9 5.8 3.9 9s-1.3 6.2-3.9 9c-2.6-2.8-3.9-5.8-3.9-9S9.4 5.8 12 3Z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>');
/* Liens vers la même page dans les autres langues : chaque langue écrite dans sa propre langue ; le choix est mémorisé (data-langue). */
const liensLangues = (c) => c.alternatives(c.page.cle).map((a) => html`<a href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}" data-libelle="${c.s('commun.langues.' + a.l)}"${a.l === c.l ? brut(' aria-current="true"') : ''}>${c.t('commun.langues.' + a.l)}</a>`);
const choixLangue = (c) => (c.alternatives(c.page.cle).length > 1 ? html`<details class="langues" data-langues>
        <summary>${globe}<span aria-hidden="true">${c.t('commun.languesCourt.' + c.l)}</span><span class="visuellement-cache">${c.t('commun.langue')} : ${c.t('commun.langues.' + c.l)}</span></summary>
        <ul>${liensLangues(c).map((a) => html`<li>${a}</li>`)}</ul>
      </details>` : '');

const navigation = (c) => c.site.navigation.filter((cle) => c.pages[cle] && (c.pages[cle].langues || c.langues).includes(c.l));

function tete(c) {
  const p = c.page, cle = p.cle;
  const titre = c.s(`pages.${cle}.titre`), description = c.s(`pages.${cle}.description`);
  const ici = c.abs(c.url(cle));
  const imagePartage = c.abs(`/assets/partage/${p.partage === false ? 'accueil' : cle}-${c.l}.jpg`);
  const autres = c.alternatives(cle);
  const structure = c.donnees.structure ? JSON.stringify(c.donnees.structure).replace(/</g, '\\u003c') : '';
  return html`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titre}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${ici}">
${autres.length > 1 ? autres.map((a) => html`<link rel="alternate" hreflang="${a.l}" href="${c.abs(a.url)}">\n`) : ''}${autres.length > 1 ? html`<link rel="alternate" hreflang="x-default" href="${c.abs(c.alternatives(cle)[0].url)}">` : ''}
<style>${brut(c.critique.css)}</style>
<script>${brut(c.critique.js)}</script>
${[...(c.site.polices || []), ...(c.l === 'he' ? c.site.policesHebreu || [] : [])].map((f) => html`<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>\n`)}<link rel="stylesheet" href="${c.asset('css/socle.css')}">
<link rel="stylesheet" href="${c.asset('css/site.css')}">
<link rel="modulepreload" href="${c.asset('js/site.js')}">
<link rel="modulepreload" href="${c.asset('js/socle/index.js')}">
<script src="/assets/vendor/gsap.min.js" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="/assets/vendor/SplitText.min.js" defer></script>
<script type="module" src="${c.asset('js/site.js')}"></script>
<meta name="theme-color" content="${c.site.couleurs.theme || c.site.couleurs.fond}">
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${c.site.nom}">
<meta property="og:locale" content="${c.l === 'fr' ? 'fr_FR' : c.l === 'en' ? 'en_GB' : c.l}">
<meta property="og:title" content="${titre}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ici}">
<meta property="og:image" content="${imagePartage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${c.s(`pages.${p.partage === false ? 'accueil' : cle}.partageAlt`)}">
<meta name="twitter:card" content="summary_large_image">
${structure ? html`<script type="application/ld+json">${brut(structure)}</script>` : ''}
</head>`;
}

function entete(c) {
  const autreLangue = c.alternatives(c.page.cle).filter((a) => a.l !== c.l);
  return html`<header data-entete>
  <div class="entete-rangee">
    <a class="entete-logo" href="${c.url('accueil')}" aria-label="${c.site.nom}, ${c.s('pages.accueil.nav')}" data-libelle="${c.libelle('accueil')}"${c.page.cle === 'accueil' ? brut(' aria-current="page"') : ''}>
      <img src="/assets/images/logo-clair.svg" alt="" width="40" height="40"><span>${c.site.nom}</span>
    </a>
    <nav data-nav aria-label="${c.s('commun.navigation')}">
      <ul>${navigation(c).filter((k) => k !== 'accueil').map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div class="entete-actions">
      ${choixLangue(c)}
      ${connexion(c, 'lien-connexion entete-connexion')}
      ${c.site.actionEntete ? html`<a class="bouton" href="${c.url(c.site.actionEntete.page, c.site.actionEntete.ancre || '')}" data-libelle="${c.libelle(c.site.actionEntete.page)}"${c.page.cle === c.site.actionEntete.page ? brut(' aria-current="page"') : ''}>${c.t('commun.actionEntete')}</a>` : ''}
      <button type="button" data-menu-bouton aria-controls="menu" aria-expanded="false" data-libelle-ouvrir="${c.s('commun.menu')}" data-libelle-fermer="${c.s('commun.fermer')}"><span data-libelle-bouton>${c.t('commun.menu')}</span></button>
      <a class="menu-sansjs" href="#menu" data-menu-lien>${c.t('commun.menu')}</a>
    </div>
  </div>
</header>
<script>/* Avant le premier affichage : rangées de la navigation (même règle que ajusterNav dans assets/js/socle/entete.js)
   et hauteur réelle de l'en-tête, pour que rien ne saute quand le JavaScript du site prend la main. */
(function () {
  var h = document.documentElement, u = document.querySelector('[data-nav] ul'), e = document.querySelector('[data-entete]');
  if (u) {
    var deborde = function () { return u.scrollWidth > u.clientWidth + 1; }, c = deborde();
    if (c && window.matchMedia('(min-width: 900px)').matches) {
      h.classList.add('nav-deux-rangees'); c = deborde();
      if (c) { h.classList.add('nav-deux-lignes'); var a = u.querySelector('a'); c = !a || u.getBoundingClientRect().height > a.getBoundingClientRect().height * 2.5; }
      if (c) h.classList.remove('nav-deux-rangees', 'nav-deux-lignes');
    }
    if (c) h.classList.add('nav-compacte');
  }
  if (e) h.style.setProperty('--entete-h', Math.round(e.getBoundingClientRect().height) + 'px');
})();</script>
<span id="menu-ferme" aria-hidden="true"></span>
<div id="menu" data-menu role="dialog" aria-modal="true" aria-label="${c.s('commun.menu')}">
  <p class="menu-sansjs-fermer"><a href="#menu-ferme">${c.t('commun.fermer')}</a></p>
  <ul>${navigation(c).map((k, i) => html`<li style="--i:${i}">${c.lien(k, { classe: 'menu-lien' })}</li>`)}</ul>
  <p class="menu-actions">${c.lien(c.site.actionEntete.page, { classe: 'bouton', texte: c.t('commun.actionEntete') })}${connexion(c, 'bouton bouton--contour')}</p>
  ${c.alternatives(c.page.cle).length > 1 ? html`<nav class="menu-langues" aria-label="${c.s('commun.langue')}">${liensLangues(c)}</nav>` : ''}
</div>`;
}

function pied(c) {
  return html`<footer class="pied" id="pied">
  <div class="conteneur pied-grille">
    <div class="pied-marque">
      <p class="pied-logo"><img src="/assets/images/logo-clair.svg" alt="" width="44" height="44"><strong>${c.site.nom}</strong></p>
      <p>${c.t('commun.piedTexte')}</p>
    </div>
    <nav aria-label="${c.s('commun.sommaire')}">
      <p><strong>${c.t('commun.sommaire')}</strong></p>
      <ul>${navigation(c).map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    ${c.donnees.systemes ? html`<nav aria-label="${c.s('commun.piedSystemes')}">
      <p><strong>${c.t('commun.piedSystemes')}</strong></p>
      <ul class="pied-systemes">${c.donnees.systemes.map((s) => html`<li>${c.lien('systemes', { ancre: s.cle, texte: s.court })}</li>`)}</ul>
    </nav>` : ''}
    <div>
      <p><strong>${c.t('commun.confort')}</strong></p>
      <ul>
        <li>${connexion(c)}</li>
        <li><a href="#haut" data-sans-transition>${c.t('commun.retourHaut')}</a></li>
        <li class="pied-mention">${c.t('commun.mentions')}</li>
        <li class="pied-mention">${c.t('commun.confidentialite')}</li>
        ${c.alternatives(c.page.cle).length > 1 ? html`<li class="pied-langues" aria-label="${c.s('commun.langue')}">${liensLangues(c)}</li>` : ''}
      </ul>
    </div>
  </div>
  <div class="conteneur pied-bas"><p>${c.t('commun.maquette')}</p><p>© ${c.site.nom}</p></div>
</footer>`;
}

function barre(c) {
  const a = c.site.actionEntete;
  return html`<div data-barre-fixe>
  ${connexion(c, 'bouton bouton--contour')}
  ${a ? html`<a class="bouton" href="${c.url(a.page, a.ancre || '')}" data-libelle="${c.libelle(a.page)}">${c.t('commun.actionEntete')}</a>` : ''}
</div>`;
}

/* Voile : sa forme (glisse, iris, vague, rideau) vient de donnees/site.json (formeVoile) ; voir assets/js/socle/voile.js. */
const FORMES_VOILE = ['glisse', 'iris', 'vague', 'rideau'];
function voile(c) {
  const forme = FORMES_VOILE.includes(c.site.formeVoile) ? c.site.formeVoile : 'glisse';
  const vagues = forme === 'vague'
    ? html`<svg class="voile-vague voile-vague--haut" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C 240 20 480 20 720 70 S 1200 130 1440 40 V 120 H 0 Z"/></svg><svg class="voile-vague voile-vague--bas" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C 240 100 480 100 720 50 S 1200 -10 1440 80 V 0 H 0 Z"/></svg>`
    : '';
  return html`<div data-voile data-forme="${forme}" aria-hidden="true">${vagues}<div class="voile-contenu"><img src="/assets/images/logo-clair.svg" alt="" width="56" height="56"><span data-voile-libelle>${c.libelle(c.page.cle)}</span></div></div>`;
}

export function page(c, contenu) {
  return html`<!doctype html>
<html lang="${c.l}"${c.l === 'he' ? brut(' dir="rtl"') : ''} data-v="${c.v}"${c.site.curseur ? brut(' data-curseur') : ''}>
${tete(c)}
<body id="haut">
${voile(c)}
<div class="ouverture-panneau" data-ouverture aria-hidden="true">
  <div class="ouverture-anneau" data-ouverture-objet>${anneauLogo('ouverture-svg', false)}<span class="ouverture-degres"><span data-degres>0</span>°</span></div>
  <p class="ouverture-nom">${c.site.nom}</p>
  <p class="ouverture-ligne">${c.t('commun.introLigne')}</p>
</div>
<a class="evitement" href="#contenu">${c.t('commun.evitement')}</a>
${entete(c)}
<main id="contenu" tabindex="-1"${c.page.sansAction ? brut(' data-sans-action') : ''}${c.page.sansEffet ? brut(' data-sans-effet') : ''}>
${contenu}
</main>
${pied(c)}
${barre(c)}
</body>
</html>`;
}
