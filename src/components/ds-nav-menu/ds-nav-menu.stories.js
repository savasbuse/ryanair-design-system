import { html } from 'lit';
import './ds-nav-menu.js';
import '../ds-nav-link/ds-nav-link.js';

const SUPPLEMENTS = ['Essentiels de vol', 'Forfaits voyage', 'Location voiture', 'Recherche de séjour', 'Parking aéroport', 'Transferts privés', 'Bus et trains', 'Carte cadeau', 'Services à bord'];
const EXPLORER = ['Trouver un tarif', 'Guide de voyage', 'Destinations', 'Calendrier', 'Voyage en groupe', 'Témoignages', 'Travel Agent Direct'];

const menu = (label, liens, { ouvert = false, click } = {}) => html`
  <ds-nav-menu label=${label} property-1=${ouvert ? 'Variant2' : 'Default'} click=${click ?? (ouvert ? 'Variant3' : 'Default')}>
    ${liens.map((l) => html`<ds-nav-link href="#">${l}</ds-nav-link>`)}
  </ds-nav-menu>
`;

/** Le menu est blanc sur fond bleu de marque, comme dans l'en-tête. */
const fond = (contenu, hauteur = '460px') =>
  html`<div style="background:var(--color-background-brand);padding:24px;block-size:${hauteur};box-sizing:border-box">${contenu}</div>`;

export default {
  title: 'Composants/ds-nav-menu',
  component: 'ds-nav-menu',
  args: { label: 'Suppléments de voyage', 'property-1': 'Default' },
  argTypes: { 'property-1': { control: 'select', options: ['Default', 'Variant2'] } },
  render: (a) => fond(menu(a.label, SUPPLEMENTS, { ouvert: a['property-1'] === 'Variant2' })),
};

export const SupplementsDeVoyage = { name: 'Suppléments de voyage' };
export const ExplorerNosOffres = { name: 'Explorer nos offres', render: () => fond(menu('Explorer nos offres', EXPLORER)) };

/** Même disposition que Figma : les 3 variantes du déclencheur, puis les deux menus ouverts. */
export const TousLesEtats = {
  name: 'Tous les états',
  render: () => fond(
    html`
      <div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start">
        ${menu('Suppléments de voyage', SUPPLEMENTS, { click: 'Default' })}
        ${menu('Suppléments de voyage', SUPPLEMENTS, { click: 'Variant2' })}
        ${menu('Suppléments de voyage', SUPPLEMENTS, { click: 'Variant3' })}
      </div>
      <div style="display:flex;gap:80px;margin-block-start:32px">
        ${menu('Suppléments de voyage', SUPPLEMENTS, { ouvert: true })}
        ${menu('Explorer nos offres', EXPLORER, { ouvert: true })}
      </div>
    `,
    '720px',
  ),
};
