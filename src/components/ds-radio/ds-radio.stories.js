import { html } from 'lit';
import './ds-radio.js';

export default {
  title: 'Composants/ds-radio',
  component: 'ds-radio',
  args: { label: 'Aller - retour', état: 'Default' },
  argTypes: {
    label: { control: 'text' },
    état: { control: 'select', options: ['Default', 'sélectionné'] },
  },
  render: (a) => html`<ds-radio état=${a.état}>${a.label}</ds-radio>`,
};

export const Default = {};
export const Selectionne = { name: 'sélectionné', args: { état: 'sélectionné' } };

/** Même disposition que le composant Figma : les deux états l'un sous l'autre. */
export const TousLesEtats = {
  name: 'Tous les états',
  render: () => html`
    <div style="display:flex;flex-direction:column;gap:2px">
      <ds-radio état="Default">Aller - retour</ds-radio>
      <ds-radio état="sélectionné">Aller - retour</ds-radio>
    </div>
  `,
};

/** Usage réel : deux choix exclusifs du formulaire de réservation (clic ou flèches du clavier). */
export const Groupe = {
  render: () => html`
    <div role="radiogroup" aria-label="Type de voyage" style="display:flex;gap:12px">
      <ds-radio name="trajet" value="ar" état="sélectionné">Aller - retour</ds-radio>
      <ds-radio name="trajet" value="as">Aller simple</ds-radio>
    </div>
  `,
};
