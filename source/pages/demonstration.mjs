/* Demander une démonstration · v2 : le formulaire en trois étapes à gauche, l'anneau à composer dans l'étape 1
   (on touche les icônes, plus de cases à cocher) ; à droite, colonne collante avec la photo, le récapitulatif en direct
   et l'accès client. À l'envoi (simulé), retour physique : le colis se ferme et reçoit le tampon « Demande prête ». */
import { html } from '../../outils/gabarit.mjs';
import { anneauComposer } from './accueil.mjs';

export const page = { cle: 'demonstration', fichier: 'demonstration', imagePartage: 'grok/demo-rencontre-1168.webp' };

export default (c) => {
  const S = c.donnees.systemes;
  const f = (k) => c.t('demo.form.' + k);
  return html`
<section class="demo sombre" id="debut">
  <div class="conteneur demo-grille">
    <div class="demo-principal">
      <p class="surtitre ouv-apparait" data-anime="gsap">${c.t('demo.tete.surtitre')}</p>
      <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.t('demo.tete.titre1')}</span></span><span class="ligne-masque"><span class="ouv-ligne"><em>${c.t('demo.tete.titre2')}</em></span></span></h1>
      <p class="demo-intro ouv-apparait" data-anime="gsap">${c.t('demo.tete.texte')}</p>
      <p class="demo-info ouv-apparait" data-anime="gsap" data-info-cle>${c.t('demo.tete.info')}</p>
      <p class="ouv-apparait demo-commencer" data-anime="gsap"><a class="bouton" href="#demande" data-sans-transition data-action-principale>${c.t('demo.tete.action')}</a></p>

      <form class="demande" id="demande" data-formulaire data-etapes data-anime aria-labelledby="demande-titre">
        <div class="demande-tete">
          <h2 id="demande-titre">${f('titre')}</h2>
          <p class="demande-deroule" aria-live="polite" data-deroule data-gabarit="${c.s('demo.form.deroule')}">${c.t('demo.form.deroule', { n: 1 })}</p>
          <ol class="demande-points" aria-hidden="true"><li class="est-active">${f('e1')}</li><li>${f('e2')}</li><li>${f('e3')}</li></ol>
        </div>
        <div class="demande-cadre" data-cadre>
          <fieldset class="demande-etape" data-etape-form="1">
            <legend>${f('e1')}</legend>
            <p class="demande-aide">${f('e1texte')}</p>
            <div class="demande-anneau">${anneauComposer(c, S, { aide: false })}</div>
            <input type="hidden" name="systemes" value="${S.map((s) => s.cle).join(',')}" data-systemes>
            <p class="champ-erreur" data-erreur-systemes data-texte="${c.s('demo.form.erreurSysteme')}" aria-live="polite"></p>
            <p class="demande-boutons"><button type="button" class="bouton" data-suivant>${f('suivant')}</button></p>
          </fieldset>
          <fieldset class="demande-etape" data-etape-form="2" hidden>
            <legend>${f('e2')}</legend>
            <p class="champ"><label for="activite">${f('activite')}</label>
              <select id="activite" name="activite" required>
                <option value="">${f('activiteChoix')}</option>
                ${['a1', 'a2', 'a3', 'a4'].map((k) => html`<option value="${c.s('demo.form.' + k)}">${f(k)}</option>`)}
              </select></p>
            <p class="champ"><label for="equipe">${f('equipe')}</label>
              <select id="equipe" name="equipe">
                <option value="">${f('activiteChoix')}</option>
                ${['t1', 't2', 't3', 't4'].map((k) => html`<option value="${c.s('demo.form.' + k)}">${f(k)}</option>`)}
              </select></p>
            <p class="demande-boutons"><button type="button" class="bouton bouton--contour" data-precedent>${f('precedent')}</button><button type="button" class="bouton" data-suivant>${f('suivant')}</button></p>
          </fieldset>
          <fieldset class="demande-etape" data-etape-form="3" hidden>
            <legend>${f('e3')}</legend>
            <div class="demande-champs">
              <p class="champ"><label for="nom">${f('nom')}</label><input id="nom" name="nom" autocomplete="name" required></p>
              <p class="champ"><label for="entreprise">${f('entreprise')}</label><input id="entreprise" name="entreprise" autocomplete="organization" required></p>
              <p class="champ"><label for="tel">${f('tel')}</label><input id="tel" name="tel" type="tel" autocomplete="tel" inputmode="tel" required></p>
              <p class="champ"><label for="email">${f('email')}</label><input id="email" name="email" type="email" autocomplete="email" required></p>
              <p class="champ champ--large"><label for="message">${f('message')}</label><textarea id="message" name="message" rows="3"></textarea></p>
            </div>
            <p class="demande-rgpd">${f('donnees')}</p>
            <p class="demande-boutons"><button type="button" class="bouton bouton--contour" data-precedent>${f('precedent')}</button><button type="submit" class="bouton">${f('envoyer')}</button></p>
          </fieldset>
        </div>
        <div class="demande-retour" data-retour data-grille="retour" hidden>
          <div class="colis" aria-hidden="true">
            <span class="colis-rabat colis-rabat--g"></span><span class="colis-rabat colis-rabat--d"></span>
            <span class="colis-corps"><span class="colis-etiquette"><i></i><i></i><i></i></span></span>
            <span class="colis-ruban"></span>
            <span class="colis-tampon">${f('tampon')}</span>
          </div>
          <p class="demande-message" data-message-envoi data-texte="${c.s('demo.form.merci')}" tabindex="-1" hidden></p>
          <p class="demande-retour-recap">${f('recapSystemes')} : <strong data-retour-systemes></strong></p>
        </div>
        <p class="demande-simule">${f('simule')}</p>
      </form>
    </div>

    <aside class="demo-cote" aria-label="${c.s('demo.form.recap')}">
      <div class="demo-cote-collant">
        ${c.media({ nom: 'grok/demo-rencontre', alt: 'Deux personnes, de dos, devant un grand écran dans une petite salle de réunion le soir', classe: 'demo-photo', priorite: true, sizes: '(max-width: 1000px) 92vw, 36vw', attrs: 'data-iris-centre' })}
        <div class="recap" data-recap>
          <h2>${f('recap')}</h2>
          <dl>
            <dt>${f('recapSystemes')}</dt><dd data-recap-systemes>${S.map((s) => s.court).join(', ')}</dd>
            <dt>${f('recapActivite')}</dt><dd data-recap-activite data-vide="${c.s('demo.form.recapVide')}">${f('recapVide')}</dd>
            <dt>${f('recapEquipe')}</dt><dd data-recap-equipe data-vide="${c.s('demo.form.recapVide')}">${f('recapVide')}</dd>
          </dl>
        </div>
        <div class="demo-client">
          <p><strong>${c.t('demo.client.titre')}</strong> ${c.t('demo.client.texte')}</p>
          <a class="bouton bouton--contour" href="${c.site.connexion}" target="_blank" rel="noopener" data-service-reel aria-label="${c.s('commun.connexionAria')}">${c.t('demo.client.action')}</a>
        </div>
      </div>
    </aside>
  </div>
</section>

<section class="demo-suite clair" id="avant">
  <div class="conteneur demo-suite-grille" data-anime="cascade">
    ${[['systemes', 'grok/systemes-ouverture', 'Espace ouvert où le bureau rejoint le stock : écrans, rayonnages et table d’emballage'], ['parcours', 'grok/parcours-ouverture', 'Un colis fraîchement fermé sur la table d’emballage, une étiquette vierge, un scanner à côté']].map(([p, img, alt]) => html`<article class="demo-carte">
      ${c.media({ nom: img, alt, classe: 'demo-carte-photo', sizes: '(max-width: 760px) 92vw, 45vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
      <div><h2>${c.t('pages.' + p + '.accroche')}</h2>${c.lien(p, { classe: 'lien-fleche' })}</div>
    </article>`)}
  </div>
</section>
`;
};
