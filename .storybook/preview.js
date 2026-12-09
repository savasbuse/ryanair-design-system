import { definePreview } from '@storybook/web-components-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { html } from 'lit';

/**
 * Identités disponibles : chaque build/<identité>.css généré par Style Dictionary.
 * Une identité sans fichier (ex. « avant » tant que ses valeurs manquent) apparaît dans
 * le menu comme indisponible ; la choisir garde l'identité « apres » et l'indique.
 */
const FEUILLES = import.meta.glob('../build/*.css', { query: '?inline', import: 'default', eager: true });
const css = (id) => FEUILLES[`../build/${id}.css`];
const IDENTITES = ['avant', 'apres'];
const PAR_DEFAUT = 'apres';

/** Remplace la feuille d'identité du document (les variables CSS traversent le Shadow DOM). */
const appliquerIdentite = (id) => {
  const choisie = css(id) ? id : PAR_DEFAUT;
  let style = document.getElementById('ds-identite');
  if (!style) {
    style = document.createElement('style');
    style.id = 'ds-identite';
    document.head.append(style);
  }
  if (style.dataset.identite !== choisie) {
    style.textContent = css(choisie) ?? '';
    style.dataset.identite = choisie;
  }
  document.documentElement.dataset.identite = choisie;
  return choisie;
};

const avecIdentite = (story, context) => {
  const demandee = context.globals.identite ?? PAR_DEFAUT;
  const appliquee = appliquerIdentite(demandee);
  if (appliquee === demandee) return story();
  return html`
    <p role="note" style="margin:0 0 16px;font:14px/1.4 system-ui">
      Identité « ${demandee} » indisponible (aucune valeur dans tokens/brands/${demandee}/) : affichage en « ${appliquee} ».
    </p>
    ${story()}
  `;
};

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: {
    identite: {
      description: 'Identité de marque (feuille build/<identité>.css)',
      toolbar: {
        title: 'Identité',
        icon: 'paintbrush',
        dynamicTitle: true,
        items: IDENTITES.map((id) => ({ value: id, title: css(id) ? id : `${id} (indisponible)` })),
      },
    },
  },
  initialGlobals: { identite: PAR_DEFAUT },
  decorators: [avecIdentite],
  parameters: {
    // addon-a11y actif sur toutes les stories : les violations s'affichent dans l'onglet « Accessibility ».
    a11y: { test: 'todo' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
