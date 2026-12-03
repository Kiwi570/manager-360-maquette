// Copie de l'aperçu publiable en artefact : chemins rendus relatifs, liens internes vers les fichiers .html
// (l'hébergement de l'aperçu n'a ni cleanUrls ni racine garantie). node _suivi/apercu-artefact.mjs /tmp/m360-apercu
import { readFileSync, writeFileSync, mkdirSync, cpSync, readdirSync, statSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
const sortie = process.argv[2] || '/tmp/m360-apercu';
if (existsSync(sortie)) rmSync(sortie, { recursive: true });
mkdirSync(sortie, { recursive: true });
cpSync('assets', join(sortie, 'assets'), { recursive: true, filter: (s) => !s.includes('/partage') });
const pages = { '/': 'index.html', '/systemes': 'systemes.html', '/parcours': 'parcours.html', '/demonstration': 'demonstration.html' };
for (const f of ['index.html', 'systemes.html', 'parcours.html', 'demonstration.html', '404.html']) {
  let h = readFileSync(f, 'utf8');
  h = h.replace(/(href|src|srcset|content)="\/assets\//g, '$1="assets/').replace(/, \/assets\//g, ', assets/');
  h = h.replace(/href="(\/(?:systemes|parcours|demonstration)?)((?:\?[^"#]*)?(?:#[^"]*)?)"/g, (m, p, suite) => `href="${pages[p] || p}${suite}"`);
  writeFileSync(join(sortie, f), h);
}
const css = join(sortie, 'assets/css/site.css');
writeFileSync(css, readFileSync(css, 'utf8').replace(/url\('\/assets\/fonts\//g, "url('../fonts/"));
console.log('aperçu prêt dans', sortie);
