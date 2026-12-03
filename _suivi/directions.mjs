// Planche des trois directions artistiques de Manager 360 (polices intégrées en base64).
import { readFileSync, writeFileSync } from 'node:fs';
const F = '/home/claude/polices-essai/node_modules/@fontsource/';
const b64 = p => readFileSync(F + p).toString('base64');
const face = (fam, w, sub, file) => `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${b64(file)}) format('woff2');unicode-range:${sub === 'hebrew' ? 'U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F' : 'U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC,U+2122'}}`;
const polices = [
  ['Rubik', 800, 'rubik/files/rubik-hebrew-800-normal.woff2'], ['Rubik', 800, 'rubik/files/rubik-latin-800-normal.woff2'],
  ['Rubik', 700, 'rubik/files/rubik-hebrew-700-normal.woff2'], ['Rubik', 700, 'rubik/files/rubik-latin-700-normal.woff2'],
  ['Heebo', 400, 'heebo/files/heebo-hebrew-400-normal.woff2'], ['Heebo', 400, 'heebo/files/heebo-latin-400-normal.woff2'],
  ['Frank Ruhl Libre', 900, 'frank-ruhl-libre/files/frank-ruhl-libre-hebrew-900-normal.woff2'], ['Frank Ruhl Libre', 900, 'frank-ruhl-libre/files/frank-ruhl-libre-latin-900-normal.woff2'],
  ['Assistant', 400, 'assistant/files/assistant-hebrew-400-normal.woff2'], ['Assistant', 400, 'assistant/files/assistant-latin-400-normal.woff2'],
  ['Secular One', 400, 'secular-one/files/secular-one-hebrew-400-normal.woff2'], ['Secular One', 400, 'secular-one/files/secular-one-latin-400-normal.woff2'],
].map(([f, w, p]) => face(f, w, p.includes('hebrew') ? 'hebrew' : 'latin', p)).join('\n');

const logo = c => `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M25 42a40 40 0 0 1 68-16" fill="none" stroke="#1687ed" stroke-width="10" stroke-linecap="round"/><path d="M95 78a40 40 0 0 1-68 16" fill="none" stroke="#21c7ed" stroke-width="10" stroke-linecap="round"/><path d="m87 18 9 9-13 2" fill="none" stroke="#1687ed" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="m33 102-9-9 13-2" fill="none" stroke="#21c7ed" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><text x="60" y="69" text-anchor="middle" font-family="Rubik,Arial" font-size="29" font-weight="800" fill="${c}">360</text></svg>`;

