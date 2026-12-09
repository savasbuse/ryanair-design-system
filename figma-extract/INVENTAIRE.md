# Inventaire Figma : Altitude_DesignSystem

Lecture faite le 2026-12-09, fichier `QLf6yktO6DJyyibct0QQwH`. Rien n'a été modifié dans Figma.

| Fichier brut | Contenu |
|---|---|
| `variables/collections.json` | collections, modes, nombre de variables |
| `variables/variables.json` | les 143 variables, valeurs et alias |
| `variables/text-styles.json` | les 22 styles de texte |
| `composants/component-sets.json` | composants, propriétés, variantes |
| `structure/page-1_0-1.xml` | structure de la page « Page 1 » |
| `captures/*.png` | page ACCUEIL, boutons, réservation |

Pages du fichier : `Page 1` (fondations et boutons), `frames` (composants et maquette ACCUEIL, nœud `63:1786`), `PPT` (non lue).

---

## 1. Collections de variables

| Collection | Variables | Modes | Contenu |
|---|---|---|---|
| Primitive color | 35 | `Mode 1` | Vert, Violet, Gris, Rouge (300/500/700), Bleu 50→950, yellow 50→950 |
| Typography Primitives | 19 | `Mode 1` | police `Bilo`, tailles `scale_01→07` (16→64), interlignes `lh_01→06` (24→72), graisses |
| Primitive size | 12 | `Mode 1` | `radius/sm·md·full` (4, 12, 999), `space/4→32`, `height/small·base·large` (40, 48, 54) |
| Semantic color | 21 | `Mode 1` | `feedback/*`, `text/*`, `background/*`, `action/*` |
| Typography | 28 | `Mode 1` | Title hero, Title page, Subtitle, Header, Sub Heading, Body (famille, taille, graisse, interligne) |
| Component | 28 | `Mode 1` | `button/*`, `input/*`, `checkbox/*` |

Styles : 22 styles de texte (11 desktop, 11 mobile), aucun style de couleur ni d'ombre.

### ⚠️ Pas de modes `avant` / `apres`

**Chaque collection n'a qu'un seul mode (`Mode 1`).** Le fichier ne contient donc qu'**une seule identité**. Rien dans Figma ne dit si c'est l'identité actuelle ou la nouvelle. Pour l'autre identité, aucune valeur n'existe, et je ne peux pas l'inventer.

---

## 2. Composants

Le nom proposé pour le code apparaît dans la colonne « Proposition ». Les propriétés et valeurs Figma deviendront les attributs, sous les mêmes noms.

### Simples

| Composant Figma | Id | Propriétés → valeurs | Proposition |
|---|---|---|---|
| `boutons_component` | 13:7274 | `état` : default, hover, **disabeled**, error · `size` : large, base, small · `variant` : primary, secondary, tertiary (36 variantes) | `ds-button` |
| `bouton` | 121:3171 | `état` : Default, sélectionné (choix Aller-retour / Aller simple) | `ds-radio` |
| `espace_à_remplir` | 121:3241 | `taille` : large, base, small, xsmall (champ de saisie) | `ds-input` |
| `Info`, `icon`, `catégorie` | 73:2045, 69:1944, 69:1946 | aucune | `ds-icon` (à préciser) |
| logos, réseaux sociaux | 101:2964, 101:2992, 101:2937… | aucune | éléments graphiques (pas de composant) |

### Intermédiaires

