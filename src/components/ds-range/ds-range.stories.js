import { html } from 'lit';
import './ds-range.js';

/** Le curseur est dessiné en blanc sur jaune dans Figma : on reprend ce fond pour comparer. */
const fond = (contenu) =>
  html`<div style="background:var(--color-action-primary);padding:24px;inline-size:275px">${contenu}</div>`;

export default {
  title: 'Composants/ds-range',
  component: 'ds-range',
  args: { label: '', min: 10, max: 10000, value: 2700, format: 'euro' },
  argTypes: { format: { control: 'select', options: ['nombre', 'euro', 'heure'] } },
  render: (a) => fond(html`<ds-range label=${a.label} min=${a.min} max=${a.max} value=${a.value} format=${a.format}></ds-range>`),
};

/** Une poignée : gamme de prix. */
export const UnePoignee = { name: 'Une poignée (prix)' };

/** Deux poignées : intervalle d'heures (valeurs en minutes). */
export const DeuxPoignees = {
  name: 'Deux poignées (heures)',
  render: () => fond(html`<ds-range label="Départ" double min="0" max="1439" step="5" value="0" value-end="390" format="heure"></ds-range>`),
};

export const TousLesEtats = {
  name: 'Tous les états',
  render: () =>
    fond(html`
      <div style="display:flex;flex-direction:column;gap:24px">
        <ds-range min="10" max="10000" value="2700" format="euro"></ds-range>
        <ds-range label="Départ" double min="0" max="1439" step="5" value="0" value-end="390" format="heure"></ds-range>
      </div>
    `),
};
