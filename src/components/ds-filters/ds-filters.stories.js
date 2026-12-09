import { html } from 'lit';
import './ds-filters.js';
import '../ds-range/ds-range.js';

const filtres = (variante) => html`
  <div style="inline-size:347px">
    <ds-filters property-1=${variante}>
      <div role="group" aria-labelledby="titre-prix-${variante}">
        <p id="titre-prix-${variante}">Gamme de prix</p>
        <ds-range accessible-label="Gamme de prix" min="10" max="10000" step="10" value="2700" format="euro"></ds-range>
      </div>
      <div role="group" aria-labelledby="titre-heures-${variante}">
        <p id="titre-heures-${variante}">Heures</p>
        <ds-range label="Départ" double min="0" max="1439" step="5" value="0" value-end="390" format="heure"></ds-range>
        <ds-range label="Arrivée" double min="0" max="1439" step="5" value="0" value-end="390" format="heure"></ds-range>
      </div>
    </ds-filters>
  </div>
`;

export default {
  title: 'Composants/ds-filters',
  component: 'ds-filters',
  args: { 'property-1': 'filtres' },
  argTypes: { 'property-1': { control: 'select', options: ['filtres', 'filtre'] } },
  render: (a) => html`<div style="block-size:460px">${filtres(a['property-1'])}</div>`,
};

export const Ferme = { name: 'filtres (fermé)' };
export const Ouvert = { name: 'filtre (ouvert)', args: { 'property-1': 'filtre' } };

/** Même disposition que le composant Figma : fermé à gauche, ouvert à droite. */
export const TousLesEtats = {
  name: 'Tous les états',
  render: () => html`<div style="display:flex;gap:88px;block-size:460px;align-items:flex-start">${filtres('filtres')}${filtres('filtre')}</div>`,
};