| Composant Figma | Id | Propriétés → valeurs | Proposition |
|---|---|---|---|
| `Card` | 145:2585 | `Property 1` : Default, Variant2 | `ds-card` |
| `mes réservations` | 137:3451 | `click` : Default, Variant2, Variant3 | `ds-tile` |
| `menu pays` | 73:2257 | aucune (ligne d'offre : photo, ville, pays, badge « promo », prix) | `ds-offer` |
| `texte menu burger` | 116:3053 | `Property 1` : Default, Variant2 | `ds-nav-link` |
| `supplément de voyage` | 116:3004 | `click` : Default, Variant2, Variant3 | `ds-nav-menu` (déclencheur) |
| `Menu suppléments de voyage` | 116:3143 | `Property 1` : Default (fermé), Variant2 (ouvert) | `ds-nav-menu` |
| `Menu explorer nos offres` | 116:3271 | `Property 1` : Default, Variant2 | `ds-nav-menu` |
| `Component 1` | 101:4791 | `Property 1` : filtres (fermé), filtre (ouvert) | `ds-filters` |

### Composés

| Composant Figma | Id | Propriétés → valeurs | Proposition |
|---|---|---|---|
| `header` | 109:2426 | aucune | `ds-header` |
| `réservation_recherche` | 121:3730 | `réservation` : avion_a/r, avion_aller simple, voiture_1, voiture_2, hotel | `ds-search-form` |
| `reservation` | 149:5639 | `reservation` : vol_aller_simple, vol_a/r, voiture_01, voiture_02, hotel (onglets + formulaire) | `ds-booking` |
| footer | 88:1968 | **ce n'est pas un composant**, c'est un simple cadre dans la maquette | `ds-footer` (à confirmer) |

### Page ACCUEIL (63:1786), de haut en bas

`header` → `reservation` → 2 × `mes réservations` (Mes réservations, Infos trafique) → 4 × `Card` → titre « Offres et destinations » + 6 × `menu pays` + bouton → bloc application mobile → footer.

---

## 3. Correspondance proposée

### Collections → niveaux de tokens

| Collection Figma | Niveau | Dossier |
|---|---|---|
| Primitive color | primitif | `tokens/primitives/color.tokens.json` |
| Typography Primitives | primitif | `tokens/primitives/typography.tokens.json` |
| Primitive size | primitif | `tokens/primitives/size.tokens.json` |
| Semantic color | sémantique | `tokens/semantic/color.tokens.json` |
| Typography | sémantique | `tokens/semantic/typography.tokens.json` |
| *(manquant)* | sémantique | `tokens/semantic/space.tokens.json` |
| Component | composant | `tokens/component/*.tokens.json` |

Les trois niveaux sont **bien séparés dans l'ensemble**. Voici les exceptions :

1. **Valeurs brutes au niveau sémantique**, sans primitif derrière : `text/default` (#000000), `text/inverse` (#ffffff), `background/default` (#f4f4f4), `background/dark` (#000000). Il manque des primitifs pour le noir, le blanc et ce gris clair.
2. **Un token de composant pointe directement vers un primitif** : `input/disabled/bg` → `Gris/300`.
3. **Des tokens de composant pointent vers d'autres tokens de composant** : `checkbox/border` → `input/border/primary`, `checkbox/focus-ring` → `button/focus/ring`, `checkbox/disabled` → `button/disabled/bg`.
4. **Pas de niveau sémantique pour les tailles** : les composants utilisent directement `space/8` ou `radius/md`, qui sont des primitifs.
5. **Typographie** : les 22 styles de texte ne sont liés à aucune variable. De plus, les variables ne correspondent pas toujours aux styles :
   - `Header/size` vaut 32, alors que le style `Desktop_Header` est en 24 ;
   - `Body/line_height_small` vaut 28, alors que le style `Desktop_BodySmall` est en 24 ;
   - il n'existe aucune variable pour le mobile.

### Modes → identités

| Mode Figma | Identité |
|---|---|
| `Mode 1` | **`apres`** (validé par le designer le 2026-12-09) |
| *(absent)* | `avant` : **valeurs à fournir** |

Côté technique, les deux identités auront **les mêmes noms de variables**. Seules les valeurs des primitifs (et éventuellement des sémantiques) changeront, dans `tokens/brands/avant/` et `tokens/brands/apres/`.

---

## 4. Autres constats

- **Fautes de frappe dans les noms** : `secondry` (→ secondary), `erro-secondary` (→ error-secondary), `disabeled` (→ disabled), `Infos trafique`. La règle impose de garder les noms Figma dans les attributs (`état="disabeled"`). Corrige-t-on dans Figma d'abord ?
- **Propriétés aux noms non signifiants** : `Property 1`, `Variant2`, `Variant3`, `Component 1`, `click`. Elles deviendraient des attributs illisibles (`property-1="Variant2"`).
- **État focus** : la variable `button/focus/ring` (Violet/500) existe, mais aucun composant ne montre d'état focus.
- **État active (pressé)** : les variables `*-press` existent, mais aucune variante ne les montre.
- **Bouton** : l'état `error` existe, mais on ne sait pas quand un bouton est « en erreur ».
- **Usage douteux** : `checkbox/label` pointe vers `background/default` (gris clair), une couleur de fond utilisée pour un texte. `button/secondry/bg` pointe vers `background/brand` et non vers `action/secondary`.
- **Langues mélangées** dans les noms : `Bleu`, `Gris`, `Rouge` mais `yellow`.
