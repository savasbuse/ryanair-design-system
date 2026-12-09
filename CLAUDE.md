# RYANAIR : design system et rebranding de la page ACCUEIL

## Le projet

RYANAIR change d'identité. Ce dépôt contient le design system qui rend ce changement possible, et la page RYANAIR reconstruite avec ce système.

Si un rebranding oblige à modifier un composant, c'est le signe qu'une décision n'est pas encore remontée au bon niveau de tokens.

## Sources de vérité

-   **Figma** : `https://www.figma.com/design/QLf6yktO6DJyyibct0QQwH/Altitude_DesignSystem?node-id=20-7641&t=a0JDryXBfOJUjq4C-1`. Il fait foi pour les variables (collections et modes `avant` / `apres`) et pour les composants (propriétés, variantes, états).
-   **https://www.figma.com/design/QLf6yktO6DJyyibct0QQwH/Altitude_DesignSystem?node-id=20-7641&t=a0JDryXBfOJUjq4C-1** fait foi pour la stratégie et les principes.

Si Figma contredit un principe (par exemple un contraste trop faible alors que le principe exige la lisibilité), ne tranche pas : signale-le.

## Manière de travailler

1.  Ton interlocuteur est designer, pas développeur. Parle en français, simplement. Après chaque phase, résume ce que tu as fait en 5 lignes maximum.
2.  Travaille par phases. **Arrête-toi à la fin de chacune**, montre le résultat et attends un « ok ».
3.  **N'invente aucune valeur** (couleur, taille, espacement, rayon, typo). Si une information manque dans Figma, note-la dans `DECISIONS-MANQUANTES.md` et pose la question. Exemple : « Figma ne définit pas d'état focus pour le bouton : quelle couleur de contour, et au nom de quel principe ? »
4.  Les **décisions de design** appartiennent au designer : tu proposes, tu ne tranches pas. Les **choix techniques** (structure, outillage), tu les fais et tu les expliques.
5.  N'installe rien et ne modifie rien en dehors du dossier du projet sans demander d'abord.
6.  Fais un commit git à la fin de chaque phase, avec un message lisible, par exemple « Phase 2 : tokens sémantiques ».

## Accès à Figma

Le MCP Figma est limité en nombre d'appels (environ 200 par jour et 10 par minute).

-   Lis Figma **une seule fois par élément** et enregistre le résultat dans `figma-extract/` : variables, structure des composants, captures.
-   Ensuite, travaille à partir de `figma-extract/`. Ne relis Figma que si on t'annonce une modification.
-   Outils utiles : `get_variable_defs` (variables), `get_metadata` (structure), `get_design_context` (un composant), `get_screenshot` (comparaison visuelle).
-   Si le MCP Figma ne répond pas ou signale une limite, arrête-toi et dis-le. Ne contourne pas le problème.

## Stack

-   **Web Components natifs** (Custom Elements et Shadow DOM), sans framework. Les variables CSS traversent le Shadow DOM : c'est ce qui permet de changer d'identité sans toucher aux composants.
-   **Tokens au format W3C Design Tokens (DTCG)** : fichiers `.tokens.json` avec `$value`, `$type` et `$description`.
-   **Style Dictionary** (v4 ou plus, qui lit le format DTCG) pour générer les variables CSS.
-   **Vite et Storybook** avec le framework `@storybook/web-components-vite`. Pour des composants natifs sans librairie, l'installation de Storybook se lance avec `--type web_components`.
-   **Custom Elements Manifest** (`@custom-elements-manifest/analyzer`), déclaré dans l'option `customElementsManifest` du framework Storybook, pour la doc et les contrôles automatiques.
-   Addons Storybook : `addon-a11y` (obligatoire) et `addon-docs`.
-   **Netlify** pour l'hébergement : un seul site, un seul build, deux adresses (la page à la racine, Storybook sous `/storybook/`).

## Arborescence

```
tokens/
  primitives/            valeurs brutes : couleurs, échelles d'espacement, typo, rayons, ombres
  semantic/              intentions : color.action.primary, space.inset.m, text.body…
  component/             button.background.default…
  brands/
    avant/               valeurs de l'identité actuelle
    apres/               valeurs de la nouvelle identité
build/                   CSS généré par Style Dictionary (jamais édité à la main)
src/components/ds-*/     un dossier par composant : composant, stories, doc
src/pages/               la page {{NOM_PAGE}}, assemblée uniquement avec des composants ds-*
docs/                    pages MDX : stratégie, principes, tokens
figma-extract/           ce qui a été lu dans Figma
index.html               point d'entrée de la page publiée
netlify.toml             configuration du déploiement
DECISIONS-MANQUANTES.md
```

## Phases

### Phase 0 : environnement

-   Vérifie `node -v` (20 ou plus) et `git --version`.
-   Si Node manque, propose d'installer `fnm` puis Node LTS dans l'espace utilisateur, sans droits administrateur. Attends l'accord.
-   Initialise git, Vite, Storybook (web-components-vite) et Style Dictionary. Vérifie que Storybook démarre.
-   **Stop** : montre Storybook qui tourne.

### Phase 1 : extraction Figma

-   Lis les variables (collections et modes) et l'inventaire des composants. Enregistre-les dans `figma-extract/`.
-   Rédige `figma-extract/INVENTAIRE.md` : collections, modes, composants avec leurs propriétés et variantes.
-   Propose la correspondance entre les collections Figma et les trois niveaux de tokens (primitif, sémantique, composant), et entre les modes Figma et `avant` / `apres`. Si le fichier ne sépare pas ces niveaux, montre-le clairement.
-   **Stop** : fais valider l'inventaire et la correspondance.

