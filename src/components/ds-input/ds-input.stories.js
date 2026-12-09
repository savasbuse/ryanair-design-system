import { html } from 'lit';
import './ds-input.js';

/** Largeurs Figma des 4 tailles (cadre de la story uniquement : le champ prend la largeur de son conteneur). */
const LARGEURS = { large: '1507px', base: '745px', small: '369px', xsmall: '184.5px' };

export default {
  title: 'Composants/ds-input',
  component: 'ds-input',
  args: { label: 'Départ', taille: 'small', placeholder: '', disabled: false },
  argTypes: {
    taille: { control: 'select', options: Object.keys(LARGEURS) },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  render: (a) => html`
    <div style="inline-size:${LARGEURS[a.taille]}">
      <ds-input taille=${a.taille} label=${a.label} placeholder=${a.placeholder} ?disabled=${a.disabled}></ds-input>
    </div>
  `,
};

export const Large = { args: { taille: 'large' } };
export const Base = { args: { taille: 'base' } };
export const Small = { args: { taille: 'small' } };
export const Xsmall = { args: { taille: 'xsmall' } };

/** Même disposition que le composant Figma, sur un fond foncé pour voir le champ blanc. */
export const TousLesEtats = {
  name: 'Tous les états',
  render: () => html`
    <div style="display:flex;flex-direction:column;gap:16px;padding:16px;background:var(--color-background-dark)">
      ${Object.entries(LARGEURS).map(
        ([t, w]) => html`<div style="inline-size:${w}"><ds-input taille=${t} label="Départ"></ds-input></div>`,
      )}
      <div style="inline-size:${LARGEURS.small}"><ds-input taille="small" label="Désactivé" disabled></ds-input></div>
    </div>
  `,
};
