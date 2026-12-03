// Serveur local de travail (adresses sans .html, comme Vercel), port 4360.
import { demarrerServeur } from '../_audit/serveur.mjs';
const s = await demarrerServeur(process.cwd(), { port: 4360 });
console.log('serveur', s && (s.url || s.port || 'ok'));
