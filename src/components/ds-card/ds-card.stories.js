import { html } from 'lit';
import './ds-card.js';
import image from '../../assets/cartes/carte-cadeau.png';

const carte = (variante) => html`
  <div style="inline-size:321px;block-size:472px">
    <ds-card property-1=${variante}>
      <img slot="image" src=${image} alt="Main tenant une carte cadeau devant un avion" />
      <h3 slot="title">Carte Cadeau</h3>
      <p slot="subtitle">Offrez la liberté de voyager !</p>
      Laissez vos proches choisir leur destination.
      <a slot="link" href="#">À partir de 25€</a>
      <ds-button slot="action" size="small">Acheter Maintenant</ds-button>
    </ds-card>
  </div>
`;

export default {
  title: 'Composants/ds-card',
  component: 'ds-card',
  args: { 'property-1': 'Default' },
  argTypes: { 'property-1': { control: 'select', options: ['Default', 'Variant2'] } },
  render: (a) => carte(a['property-1']),
};

export const Default = {};
export const Variant2 = { args: { 'property-1': 'Variant2' } };

/** Même disposition que le composant Figma : Default puis Variant2 (survol). */
export const TousLesEtats = {
  name: 'Tous les états',
  render: () => html`<div style="display:flex;flex-direction:column;gap:20px">${carte('Default')}${carte('Variant2')}</div>`,
};
