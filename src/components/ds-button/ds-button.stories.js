import { html } from 'lit';
import './ds-button.js';

const ETATS = ['default', 'hover', 'disabeled', 'error'];
const SIZES = ['large', 'base', 'small'];
const VARIANTS = ['primary', 'secondary', 'tertiary'];

export default {
  title: 'Composants/ds-button',
  component: 'ds-button',
  args: { label: 'button', état: 'default', size: 'large', variant: 'primary' },
  argTypes: {
    label: { control: 'text' },
    état: { control: 'select', options: ETATS },
    size: { control: 'select', options: SIZES },
    variant: { control: 'select', options: VARIANTS },
  },
  render: (a) => html`<ds-button état=${a.état} size=${a.size} variant=${a.variant}>${a.label}</ds-button>`,
};

export const Primary = { args: { variant: 'primary' } };
export const Secondary = { args: { variant: 'secondary' } };
export const Tertiary = { args: { variant: 'tertiary' } };

/** Même disposition que le composant Figma : une ligne par état, regroupées par taille. */
export const TousLesEtats = {
  name: 'Tous les états',
  render: () => html`
    <div style="display:grid;grid-template-columns:repeat(3,max-content);gap:16px 24px;align-items:center">
      ${SIZES.map((s) =>
        ETATS.map((e) => VARIANTS.map((v) => html`<ds-button size=${s} état=${e} variant=${v}>button</ds-button>`)),
      )}
    </div>
  `,
};