const directions = [
  {
    id: 'A', nom: 'Orbite 360', reco: true,
    ambiance: 'Nuit bleue profonde et sections claires qui alternent, lumière cyan, précision d’un logiciel. Reprend et magnifie les couleurs du logo.',
    palette: [['#06163A', 'Fond dominant (nuit)'], ['#F3F7FD', 'Second fond (clair)'], ['#FFFFFF', 'Cartes'], ['#1764DF', 'Accent boutons · blanc 5,35:1'], ['#21C7ED', 'Mot en couleur · 8,8:1 sur la nuit']],
    titre: 'Rubik 800', texte: 'Heebo 400',
    apercu: { fond: '#06163A', encre: '#FFFFFF', doux: '#A9BCDD', mot: '#21C7ED', bouton: '#1764DF', fontT: "'Rubik'", poidsT: 800, fontX: "'Heebo'", h: 'מערכת אחת<br><em>לכל הפעילות.</em>', p: 'אתר סחר, ERP, אפליקציות, ליקוט, מרכזיה ו-CRM, מחוברים זה לזה.', anneau: true },
    plan: ['Ouverture : l’anneau du logo se dessine, « 360° » compte jusqu’à 360, les six systèmes se posent en orbite', 'Les six systèmes en grandes cartes (photo + mini-interface qui s’anime)', 'Le tour d’une commande : scène épinglée, la commande fait le tour de l’anneau en 6 étapes', 'Le tableau de bord en grand, qui se compose au défilement (illustratif)', 'L’appli de ליקוט dans un téléphone épinglé (scan, emballage)', '« Composez votre système » : on coche ses modules, l’anneau se remplit', 'Appel final : demander une démonstration'],
    idee: 'L’anneau 360° du logo : intro, voile de transition en iris, tour de la commande. Il reste à ces trois places.',
    anim: 'Arcs qui se tracent, compteur 0→360°, cartes qui montent en cascade, interface qui se construit, chiffres qui défilent (marqués « הדגמה »), halo de lumière WebGL dans l’ouverture.',
    favorite: 'bvcomm (télécom B2B : clair et sombre alternés, un seul fil relie tout).',
  },
  {
    id: 'B', nom: 'Clarté produit',
    ambiance: 'Blanc lumineux, net, très « produit » : l’interface est la star, posée sur de grands aplats bleu glacier. Une seule bande sombre pour l’appel final.',
    palette: [['#FAFBFE', 'Fond dominant (blanc)'], ['#EAF1FC', 'Second fond (glacier)'], ['#0B1D45', 'Bande sombre (appel final)'], ['#1764DF', 'Accent boutons · blanc 5,35:1'], ['#0A7F9E', 'Mot en couleur · 4,5:1']],
    titre: 'Frank Ruhl Libre 900', texte: 'Assistant 400',
    apercu: { fond: '#FAFBFE', encre: '#0B1D45', doux: '#55657F', mot: '#0A7F9E', bouton: '#1764DF', fontT: "'Frank Ruhl Libre'", poidsT: 900, fontX: "'Assistant'", h: 'כל העסק.<br><em>מסך אחד.</em>', p: 'אתר סחר, ERP, אפליקציות, ליקוט, מרכזיה ו-CRM, במערכת אחת.', ecran: true },
    plan: ['Ouverture « outil d’abord » : l’écran du logiciel s’assemble module par module pendant que le titre s’écrit', 'Avant / après : six logiciels séparés qui se rangent dans un seul écran', 'Les six systèmes en onglets avec démonstration animée', 'Le téléphone de l’équipe de ליקוט', 'Ruban des métiers du logiciel (commande, stock, colis, appel, client)', 'Composez votre système', 'Appel final sombre : démonstration'],
    idee: 'L’écran unique : tout ce qui est séparé vient se ranger dans la même fenêtre.',
    anim: 'Recomposition de l’interface au défilement, onglets qui glissent, curseur de démonstration qui clique tout seul, lignes qui se tracent.',
    favorite: 'meteofr (clair, données en grand, cartes et courbes).',
  },
  {
    id: 'C', nom: 'Du clic au colis',
    ambiance: 'Concrète et humaine : les vrais gestes du métier (boutique, entrepôt, emballage, téléphone) en grandes photos, avec l’interface posée dessus.',
    palette: [['#F5F2EC', 'Fond dominant (papier)'], ['#0E1A33', 'Second fond (encre)'], ['#E7E1D6', 'Cartes et filets'], ['#1459C7', 'Accent boutons · blanc 6,4:1'], ['#1459C7', 'Mot en couleur · 5,7:1 sur papier']],
    titre: 'Secular One', texte: 'Heebo 400',
    apercu: { fond: '#F5F2EC', encre: '#0E1A33', doux: '#5B6474', mot: '#1459C7', bouton: '#1459C7', fontT: "'Secular One'", poidsT: 400, fontX: "'Heebo'", h: 'מההזמנה<br><em>ועד הלקוח.</em>', p: 'אתר סחר, ERP, אפליקציות, ליקוט, מרכזיה ו-CRM, לאורך כל הדרך.', colis: true },
    plan: ['Ouverture : grande photo d’entrepôt, une commande apparaît sur l’écran et un colis part', 'Parcours horizontal en six scènes photo : commande, stock, ליקוט, emballage, appel, suivi client', 'Les six systèmes en fiches nettes', 'Grande citation du principe : « מערכת אחת לכל הפעילות »', 'L’appli au téléphone', 'Composez votre système', 'Appel final : démonstration'],
    idee: 'Le colis qui traverse les six scènes (étiquette qui se complète à chaque étape).',
    anim: 'Galerie horizontale épinglée, étiquette qui se remplit, parallaxe des photos, interface qui se superpose aux photos.',
    favorite: 'ice-attitude (grandes photos, une ouverture forte tirée du métier).',
  },
];

const nuance = d => d.apercu;
const carte = d => {
  const a = nuance(d);
  const deco = a.anneau ? `<div class="anneau">${logo('#FFFFFF')}<span class="orb o1"></span><span class="orb o2"></span></div>`
    : a.ecran ? `<div class="ecran"><i></i><i></i><i></i><b></b><b></b><b></b><b></b></div>`
    : `<div class="colis"><span>#4821</span><i></i><i></i></div>`;
  return `<article class="dir ${d.reco ? 'reco' : ''}">
  <header><span class="lettre">${d.id}</span><h2>${d.nom}${d.reco ? ' <small>(Recommandée)</small>' : ''}</h2></header>
  <div class="apercu" dir="rtl" lang="he" style="background:${a.fond};color:${a.encre}">
    <div class="nav"><span class="mini">${logo(a.encre)}</span><span style="font-family:${a.fontX}">ראשי · המערכות · מסלול הזמנה</span><span class="btn" style="background:${a.bouton};font-family:${a.fontX}">לתיאום הדגמה</span></div>
    <div class="hero"><div class="txt"><h3 style="font-family:${a.fontT};font-weight:${a.poidsT}">${a.h.replace('<em>', `<em style="color:${a.mot}">`)}</h3><p style="font-family:${a.fontX};color:${a.doux}">${a.p}</p><span class="btn grand" style="background:${a.bouton};font-family:${a.fontX}">לתיאום הדגמה</span></div>${deco}</div>
  </div>
  <ul class="pal">${d.palette.map(([c, r]) => `<li><span style="background:${c}"></span><b>${c}</b><em>${r}</em></li>`).join('')}</ul>
  <p class="ty"><b>Titres</b> ${d.titre} · <b>Texte</b> ${d.texte}</p>
  <p><b>Ambiance.</b> ${d.ambiance}</p>
  <p><b>Accueil.</b></p><ol>${d.plan.map(x => `<li>${x}</li>`).join('')}</ol>
  <p><b>Idée qui relie.</b> ${d.idee}</p>
  <p><b>Animations.</b> ${d.anim}</p>
  <p class="fav"><b>Favorite la plus proche par le niveau :</b> ${d.favorite}</p>
</article>`;
};

