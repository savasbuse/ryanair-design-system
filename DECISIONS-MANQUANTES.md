# Décisions manquantes

Chaque entrée indique ce qui manque, où, et la question posée au designer.

## Bloquant pour la Phase 2

1. **Identité `avant`** : le fichier Figma n'a qu'un mode (`Mode 1`) par collection.
   - ✅ Tranché (2026-12-09) : `Mode 1` = `apres`.
   - ❓ Où sont les valeurs de `avant` : un second mode à créer dans Figma, un autre fichier, une liste à me donner ?
2. **Principes et stratégie** : `CLAUDE.md` (ligne 12) désigne le lien Figma comme source de la stratégie et des principes, mais le fichier n'en contient aucun (la page `PPT` n'a pas été lue). Où sont-ils rédigés ? Sans eux, toutes les `$description` sémantiques seront « À justifier ».

## Phase 2 : tokens

> Le 2026-12-09, le designer a répondu « on s'en fout, go » aux questions de structure (3 à 10) : j'ai appliqué mes propositions. Elles restent listées ci-dessous pour être revues plus tard.

- **Toutes les `$description` sémantiques valent « À justifier »** (62 tokens : `color.*`, `text.*`, `space.*`, `shape.*`, `size.*`), faute de principes de marque. Chacune décrit le rôle observé dans Figma, mais aucune ne cite de principe.
- **Identité `avant` absente** : le dossier `tokens/brands/avant/` est vide, donc `build/avant.css` n'est pas généré. Quand le mode `avant` existera dans Figma, il suffira d'y écrire les valeurs ; rien d'autre ne changera.
- **Police Bilo** : aucun fichier de police n'est fourni. Le navigateur affichera une police de remplacement tant que Bilo n'est pas chargée. Où récupérer les fichiers (Adobe Fonts ?) et sous quelle licence ?
- **Noms proposés** (à valider) : `color.noir`, `color.blanc`, `color.gris.50` (valeurs brutes de Figma remontées en primitifs) ; `color.feedback.disabled-strong` (pour `input/disabled/bg`) ; `space.2xs → xl`, `shape.corner.small·medium·full`, `size.control.small·base·large`.
- **Typographie** : j'ai gardé les valeurs des *variables* Figma (`Header/size` = 32), pas celles des *styles* (24). Cet écart reste à trancher (question 7).

## Structure des tokens

3. **Primitifs manquants** : `text/default`, `text/inverse`, `background/default` et `background/dark` ont des valeurs brutes (#000000, #ffffff, #f4f4f4). Faut-il ajouter les primitifs correspondants (par exemple `Gris/0`, `Gris/50`, `Gris/1000`) ? Quels noms ?
4. **Tailles sémantiques absentes** : `space/*`, `radius/*` et `height/*` n'existent qu'en primitifs. Quelles intentions veux-tu nommer (par exemple `space.inset.m`, `radius.control`, `size.control.large`) ?
5. **`input/disabled/bg` → `Gris/300`** : ce token de composant pointe vers un primitif. Faut-il un sémantique intermédiaire, et lequel ?
6. **Composant vers composant** : `checkbox/*` pointe vers `input/*` et `button/*`. Faut-il garder ces renvois, ou les faire pointer vers des sémantiques ?
7. **Typographie** : `Header/size` vaut 32, mais le style `Desktop_Header` est en 24. `Body/line_height_small` vaut 28, mais le style `Desktop_BodySmall` est en 24. Lesquels font foi ? Et faut-il des tokens pour le mobile ?
8. **`checkbox/label` → `background/default`** : c'est une couleur de fond utilisée pour un texte. Est-ce voulu ?

## Composants

9. **Fautes dans les noms** (`secondry`, `erro-secondary`, `disabeled`) : on corrige dans Figma, ou on garde les noms tels quels dans le code ?
10. **Propriétés anonymes** (`Property 1`, `Variant2`, `click`, `Component 1`) : quels noms porteurs de sens leur donner ?
11. **Focus** : la variable `button/focus/ring` existe, mais aucun composant ne montre l'état focus. À quoi ressemble-t-il (épaisseur, décalage du contour) ?
12. **Active / pressé** : les variables `*-press` existent, mais aucune variante ne les utilise. Faut-il les appliquer à l'état active ?
13. **Footer** : ce n'est pas un composant dans Figma. Faut-il en faire un `ds-footer` ?
