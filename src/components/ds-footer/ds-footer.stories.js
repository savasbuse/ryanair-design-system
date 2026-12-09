import { html } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import './ds-footer.js';
import '../ds-footer-column/ds-footer-column.js';
import telephone1 from '../../assets/app/telephone-1.png';
import telephone2 from '../../assets/app/telephone-2.png';
import qr from '../../assets/icons/qr-code.svg?raw';
import linkedin from '../../assets/icons/linkedin.svg?raw';
import instagram from '../../assets/icons/instagram.svg?raw';
import facebook from '../../assets/icons/facebook.svg?raw';
import x from '../../assets/icons/x.svg?raw';

/** Contenu de la maquette Figma (cadre `footer`, 88:1968). */
const COLONNES = [
  ['Réservez et Gérez', ['Réserver un vol', 'Enregistrement / Gérer la réservation', 'Meilleures offres', 'Voyager avec des animaux', 'Carte-cadeau']],
  ['Ryanair', ['À propos de nous', 'Emplois', 'Relations avec les investisseurs', 'Voyage en groupe', 'Centre des médias']],
  ['Aide', ['Annulations et modifications de vol', 'Passagers en correspondance et transit', 'Centre d’appel et d’aide', 'Commentaire', 'Contact']],
];
const MENTIONS = ['Accessibilité', 'Confidentialité et cookies', 'Mentions légales', 'Droits des passagers', 'Modifier les paramètres des cookies', 'Droits des personnes concernées dans l’UE'];
const RESEAUX = [['LinkedIn', linkedin], ['Instagram', instagram], ['Facebook', facebook], ['X', x]];

const piedDePage = () => html`
  <ds-footer>
    <img slot="app-visual" src=${telephone1} alt="" />
    <img slot="app-visual-front" src=${telephone2} alt="Écrans de l’application mobile Ryanair" />
    <h2 slot="app-title">Télécharger notre application mobile</h2>
    <p slot="app-text">Votre carte d’embarquement est à portée de main avec l’application mobile. Téléchargez l’application pour prendre des mesures rapides.</p>
    <a slot="app-link" href="#">Plus d’informations</a>
    <span slot="app-qr" role="img" aria-label="QR code de téléchargement de l’application">${unsafeSVG(qr)}</span>

    ${COLONNES.map(([titre, liens]) => html`<ds-footer-column title=${titre}>${liens.map((l) => html`<a href="#">${l}</a>`)}</ds-footer-column>`)}

    ${RESEAUX.map(([nom, icone]) => html`<a slot="social" href="#" aria-label=${nom}>${unsafeSVG(icone)}</a>`)}
    ${MENTIONS.map((m) => html`<a slot="legal" href="#">${m}</a>`)}
    <span slot="copyright">2026 © Ryanair DAC. Tous droits réservés.</span>
  </ds-footer>
`;

export default {
  title: 'Composants/ds-footer',
  component: 'ds-footer',
  /* Largeur Figma de la maquette (cadre de la story uniquement). */
  render: () => html`<div style="inline-size:1728px">${piedDePage()}</div>`,
};

/** Pas de variante dans Figma : une seule story, identique au cadre `footer` de la maquette. */
export const TousLesEtats = { name: 'Tous les états' };
