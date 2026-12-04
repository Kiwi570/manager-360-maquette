/* Effets propres à Manager 360 (direction « Orbite 360 »). Le socle gère l'ouverture, le voile en iris,
   l'en-tête, le menu, les boucles, les mesures et la bibliothèque d'effets posés par attributs.
   Effets du plan (data-effet), v2 : orbite (jouable), anneau-defile, manifeste, rassemblement, tour-commande (lancé),
   tableau-compose (statuts cliquables), anneau-composer ; pages intérieures : console des systèmes, ligne-commande, tour-de-trop. */
import { demarrer, boucle, versObjet } from './socle/index.js?v=3';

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

/* ——— Ouverture jouable : les six pastilles tournent autour de l'anneau. Une pastille se clique (sa fiche
   s'affiche au centre et elle remonte en haut) ; l'anneau se fait tourner à la souris ou au doigt, avec de l'élan. ——— */
const reduit = mq('(prefers-reduced-motion: reduce)');
const orbite = { k: 1, angle: 0, defile: 0 };
function initOrbite() {
  const zone = $('.orbite'), modules = $$('.orbite-module');
  if (!zone || !modules.length) return;
  const tourne = $('.orbite-tourne', zone);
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
    if (tourne) tourne.style.transform = `rotate(${(orbite.angle * 0.5 + orbite.defile).toFixed(2)}deg)`;
  };
  placer();
  orbite.placer = placer;

  const boutons = $$('[data-orbite-choix]', zone), fiches = $$('[data-orbite-fiche]', zone), defaut = $('[data-orbite-defaut]', zone);
  let choisi = null, vitesse = reduit ? 0 : 7, glisse = false, saisie = null, survol = false;
  /* Sous la souris, l'orbite ralentit jusqu'à l'arrêt : les pastilles se cliquent sans courir après. */
  zone.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') survol = true; });
  zone.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') survol = false; });
  const choisir = (cle) => {
    choisi = cle;
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.orbiteChoix === cle)));
    fiches.forEach((f) => { f.hidden = f.dataset.orbiteFiche !== cle; });
    if (defaut) defaut.hidden = !!cle;
    zone.classList.toggle('orbite--choix', !!cle);
    if (!cle) return;
    vitesse = 0;
    /* La pastille choisie remonte en haut de l'orbite, par le plus court chemin. */
    const i = boutons.findIndex((b) => b.dataset.orbiteChoix === cle);
    let cible = -i * 60;
    cible += Math.round((orbite.angle - cible) / 360) * 360;
    const f = fiches.find((x) => x.dataset.orbiteFiche === cle);
    if (gsap && !reduit) {
      gsap.to(orbite, { angle: cible, duration: 0.8, ease: 'power3.out', onUpdate: placer, overwrite: true });
      if (f) gsap.fromTo(f, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.8)' });
    } else { orbite.angle = cible; placer(); }
  };
  boutons.forEach((b) => b.addEventListener('click', () => {
    if (glisse) return;
    choisir(choisi === b.dataset.orbiteChoix ? null : b.dataset.orbiteChoix);
  }));
  zone.addEventListener('keydown', (e) => { if (e.key === 'Escape' && choisi) { const b = boutons.find((x) => x.dataset.orbiteChoix === choisi); choisir(null); if (b) b.focus(); } });

  /* Faire tourner : l'angle suit le pointeur autour du centre ; au lâcher, l'élan retombe vers la rotation lente. */
  zone.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.target.closest('a')) return;
    const r = zone.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    saisie = { id: e.pointerId, cx, cy, a: Math.atan2(e.clientY - cy, e.clientX - cx), x: e.clientX, y: e.clientY, t: performance.now(), bouge: false };
  });
  zone.addEventListener('pointermove', (e) => {
    if (!saisie || e.pointerId !== saisie.id) return;
    if (!saisie.bouge) {
      if (Math.hypot(e.clientX - saisie.x, e.clientY - saisie.y) < 6) return;
      saisie.bouge = true; glisse = true;
      try { zone.setPointerCapture(e.pointerId); } catch (err) { /* pointeur déjà relâché */ }
      zone.classList.add('orbite--saisie');
      if (gsap) gsap.killTweensOf(orbite, 'angle');
    }
    const a = Math.atan2(e.clientY - saisie.cy, e.clientX - saisie.cx);
    let d = (a - saisie.a) * 180 / Math.PI;
    if (d > 180) d -= 360; if (d < -180) d += 360;
    const t = performance.now(), dt = Math.max(8, t - saisie.t) / 1000;
    saisie.a = a; saisie.t = t;
    orbite.angle += d; vitesse = Math.max(-400, Math.min(400, d / dt));
    placer();
  });
  const lacher = (e) => {
    if (!saisie || e.pointerId !== saisie.id) return;
    const bouge = saisie.bouge;
    saisie = null;
    zone.classList.remove('orbite--saisie');
    if (bouge) setTimeout(() => { glisse = false; }, 0);
  };
  zone.addEventListener('pointerup', lacher);
  zone.addEventListener('pointercancel', lacher);

  /* Rotation lente (7 degrés par seconde), à l'arrêt quand une pastille est choisie ou si le mouvement est réduit. */
  boucle(zone, (dt) => {
    if (saisie && saisie.bouge) return;
    const but = choisi || reduit || survol ? 0 : 7;
    vitesse += (but - vitesse) * (1 - Math.pow(0.08, dt));
    if (Math.abs(vitesse) < 0.01) return;
    orbite.angle = (orbite.angle + vitesse * dt) % 360;
    placer();
  });
  if (gsap && ST) {
    ST.create({ trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6, onUpdate: (st) => { orbite.defile = st.progress * 140; placer(); } });
    gsap.fromTo('.hero-fond img', { yPercent: 0, scale: 1.12 }, { yPercent: 8, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }
}

/* ——— Principe : la phrase s'allume mot à mot ——— */
function initManifeste() {
  const h = $('.manifeste-texte');
  if (!h || !ST) return;
  const mots = h.textContent.trim().split(' ');
  h.innerHTML = mots.map((m) => `<span class="mot">${m.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join(' ');
  const spans = $$('.mot', h);
  let dernier = -1;
  ST.create({
    trigger: h, start: 'top 82%', end: 'bottom 45%', scrub: true,
    onUpdate(st) {
      const n = Math.round(st.progress * spans.length);
      if (n === dernier) return;
      dernier = n;
      spans.forEach((s, i) => s.classList.toggle('allume', i < n));
    },
  });
}

/* ——— Six outils, un seul système : six fenêtres éparpillées se rangent autour de l'anneau au défilement ——— */
function initRassemblement() {
  const scene = $('.rassemble-scene');
  if (!scene || !gsap || !ST || reduit) return;
  const fenetres = $$('.fenetre', scene), anneau = $('.rassemble-anneau', scene), rayons = $$('.rassemble-rayon', scene);
  /* Téléphone : les fenêtres se posent une à une autour de l'anneau (pas d'éparpillement qui sortirait de l'écran). */
  if (scene.clientWidth < 480) {
    gsap.timeline({ scrollTrigger: { trigger: scene, start: 'top 80%', toggleActions: 'play none none none' } })
      .fromTo(anneau, { scale: 0.6, opacity: 0.3 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'power2.out' }, 0)
      .fromTo(fenetres, { scale: 0.7, opacity: 0, rotation: (i) => [-8, 6, -5, 7, -6, 5][i % 6] }, { scale: 1, opacity: 1, rotation: 0, duration: 0.5, stagger: 0.08, ease: 'back.out(1.6)' }, 0.15)
      .fromTo(rayons, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4, stagger: 0.05 }, 0.5);
    return;
  }
  /* Départ : les fenêtres en désordre, vers l'intérieur de la scène (rien ne sort du cadre), de travers. */
  const ecarts = [[0.08, 0.1, -9], [-0.14, 0.06, 7], [-0.1, -0.12, -6], [0.1, -0.12, 8], [0.14, -0.04, -7], [0.12, 0.1, 6]];
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: scene, start: 'top 88%', end: 'center 52%', scrub: 0.6, invalidateOnRefresh: true } });
  fenetres.forEach((f, i) => {
    const [dx, dy, r] = ecarts[i % ecarts.length];
    tl.fromTo(f, { x: () => dx * scene.clientWidth, y: () => dy * scene.clientWidth, rotation: r, scale: 1.05 },
      { x: 0, y: 0, rotation: 0, scale: 1, duration: 1, ease: 'power2.inOut' }, i * 0.05);
  });
  if (anneau) tl.fromTo(anneau, { scale: 0.55, opacity: 0.25 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.55);
  if (rayons.length) tl.fromTo(rayons, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4, stagger: 0.04 }, 0.85);
}

/* ——— Cartes des systèmes : au survol, l'écran du système monte et rejoue sa petite animation ——— */
function initCartes() {
  $$('.carte-lien').forEach((a) => {
    const e = $('[data-ecran]', a);
    if (!e) return;
    const rejouer = () => { e.classList.remove('joue'); void e.offsetWidth; e.classList.add('joue'); };
    a.addEventListener('mouseenter', rejouer);
    a.addEventListener('focus', rejouer);
  });
}

/* ——— Le tour d'une commande : un bouton la lance (8 s), chaque station se touche ——— */
function initTour() {
  const s = $('.tour');
  if (!s || !gsap) return;
  s.classList.add('tour--js');
  const progres = $('.tour-progres', s), commande = $('.tour-commande', s), n = $('[data-tour-n]', s);
  const stations = $$('.station', s), etapes = $$('.tour-etape', s), bouton = $('[data-tour-lancer]', s);
  const libelle = bouton && $('[data-libelle-bouton]', bouton);
  const o = { p: 0 };
  let courante = -1, tl = null;
  const montrer = (i) => {
    if (i === courante) return;
    courante = i;
    n.textContent = String(i + 1);
    stations.forEach((st, k) => { st.classList.toggle('est-passee', k <= i); st.setAttribute('aria-pressed', String(k === i)); });
    etapes.forEach((e, k) => {
      e.classList.toggle('est-active', k === i);
      const ec = $('[data-ecran]', e);
      if (k === i && ec) { ec.classList.remove('joue'); void ec.offsetWidth; ec.classList.add('joue'); }
    });
  };
  const poser = () => {
    const p = o.p, a = p * 2 * Math.PI - Math.PI / 2;
    commande.setAttribute('cx', (250 + 200 * Math.cos(a)).toFixed(1));
    commande.setAttribute('cy', (250 + 200 * Math.sin(a)).toFixed(1));
    progres.style.strokeDashoffset = (1 - p).toFixed(4);
    montrer(Math.min(5, Math.floor(p * 6 + 0.001)));
  };
  poser();
  const etiqueter = (rejouer) => { if (libelle) libelle.textContent = rejouer ? bouton.dataset.libelleRejouer : bouton.dataset.libelleLancer; };
  const arreter = () => { if (tl) { tl.kill(); tl = null; } gsap.killTweensOf(o); s.classList.remove('tour--joue'); };
  const lancer = () => {
    arreter();
    s.classList.add('tour--joue');
    etiqueter(true);
    tl = gsap.timeline({ onUpdate: poser, onComplete: () => { s.classList.remove('tour--joue'); } });
    if (o.p > 0) tl.to(o, { p: 0, duration: 0.35, ease: 'power2.inOut' });
    tl.to({}, { duration: 0.75 });
    for (let i = 1; i <= 5; i++) tl.to(o, { p: i / 6, duration: 0.55, ease: 'power2.inOut' }).to({}, { duration: 0.75 });
    tl.to(o, { p: 1, duration: 0.6, ease: 'power2.inOut' });
  };
  if (bouton) bouton.addEventListener('click', lancer);
  stations.forEach((st, i) => st.addEventListener('click', () => {
    arreter();
    etiqueter(true);
    gsap.to(o, { p: i / 6, duration: 0.6, ease: 'power2.inOut', onUpdate: poser });
  }));
  /* Première venue : la commande part toute seule, une fois. */
  if (ST && !reduit) ST.create({ trigger: s, start: 'top 40%', once: true, onEnter: () => { if (!tl && o.p === 0) lancer(); } });
  initTour.fin = () => { arreter(); o.p = 0; poser(); };
}

/* ——— Tableau de bord : les pièces arrivent et se rangent ; un clic sur un statut fait avancer la commande ——— */
function initTableau() {
  const app = $('.app');
  if (!app) return;
  const STATUTS = (app.dataset.statuts || '').split('|');
  const kpis = $$('[data-chiffre]', app), aPreparer = kpis[1], prets = kpis[2];
  const base = { a: aPreparer ? +aPreparer.dataset.chiffre : 0, p: prets ? +prets.dataset.chiffre : 0 };
  const boutons = $$('[data-statut]', app);
  const depart = boutons.map((b) => +b.dataset.statut);
  const signaler = (el) => { if (!el) return; el.classList.remove('vient-de-changer'); void el.offsetWidth; el.classList.add('vient-de-changer'); };
  boutons.forEach((b) => b.addEventListener('click', () => {
    const k = (+b.dataset.statut + 1) % STATUTS.length;
    b.dataset.statut = String(k);
    $('[data-statut-texte]', b).textContent = STATUTS[k];
    signaler($('[data-statut-texte]', b));
    /* Les chiffres suivent : une commande emballée quitte « À préparer » et rejoint « Colis prêts ». */
    const etat = boutons.map((x) => +x.dataset.statut);
    const da = etat.filter((v) => v < 2).length - depart.filter((v) => v < 2).length;
    const dp = etat.filter((v) => v >= 2).length - depart.filter((v) => v >= 2).length;
    if (aPreparer && +aPreparer.textContent !== base.a + da) { aPreparer.textContent = String(base.a + da); signaler(aPreparer.parentElement); }
    if (prets && +prets.textContent !== base.p + dp) { prets.textContent = String(base.p + dp); signaler(prets.parentElement); }
  }));
  if (!gsap || !ST) return;
  const pieces = $$('[data-piece]', app);
  const ecart = pieces.map((_, i) => ({ x: [-90, 70, -60, 80, -110, 100, -70][i % 7], y: [60, -50, 80, 40, 90, -40, 70][i % 7], r: [-2, 1.5, -1.5, 2, -1, 1.2, -2][i % 7] }));
  pieces.forEach((p, i) => gsap.set(p, { x: ecart[i].x, y: ecart[i].y, rotation: ecart[i].r, opacity: 0 }));
  gsap.set(app, { y: 40 });
  /* Le tracé de la courbe et les chiffres jouent dans la même timeline (aucun déclencheur à l'intérieur d'une pièce qui bouge). */
  const ligne = $('.app-ligne', app);
  if (ligne) gsap.set(ligne, { strokeDashoffset: 1 });
  const compte = { k: 0 };
  const tl = gsap.timeline({ paused: true })
    .to(app, { y: 0, duration: 0.9, ease: 'power3.out' }, 0)
    .to(pieces, { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.07 }, 0.1)
    .to(ligne, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 0.5)
    .fromTo(compte, { k: 0 }, { k: 1, duration: 1, ease: 'power2.out', onUpdate: () => kpis.forEach((c) => { c.textContent = String(Math.round(+c.dataset.chiffre * compte.k)); }) }, 0.4);
  /* Déclencheur sur le cadre (jamais déplacé), pas sur la fenêtre animée : sa position ne bouge pas avec l'animation. */
  ST.create({ trigger: app.parentElement, start: 'top 55%', onEnter: () => tl.play(), onEnterBack: () => tl.play() });
  initTableau.fin = () => { tl.progress(1); };
}

/* ——— Composez votre système (accueil et page démonstration) : chaque icône posée sur l'anneau allume
   ou éteint son segment ; le segment se clique aussi. Le lien de démonstration emporte le choix. ——— */
export function initComposer(racine = document) {
  const cadre = $('[data-composer]', racine);
  if (!cadre) return null;
  const boutons = $$('[data-systeme]', cadre);
  if (!boutons.length) return null;
  const segments = $$('.ca-segment', cadre);
  const n = $('[data-composer-n]', cadre), texte = $('[data-composer-texte]', cadre), liste = $('[data-composer-liste]', cadre);
  const lien = $('[data-composer-lien]', racine);
  const gabarit = texte ? texte.dataset.gabarit || texte.textContent.replace(/\d+/, '{n}') : '';
  const noms = Object.fromEntries(boutons.map((b) => [b.dataset.systeme, b.getAttribute('aria-label')]));
  const courts = liste ? liste.textContent.split(' · ') : [];
  const ecouteurs = [];
  const choisis = () => boutons.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.dataset.systeme);
  const maj = () => {
    const c = choisis();
    segments.forEach((s) => s.classList.toggle('est-choisi', c.includes(s.dataset.segment)));
    if (n) n.textContent = String(c.length);
    if (texte) texte.textContent = c.length === 1 && texte.dataset.un ? texte.dataset.un : c.length ? gabarit.replace('{n}', c.length) : texte.dataset.aucun;
    if (liste) liste.textContent = c.length ? boutons.map((b, i) => (c.includes(b.dataset.systeme) ? courts[i] : null)).filter(Boolean).join(' · ') : '—';
    if (lien) {
      const u = new URL(lien.getAttribute('href'), location.href);
      lien.setAttribute('href', u.pathname + (c.length ? `?systemes=${c.join(',')}` : ''));
    }
    ecouteurs.forEach((f) => f(c));
  };
  const basculer = (b) => {
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    if (gsap && !reduit) gsap.fromTo(b, { scale: 0.82 }, { scale: 1, duration: 0.45, ease: 'back.out(2.4)', clearProps: 'scale' });
    maj();
  };
  boutons.forEach((b) => b.addEventListener('click', () => basculer(b)));
  segments.forEach((s) => s.addEventListener('click', () => { const b = boutons.find((x) => x.dataset.systeme === s.dataset.segment); if (b) basculer(b); }));
  maj();
  /* À l'entrée dans l'écran, les segments se tracent un à un, puis les icônes se posent. */
  if (gsap && ST && segments.length && !reduit) {
    segments.forEach((s) => s.setAttribute('pathLength', '1'));
    /* Dans un bloc qui apparaît en glissant ([data-anime], formulaire de la démonstration), le déclencheur est la section :
       sa position ne dépend pas du glissement (sinon 19 px d'écart une fois le bloc arrivé). */
    const declencheur = cadre.closest('[data-anime]') ? cadre.closest('section') || cadre : cadre;
    const entree = gsap.timeline({ scrollTrigger: { trigger: declencheur, start: 'top 80%', toggleActions: 'play none none none' } })
      .fromTo(segments, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.out', stagger: 0.08 }, 0)
      .fromTo(boutons, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)', stagger: 0.07, clearProps: 'scale,opacity' }, 0.25);
    /* Au clavier, l'anneau est complet dès qu'on y entre (jamais de focus sur une icône encore invisible). */
    cadre.addEventListener('focusin', () => { if (entree.progress() < 1) entree.progress(1); });
  }
  const nomsCourts = Object.fromEntries(boutons.map((b, i) => [b.dataset.systeme, courts[i] || noms[b.dataset.systeme]]));
  return { choisir(l) { boutons.forEach((b) => b.setAttribute('aria-pressed', l.includes(b.dataset.systeme) ? 'true' : 'false')); maj(); }, choisis, ecouter: (f) => ecouteurs.push(f), noms: nomsCourts };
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
/* Choix de la langue (en-tête) : le petit menu se referme au clic ailleurs et avec Échap. */
function initLangues() {
  $$('[data-langues]').forEach((d) => {
    document.addEventListener('click', (e) => { if (d.open && !d.contains(e.target)) d.open = false; });
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && d.open) { d.open = false; $('summary', d).focus(); } });
  });
}

/* Les six systèmes : une console à six onglets. Un onglet, la flèche du clavier ou « Système suivant » change le
   panneau ; l'adresse (#site, #erp…) ouvre l'onglet voulu et reste à jour pour être partagée. */
function initConsole() {
  const cons = $('[data-console]');
  if (!cons) return;
  const liste = $('[data-onglets]', cons), onglets = $$('[data-onglet]', cons), panneaux = $$('[data-panneau]', cons), barre = $('.console-barre', cons);
  cons.classList.add('console--js');
  liste.setAttribute('role', 'tablist');
  liste.querySelectorAll('li').forEach((li) => li.setAttribute('role', 'presentation'));
  onglets.forEach((o, i) => {
    o.setAttribute('role', 'tab'); o.id = `onglet-${o.dataset.onglet}`; o.setAttribute('aria-controls', panneaux[i].id);
    panneaux[i].setAttribute('role', 'tabpanel'); panneaux[i].setAttribute('aria-labelledby', o.id);
  });
  const hauteurBarre = () => cons.style.setProperty('--barre-console', `${barre.offsetHeight}px`);
  hauteurBarre(); new ResizeObserver(hauteurBarre).observe(barre);
  let courant = -1;
  const activer = (i, { focus = false, hash = false } = {}) => {
    if (i < 0) return;
    if (hash) history.replaceState(null, '', `#${onglets[i].dataset.onglet}`);
    if (i === courant) { if (focus) onglets[i].focus(); return; }
    const avant = courant;
    courant = i;
    onglets.forEach((o, k) => { o.setAttribute('aria-selected', String(k === i)); o.tabIndex = k === i ? 0 : -1; });
    panneaux.forEach((p, k) => { p.classList.toggle('est-actif', k === i); p.toggleAttribute('inert', k !== i); });
    const p = panneaux[i], o = onglets[i];
    /* L'onglet choisi reste visible dans la barre qui défile (téléphone), dans les deux sens d'écriture. */
    const ro = o.getBoundingClientRect(), rl = liste.getBoundingClientRect();
    liste.scrollBy({ left: ro.left + ro.width / 2 - (rl.left + rl.width / 2), behavior: avant < 0 ? 'auto' : 'smooth' });
    const ec = $('[data-ecran]', p);
    if (ec) { ec.classList.remove('joue'); void ec.offsetWidth; ec.classList.add('joue'); }
    if (gsap && avant >= 0 && !reduit) {
      gsap.fromTo($$('.sys-panneau-texte > *', p), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' });
      gsap.fromTo($('.sys-photo img', p), { scale: 1.08 }, { scale: 1, duration: 0.9, ease: 'power3.out', clearProps: 'transform' });
      if (ec) gsap.fromTo(ec, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' });
    }
    if (focus) o.focus();
  };
  const indice = (cle) => onglets.findIndex((o) => o.dataset.onglet === cle);
  onglets.forEach((o, i) => o.addEventListener('click', (e) => { e.preventDefault(); activer(i, { hash: true }); }));
  liste.addEventListener('keydown', (e) => {
    const n = onglets.length;
    const k = { ArrowRight: courant + 1, ArrowLeft: courant - 1, Home: 0, End: n - 1 }[e.key];
    if (k === undefined) return;
    e.preventDefault();
    activer((k + n) % n, { focus: true, hash: true });
  });
  $$('[data-suivant]', cons).forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    activer(indice(a.dataset.suivant), { hash: true });
    /* Le haut de la console sorti de l'écran (téléphone) : on y remonte, pour voir le nouvel onglet. */
    if (cons.getBoundingClientRect().top < 0) aller(cons);
    onglets[courant].focus({ preventScroll: true });
  }));
  const depuisHash = () => { const i = indice(decodeURIComponent(location.hash.slice(1))); if (i >= 0) activer(i); };
  activer(0);
  depuisHash();
  window.addEventListener('hashchange', depuisHash);
  window.addEventListener('popstate', depuisHash);
}
function initSystemes() {
  if (!$('.sys-tete') || !gsap || !ST) return;
  gsap.fromTo('.sys-fond img', { yPercent: 0, scale: 1.1 }, { yPercent: 8, scale: 1.1, ease: 'none', scrollTrigger: { trigger: '.sys-tete', start: 'top top', end: 'bottom top', scrub: true } });
  /* Anneau final : les six icônes tournent lentement autour du 360°. */
  const a = $('.sys-suite-anneau');
  if (a) gsap.fromTo(a, { rotation: -60 }, { rotation: 30, ease: 'none', scrollTrigger: { trigger: a, start: 'top bottom', end: 'bottom top', scrub: true } });
  if (a) gsap.fromTo('.sys-suite-icone, .sys-suite-centre', { rotation: 60 }, { rotation: -30, ease: 'none', scrollTrigger: { trigger: a, start: 'top bottom', end: 'bottom top', scrub: true } });
}
function ouvertureSystemes() { /* la console arrive avec l'iris : pas d'animation propre (aucun clignotement au changement de page) */ }

