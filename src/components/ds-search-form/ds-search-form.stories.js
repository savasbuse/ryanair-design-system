import { html } from 'lit';
import './ds-search-form.js';

const VARIANTES = ['avion_a/r', 'avion_aller simple', 'voiture_1', 'voiture_2', 'hotel'];

/** Largeur Figma du composant (cadre de la story uniquement). */
const formulaire = (v) => html`<div style="inline-size:1552px"><ds-search-form réservation=${v}></ds-search-form></div>`;

export default {
  title: 'Composants/ds-search-form',
  component: 'ds-search-form',
  args: { réservation: 'avion_a/r' },
  argTypes: { réservation: { control: 'select', options: VARIANTES } },
  render: (a) => html`<div style="block-size:760px">${formulaire(a.réservation)}</div>`,
};

export const AvionAR = { name: 'avion_a/r' };
export const AvionAllerSimple = { name: 'avion_aller simple', args: { réservation: 'avion_aller simple' } };
export const Voiture1 = { name: 'voiture_1', args: { réservation: 'voiture_1' } };
export const Voiture2 = { name: 'voiture_2', args: { réservation: 'voiture_2' } };
export const Hotel = { name: 'hotel', args: { réservation: 'hotel' } };

/** Même disposition que le composant Figma : les 5 variantes l'une sous l'autre. */
export const TousLesEtats = {
  name: 'Tous les états',
  render: () => html`<div style="display:flex;flex-direction:column;gap:16px">${VARIANTES.map(formulaire)}</div>`,
};
