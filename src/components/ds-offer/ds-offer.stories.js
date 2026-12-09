import { html } from 'lit';
import './ds-offer.js';
import '../ds-button/ds-button.js';

/** Largeur Figma du composant (cadre de la story uniquement). */
const ligne = () => html`
  <div style="inline-size:968px">
    <ds-offer>
      <h3 slot="city">Agadir</h3>
      <span slot="country">(Maroc)</span>
      <ds-button slot="badge">promo</ds-button>
      <span slot="trip">Aller-retour</span>
      <span slot="price">À partir de 30 EUR</span>
    </ds-offer>
  </div>
`;

export default {
  title: 'Composants/ds-offer',
  component: 'ds-offer',
  render: ligne,
};

/** Composant sans variante : une seule story, identique au composant Figma (photo vide, comme dans Figma). */
export const TousLesEtats = { name: 'Tous les états' };
