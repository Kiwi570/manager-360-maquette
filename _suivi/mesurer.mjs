// Mesures de l'audit d'expérience : longueur, répétitions, appels à l'action, images, tailles de texte, captures pleine page.
import { chromium } from '/usr/local/lib/node_modules_global/playwright/index.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
mkdirSync('_suivi/audit-ux', { recursive: true });
const pages = ['/', '/systemes', '/parcours', '/demonstration', '/404'];
const b = await chromium.launch();
const res = {};
for (const [nom, w, h] of [['ordi', 1440, 900], ['tel', 390, 844]]) {
  for (const u of pages) {
    const mob = w < 760;
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
    await p.goto('http://localhost:4360' + u, { waitUntil: 'load' });
    await p.waitForTimeout(3200);
    const H0 = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H0; y += h * 0.5) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(90); }
    await p.waitForTimeout(600);
    const m = await p.evaluate(() => {
      const H = document.documentElement.scrollHeight;
      const main = document.querySelector('main');
      const txt = main.innerText;
      const noms = ['Site de vente', 'ERP', 'Applications', 'Préparation', 'Standard', 'CRM'];
      const rep = Object.fromEntries(noms.map((n) => [n, (txt.match(new RegExp(n, 'g')) || []).length]));
      const ctas = [...document.querySelectorAll('main a')].filter((a) => /demonstration/.test(a.getAttribute('href') || '')).length;
      const imgs = [...document.querySelectorAll('main img')].map((i) => (i.currentSrc || i.src).split('/').pop().replace(/-(mobile-)?\d+\.webp.*/, ''));
      const tailles = {};
      document.querySelectorAll('main *').forEach((e) => { if (!e.childNodes.length || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return; const r = e.getBoundingClientRect(); if (!r.width) return; const s = Math.round(parseFloat(getComputedStyle(e).fontSize)); tailles[s] = (tailles[s] || 0) + 1; });
      const sections = [...document.querySelectorAll('main > section, main > [data-section]')].map((s) => ({ id: s.id || s.className.split(' ')[0], h: Math.round(s.getBoundingClientRect().height), fond: getComputedStyle(s).backgroundColor }));
      return { ecrans: +(H / innerHeight).toFixed(1), mots: txt.split(/\s+/).filter(Boolean).length, rep, ctas, imgs, tailles, sections };
    });
    res[`${nom} ${u}`] = m;
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(400);
    await p.screenshot({ path: `_suivi/audit-ux/${nom}${u === '/' ? '-accueil' : u.replace('/', '-')}.jpg`, fullPage: true, type: 'jpeg', quality: 60 });
    await p.close();
  }
}
await b.close();
writeFileSync('_suivi/audit-ux/mesures.json', JSON.stringify(res, null, 1));
for (const [k, v] of Object.entries(res)) console.log(k, '| écrans', v.ecrans, '| mots', v.mots, '| CTA démo', v.ctas, '| images', v.imgs.length, 'dont uniques', new Set(v.imgs).size, '| répétitions', JSON.stringify(v.rep), '| tailles', Object.keys(v.tailles).join(','));
