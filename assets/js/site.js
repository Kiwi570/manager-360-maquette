/* Effets propres à Manager 360 (direction « Orbite 360 »). Le socle gère l'ouverture, le voile en iris,
   l'en-tête, le menu, les boucles, les mesures et la bibliothèque d'effets posés par attributs.
   Effets du plan (data-effet) : orbite, anneau-defile, manifeste, tour-commande, tableau-compose,
   telephone-scan, anneau-composer ; et, sur les pages intérieures : index-systemes, ligne-commande, tour-de-trop. */
import { demarrer, boucle, versObjet } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const mq = (q) => window.matchMedia(q).matches;

/* ——— Écrans illustratifs : leur petite animation se joue une fois, à l'entrée dans l'écran ——— */
function ecrans() {
  const liste = $$('[data-ecran]');
  if (!liste.length) return;
  if (!('IntersectionObserver' in window)) { liste.forEach((e) => e.classList.add('joue')); return; }
  const io = new IntersectionObserver((entrees) => entrees.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('joue'); io.unobserve(e.target); }
  }), { threshold: 0.35 });
  liste.forEach((e) => io.observe(e));
}

/* ——— Orbite : les six systèmes tournent autour de l'anneau ; l'anneau pivote avec le défilement ——— */
const orbite = { k: 1, angle: 0 };
function initOrbite() {
  const zone = $('.orbite'), modules = $$('.orbite-module');
  if (!zone || !modules.length) return;
  let W = 0, H = 0, tailles = [];
  const mesurer = () => {
    W = zone.clientWidth; H = zone.clientHeight;
    tailles = modules.map((m) => [m.offsetWidth, m.offsetHeight]);
  };
  zone.classList.add('orbite--js');
  mesurer();
  new ResizeObserver(mesurer).observe(zone);
  const placer = () => {
    const maxW = Math.max(...tailles.map((t) => t[0]));
    const maxH = Math.max(...tailles.map((t) => t[1]));
    const rx = Math.max(0, W / 2 - maxW / 2 - 2) * orbite.k, ry = Math.max(0, H * 0.44 - maxH / 2) * orbite.k;
    modules.forEach((m, i) => {
      const a = (orbite.angle + i * 60 - 90) * Math.PI / 180;
      const [w, h] = tailles[i];
      const x = W / 2 + Math.cos(a) * rx - w / 2, y = H / 2 + Math.sin(a) * ry - h / 2;
      m.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
  };
  placer();
  /* Lent et régulier : 7 degrés par seconde, calculé sur le temps écoulé. */
  boucle(zone, (dt) => { orbite.angle = (orbite.angle + dt * 7) % 360; placer(); });
  orbite.placer = placer;
  if (gsap && ST) {
    gsap.fromTo('.orbite-tourne', { rotation: 0 }, { rotation: 140, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 } });
    gsap.fromTo('.hero-fond img', { yPercent: 0, scale: 1.12 }, { yPercent: 8, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }
}

/* ——— Principe : la phrase s'allume mot à mot, les icônes des systèmes avec elle ——— */
function initManifeste() {
  const h = $('.manifeste-texte');
  if (!h || !ST) return;
  const mots = h.textContent.trim().split(' ');
  h.innerHTML = mots.map((m) => `<span class="mot">${m.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join(' ');
  const spans = $$('.mot', h), icones = $$('.manifeste-icones li');
  let dernier = -1;
  ST.create({
    trigger: h, start: 'top 82%', end: 'bottom 42%', scrub: true,
    onUpdate(st) {
      const n = Math.round(st.progress * spans.length);
      if (n === dernier) return;
      dernier = n;
      spans.forEach((s, i) => s.classList.toggle('allume', i < n));
      icones.forEach((li, i) => li.classList.toggle('est-allume', st.progress > (i + 0.5) / icones.length));
    },
  });
}

/* ——— Le tour d'une commande : la commande fait le tour de l'anneau, une étape après l'autre ——— */
function initTour() {
  const s = $('.tour');
  if (!s || !gsap || !ST) return;
  const m = window.matchMedia('(min-width: 900px) and (min-height: 600px)');
  let scene = m.matches;
  s.classList.toggle('tour--scene', scene);
  const progres = $('.tour-progres', s), commande = $('.tour-commande', s), n = $('[data-tour-n]', s);
  const stations = $$('.tour-station', s), etapes = $$('.tour-etape', s);
  let courante = -1;
  const poser = (p) => {
    const a = p * 2 * Math.PI - Math.PI / 2;
    commande.setAttribute('cx', (250 + 200 * Math.cos(a)).toFixed(1));
    commande.setAttribute('cy', (250 + 200 * Math.sin(a)).toFixed(1));
    progres.style.strokeDashoffset = (1 - p).toFixed(4);
    const i = Math.min(5, Math.floor(p * 6 + 0.02));
    if (i === courante) return;
    courante = i;
    n.textContent = String(i + 1);
    stations.forEach((st, k) => st.classList.toggle('est-passee', k <= i));
    etapes.forEach((e, k) => e.classList.toggle('est-active', scene && k === i));
  };
  poser(0);
  const st = ST.create({
    trigger: s, start: () => (scene ? 'top top' : 'top 65%'), end: () => (scene ? 'bottom bottom' : 'bottom 70%'), scrub: 0.4,
    invalidateOnRefresh: true, onUpdate: (x) => poser(x.progress),
  });
  /* Un changement de format (rotation, fenêtre redimensionnée) change le mode sans recharger la page. */
  m.addEventListener('change', () => {
    scene = m.matches;
    s.classList.toggle('tour--scene', scene);
    if (!scene) etapes.forEach((e) => e.classList.remove('est-active'));
    courante = -1; ST.refresh(); poser(st.progress);
  });
}

/* ——— Tableau de bord : les pièces arrivent de partout et se rangent ——— */
function initTableau() {
  const app = $('.app');
  if (!app || !gsap || !ST) return;
  const pieces = $$('[data-piece]', app);
  const depart = pieces.map((_, i) => ({ x: [-90, 70, -60, 80, -110, 100, -70][i % 7], y: [60, -50, 80, 40, 90, -40, 70][i % 7], r: [-2, 1.5, -1.5, 2, -1, 1.2, -2][i % 7] }));
  pieces.forEach((p, i) => gsap.set(p, { x: depart[i].x, y: depart[i].y, rotation: depart[i].r, opacity: 0 }));
  gsap.set(app, { y: 40 });
  /* Le tracé de la courbe et les chiffres jouent dans la même timeline (aucun déclencheur à l'intérieur d'une pièce qui bouge). */
  const ligne = $('.app-ligne', app), chiffres = $$('[data-chiffre]', app);
  if (ligne) gsap.set(ligne, { strokeDashoffset: 1 });
  const compte = { k: 0 };
  const tl = gsap.timeline({ paused: true })
    .to(app, { y: 0, duration: 0.9, ease: 'power3.out' }, 0)
    .to(pieces, { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.07 }, 0.1)
    .to(ligne, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 0.5)
    .fromTo(compte, { k: 0 }, { k: 1, duration: 1, ease: 'power2.out', onUpdate: () => chiffres.forEach((c) => { c.textContent = String(Math.round(+c.dataset.chiffre * compte.k)); }) }, 0.4);
  /* Déclencheur sur le cadre (jamais déplacé), pas sur la fenêtre animée : sa position ne bouge pas avec l'animation. */
  ST.create({ trigger: app.parentElement, start: 'top 55%', onEnter: () => tl.play(), onEnterBack: () => tl.play() });
  initTableau.fin = () => { tl.progress(1); };
}

/* ——— L'appli de préparation : les écrans du téléphone suivent le défilement ——— */
function initTelephone() {
  const s = $('.appli');
  if (!s || !ST) return;
  const vues = $$('.tel-vue', s), pas = $$('.appli-pas li', s);
  let courante = -1;
  const montrer = (i) => {
    if (i === courante) return;
    courante = i;
    vues.forEach((v, k) => v.classList.toggle('est-active', k === i));
    pas.forEach((p, k) => p.classList.toggle('est-active', k === i));
  };
  montrer(0);
  ST.create({ trigger: s, start: 'top 55%', end: 'bottom 75%', onUpdate: (st) => montrer(Math.min(2, Math.floor(st.progress * 3))) });
}

/* ——— Composez votre système (accueil et page démonstration) ——— */
export function initComposer(racine = document) {
  const boutons = $$('[data-composer-choix] .choix', racine);
  if (!boutons.length) return null;
  const segments = $$('.ca-segment', racine), etiquettes = $$('.ca-etiquette', racine);
  const n = $('[data-composer-n]', racine), texte = $('[data-composer-texte]', racine), lien = $('[data-composer-lien]', racine);
  const gabarit = texte ? texte.dataset.gabarit || texte.textContent.replace(/\d+/, '{n}') : '';
  if (texte) texte.dataset.gabarit = gabarit;
  const ecouteurs = [];
  const choisis = () => boutons.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.dataset.systeme);
  const maj = () => {
    const c = choisis();
    segments.forEach((s) => s.classList.toggle('est-choisi', c.includes(s.dataset.segment)));
    etiquettes.forEach((e) => e.classList.toggle('est-choisi', c.includes(e.dataset.etiquette)));
    if (n) n.textContent = String(c.length);
    if (texte) texte.textContent = c.length ? gabarit.replace('{n}', c.length).replace(/^1 systèmes/, '1 système') : (texte.dataset.aucun || 'Aucun système choisi');
    if (lien) {
      const u = new URL(lien.getAttribute('href'), location.href);
      if (c.length) u.searchParams.set('systemes', c.join(',')); else u.searchParams.delete('systemes');
      lien.setAttribute('href', u.pathname + u.search);
    }
    ecouteurs.forEach((f) => f(c));
  };
  boutons.forEach((b) => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); maj(); }));
  maj();
  /* À l'entrée dans l'écran, les segments se tracent un à un. */
  if (gsap && ST && segments.length) {
    segments.forEach((s) => s.setAttribute('pathLength', '1'));
    gsap.fromTo(segments, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out', stagger: 0.09,
      scrollTrigger: { trigger: segments[0].closest('svg'), start: 'top 80%', toggleActions: 'play none none none' } });
  }
  return { choisir(liste) { boutons.forEach((b) => b.setAttribute('aria-pressed', liste.includes(b.dataset.systeme) ? 'true' : 'false')); maj(); }, choisis, ecouter: (f) => ecouteurs.push(f) };
}

/* ——— Intro : l'anneau du logo se trace, les degrés comptent jusqu'à 360, puis il glisse jusqu'à la page ——— */
function introAnneau(tl) {
  const arcs = $$('.ouverture-svg .arc'), pointes = $$('.ouverture-svg .pointe');
  arcs.forEach((a) => { const l = a.getTotalLength(); gsap.set(a, { strokeDasharray: l, strokeDashoffset: l }); });
  gsap.set(pointes, { opacity: 0 });
  const compte = { v: 0 }, degres = $('[data-degres]');
  tl.to(arcs, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.inOut', stagger: 0.08 }, 0)
    .to(pointes, { opacity: 1, duration: 0.2 }, 0.5)
    .fromTo('.ouverture-svg', { rotation: -200, transformOrigin: '50% 50%' }, { rotation: 0, duration: 1.0, ease: 'power3.out' }, 0)
    .to(compte, { v: 360, duration: 0.8, ease: 'power2.out', onUpdate: () => { if (degres) degres.textContent = String(Math.round(compte.v)); } }, 0.1)
    .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.25 }, 0.75)
    .to('.ouverture-degres', { opacity: 0, duration: 0.25 }, 0.9);
}

const HERO_TEXTES = '.hero-apparait';
function heroEntree(tl, t0) {
  tl.set('.hero-titre', { opacity: 1 }, t0)
    .fromTo('.hero-ligne', { yPercent: 108 }, { yPercent: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }, t0)
    .fromTo(HERO_TEXTES, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, t0 + 0.1)
    .fromTo(orbite, { k: 0 }, { k: 1, duration: 0.9, ease: 'power3.out', onUpdate: () => orbite.placer && orbite.placer() }, t0)
    .fromTo('.orbite-module', { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.05 }, t0);
}

/* ——— Pages intérieures ——— */
/* Les six systèmes : l'index se remplit, le bandeau s'ouvre puis glisse au défilement. */
function initSystemes() {
  if (!$('.sys-tete') || !gsap || !ST) return;
  gsap.fromTo('.sys-bandeau img', { yPercent: -4, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: 'none', scrollTrigger: { trigger: '.sys-bandeau-cadre', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.sys-bandeau', { clipPath: 'inset(0% 4% 0% 4% round 28px 28px 0 0)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px 28px 0 0)', ease: 'none', scrollTrigger: { trigger: '.sys-bandeau-cadre', start: 'top 90%', end: 'bottom 60%', scrub: true } });
  /* Anneau final : les six icônes tournent lentement autour du 360°. */
  const a = $('.sys-suite-anneau');
  if (a) gsap.fromTo(a, { rotation: -60 }, { rotation: 30, ease: 'none', scrollTrigger: { trigger: a, start: 'top bottom', end: 'bottom top', scrub: true } });
  if (a) gsap.fromTo('.sys-suite-icone, .sys-suite-centre', { rotation: 60 }, { rotation: -30, ease: 'none', scrollTrigger: { trigger: a, start: 'top bottom', end: 'bottom top', scrub: true } });
}
function ouvertureSystemes(tl, t0) {
  if (!$('.sys-index')) return;
  tl.fromTo('.sys-index-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.5, stagger: 0.06, ease: 'power2.inOut' }, t0 + 0.1);
}

/* Le tour d'une commande : la ligne des six étapes se remplit, le colis avance avec le défilement. */
function initParcours() {
  const ligne = $('.par-ligne');
  if (!ligne || !ST) return;
  const points = $$('li', ligne), colis = $('.par-ligne-colis');
  let L = 0;
  const mesurer = () => { const a = points[0].getBoundingClientRect(), b = points[points.length - 1].getBoundingClientRect(); L = b.left - a.left; };
  mesurer(); new ResizeObserver(mesurer).observe(ligne);
  const poser = (p) => {
    ligne.style.setProperty('--av', p.toFixed(4));
    if (colis && gsap) gsap.set(colis, { x: p * L });
    points.forEach((li, k) => li.classList.toggle('est-atteint', p >= k / (points.length - 1) - 0.01));
  };
  ligne.__poser = poser;
  poser(0);
  ST.create({ trigger: '.par-tete', start: 'top top', end: 'bottom top', scrub: 0.5, onUpdate: (st) => poser(st.progress) });
  /* Mini-anneau de lecture : progression dans les six chapitres. */
  const prog = $('.par-mini-progres'), n = $('[data-par-n]'), chapitres = $$('.chapitre');
  if (prog && chapitres.length) {
    ST.create({ trigger: '.par-chapitres', start: 'top 60%', end: 'bottom 60%', scrub: true, onUpdate: (st) => {
      prog.style.strokeDashoffset = (1 - st.progress).toFixed(4);
      n.textContent = String(Math.min(6, 1 + Math.floor(st.progress * 6)));
    } });
  }
}
function ouvertureParcours(tl, t0) {
  const ligne = $('.par-ligne');
  if (!ligne || !ligne.__poser) return;
  const o = { p: 0 };
  tl.fromTo('.par-ligne-colis', { scale: 0 }, { scale: 1, duration: 0.45, ease: 'back.out(2)' }, t0 + 0.3);
}

/* Demander une démonstration : trois étapes, anneau et récapitulatif en direct. */
function initDemande() {
  const f = $('[data-etapes]');
  if (!f) return;
  const comp = initComposer(document);
  const cache = $('[data-systemes]', f), erreurSys = $('[data-erreur-systemes]', f);
  const recapSys = $('[data-recap-systemes]'), recapAct = $('[data-recap-activite]'), recapEq = $('[data-recap-equipe]');
  const noms = Object.fromEntries($$('.choix', f).map((b) => [b.dataset.systeme, b.textContent.trim()]));
  if (comp) {
    const p = new URLSearchParams(location.search).get('systemes');
    if (p) { const liste = p.split(',').filter((x) => noms[x]); if (liste.length) comp.choisir(liste); }
    const maj = (c) => { cache.value = c.join(','); if (recapSys) recapSys.textContent = c.length ? c.map((k) => noms[k]).join(', ') : (recapSys.dataset.vide || '—'); if (c.length) erreurSys.textContent = ''; };
    comp.ecouter(maj); maj(comp.choisis());
  }
  const lier = (sel, dd) => { const el = $(sel, f); if (!el || !dd) return; const m = () => { dd.textContent = el.value || dd.dataset.vide; }; el.addEventListener('change', m); m(); };
  lier('#activite', recapAct); lier('#equipe', recapEq);
  const etapes = $$('[data-etape-form]', f), cadre = $('[data-cadre]', f), deroule = $('[data-deroule]', f), pts = $$('.demande-points li', f);
  let courante = 0;
  const verifier = (fs) => {
    if (fs.dataset.etapeForm === '1' && comp && !comp.choisis().length) { erreurSys.textContent = erreurSys.dataset.texte || 'Choisissez au moins un système.'; return false; }
    let ok = true, premier = null;
    $$('input, select, textarea', fs).forEach((c) => {
      const v = (c.value || '').trim();
      let m = '';
      if (c.required && !v) m = 'Ce champ est à remplir.';
      else if (v && c.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = 'Adresse e-mail à vérifier (exemple : nom@domaine.fr).';
      if (m) { ok = false; premier = premier || c; c.setAttribute('aria-invalid', 'true'); } else c.removeAttribute('aria-invalid');
      const id = 'erreur-' + (c.id || c.name); let p = document.getElementById(id);
      if (m && !p) { p = document.createElement('p'); p.id = id; p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); c.parentElement.appendChild(p); c.setAttribute('aria-describedby', id); }
      if (p) p.textContent = m;
    });
    if (premier) premier.focus();
    return ok;
  };
  const aller = (i) => {
    const h0 = cadre.offsetHeight;
    etapes.forEach((e, k) => { e.hidden = k !== i; });
    courante = i;
    pts.forEach((p, k) => { p.classList.toggle('est-active', k === i); p.classList.toggle('est-faite', k < i); });
    if (deroule) deroule.textContent = deroule.dataset.gabarit.replace('{n}', i + 1);
    const h1 = cadre.offsetHeight;
    if (gsap) gsap.fromTo(cadre, { height: h0 }, { height: h1, duration: 0.45, ease: 'power2.out', clearProps: 'height', onComplete: () => ST && ST.refresh() });
    const leg = $('legend', etapes[i]); if (leg) { leg.tabIndex = -1; leg.focus({ preventScroll: true }); }
  };
  f.addEventListener('click', (e) => {
    if (e.target.closest('[data-suivant]')) { if (verifier(etapes[courante])) aller(Math.min(etapes.length - 1, courante + 1)); }
    else if (e.target.closest('[data-precedent]')) aller(Math.max(0, courante - 1));
  });
}

const pages = {
  preparer() { initSystemes(); initParcours(); initDemande(); },
  jouer(tl, t0) { ouverturesCommunes(tl, t0 - 0.1); ouvertureSystemes(tl, t0 - 0.1); ouvertureParcours(tl, t0 - 0.1); },
  arrivee(tl, t0) { ouverturesCommunes(tl, t0); ouvertureSystemes(tl, t0); ouvertureParcours(tl, t0); },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.ouv-titre, .ouv-apparait', { opacity: 1, y: 0 });
    gsap.set('.ouv-ligne', { yPercent: 0 });
    gsap.set('.sys-index-trait', { scaleX: 1 });
    gsap.set('.par-ligne-colis', { scale: 1 });
  },
};
function ouverturesCommunes(tl, t0) {
  if (!$('.ouv-titre')) return;
  tl.set('.ouv-titre', { opacity: 1 }, t0)
    .fromTo('.ouv-ligne', { yPercent: 108 }, { yPercent: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' }, t0)
    .fromTo('.ouv-apparait', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' }, t0 + 0.1);
}

demarrer({
  preparer() {
    ecrans();
    initOrbite();
    initManifeste();
    initTour();
    initTableau();
    initTelephone();
    if (!$('[data-etapes]')) initComposer();
    pages.preparer();
  },
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    introAnneau(tl);
    const cible = $('[data-iris-centre]');
    const objet = $('[data-ouverture-objet]');
    let echelle = 1;
    if (cible && objet) {
      const rc = cible.getBoundingClientRect(), ro = objet.getBoundingClientRect();
      const facteur = cible.classList.contains('orbite-anneau') ? 1.18 : 1;
      echelle = Math.max(0.3, (rc.width * facteur) / Math.max(1, ro.width));
    }
    versObjet(tl, { a: 0.9, duree: 0.45, ouverture: 0.7, echelleMin: echelle, echelleMax: echelle });
    if ($(".hero-titre")) heroEntree(tl, 1.3);
    pages.jouer(tl, 1.35);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.hero-titre, ' + HERO_TEXTES, { opacity: 1, y: 0 });
    gsap.set('.hero-ligne', { yPercent: 0 });
    gsap.set('.orbite-module', { opacity: 1 });
    orbite.k = 1; if (orbite.placer) orbite.placer();
    if (initTableau.fin) initTableau.fin();
    $$('[data-chiffre]').forEach((c) => { c.textContent = c.dataset.chiffre; });
    pages.etatFinal();
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline({ delay: 0.12 });
    if ($('.hero-titre')) heroEntree(tl, 0);
    pages.arrivee(tl, 0);
  },
});
