/**
 * Génère build/<identité>.css pour chaque identité de tokens/brands/.
 *
 * Ordre de lecture : primitifs communs → primitifs de l'identité → sémantiques → composants.
 * Une identité peut donc redéfinir n'importe quel primitif (ou sémantique) : les noms de
 * variables restent identiques, seules les valeurs changent.
 *
 * Une identité dont le dossier ne contient aucun token n'est pas générée : on ne produit
 * jamais un CSS « avant » qui serait en réalité une copie de « après ».
 */
import fs from 'node:fs';
import path from 'node:path';
import StyleDictionary from 'style-dictionary';

const IDENTITES = ['avant', 'apres'];
const root = path.resolve(import.meta.dirname, '..');

/** Niveau d'un token, d'après le dossier de son fichier source. */
const niveau = (filePath) => {
  if (filePath.includes('tokens/component/')) return 'composant';
  if (filePath.includes('tokens/semantic/')) return 'semantique';
  return 'primitif'; // tokens/primitives/ et tokens/brands/<id>/
};

// build/levels.json : { "--nom-de-variable": "primitif" | "semantique" | "composant" }
// Utilisé par scripts/check-tokens.js pour refuser les primitifs dans les composants.
StyleDictionary.registerFormat({
  name: 'json/levels',
  format: ({ dictionary }) =>
    JSON.stringify(
      Object.fromEntries(dictionary.allTokens.map((t) => [`--${t.name}`, niveau(t.filePath)]).sort()),
      null,
      2,
    ) + '\n',
});

// build/tokens-<identité>.json : tableau des tokens (nom CSS, niveau, référence, valeur résolue, description)
// Utilisé par la page de documentation docs/Tokens.mdx.
StyleDictionary.registerFormat({
  name: 'json/table',
  format: ({ dictionary }) =>
    JSON.stringify(
      dictionary.allTokens.map((t) => ({
        nom: `--${t.name}`,
        chemin: t.path.join('.'),
        niveau: niveau(t.filePath),
        reference: typeof t.original.$value === 'string' && t.original.$value.startsWith('{') ? t.original.$value : null,
        valeur: t.$value,
        description: t.$description ?? '',
      })),
      null,
      2,
    ) + '\n',
});

for (const id of IDENTITES) {
  const dir = path.join(root, 'tokens/brands', id);
  const fichiers = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.tokens.json')) : [];
  if (fichiers.length === 0) {
    console.warn(`⚠️  Identité « ${id} » : aucun token dans tokens/brands/${id}/, build/${id}.css non généré.`);
    continue;
  }

  const sd = new StyleDictionary({
    source: [
      'tokens/primitives/**/*.tokens.json',
      `tokens/brands/${id}/**/*.tokens.json`,
      'tokens/semantic/**/*.tokens.json',
      'tokens/component/**/*.tokens.json',
    ],
    log: { verbosity: 'default', warnings: 'warn' },
    platforms: {
      css: {
        transformGroup: 'css',
        buildPath: 'build/',
        files: [
          {
            destination: `${id}.css`,
            format: 'css/variables',
            options: { outputReferences: true, selector: ':root' },
          },
          { destination: 'levels.json', format: 'json/levels' },
          { destination: `tokens-${id}.json`, format: 'json/table' },
        ],
      },
    },
  });
  await sd.buildAllPlatforms();
}
