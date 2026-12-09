/**
 * npm run check:tokens
 *
 * Échoue si un fichier de src/components/ ou src/pages/ contient :
 *   - une valeur en dur : couleur (#hex, rgb(), hsl()…), longueur (px, rem, em…), nom de police ;
 *   - une variable CSS qui n'est pas un token sémantique ou de composant (donc un primitif,
 *     ou un nom inconnu).
 *
 * Seules exceptions : les variables internes préfixées `--_`, qui ne servent qu'à relayer
 * un token selon la variante (elles doivent elles-mêmes recevoir un token).
 *
 * La liste des niveaux vient de build/levels.json (généré par npm run tokens).
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const levelsFile = path.join(root, 'build/levels.json');
if (!fs.existsSync(levelsFile)) {
  console.error('build/levels.json introuvable : lance d’abord « npm run tokens ».');
  process.exit(2);
}
const levels = JSON.parse(fs.readFileSync(levelsFile, 'utf8'));

const RULES = [
  { re: /#[0-9a-f]{3,8}\b/gi, msg: 'couleur en dur' },
  { re: /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/gi, msg: 'couleur en dur' },
  { re: /(?<![\w-])-?\d*\.?\d+(?:px|rem|em|pt|vh|vw|vmin|vmax|ch|ex)\b/gi, msg: 'longueur en dur' },
  { re: /font-family\s*:(?!\s*var\()/gi, msg: 'police en dur' },
  { re: /\bfont\s*:/gi, msg: 'raccourci font (police en dur)' },
];

const files = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(js|css)$/.test(e.name) && !/\.stories\.js$/.test(e.name)) files.push(p);
  }
};
walk(path.join(root, 'src/components'));
walk(path.join(root, 'src/pages'));

// Retire les commentaires (JSDoc, /* */ CSS, //) en gardant les numéros de ligne.
const stripComments = (s) =>
  s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/(^|[^:])\/\/.*$/gm, (m, p) => p);

let errors = 0;
for (const file of files) {
  const rel = path.relative(root, file);
  const lines = stripComments(fs.readFileSync(file, 'utf8')).split('\n');
  lines.forEach((line, i) => {
    for (const { re, msg } of RULES) {
      for (const m of line.matchAll(re)) {
        console.error(`✗ ${rel}:${i + 1}  ${msg} : « ${m[0]} »`);
        errors++;
      }
    }
    for (const m of line.matchAll(/var\(\s*(--[\w-]+)/g)) {
      const name = m[1];
      if (name.startsWith('--_')) continue;
      const lvl = levels[name];
      if (lvl === 'semantique' || lvl === 'composant') continue;
      console.error(`✗ ${rel}:${i + 1}  ${lvl === 'primitif' ? 'token primitif interdit' : 'variable inconnue'} : « ${name} »`);
      errors++;
    }
  });
}

if (errors) {
  console.error(`\n${errors} problème(s) dans src/components/ et src/pages/.`);
  process.exit(1);
}
console.log(`✓ check:tokens : ${files.length} fichier(s) (composants et page), aucune valeur en dur ni primitif.`);
