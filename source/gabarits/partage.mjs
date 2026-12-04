/* Image de partage 1200×630 de chaque page (photo du client, logo, accroche, polices et couleurs du site).
   outils/images-partage.mjs photographie ces pages et écrit assets/partage/<page>-<langue>.jpg. */
import { html, brut } from '../../outils/gabarit.mjs';

export function page(c) {
  const cle = c.page.cle;
  const image = c.page.imagePartage || c.site.imagePartage;
  return html`<!doctype html>
<html lang="${c.l}"${c.l === 'he' ? brut(' dir="rtl"') : ''}><head><meta charset="utf-8">
<link rel="stylesheet" href="/assets/css/socle.css"><link rel="stylesheet" href="/assets/css/site.css">
<style>${brut(`:root{--fond:${c.site.couleurs.fond};--texte:${c.site.couleurs.texte}}
html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:var(--fond);color:var(--texte)}
.pc{display:grid;grid-template-columns:1fr 1fr;width:1200px;height:630px}
.pc-texte{display:flex;flex-direction:column;justify-content:space-between;padding:64px}
.pc-texte img{width:72px;height:72px}
.pc-titre{font-family:var(--police-titres);font-weight:800;font-size:64px;line-height:1.02;margin:0;text-wrap:balance}
.pc-nom{font-size:24px;font-weight:600;margin:0}
.pc-image{background:center/cover no-repeat}`)}</style>
</head><body>
<div class="pc">
  <div class="pc-texte">
    <img src="/assets/images/logo.svg" alt="">
    <p class="pc-titre">${c.t(`pages.${cle}.accroche`)}</p>
    <p class="pc-nom">${c.site.nom}</p>
  </div>
  <div class="pc-image" style="background-image:url('/assets/images/${image}')"></div>
</div>
</body></html>`;
}
