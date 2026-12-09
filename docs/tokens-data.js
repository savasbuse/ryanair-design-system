/**
 * Données du tableau des tokens : lit build/tokens-<identité>.json (générés par
 * « npm run tokens ») et les fusionne par nom de variable CSS.
 * Une identité sans fichier (ex. « avant ») donne des valeurs vides.
 */
const FICHIERS = import.meta.glob('../build/tokens-*.json', { import: 'default', eager: true });
const identite = (id) => FICHIERS[`../build/tokens-${id}.json`] ?? null;

export const IDENTITES = ['avant', 'apres'].map((id) => ({ id, disponible: Boolean(identite(id)) }));

const parNom = (liste) => new Map((liste ?? []).map((t) => [t.nom, t]));
const avant = parNom(identite('avant'));
const apres = parNom(identite('apres'));

/** Lignes du tableau : { nom, chemin, niveau, reference, avant, apres, description }. */
export const LIGNES = [...new Set([...avant.keys(), ...apres.keys()])].map((nom) => {
  const a = avant.get(nom);
  const b = apres.get(nom);
  const t = b ?? a;
  return {
    nom,
    chemin: t.chemin,
    niveau: t.niveau,
    reference: t.reference,
    avant: a ? String(a.valeur) : null,
    apres: b ? String(b.valeur) : null,
    description: t.description,
  };
});

export const NIVEAUX = [
  { id: 'semantique', titre: 'Sémantiques', texte: 'Les intentions : ce que les composants utilisent.' },
  { id: 'composant', titre: 'Composants', texte: 'Un token par décision de composant ; il pointe vers un sémantique.' },
  { id: 'primitif', titre: 'Primitifs', texte: 'Les valeurs brutes, propres à chaque identité.' },
];

export const estCouleur = (v) => typeof v === 'string' && /^#[0-9a-f]{3,8}$/i.test(v);
