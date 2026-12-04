/* Accueil de Manager 360 · v2 (d'après l'audit d'expérience) : six sections au lieu de huit.
   1 Ouverture jouable (pastilles cliquables, anneau qu'on fait tourner) · 2 Six outils réunis (rassemblement au défilement)
   3 Les six systèmes, cartes compactes · 4 Le tour d'une commande, lancé par un bouton (8 s), appli comprise
   5 Un seul écran, statuts qui avancent au clic · 6 Composez votre système + appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { anneauLogo } from '../gabarits/commun.mjs';
import { ecran, icone, iconeSvg } from '../gabarits/ecrans.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

/* Anneau du tour : rayon 200 autour de 250,250 ; stations tous les 60°, en partant du haut (en % pour les boutons HTML). */
const angle = (i) => (-90 + i * 60) * Math.PI / 180;
const stationPct = (i) => ({ x: (50 + 40 * Math.cos(angle(i))).toFixed(2), y: (50 + 40 * Math.sin(angle(i))).toFixed(2) });

export default (c) => {
  const S = c.donnees.systemes, E = c.donnees.etapes;
  const court = (cle) => S.find((s) => s.cle === cle).court;
  return html`
<section class="hero sombre" id="debut">
  ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.alts.hero'), cadrage: '62% 50%', priorite: true, classe: 'hero-fond', sizes: '100vw' })}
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
    <div class="hero-objet">
    <div class="orbite" data-grille="manipuler" data-orbite>
      <svg class="orbite-traces" viewBox="0 0 600 600" aria-hidden="true">
        <ellipse class="orbite-ellipse" cx="300" cy="300" rx="286" ry="250"/>
        <ellipse class="orbite-ellipse orbite-ellipse--2" cx="300" cy="300" rx="230" ry="196" transform="rotate(-24 300 300)"/>
      </svg>
      <div class="orbite-anneau" data-iris-centre="disque">
        <div class="orbite-tourne" data-effet="anneau-defile" aria-hidden="true">${anneauLogo('orbite-svg', false)}</div>
        <div class="orbite-centre" aria-live="polite">
          <span class="orbite-360" data-orbite-defaut>360°</span>
          ${S.map((s) => html`<span class="orbite-fiche" data-orbite-fiche="${s.cle}" hidden>${icone(s.cle, 'orbite-fiche-icone')}<strong>${s.court}</strong>${c.lien('systemes', { ancre: s.cle, classe: 'orbite-fiche-lien', texte: c.t('accueil.hero.voir') })}</span>`)}
        </div>
      </div>
      <ul class="orbite-modules" data-effet="orbite">
        ${S.map((s, i) => html`<li class="orbite-module" style="--i:${i}"><button type="button" class="orbite-bouton" data-orbite-choix="${s.cle}" aria-pressed="false" aria-label="${s.nom}">${icone(s.cle, 'orbite-icone')}<span>${s.court}</span></button></li>`)}
      </ul>
    </div>
    <p class="orbite-aide hero-apparait" data-anime="gsap"><span class="aide-souris">${c.t('accueil.hero.aideSouris')}</span><span class="aide-doigt">${c.t('accueil.hero.aideDoigt')}</span></p>
    </div>
  </div>
</section>

<section class="rassemble clair" id="principe">
  <div class="conteneur rassemble-grille">
    <div class="rassemble-texte">
      <p class="surtitre" data-anime>${c.t('accueil.manifeste.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.manifeste.titre1')} <em>${c.t('accueil.manifeste.titre2')}</em></h2>
      <p class="manifeste-texte" data-effet="manifeste">${c.t('accueil.manifeste.texte')}</p>
    </div>
    <div class="rassemble-scene" data-visuel data-effet="rassemblement" aria-hidden="true">
      <svg class="rassemble-rayons" viewBox="0 0 100 100">${S.map((s, i) => brut(`<path class="rassemble-rayon" pathLength="1" d="M50 50 L${(50 + 39 * Math.cos(angle(i))).toFixed(2)} ${(50 + 39 * Math.sin(angle(i))).toFixed(2)}"/>`))}</svg>
      <div class="rassemble-anneau" data-superpose>${anneauLogo('rassemble-svg', false)}<span>360°</span></div>
      ${S.map((s, i) => html`<div class="fenetre" style="--i:${i}" data-superpose><span class="fenetre-barre"><i></i><i></i><i></i></span><span class="fenetre-corps">${icone(s.cle)}<b>${s.court}</b></span></div>`)}
    </div>
  </div>
</section>

<section class="systemes clair" id="systemes">
  <div class="conteneur">
    <div class="section-tete section-tete--ligne">
      <div>
        <p class="surtitre" data-anime>${c.t('accueil.systemes.surtitre')}</p>
        <h2 class="titre-section" data-anime="lignes">${c.t('accueil.systemes.titre1')} <em>${c.t('accueil.systemes.titre2')}</em></h2>
      </div>
      <p class="section-intro" data-anime>${c.t('accueil.systemes.texte')}<span class="aide-souris"> ${c.t('accueil.systemes.survol')}</span></p>
    </div>
    <div class="systemes-piste" role="region" tabindex="0" aria-label="${c.s('accueil.systemes.region')}">
      <ul class="systemes-grille" data-anime="cascade">
        ${S.map((s) => html`<li class="carte-systeme">
          <a class="carte-lien" href="${c.url('systemes', s.cle)}" data-libelle="${c.libelle('systemes')}">
            <span class="carte-visuel">
              ${c.media({ nom: s.image, alt: s.alt, classe: 'carte-photo', sizes: '(max-width: 680px) 78vw, (max-width: 1100px) 46vw, 30vw' })}
              ${ecran(c, s.cle, 'mini')}
            </span>
            <span class="carte-texte">
              <span class="carte-num">${s.num}</span>
              <span class="carte-titre">${s.nom}</span>
              <span class="carte-sous">${s.sous}</span>
            </span>
          </a>
        </li>`)}
      </ul>
    </div>
    <p class="note-illustratif"><span class="aide-carrousel">${c.t('accueil.systemes.glisser')} · </span>${c.t('commun.illustratif')}</p>
  </div>
</section>

<section class="tour sombre" id="tour" data-effet="tour-commande">
  <div class="conteneur tour-grille">
    <div class="tour-tete">
      <p class="surtitre" data-anime>${c.t('accueil.tour.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.tour.titre1')} <em>${c.t('accueil.tour.titre2')}</em></h2>
      <p class="tour-intro" data-anime>${c.t('accueil.tour.texte')}</p>
      <p class="tour-commandes" data-anime>
        <button type="button" class="bouton" data-tour-lancer data-libelle-lancer="${c.s('accueil.tour.lancer')}" data-libelle-rejouer="${c.s('accueil.tour.rejouer')}">${brut('<svg class="icone-lecture" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>')}<span data-libelle-bouton>${c.t('accueil.tour.lancer')}</span></button>
        ${c.lien('parcours', { classe: 'lien-fleche', texte: c.t('accueil.tour.lien') })}
      </p>
    </div>
    <div class="tour-anneau" data-visuel>
      <svg viewBox="0 0 500 500" aria-hidden="true">
        <circle class="anneau-piste" cx="250" cy="250" r="200"/>
        <circle class="anneau-trait tour-progres" cx="250" cy="250" r="200" pathLength="1" transform="rotate(-90 250 250)"/>
        <circle class="tour-commande" cx="250" cy="50" r="12"/>
      </svg>
      ${E.map((e, i) => { const p = stationPct(i); return html`<button type="button" class="station${i === 0 ? ' est-passee' : ''}" style="left:${p.x}%;top:${p.y}%" data-station="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-label="${c.s('accueil.tour.etape')} ${e.n} : ${e.titre}">${e.n}</button>`; })}
      <div class="tour-centre" aria-hidden="true"><span class="tour-centre-n" data-tour-n>1</span><span>${c.t('accueil.tour.sur')}</span></div>
    </div>
    <ol class="tour-etapes" aria-live="polite">
      ${E.map((e, i) => html`<li class="tour-etape${i === 0 ? ' est-active' : ''}" data-etape="${i}" data-superpose>
        <p class="tour-etape-num">${c.t('accueil.tour.etape')} ${e.n} <span>· ${court(e.systeme)}</span></p>
        <h3>${e.titre}</h3>
        <p>${e.texte}</p>
        ${ecran(c, e.systeme, 'grand')}
      </li>`)}
    </ol>
  </div>
</section>

<section class="tableau clair" id="tableau">
  <div class="conteneur tableau-cadre">
    <div class="section-tete section-tete--centre">
      <p class="surtitre" data-anime>${c.t('accueil.tableau.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.tableau.titre1')} <em>${c.t('accueil.tableau.titre2')}</em></h2>
      <p class="section-intro" data-anime>${c.t('accueil.tableau.texte')}</p>
    </div>
    <div class="app" data-visuel data-effet="tableau-compose" role="group" aria-label="${c.s('accueil.tableau.aria')}" data-statuts="${[0, 1, 2, 3].map((k) => c.s('accueil.tableau.s' + k)).join('|')}">
      <div class="app-barre" aria-hidden="true"><span class="em-points"><i></i><i></i><i></i></span><span class="app-marque">${anneauLogo('app-logo')}Manager 360</span><span class="app-recherche">${c.t('accueil.tableau.recherche')}</span></div>
      <div class="app-corps">
        <div class="app-menu" data-piece aria-hidden="true">${S.map((s, i) => html`<span class="${i === 1 ? 'est-actif' : ''}">${icone(s.cle)}<b>${s.court}</b></span>`)}</div>
        <div class="app-principal">
          <div class="app-kpis" aria-hidden="true">
            ${[['k1', 48], ['k2', 12], ['k3', 31], ['k4', 17]].map(([l, v]) => html`<div class="app-kpi" data-piece><span>${c.t('accueil.tableau.' + l)}</span><strong data-chiffre="${v}">${v}</strong></div>`)}
          </div>
          <div class="app-graphe" data-piece aria-hidden="true">
            <p>${c.t('accueil.tableau.semaine')}</p>
            <svg viewBox="0 0 400 120" preserveAspectRatio="none"><path class="app-aire" d="M0 92 L57 80 L114 86 L171 58 L228 64 L285 34 L342 42 L400 20 L400 120 L0 120 Z"/><path class="app-ligne" pathLength="1" d="M0 92 L57 80 L114 86 L171 58 L228 64 L285 34 L342 42 L400 20"/></svg>
          </div>
          <div class="app-table" data-piece>
            <p>${c.t('accueil.tableau.recentes')}</p>
            ${[['1046', 0], ['1045', 1], ['1044', 2], ['1043', 3]].map(([n, k]) => html`<button type="button" class="app-rangee" data-statut="${k}"><b>${c.t('commun.numero', { n })}</b><span class="visuellement-cache">${c.t('accueil.tableau.avancer', { n })} </span><span class="app-statut" data-statut-texte>${c.t('accueil.tableau.s' + k)}</span></button>`)}
            <p class="app-aide">${c.t('accueil.tableau.aide')}</p>
          </div>
        </div>
      </div>
    </div>
    <p class="note-illustratif note-illustratif--centre">${c.t('accueil.tableau.note')}</p>
  </div>
</section>

<section class="fin sombre" id="fin">
  ${c.media({ nom: 'grok/accueil-final', alt: c.s('accueil.alts.fin'), classe: 'fin-fond', sizes: '100vw', cadrageMobile: '66% 50%', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="conteneur fin-grille">
    <div class="fin-texte">
      <p class="surtitre" data-anime>${c.t('accueil.composer.surtitre')}</p>
      <h2 class="titre-final" data-anime="lignes">${c.t('accueil.fin.titre1')} <em>${c.t('accueil.fin.titre2')}</em></h2>
      <p data-anime>${c.t('accueil.composer.texte')}</p>
      <p class="fin-actions" data-anime>
        <a class="bouton" href="${c.url('demonstration', '', 'systemes=' + S.map((s) => s.cle).join(','))}" data-libelle="${c.libelle('demonstration')}" data-composer-lien data-survol="magnetique">${c.t('accueil.composer.action')}</a>
        <span class="fin-client">${c.t('commun.dejaClient')} <a class="lien-connexion" href="${c.site.connexion}" target="_blank" rel="noopener" data-service-reel aria-label="${c.s('commun.connexionAria')}">${c.t('commun.connexion')}</a></span>
      </p>
    </div>
    ${anneauComposer(c, S)}
  </div>
</section>
`;
};

/* Anneau à composer (accueil et page démonstration) : six segments de 60° et, sur l'anneau, six boutons
   (un par système) qui allument ou éteignent leur segment. Le segment lui-même se clique aussi (souris). */
export function anneauComposer(c, S, { aide = true } = {}) {
  const r = 150, cx = 200, cy = 200, ecart = 4;
  const arc = (i) => {
    const a0 = (-90 + i * 60 + ecart / 2) * Math.PI / 180, a1 = (-90 + (i + 1) * 60 - ecart / 2) * Math.PI / 180;
    return `M ${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)} A ${r} ${r} 0 0 1 ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}`;
  };
  const place = (i) => { const a = (-90 + i * 60 + 30) * Math.PI / 180; return { x: (50 + 37.5 * Math.cos(a)).toFixed(2), y: (50 + 37.5 * Math.sin(a)).toFixed(2) }; };
  return html`<div class="composer" data-composer>
  <div class="composer-anneau" data-visuel data-effet="anneau-composer" data-composer-choix>
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <circle class="ca-fond" cx="200" cy="200" r="${r}"/>
      ${S.map((s, i) => html`<path class="ca-segment est-choisi" data-segment="${s.cle}" d="${arc(i)}"/>`)}
    </svg>
    ${S.map((s, i) => { const p = place(i); return html`<button type="button" class="ca-bouton" style="left:${p.x}%;top:${p.y}%" data-systeme="${s.cle}" aria-pressed="true" aria-label="${s.nom}" title="${s.nom}">${icone(s.cle)}</button>`; })}
    <p class="ca-centre" aria-live="polite"><strong data-composer-n>6</strong><span data-composer-texte data-gabarit="${c.s('accueil.composer.compte')}" data-un="${c.s('accueil.composer.compteUn')}" data-aucun="${c.s('accueil.composer.aucun')}">${c.s('accueil.composer.compte').replace('{n}', '6')}</span></p>
  </div>
  <p class="ca-liste" data-composer-liste>${S.map((s) => s.court).join(' · ')}</p>
  ${aide ? html`<p class="ca-aide">${c.t('accueil.composer.aide')}</p>` : ''}
</div>`;
}
