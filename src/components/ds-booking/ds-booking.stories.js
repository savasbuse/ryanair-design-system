import { html } from 'lit';
import './ds-booking.js';

const VARIANTES = ['vol_aller_simple', 'vol_a/r', 'voiture_01', 'voiture_02', 'hotel'];

/** Largeur Figma du composant (cadre de la story uniquement). */
const bloc = (v) => html`<div style="inline-size:1628px"><ds-booking reservation=${v}></ds-booking></div>`;

export default {
  title: 'Composants/ds-booking',
  component: 'ds-booking',
  args: { reservation: 'vol_aller_simple' },
  argTypes: { reservation: { control: 'select', options: VARIANTES } },
  render: (a) => html`<div style="block-size:900px">${bloc(a.reservation)}</div>`,
};

export const VolAllerSimple = { name: 'vol_aller_simple' };
export const VolAR = { name: 'vol_a/r', args: { reservation: 'vol_a/r' } };
export const Voiture01 = { name: 'voiture_01', args: { reservation: 'voiture_01' } };
export const Voiture02 = { name: 'voiture_02', args: { reservation: 'voiture_02' } };
export const Hotel = { name: 'hotel', args: { reservation: 'hotel' } };

/** Même disposition que le composant Figma : les 5 variantes l'une sous l'autre. */
export const TousLesEtats = {
  name: 'Tous les états',
  render: () => html`<div style="display:flex;flex-direction:column;gap:16px">${VARIANTES.map(bloc)}</div>`,
};
