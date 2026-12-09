import { html } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import './ds-tile.js';
import briefcase from '../../assets/icons/briefcase.svg?raw';

const VARIANTES = ['Default', 'Variant2', 'Variant3'];

/** Taille Figma du composant (cadre de la story uniquement : la tuile prend la taille de son conteneur). */
const tuile = (click, label = 'Mes réservations') => html`
  <div style="inline-size:798px;block-size:173px">
    <ds-tile click=${click} href="#">
      <span slot="icon" aria-hidden="true">${unsafeSVG(briefcase)}</span>
      ${label}
    </ds-tile>
  </div>
`;

export default {
  title: 'Composants/ds-tile',
  component: 'ds-tile',
  args: { click: 'Default', label: 'Mes réservations' },
  argTypes: { click: { control: 'select', options: VARIANTES }, label: { control: 'text' } },
  render: (a) => tuile(a.click, a.label),
};

export const Default = {};
export const Variant2 = { args: { click: 'Variant2' } };
export const Variant3 = { args: { click: 'Variant3' } };

/** Même disposition que le composant Figma, sur un fond foncé pour voir la tuile blanche. */
export const TousLesEtats = {
  name: 'Tous les états',
  render: () => html`
    <div style="display:flex;flex-direction:column;gap:20px;padding:20px;background:var(--color-background-dark)">
      ${VARIANTES.map((v) => tuile(v))}
    </div>
  `,
};