### Phase 2 : tokens

-   Écris les tokens en DTCG sur trois niveaux, avec des références (`{color.blue.500}`) : un sémantique pointe vers un primitif, un token de composant pointe vers un sémantique.
-   **Chaque token sémantique a une** **`$description`** **qui dit pourquoi** et cite le principe concerné. Exemple : « Action principale : contraste fort, principe "lisible avant d'être expressif" ». Si le pourquoi est inconnu, écris `"À justifier"` et ajoute une entrée dans `DECISIONS-MANQUANTES.md`.
-   Configure Style Dictionary pour produire `build/avant.css` et `build/apres.css` : **mêmes noms de variables, valeurs différentes**.
-   **Stop** : montre un même token sémantique résolu dans les deux identités.

### Phase 3 : composants

Pour chaque composant de l'inventaire, du plus simple au plus composé :

-   Un custom element préfixé `ds-` (`ds-button`, `ds-card`…) avec Shadow DOM.
-   Les **propriétés et variantes Figma deviennent des attributs**, avec les mêmes noms et valeurs. Les zones de contenu deviennent des slots.
-   **Règle absolue : le CSS d'un composant n'utilise que des tokens de composant ou sémantiques.** Ni valeur en dur (hex, px, rem, nom de police), ni primitif.
-   États hover, focus-visible, active et disabled. Accessibilité : rôle, navigation clavier, `aria-*`. Si un état manque dans Figma, applique la règle 3.
-   Commentaires JSDoc pour que le Custom Elements Manifest documente attributs, slots et parties.
-   Un script `npm run check:tokens` échoue si une valeur en dur ou un primitif apparaît dans `src/components/`. Lance-le après chaque composant.
-   **Stop** après chaque composant : compare-le à sa capture Figma.

### Phase 4 : Storybook

-   Pour chaque composant : une story par variante et une story « Tous les états ».
-   **Un sélecteur d'identité dans la barre d'outils** (globalTypes et un décorateur qui charge `build/avant.css` ou `build/apres.css`).
-   `addon-a11y` actif sur toutes les stories. Liste les violations de contraste **par identité** dans `DECISIONS-MANQUANTES.md`. Ne corrige aucun token sans validation : demande s'il faut corriger le sémantique ou le primitif, et au nom de quel principe.
-   Pages MDX dans `docs/` :
    -   **Stratégie** : positionnement, raison du rebranding, principes ;
    -   **Tokens** : un tableau généré depuis les fichiers (nom, valeur avant, valeur après, description) ;
    -   **une section « Décisions » par composant** : ce qui vient de Figma, ce qui a été arbitré, et pourquoi.
-   **Stop.**

### Phase 5 : la page ACCUEIL

-   Assemble la page dans `src/pages/` uniquement avec des composants `ds-*` et des tokens de mise en page. Expose-la comme story `Pages/ACCUEIL`.
-   Rends-la aussi disponible comme vraie page web via `index.html` à la racine, construite par Vite. L'identité se choisit par paramètre d'URL : `?identite=avant` ou `?identite=apres` (par défaut `apres`). N'ajoute aucun élément d'interface absent de Figma pour ce choix.
-   Compare-la à la maquette Figma.
-   **Stop** : montre la page en basculant entre `avant` et `apres`.

### Phase 6 : déploiement sur Netlify

-   Ajoute un script `build:site` dans `package.json` : `vite build && storybook build -o dist/storybook`. L'ordre compte : `vite build` vide `dist` avant d'écrire.
-   Crée `netlify.toml` :  
    `[build]`  
    `command = "npm run build:site"`  
    `publish = "dist"`  
      
    `[build.environment]`  
    `NODE_VERSION = "22"`
-   Vérifie le build en local avant tout déploiement : la page doit s'ouvrir à la racine de `dist`, et Storybook sous `dist/storybook/`.
-   Le dépôt doit être publié sur GitHub, puis relié à Netlify par le designer avec son propre compte. Guide-le pas à pas, mais ne crée aucun compte et ne saisis aucun identifiant à sa place.
-   Dans Netlify, fais activer les déploiements de branche pour toutes les branches (Branch deploys : All).
-   **Économie de crédits** : chaque mise en production sur `main` coûte 15 crédits sur les 300 du plan gratuit, alors que les déploiements de branche sont gratuits. Ne pousse sur `main` que des étapes validées. Tout le reste passe par des branches.
-   **Explorations et décisions de rupture** : toute variante de direction se fait sur sa propre branche `exploration/<nom>`. Elle ne modifie que des tokens, jamais un composant. Netlify lui donne sa propre adresse, qu'on peut comparer à `main`. Elle n'est fusionnée dans `main` qu'après validation, et sa justification va dans la `$description` des tokens modifiés.
-   **Stop** : donne les deux adresses (page et `/storybook/`), et celle de chaque branche d'exploration.

## Terminé quand

-   [ ] `npm run check:tokens` passe.
-   [ ] Changer d'identité dans Storybook change toute la page sans modifier une ligne de composant.
-   [ ] Chaque token sémantique a une `$description` justifiée, ou figure dans `DECISIONS-MANQUANTES.md`.
-   [ ] Les violations d'accessibilité restantes sont listées et argumentées.
-   [ ] `npm run build:site` produit la page et Storybook dans `dist`.
-   [ ] La page et Storybook sont en ligne sur Netlify, chacun à son adresse.
-   [ ] Chaque exploration a sa branche et son adresse de déploiement.
-   [ ] L'historique
