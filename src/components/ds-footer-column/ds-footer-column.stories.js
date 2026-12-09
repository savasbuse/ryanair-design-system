import { html } from 'lit';
import './ds-footer-column.js';

export default {
  title: 'Composants/ds-footer-column',
  component: 'ds-footer-column',
  args: { title: 'Réservez et Gérez' },
  /* Fond sombre du pied de page, pour voir le texte blanc. */
  render: (a) => html`
    <div style="background:var(--color-background-deep);padding:24px;inline-size:269px">
      <ds-footer-column title=${a.title}>
        <a href="#">Réserver un vol</a><a href="#">Enregistrement / Gérer la réservation</a><a href="#">Meilleures offres</a>
        <a href="#">Voyager avec des animaux</a><a href="#">Carte-cadeau</a>
      </ds-footer-column>
    </div>
  `,
};

export const TousLesEtats = { name: 'Tous les états' };
