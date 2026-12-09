import { monterAccueil } from './accueil.js';

/**
 * La page ACCUEIL complète. L'identité se change avec le sélecteur « Identité » de la barre d'outils :
 * aucun composant n'est modifié, seule la feuille build/<identité>.css change.
 */
export default {
  title: 'Pages/ACCUEIL',
  parameters: { layout: 'fullscreen' },
  render: () => monterAccueil(document.createElement('div')),
};

export const ACCUEIL = { name: 'ACCUEIL' };
