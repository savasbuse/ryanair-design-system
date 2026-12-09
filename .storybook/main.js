import { defineMain } from '@storybook/web-components-vite/node';

export default defineMain({
  stories: [
    '../docs/**/*.mdx',
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|mjs)',
  ],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: {
    name: '@storybook/web-components-vite',
    options: {
      // Manifeste généré par « npm run analyze » (attributs, slots, parties documentés en JSDoc)
      customElementsManifest: '../custom-elements.json',
    },
  },
});