/* Le tour d'une commande : un bouton lance le colis sur la ligne des six étapes (il part aussi seul après l'ouverture). */
const parcours = {};
function initParcours() {
  const ligne = $('.par-ligne');
  if (!ligne) return;
  const points = $$('li', ligne), colis = $('.par-ligne-colis'), bouton = $('[data-par-lancer]');
  const libelle = bouton && $('[data-libelle-bouton]', bouton);
  let L = 0;
  const mesurer = () => { const a = points[0].getBoundingClientRect(), b = points[points.length - 1].getBoundingClientRect(); L = b.left - a.left; };
  mesurer(); new ResizeObserver(mesurer).observe(ligne);
  const o = { p: 0 };
  const poser = () => {
    const p = o.p;
    ligne.style.setProperty('--av', p.toFixed(4));
    if (colis && gsap) gsap.set(colis, { x: p * L });
    points.forEach((li, k) => {
      const atteint = p >= k / (points.length - 1) - 0.01;
      if (atteint && !li.classList.contains('est-atteint') && gsap && !reduit) gsap.fromTo($('.par-ligne-point', li), { scale: 1.25 }, { scale: 1, duration: 0.45, ease: 'back.out(2)', clearProps: 'transform' });
      li.classList.toggle('est-atteint', atteint);
    });
  };
  poser();
  let tl = null;
  const lancer = () => {
    if (!gsap) { o.p = 1; poser(); return; }
    if (tl) tl.kill();
    if (libelle) libelle.textContent = bouton.dataset.libelleRejouer;
    tl = gsap.timeline({ onUpdate: poser });
    if (o.p > 0) tl.to(o, { p: 0, duration: 0.3, ease: 'power2.inOut' });
    for (let i = 1; i < points.length; i++) tl.to(o, { p: i / (points.length - 1), duration: 0.5, ease: 'power2.inOut' }).to({}, { duration: 0.35 });
  };
  if (bouton) bouton.addEventListener('click', lancer);
  parcours.lancer = () => { if (!reduit && o.p === 0 && !tl) lancer(); };
  /* Mini-anneau de lecture : progression dans les six chapitres. */
  const prog = $('.par-mini-progres'), n = $('[data-par-n]'), chapitres = $$('.chapitre');
  if (prog && chapitres.length && ST) {
    ST.create({ trigger: '.par-chapitres', start: 'top 60%', end: 'bottom 60%', scrub: true, onUpdate: (st) => {
      prog.style.strokeDashoffset = (1 - st.progress).toFixed(4);
      n.textContent = String(Math.min(6, 1 + Math.floor(st.progress * 6)));
    } });
  }
}
function ouvertureParcours(tl, t0) {
  if (!$('.par-ligne')) return;
  tl.fromTo('.par-ligne-colis', { scale: 0 }, { scale: 1, duration: 0.45, ease: 'back.out(2)' }, t0 + 0.3);
  tl.call(() => parcours.lancer && parcours.lancer(), null, t0 + 0.9);
}

