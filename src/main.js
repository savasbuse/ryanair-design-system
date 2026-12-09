/**
 * Point d'entrée de la page publiée (index.html).
 *
 * L'identité se choisit par paramètre d'URL : ?identite=avant ou ?identite=apres (défaut : apres).
 * Aucun élément d'interface n'est ajouté pour ce choix (absent de Figma).
 * Si l'identité demandée n'a pas de feuille (ex. « avant » sans valeurs), la page reste en « apres ».
 */
import { monterAccueil } from './pages/accueil.js';

const FEUILLES = import.meta.glob('../build/*.css', { query: '?inline', import: 'default', eager: true });
const PAR_DEFAUT = 'apres';

const demandee = new URLSearchParams(location.search).get('identite') ?? PAR_DEFAUT;
const identite = FEUILLES[`../build/${demandee}.css`] ? demandee : PAR_DEFAUT;
if (identite !== demandee) {
  console.warn(`Identité « ${demandee} » indisponible (aucune valeur dans tokens/brands/${demandee}/) : affichage en « ${identite} ».`);
}

const style = document.createElement('style');
style.id = 'ds-identite';
style.textContent = FEUILLES[`../build/${identite}.css`];
document.head.append(style);
document.documentElement.dataset.identite = identite;

monterAccueil(document.getElementById('app'));
