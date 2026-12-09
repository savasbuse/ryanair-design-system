import { html } from 'lit';
import './ds-header.js';
import '../ds-nav-menu/ds-nav-menu.js';
import '../ds-nav-link/ds-nav-link.js';
import '../ds-button/ds-button.js';
import drapeauFr from '../../assets/drapeaux/fr.svg';

const SUPPLEMENTS = ['Essentiels de vol', 'Forfaits voyage', 'Location voiture', 'Recherche de séjour', 'Parking aéroport', 'Transferts privés', 'Bus et trains', 'Carte cadeau', 'Services à bord'];
const EXPLORER = ['Trouver un tarif', 'Guide de voyage', 'Destinations', 'Calendrier', 'Voyage en groupe', 'Témoignages', 'Travel Agent Direct'];

export default {
  title: 'Composants/ds-header',
  component: 'ds-header',
  /* Largeur Figma du composant (cadre de la story uniquement) ; hauteur libre pour voir les menus ouverts. */
  render: () => html`
    <div style="inline-size:1629px;block-size:480px">
      <ds-header>
        <ds-nav-menu slot="nav" label="Suppléments de voyage">
          ${SUPPLEMENTS.map((l) => html`<ds-nav-link href="#">${l}</ds-nav-link>`)}
        </ds-nav-menu>
        <ds-nav-menu slot="nav" label="Explorer nos offres">
          ${EXPLORER.map((l) => html`<ds-nav-link href="#">${l}</ds-nav-link>`)}
        </ds-nav-menu>
        <ds-nav-menu slot="lang" accessible-label="Langue : français">
          <img slot="label" src=${drapeauFr} alt="" />
          <ds-nav-link href="#">Français</ds-nav-link>
        </ds-nav-menu>
        <ds-button slot="action" size="small">Me connecter</ds-button>
      </ds-header>
    </div>
  `,
};

/** Composant sans variante : une seule story, identique au composant Figma. */
export const TousLesEtats = { name: 'Tous les états' };