/* Demander une démonstration : trois étapes, l'anneau à composer dans l'étape 1, le récapitulatif en direct ;
   à l'envoi (simulé), le colis se ferme et reçoit le tampon « Demande prête ». */
function initDemande() {
  const f = $('[data-etapes]');
  if (!f) return;
  const comp = initComposer(f);
  const cache = $('[data-systemes]', f), erreurSys = $('[data-erreur-systemes]', f);
  const recapSys = $('[data-recap-systemes]'), recapAct = $('[data-recap-activite]'), recapEq = $('[data-recap-equipe]');
  const noms = comp ? comp.noms : {};
  const texteChoix = (c) => (c.length ? c.map((k) => noms[k]).join(', ') : '—');
  if (comp) {
    const p = new URLSearchParams(location.search).get('systemes');
    if (p) { const liste = p.split(',').filter((x) => noms[x]); if (liste.length) comp.choisir(liste); }
    const maj = (c) => { cache.value = c.join(','); if (recapSys) recapSys.textContent = texteChoix(c); if (c.length) erreurSys.textContent = ''; };
    comp.ecouter(maj); maj(comp.choisis());
  }
  const lier = (sel, dd) => { const el = $(sel, f); if (!el || !dd) return; const m = () => { dd.textContent = el.value || dd.dataset.vide; }; el.addEventListener('change', m); m(); };
  lier('#activite', recapAct); lier('#equipe', recapEq);
  const etapes = $$('[data-etape-form]', f), cadre = $('[data-cadre]', f), deroule = $('[data-deroule]', f), pts = $$('.demande-points li', f);
  let courante = 0;
  const verifier = (fs) => {
    if (fs.dataset.etapeForm === '1' && comp && !comp.choisis().length) { erreurSys.textContent = erreurSys.dataset.texte; return false; }
    let ok = true, premier = null;
    $$('input, select, textarea', fs).forEach((c) => {
      const v = (c.value || '').trim();
      let m = '';
      if (c.required && !v) m = f.dataset.msgRequis;
      else if (v && c.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = f.dataset.msgEmail;
      if (m) { ok = false; premier = premier || c; c.setAttribute('aria-invalid', 'true'); } else c.removeAttribute('aria-invalid');
      const id = 'erreur-' + (c.id || c.name); let p = document.getElementById(id);
      if (m && !p) { p = document.createElement('p'); p.id = id; p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); c.parentElement.appendChild(p); c.setAttribute('aria-describedby', id); }
      if (p) p.textContent = m;
    });
    if (premier) premier.focus();
    return ok;
  };
  const allerEtape = (i) => {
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
    if (e.target.closest('[data-suivant]')) { if (verifier(etapes[courante])) allerEtape(Math.min(etapes.length - 1, courante + 1)); }
    else if (e.target.closest('[data-precedent]')) allerEtape(Math.max(0, courante - 1));
  });
  /* Retour physique de l'envoi : le socle a vérifié les champs et affiché le message ; ici le cadre laisse la place
     au colis, qui se ferme, reçoit son ruban puis le tampon. */
  const retour = $('[data-retour]', f), msg = $('[data-message-envoi]', f);
  f.addEventListener('submit', () => {
    if (!retour || !msg || msg.hidden) return;
    const sys = $('[data-retour-systemes]', retour);
    if (sys && comp) sys.textContent = texteChoix(comp.choisis());
    cadre.hidden = true; retour.hidden = false;
    pts.forEach((p) => { p.classList.remove('est-active'); p.classList.add('est-faite'); });
    if (deroule) deroule.textContent = '';
    msg.focus({ preventScroll: true });
    if (!gsap || reduit) { retour.classList.add('est-ferme'); return; }
    const colis = $('.colis', retour);
    gsap.timeline()
      .fromTo(colis, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.6)' }, 0.1)
      .fromTo('.colis-rabat--g', { rotation: -62 }, { rotation: 0, duration: 0.45, ease: 'power2.in' }, 0.6)
      .fromTo('.colis-rabat--d', { rotation: 62 }, { rotation: 0, duration: 0.45, ease: 'power2.in' }, 0.72)
      .fromTo('.colis-ruban', { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: 'power2.out' }, 1.2)
      .fromTo('.colis-tampon', { scale: 2.4, opacity: 0, rotation: -18 }, { scale: 1, opacity: 1, rotation: -9, duration: 0.35, ease: 'power4.in' }, 1.6)
      .to(colis, { keyframes: [{ y: 4, duration: 0.06 }, { y: 0, duration: 0.18, ease: 'power2.out' }] }, 1.95)
      .fromTo([msg, $('.demande-retour-recap', retour)], { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.1, ease: 'power2.out' }, 2.0)
      .call(() => { retour.classList.add('est-ferme'); if (ST) ST.refresh(); });
  });
}

const pages = {
  preparer() { initLangues(); initConsole(); initSystemes(); initParcours(); initDemande(); },
  jouer(tl, t0) { ouverturesCommunes(tl, t0 - 0.1); ouvertureSystemes(tl, t0 - 0.1); ouvertureParcours(tl, t0 - 0.1); },
  arrivee(tl, t0) { ouverturesCommunes(tl, t0); ouvertureSystemes(tl, t0); ouvertureParcours(tl, t0); },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.ouv-titre, .ouv-apparait', { opacity: 1, y: 0 });
    gsap.set('.ouv-ligne', { yPercent: 0 });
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
    initRassemblement();
    initCartes();
    initTour();
    initTableau();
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
      /* Objet d'ouverture rectangulaire (console, photo) : l'anneau grandit un peu puis le panneau s'ouvre, sans devenir géant. */
      if (cible.dataset.irisCentre !== 'disque') echelle = Math.min(echelle, 1.5);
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
    if (initTour.fin) initTour.fin();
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
