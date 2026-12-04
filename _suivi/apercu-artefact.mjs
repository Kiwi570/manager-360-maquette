// Copie de l'aperçu publiable en artefact : chemins rendus relatifs, liens internes vers les fichiers .html,
// dans les trois langues (racine = français, en/, he/). L'hébergement de l'aperçu n'a ni cleanUrls ni racine garantie.
// node _suivi/apercu-artefact.mjs /home/claude/m360-apercu
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
const sortie = process.argv[2] || '/tmp/m360-apercu';
if (existsSync(sortie)) rmSync(sortie, { recursive: true });
mkdirSync(sortie, { recursive: true });
cpSync('assets', join(sortie, 'assets'), { recursive: true, filter: (s) => !s.includes('/partage') });
/* Feuilles de style : chemins des polices et images relatifs au dossier assets/css/. */
for (const css of ['assets/css/site.css', 'assets/css/socle.css']) {
  const f = join(sortie, css);
  writeFileSync(f, readFileSync(f, 'utf8').replace(/url\((['"]?)\/assets\//g, 'url($1../'));
}
const site = JSON.parse(readFileSync('donnees/site.json', 'utf8'));
const langues = site.langues || ['fr'];
const pages = ['index', 'systemes', 'parcours', 'demonstration'];
const fichiers = ['404.html'];
for (const l of langues) for (const p of pages) fichiers.push((l === langues[0] ? '' : `${l}/`) + `${p}.html`);
for (const f of fichiers) {
  if (!existsSync(f)) continue;
  const prefixe = f.includes('/') ? '../' : '';
  let h = readFileSync(f, 'utf8');
  h = h.replace(/(href|src|srcset|content)="\/assets\//g, `$1="${prefixe}assets/`).replace(/, \/assets\//g, `, ${prefixe}assets/`);
  /* Liens internes : /, /systemes, /en, /en/systemes, /he/parcours… (avec ?paramètres et #ancre). */
  h = h.replace(/href="\/((?:en|he)(?=[/"?#]))?\/?(systemes|parcours|demonstration)?((?:\?[^"#]*)?(?:#[^"]*)?)"/g, (m, l, p, suite) => `href="${prefixe}${l ? l + '/' : ''}${p || 'index'}.html${suite}"`);
  /* Sans les liens hreflang absolus : la langue mémorisée ne doit pas renvoyer vers le site en ligne depuis l'aperçu. */
  h = h.replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*">\n?/g, '');
  mkdirSync(dirname(join(sortie, f)), { recursive: true });
  writeFileSync(join(sortie, f), h);
}
console.log(`aperçu prêt dans ${sortie} (${fichiers.length} pages)`);
