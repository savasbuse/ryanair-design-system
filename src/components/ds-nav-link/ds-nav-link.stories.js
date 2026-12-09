import { html } from 'lit';
import './ds-nav-link.js';

export default {
  title: 'Composants/ds-nav-link',
  component: 'ds-nav-link',
  args: { 'property-1': 'Default', label: 'Texte' },
  argTypes: { 'property-1': { control: 'select', options: ['Default', 'Variant2'] }, label: { control: 'text' } },
  render: (a) => html`<ds-nav-link property-1=${a['property-1']} href="#">${a.label}</ds-nav-link>`,
};

export const Default = {};
export const Variant2 = { args: { 'property-1': 'Variant2' } };

/** Même disposition que le composant Figma : Default puis Variant2. */
export const TousLesEtats = {
  name: 'Tous les états',
  render: () => html`
    <div style="display:flex;flex-direction:column;gap:20px;align-items:flex-start">
      <ds-nav-link href="#">Texte</ds-nav-link>
      <ds-nav-link href="#" property-1="Variant2">Texte</ds-nav-link>
    </div>
  `,
};