const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Manager 360 · Trois directions</title><style>
${polices}
*{box-sizing:border-box}body{margin:0;background:#E9EDF3;color:#14213A;font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
.tete{padding:28px 32px 8px}.tete h1{margin:0;font-size:26px}.tete p{margin:4px 0 0;color:#55607A}
.grille{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;padding:20px 32px 32px}
@media(max-width:1100px){.grille{grid-template-columns:minmax(0,1fr)}}
.dir{background:#fff;border-radius:18px;padding:18px;box-shadow:0 6px 20px #14213a14;border:2px solid transparent}.dir.reco{border-color:#1764DF}
.dir header{display:flex;align-items:center;gap:10px;margin-bottom:12px}.lettre{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#14213A;color:#fff;font-weight:700}
.dir h2{margin:0;font-size:20px}.dir h2 small{font-size:13px;color:#1764DF;font-weight:600}
.apercu{border-radius:14px;overflow:hidden;padding:12px 16px 20px;min-height:300px}
.nav{display:flex;align-items:center;gap:10px;font-size:11px;opacity:.95}.nav .mini svg{width:26px;height:26px;display:block}.nav span:nth-child(2){flex:1}
.btn{display:inline-block;color:#fff;border-radius:999px;padding:5px 12px;font-size:11px;font-weight:700}.btn.grand{font-size:13px;padding:9px 18px;margin-top:10px}
.hero{display:grid;grid-template-columns:1.15fr .85fr;gap:10px;align-items:center;margin-top:22px}
.hero h3{margin:0;font-size:40px;line-height:1.02;letter-spacing:-.01em}.hero h3 em{font-style:normal}
.hero p{margin:10px 0 0;font-size:13px;line-height:1.5}
.anneau{position:relative;aspect-ratio:1}.anneau svg{width:100%;height:100%;filter:drop-shadow(0 0 18px #21c7ed66)}
.orb{position:absolute;width:10px;height:10px;border-radius:50%;background:#21C7ED;box-shadow:0 0 12px #21C7ED}.o1{top:8%;left:46%}.o2{bottom:14%;right:6%}
.ecran{aspect-ratio:1/1;border-radius:12px;background:#fff;border:1px solid #D7E2F3;box-shadow:0 14px 28px #0b1d4520;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:14px 1fr 1fr 1fr;gap:6px;padding:8px}
.ecran i{grid-column:1/3;height:6px;border-radius:4px;background:#EAF1FC}.ecran i:nth-child(2),.ecran i:nth-child(3){display:none}.ecran b{border-radius:8px;background:linear-gradient(145deg,#EAF1FC,#D3E3FA)}.ecran b:first-of-type{background:linear-gradient(145deg,#1764DF,#21C7ED)}
.colis{aspect-ratio:1;border-radius:10px;background:linear-gradient(160deg,#D9B98A,#B98E57);position:relative;box-shadow:0 14px 26px #0e1a3330}.colis span{z-index:1;position:absolute;inset:auto 12% 14% 12%;background:#fff;border-radius:6px;padding:6px;font:700 13px Heebo;color:#0E1A33;text-align:center}.colis i{position:absolute;left:46%;top:0;bottom:0;width:8%;background:#C9A26E}
.pal{list-style:none;padding:0;margin:14px 0 6px;display:grid;gap:5px}.pal li{display:grid;grid-template-columns:22px 70px 1fr;gap:8px;align-items:center;font-size:13px}.pal span{width:22px;height:22px;border-radius:6px;border:1px solid #0002}.pal em{color:#55607A;font-style:normal}
.dir p{margin:8px 0}.dir ol{margin:4px 0 8px;padding-inline-start:20px}.dir li{margin:2px 0}.ty{font-size:13.5px}.fav{color:#1764DF}
</style></head><body>
<div class="tete"><h1>Manager 360 · trois directions pour la maquette</h1><p>Site en hébreu, de droite à gauche. Logo d’origine repris tel quel. Aperçus statiques : tout sera animé dans la maquette.</p></div>
<div class="grille">${directions.map(carte).join('')}</div></body></html>`;
writeFileSync(new URL('./directions.html', import.meta.url), html);
console.log('directions.html écrit,', Math.round(html.length / 1024), 'Ko');
