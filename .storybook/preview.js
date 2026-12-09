import { definePreview } from '@storybook/web-components-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';

// Identité chargée par défaut. Le sélecteur avant / apres arrive en Phase 4.
import '../build/apres.css';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});
