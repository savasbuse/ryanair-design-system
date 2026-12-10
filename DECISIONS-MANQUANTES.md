# Décisions manquantes

Chaque entrée indique ce qui manque, où, et la question posée au designer.

## Bloquant pour la Phase 2

1. **Identité `avant`** : le fichier Figma n'a qu'un mode (`Mode 1`) par collection.
   - ✅ Tranché (2026-12-09) : `Mode 1` = `apres`.
   - ❓ Où sont les valeurs de `avant` : un second mode à créer dans Figma, un autre fichier, une liste à me donner ?
2. **Principes et stratégie** : `CLAUDE.md` (ligne 12) désigne le lien Figma comme source de la stratégie et des principes, mais le fichier n'en contient aucun (la page `PPT` n'a pas été lue). Où sont-ils rédigés ? Sans eux, toutes les `$description` sémantiques seront « À justifier ».

## Phase 2 : tokens

> Le 2026-12-09, le designer a répondu « on s'en fout, go » aux questions de structure (3 à 10) : j'ai appliqué mes propositions. Elles restent listées ci-dessous pour être revues plus tard.

- **Toutes les `$description` sémantiques valent « À justifier »** (86 tokens au total après la Phase 3 : `color.*`, `text.*`, `space.*`, `shape.*`, `size.*`, `border.*`), faute de principes de marque. Chacune décrit le rôle observé dans Figma, mais aucune ne cite de principe.
- **Identité `avant` absente** : le dossier `tokens/brands/avant/` est vide, donc `build/avant.css` n'est pas généré. Quand le mode `avant` existera dans Figma, il suffira d'y écrire les valeurs ; rien d'autre ne changera.
- **Police Bilo** : aucun fichier de police n'est fourni. Le navigateur affichera une police de remplacement tant que Bilo n'est pas chargée. Où récupérer les fichiers (Adobe Fonts ?) et sous quelle licence ?
- **Noms proposés** (à valider) : `color.noir`, `color.blanc`, `color.gris.50` (valeurs brutes de Figma remontées en primitifs) ; `color.feedback.disabled-strong` (pour `input/disabled/bg`) ; `space.2xs → xl`, `shape.corner.small·medium·full`, `size.control.small·base·large`.
- **Typographie** : j'ai gardé les valeurs des *variables* Figma (`Header/size` = 32), pas celles des *styles* (24). Cet écart reste à trancher (question 7).

## Structure des tokens

3. **Primitifs manquants** : `text/default`, `text/inverse`, `background/default` et `background/dark` ont des valeurs brutes (#000000, #ffffff, #f4f4f4). Faut-il ajouter les primitifs correspondants (par exemple `Gris/0`, `Gris/50`, `Gris/1000`) ? Quels noms ?
4. **Tailles sémantiques absentes** : `space/*`, `radius/*` et `height/*` n'existent qu'en primitifs. Quelles intentions veux-tu nommer (par exemple `space.inset.m`, `radius.control`, `size.control.large`) ?
5. **`input/disabled/bg` → `Gris/300`** : ce token de composant pointe vers un primitif. Faut-il un sémantique intermédiaire, et lequel ?
6. **Composant vers composant** : `checkbox/*` pointe vers `input/*` et `button/*`. Faut-il garder ces renvois, ou les faire pointer vers des sémantiques ?
7. ✅ **Tranché en Phase 3 (ds-offer)** : les *styles* de texte appliqués dans Figma font foi. `text.header` passe à 24/32 et `text.body.line-height-small` à 24. Question d'origine : **Typographie** : `Header/size` vaut 32, mais le style `Desktop_Header` est en 24. `Body/line_height_small` vaut 28, mais le style `Desktop_BodySmall` est en 24. Lesquels font foi ? Et faut-il des tokens pour le mobile ?
8. **`checkbox/label` → `background/default`** : c'est une couleur de fond utilisée pour un texte. Est-ce voulu ?

## Composants

9. **Fautes dans les noms** (`secondry`, `erro-secondary`, `disabeled`) : on corrige dans Figma, ou on garde les noms tels quels dans le code ?
10. **Propriétés anonymes** (`Property 1`, `Variant2`, `click`, `Component 1`) : quels noms porteurs de sens leur donner ?
11. **Focus** : la variable `button/focus/ring` existe, mais aucun composant ne montre l'état focus. À quoi ressemble-t-il (épaisseur, décalage du contour) ?
12. **Active / pressé** : les variables `*-press` existent, mais aucune variante ne les utilise. Faut-il les appliquer à l'état active ?
13. **Footer** : ce n'est pas un composant dans Figma. Faut-il en faire un `ds-footer` ?

## Phase 3 : ds-button

14. **Focus** : Figma donne la couleur (`button/focus/ring`, violet), mais ni l'épaisseur ni le décalage du contour. J'utilise l'épaisseur par défaut du navigateur (`medium`). Quelle épaisseur, et au nom de quel principe ?
15. **Pressé (active)** : aucune variante Figma. J'applique les tokens Figma `button/primary/bg-press` et `button/secondry/bg-press` (fond seul). Que fait le texte, et que fait le bouton tertiary ?
16. **Graisse en état error, taille base** : dans Figma, le texte est en Regular, alors qu'il est en Bold dans tous les autres états de cette taille. J'ai suivi la règle générale (Bold). Est-ce un oubli dans Figma ?
17. **Liaisons croisées dans Figma** : le bouton utilise des variables d'autres composants (`input/*`), et des couleurs de fond pour du texte (`button/disabled/bg` sur le texte secondary disabled). J'ai créé des tokens `button.*` dédiés, qui pointent vers le même sémantique. Les valeurs sont identiques, mais à valider.
18. **`button/secondry/text`** existe dans Figma, mais le texte secondary est lié à `button/primary/bg`. J'utilise `button/secondry/text` : même valeur (`yellow/400`), mais intention plus claire.
19. **Padding horizontal** : 32px en dur dans Figma (non lié à une variable). Relié à `space.xl` (= `space/32`).

## Phase 3 : ds-radio

20. **Valeurs en dur dans Figma** : le cercle (24px, trait de 2px, couleur `#0D49C0`) est une image SVG non liée à des variables. Je l'ai redessiné en CSS pour qu'il change avec l'identité. J'ai ajouté le primitif `border-width.2` et les sémantiques `size.icon.m` (→ `space/24`) et `border.width.control`. Les noms sont à valider. Couleur reliée à `text/secondary`.
21. **États absents** : pas de survol, de focus ni de désactivé dans Figma. Le focus reprend `feedback/focus` (violet), avec l'épaisseur par défaut du navigateur. Pas de survol ni de désactivé pour l'instant : à quoi doivent-ils ressembler ?
22. **Interligne** : le style Figma dit 24px ; la variable `Body/line_height_small` dit 28px. Sans effet visible ici (hauteur fixe de 54px), mais la question 7 reste ouverte.
23. **Groupe** : Figma n'a pas de composant « groupe de radios ». Dans la page, le conteneur portera `role="radiogroup"` et un libellé (« Type de voyage » proposé).

## Phase 3 : ds-input

24. **Fond du champ** : Figma utilise un blanc en dur, alors que la variable `input/bg` (#f4f4f4, gris clair) existe et n'est pas utilisée. J'ai suivi le rendu Figma (blanc), via le nouveau sémantique `color.background.surface` → `color.blanc`. Lequel fait foi ?
25. **Couleur du libellé** : liée à `text/secondary` (bleu), alors que la variable `input/label` (noir) existe. J'ai suivi le rendu Figma (bleu).
26. **Largeurs des tailles** (1507, 745, 369, 184,5 px) : ce sont des largeurs fixes, sans variable. Le champ prend la largeur de son conteneur, et c'est la mise en page (`ds-booking`) qui les donnera. Faut-il des largeurs fixes, ou des fractions de la grille (1, 1/2, 1/4, 1/8) ?
27. **États absents** : Figma ne dessine ni focus, ni erreur, ni désactivé, ni champ rempli. J'ai utilisé les variables Figma existantes : `input/border/focus` (contour violet, épaisseur du navigateur), `input/disabled/bg` (gris) et `input/text` (valeur saisie en noir). L'état erreur n'est pas implémenté (`input/border/error` existe) : à quoi ressemble-t-il ?
28. **Contraste à vérifier en Phase 4** : libellé bleu sur fond désactivé gris (#afaeae).

## Phase 3 : ds-card

29. **Noms Figma** : « Property 1 » devient l'attribut `property-1` (un nom d'attribut ne peut pas contenir d'espace), avec les valeurs `Default` et `Variant2`. `Variant2` est en fait l'état survolé. Le renommer en Figma (par exemple `état : default / hover`) ?
30. **Arrondi lié à une variable de typo** : l'arrondi de 20px est lié à `Sub Heading/size` (une taille de police). Je l'ai gardé tel quel. Faut-il un vrai token d'arrondi (`radius/lg` = 20 ?) ?
31. **Hauteur de l'image** : 180px en dur. J'ai ajouté le primitif `media.180` et le sémantique `size.media.card` (noms à valider).
32. **Taille de la carte** : 321×472 dans le composant, mais 282×459 dans la page ACCUEIL. La carte prend donc la taille de son conteneur.
33. **Survol** : `Variant2` s'applique au survol, et aussi quand le focus clavier est dans la carte (pour l'accessibilité). Le texte du bouton change alors de couleur (`action/secondary-press`), comme dans Figma.
34. **Texte du bouton** : Figma écrit « Achéter Maintenant » dans le composant, et « Acheter Maintenant » dans la page. J'ai utilisé l'orthographe de la page.

## Phase 3 : ds-tile

35. **Propriété `click`** : `Variant2` = survol, `Variant3` = pressé (d'après les couleurs). Elles s'appliquent aussi au survol et à l'appui réels. Le renommer en Figma (par exemple `état : default / hover / pressed`) ?
36. **Valeurs en dur** : le fond pressé est en `#f1c931` (= `yellow/400`, relié à `action/primary`), l'arrondi en 12px (relié à `radius/md`). Le fond par défaut est lié à `text/inverse`, une couleur de texte : je l'ai relié à `color.background.surface` (même blanc).
37. **Position icône / libellé** : en position absolue dans Figma, avec un écart d'environ 5,6px. Je les ai empilés avec un écart `space/4` (4px). Écart total de moins de 3px. Faut-il un espacement précis ?
38. **Taille** : 798×173 dans le composant, 798 et 815 de large dans la page. La tuile prend la taille de son conteneur ; la marge intérieure de 10px (en dur) n'a pas d'effet visible et n'est pas reprise.
39. **Icône** : le SVG Figma existe en deux couleurs, avec le même tracé. J'en ai fait une seule icône `src/assets/icons/briefcase.svg` qui prend la couleur du texte (`currentColor`). L'original reste dans `figma-extract/assets/ds-tile/`.
40. ✅ **Réglé en Phase 5** : dans la page, « Mes réservations » a l'icône valise et « Infos trafic » l'icône Info (lue dans Figma). Question d'origine : **Infos trafique** : dans la capture de la page ACCUEIL, les tuiles n'ont pas d'icône. À vérifier en Phase 5.

## Phase 3 : ds-offer

41. **Règle typographique** : quand une variable Figma et un style de texte se contredisent, je suis le style, car c'est lui qui est appliqué aux calques. Cela corrige `text.header` (24/32 au lieu de 32/40) et `text.body.line-height-small` (24 au lieu de 28). Le radio, le champ et la carte sont aussi plus fidèles. À reporter dans les variables Figma ?
42. **Largeurs en dur** : les colonnes (186, 158, 179px), la photo (139×140) et les marges (30 et 34px) ne sont liées à aucune variable. J'ai ajouté les primitifs `column.*` et `media.140` (photo arrondie à 140×140), et arrondi 30 et 34px à `space/32`. Écart de 2px au maximum.
43. **Badge « promo »** : dans Figma, c'est un `boutons_component`, donc un bouton cliquable sans action. C'est trompeur pour un lecteur d'écran. Faut-il un composant « badge » non cliquable ?
44. **Largeur du badge** : dans Figma, le bouton remplit sa colonne (138px) ; ici, il garde sa largeur naturelle (117px), centré dans la colonne.
45. **Ligne entière cliquable ?** Figma ne montre ni lien ni survol sur la ligne. Elle n'est pas interactive pour l'instant.

## Phase 3 : ds-nav-link

46. **`Variant2` = survol ?** Figma contient une interaction de prototype sur ce composant, mais l'outil qui la lit n'est pas disponible. D'après le dessin (souligné, plus grand), j'ai supposé que c'est le survol. Est-ce juste ?
47. **Changement de taille au survol** (16 → 18px) : le texte grossit, donc il pousse les liens voisins (la mise en page « saute »). C'est déconseillé pour la lisibilité. Garder la taille fixe et ne changer que le soulignement ?
48. **Couleur en dur** : `Variant2` utilise `#0d49c0` en dur (= `text/secondary`), relié au token.

## Phase 3 : ds-nav-menu

49. **Trois composants Figma réunis en un** : le déclencheur `supplément de voyage` (`click` : Default / Variant2 / Variant3) et les deux menus (`Property 1` : Default / Variant2). Un seul `ds-nav-menu` garde les deux attributs : `property-1` = ouvert ou fermé, `click` = apparence du déclencheur (Variant2 = survol, Variant3 = ouvert, mis automatiquement).
50. **Valeurs en dur** : marges du panneau de 18×16px (18 arrondi à `space/16`), écart de 7px sous le déclencheur (arrondi à `space/8`), arrondi de 12px (= `radius/md`). Le fond blanc est lié à `text/inverse` ; je l'ai relié à `color.background.surface`.
51. **Chevron** : les 3 SVG Figma sont identiques (blanc). J'en ai fait une icône `currentColor`, retournée quand le menu est ouvert.
52. **Coquilles dans Figma** : « Bus et tains » (corrigé en « Bus et trains » dans la story) et « Témoignages » suivi de deux espaces.
53. **Comportement** : clic ou Entrée pour ouvrir, Échap ou clic à l'extérieur pour fermer. Figma a des interactions de prototype, que je n'ai pas pu lire (outil indisponible) : ouverture au survol ou au clic ?

## Phase 3 : ds-filters et ds-range

54. ⚠️ **Contraste illisible** : dans le panneau ouvert, tous les textes sont **blancs (en dur) sur jaune** (#ffffff sur #f1c931, contraste d'environ 1,6:1, alors que le minimum WCAG est de 4,5:1). Le principe de lisibilité exige mieux. Je n'ai rien corrigé : faut-il passer ces textes en `text/secondary` (bleu, comme « Filtres ») ou en `text/default` ? Je le mesurerai en Phase 4.
55. **Nouveau composant `ds-range`** : dans Figma, les curseurs sont de simples calques (`bar prix`), pas un composant. J'en ai fait un composant réutilisable, à une ou deux poignées, basé sur des curseurs natifs (clavier et lecteurs d'écran). Faut-il le créer aussi dans Figma ?
56. **Valeurs en dur** : barre et poignée de 9px, trait de 1px, bordure de 2px, marges d'environ 28px. J'ai ajouté les primitifs `slider.9` et `border-width.1`, et les sémantiques `size.slider.*` et `border.width.hairline`. Les marges sont arrondies à `space/24`.
57. **Espacements irréguliers dans Figma** (16, 5, 4 et 25px). J'ai regroupé chaque section dans un groupe accessible (titre + curseurs), avec un écart de 8px entre les éléments et de 24px entre les sections. Le panneau mesure 445px de haut, contre 407px dans Figma.
58. **Valeurs des curseurs** : Figma n'indique ni les valeurs sélectionnées ni le pas. J'ai pris, pour la démonstration, 10 à 10 000 € (pas de 10) et 00:00 à 23:59 (pas de 5 min). Coquille : « Arrivé » (corrigé en « Arrivée » dans la story).
59. **Panneau ouvert** : il recouvre le contenu situé dessous (comme le cadre de 407px dans Figma) au lieu de le pousser. Échap le ferme.

## Phase 3 : ds-header

60. **Logo** : les deux SVG Figma ont des couleurs en dur (symbole `#F1C931` = `text/brand`, texte `#F4F4F4` = `background/default`). Je les ai réunis en `src/assets/logo-ryanair.svg`, intégré à l'en-tête, avec ses couleurs reliées à des tokens : il change donc de couleur avec l'identité. Si la **forme** du logo change avec l'identité `avant`, il faudra un second fichier. Lequel ?
61. **Sélecteur de langue** : ce n'est pas un composant dans Figma (des calques : drapeau en 3 rectangles en dur + chevron). Je l'ai fait avec `ds-nav-menu`, auquel j'ai ajouté une zone `label` pour y placer une image. Le contenu du menu n'existe pas dans Figma : je n'ai mis que « Français ». Quelles langues proposer ?
62. **Drapeau** : couleurs du drapeau français en dur (`#0D187D`, `#E5270A`, `#F4F4F4`) dans `src/assets/drapeaux/fr.svg`. C'est une image, pas une couleur de marque : elle ne change pas avec l'identité.
63. **Séparateurs** : trait `#258EFF` en dur. J'ai ajouté le sémantique `color.border.on-brand` (→ `Bleu/500`). Hauteur de 51px en dur, alignée sur la hauteur du contenu.
64. **Écarts** : le choix de langue a 4px de marge autour (hérités de `ds-nav-menu`), contre 0 dans Figma : les éléments de droite sont décalés de 15px au total. Hauteur de l'en-tête : 104px, contre 103px.
65. **Attributs `accessible-label`** : pour nommer un menu à image (le drapeau) ou un curseur sans libellé visible, j'utilise `accessible-label` et non `aria-label`, qui serait signalé comme erreur sur un élément sans rôle.

## Phase 3 : ds-search-form

66. **Variantes = choix de l'utilisateur** : `avion_a/r` ↔ `avion_aller simple` se fait par les radios, et `voiture_1` ↔ `voiture_2` par l'option « ville différente ». Les valeurs saisies sont conservées au changement. `hotel` est choisi depuis l'extérieur (par les onglets de `ds-booking`).
67. ⚠️ **Cases à cocher dessinées comme des radios** : « Je suis une personne à mobilité réduite », « Je rends la voiture dans une ville différente… » et « Le conducteur a entre 30 et 65 ans » sont des options indépendantes, mais Figma utilise le composant radio. J'ai ajouté à `ds-radio` un mode `toggle` (même dessin, rôle `checkbox`) pour que les lecteurs d'écran les annoncent correctement. Faut-il un vrai composant « case à cocher » (les variables `checkbox/*` existent déjà) ?
68. **Contenus à vérifier dans Figma** :
   - aller simple : le champ « Date de retour » est toujours affiché ;
   - voiture_2 : les deux champs s'appellent « Il me faut une voiture au départ de » (le second devrait sans doute être « Je rends la voiture à ») ;
   - hôtel : « Date de retrait » et « Heure de retrait » (vocabulaire de location de voiture ; « Date d'arrivée » ?) ;
   - aller-retour : deux rangées Départ / Arrivée (l'aller et le retour ?).
   J'ai gardé les textes Figma tels quels.
69. **Coquilles corrigées** : « Le conducteur à entre » → « a entre », « hotels » → « hôtels ».
70. **Fond jaune** lié à `text/brand` (une couleur de texte) : j'ai ajouté le sémantique `color.background.accent` (→ `yellow/400`).
71. **Bouton d'inversion** : cercle de 40px gris clair dans un anneau jaune de 45px (en dur), flèches `#0D49C0` en dur. L'anneau est arrondi à 2px de chaque côté (44px). Les deux flèches Figma (même tracé, tournées) sont réunies dans l'icône `src/assets/icons/swap.svg`. Elle inverse réellement les villes de départ et d'arrivée.
72. **Écarts mesurés** : hauteurs des 5 variantes identiques à Figma (336, 270, 336, 336, 284). Largeurs : champs de 746px (745), « Qui voyage » 181px (184,5), Filtres 354px (347). Marges du formulaire de 16px (17 × 16 dans Figma).
73. **Types des champs** : les dates et les heures sont des champs texte, comme dans Figma. Un sélecteur de date natif changerait l'apparence : à décider.

## Phase 3 : ds-booking

74. **Deux propriétés Figma synchronisées** : `reservation` (onglets : `vol_aller_simple`, `vol_a/r`, `voiture_01`, `voiture_02`, `hotel`) et `réservation` du formulaire (`avion_aller simple`, `avion_a/r`, `voiture_1`, `voiture_2`, `hotel`). Mêmes intentions sous deux noms et deux orthographes : à harmoniser dans Figma ?
75. **Onglet par défaut** : cliquer « Réserver un vol » ouvre `vol_aller_simple` (variante par défaut dans Figma), et non l'aller-retour. Est-ce voulu ?
76. **Valeurs en dur** : fond `#0d49c0` (= `background/brand`), marges latérales de 38px (arrondies à `space/32` : le formulaire fait donc 1564px de large au lieu de 1552px), icônes jaunes `#F1C931` / gris clair `#F4F4F4`, soulignement jaune de 2px visibles.
77. **Icônes d'onglet** : chaque icône Figma existe en deux couleurs. J'en ai fait une seule version par icône (`avion`, `voiture`, `hotel`) qui suit la couleur du texte : blanc quand l'onglet est actif (Figma : `#F4F4F4`, très légèrement gris), jaune sinon.
78. **Accessibilité** : motif ARIA « tabs » (flèches, Début / Fin, `aria-selected`, panneau relié à l'onglet actif). Figma ne définit pas le focus : contour violet `feedback/focus`.

## Phase 3 : ds-footer et ds-footer-column

79. **Pas un composant dans Figma** : le pied de page est un simple cadre de la maquette (88:1968). J'en ai fait `ds-footer`, avec un petit composant `ds-footer-column` pour les colonnes de liens. Faut-il les créer aussi comme composants dans Figma ?
80. **Couleurs d'action utilisées comme fonds** : le bandeau est lié à `action/secondary-hover` et le pied sombre à `action/secondary-press`. J'ai ajouté les sémantiques `color.background.highlight` (→ `Bleu/500`) et `color.background.deep` (→ `Bleu/950`), et `color.border.inverse` (→ blanc) pour les traits blancs en dur.
81. **Valeurs en dur reprises en tokens** (noms à valider) : visuel des téléphones (285, 190, 115, 95 et 39px → `size.illustration.*`), colonnes de 269 et 310px et texte de 396px (`size.column.xl`, `2xl`, `3xl`).
82. **Valeurs en dur arrondies** : marges du bandeau de 46px → 32px (le bandeau fait 224px de haut au lieu de 252px), écarts de 60-61px → 64px (deux fois `space/32`).
83. **Logos** : le grand logo (220×88) et le petit symbole (24px) sont intégrés, avec des couleurs reliées aux tokens (comme dans l'en-tête). Icônes des réseaux sociaux, chevrons et QR code en `currentColor` (jaune `text/brand` pour les réseaux, blanc ailleurs). Le masque Figma de l'icône Facebook (carré plein) n'a aucun effet : il n'est pas repris.
84. ⚠️ **Poids des images** : les deux captures de téléphone font 0,7 et 1,8 Mo (1596×3212px) pour un affichage de 190px de large. Je les ai gardées telles quelles (fichiers Figma) : faut-il des versions allégées ?
85. **Texte en capitales** : le texte du bandeau a `text-transform: capitalize` dans Figma (« Votre Carte D'embarquement Est À Portée… »). Je l'ai gardé ; c'est moins lisible. À retirer ?
86. **Contenu** : textes Figma repris, avec les espaces superflus supprimés. Les liens n'ont pas de destination dans Figma (`href="#"`).

## Phase 4 : violations d'accessibilité (contraste)

Audit axe-core (moteur de l'addon a11y), règles WCAG 2.1 A et AA, sur les 48 stories, le 2026-12-09. **Aucune autre violation que le contraste.** Aucun token n'a été corrigé : pour chaque ligne, il faut décider **s'il faut corriger le sémantique ou le primitif, et au nom de quel principe** (principes encore à fournir).

### Identité `apres`

| # | Où | Texte / fond | Contraste (requis) | Tokens en cause |
|---|---|---|---|---|
| A1 | `ds-button` primary, survol (3 tailles) | `#258eff` sur `#f9eb8f` | 2,7:1 (4,5:1) | `button.primary.text-hover` → `action.secondary-hover` (Bleu/500) sur `button.primary.bg-hover` → `action.primary-hover` (yellow/200) |
| A2 | `ds-button` secondary, survol (3 tailles) | `#f9eb8f` sur `#258eff` | 2,7:1 (4,5:1) | `button.secondry.text-hover` → `action.primary-hover` sur `button.secondry.bg-hover` → `action.secondary-hover` |
| A3 | `ds-button` tertiary, survol (3 tailles) | `#258eff` sur blanc | 3,28:1 (4,5:1) ; ≈ 3:1 sur le fond de page `#f4f4f4` | `button.tertiary.text-hover` → `action.secondary-hover` (Bleu/500) |
| A4 | `ds-button` secondary, error (3 tailles) | `#dbdbdb` sur `#e86767` | 2,3:1 (4,5:1) | `button.secondry.text-error` → `feedback.disabled` (Gris/200) sur `action.erro-secondary` (Rouge/300) |
| A5 | `ds-tile` Variant2 (survol) | `#0e72ff` sur `#f9eb8f` | 3,55:1 (4,5:1) | `tile.text-hover` → `text.hover` (Bleu/600) sur `tile.bg-hover` → `action.primary-hover` (yellow/200) |
| ~~A6~~ ✅ **Résolu par Figma le 10/12/2026** (texte passé en `text/secondary`, 4,8:1) | `ds-filters` ouvert et `ds-range` : titres, libellés, bornes | blanc sur `#f1c931` | **1,59:1** (4,5:1) | `filters.panel.text` et `range.text` → `text.inverse` sur `filters.bg` → `action.primary` (yellow/400) |
| A7 | `ds-footer`, bandeau application : texte et lien | blanc sur `#258eff` | 3,28:1 (4,5:1) | `footer.app.text` → `text.inverse` sur `footer.app.bg` → `background.highlight` (Bleu/500). Le titre (24px gras) passe : 3:1 suffit pour un grand texte. |

Questions :
- **A1, A2, A3, A5** : la famille « survol » repose sur Bleu/500-600 et yellow/200, trop proches en luminosité. Faut-il corriger les **primitifs** (assombrir Bleu/500, par exemple) ou changer les **sémantiques** de survol (pointer vers Bleu/800 – 950) ?
- **A4** : faut-il un texte foncé sur le rouge clair (sémantique `button.secondry.text-error` → `text.default` ?), ou un rouge plus foncé (primitif) ?
- **A6** : texte bleu `text/secondary` (4,8:1 sur ce jaune) ou noir `text/default` (13,1:1) ? C'est le cas le plus grave.
- **A7** : texte bleu nuit sur bleu clair, ou bandeau plus foncé ?

Hors règle : les états **désactivés** sont exemptés par les WCAG, mais leurs contrastes restent faibles (par exemple `#434343` sur `#dbdbdb` pour le tertiary désactivé sur fond clair). À garder en tête si le principe de lisibilité s'applique aussi aux éléments inactifs.

### Identité `avant`

**Non auditée** : aucune valeur dans Figma (`tokens/brands/avant/` vide, pas de `build/avant.css`). L'audit sera relancé dès que le mode `avant` existera.

## Phase 5 : page ACCUEIL

87. **Comparaison avec la maquette** (page de 1728px) : positions verticales identiques à 1px près jusqu'au titre « Offres et destinations » (46 / 172 / 750 / 1013 / 1562, contre 46 / 171 / 749 / 1012 / 1561 dans Figma). Le pied de page commence 25px plus bas (marges des 6 lignes d'offre arrondies de 30 à 32px). La page fait 4052px de haut, contre 4139px (pied de page plus court, voir n° 82).
88. **Tokens de mise en page** (noms à valider) : `layout.content-width` (1629), `cards-width` (1200), `section-width` (968), `section-gap` (90), `page-top` (46), `header-gap` (22), `title-gap` (43), `card-height` (459), `tile-height` (173), `more-height` (162). Ce sont des valeurs en dur dans Figma, ajoutées comme primitifs `layout.*`.
89. **Titre « Offres et destinations »** : couleur `#0d49c0` en dur dans Figma, reliée à `text/secondary`, style Title page (48/56). La page n'a pas de titre de niveau 1 (`<h1>`) dans Figma : faut-il en ajouter un, éventuellement invisible, pour les lecteurs d'écran ?
90. **Contenus corrigés** : « Infos trafique » → « Infos trafic », « Les meilleurs prix pour du la marché » → « Les meilleurs prix du marché », double espace retiré dans « Profitez d'un transfert ».
91. **Lisbonne** utilise la photo d'Agadir dans Figma. Je l'ai gardée : quelle photo mettre ?
92. **Cartes de la page** : leurs textes sont en `background/default` (#f4f4f4) dans la page, mais en `text/inverse` (blanc) dans le composant. J'ai gardé le composant (différence à peine visible). Même chose pour l'accroche de « Location Auto », en 20px au lieu de 18px.
93. **Recadrage des photos de destination** : Figma positionne certaines images à la main (Faro, Barcelone). La page les recadre automatiquement, centrées : le cadrage peut légèrement différer.
94. ⚠️ **Poids des images** : environ 37 Mo pour les 9 photos (jusqu'à 7 Mo pour une vignette affichée en 140px), plus 2,5 Mo pour les téléphones. Fichiers Figma gardés tels quels : des versions allégées sont fortement recommandées avant la mise en ligne.
95. **Page non adaptée aux petits écrans** : la maquette n'existe qu'en version bureau (1728px). Sur un écran étroit, la page se resserre sans mise en page dédiée. Une maquette mobile est-elle prévue ? (Les styles de texte `mobile/*` existent dans Figma.)
96. **Identité par l'adresse** : `?identite=apres` (par défaut) ou `?identite=avant`. Sans valeurs `avant`, la page reste en `apres` et l'indique seulement dans la console du navigateur (aucun élément d'interface, comme demandé).
97. **Accessibilité de la page complète** (identité `apres`, au repos) : une seule violation visible, A7 (texte blanc sur le bandeau bleu clair du pied de page, 3,28:1). Les autres (A1 – A6) apparaissent au survol ou avec les filtres ouverts.

## Mise à jour Figma du 10/12/2026 (en-tête, filtres, réservation)

Relu dans Figma : `header` (109:2426), `Component 1` (101:4791), `reservation` (149:5639). Les valeurs des variables n'ont pas changé.

- **Filtres** : textes du panneau et des curseurs passés de blanc à `text/secondary`, ce qui résout A6.
- **Logo** : agrandi (cadre de 494 × 44, contre 116 × 14 auparavant), SVG remplacé.
- **Drapeau** : réduit (52,7 × 28,2, contre 89,7 × 48), SVG remplacé.
- **Onglets de réservation** : l'écart entre l'icône et le libellé passe de `space/8` à `space/12`.

98. **Onglets de réservation incohérents** : dans Figma, l'écart passe à `space/12` pour « Louer une voiture » et « Réserver un hôtel », mais reste à `space/8` pour « Réserver un vol ». J'ai reproduit Figma avec deux tokens (`booking.tab.gap` et `booking.tab.gap-vol`). Est-ce voulu, ou faut-il mettre `space/12` partout ? Dans ce cas, il suffira de supprimer `gap-vol`.
99. **Logo plus large que sa zone** : le cadre du logo mesure 494px, mais la colonne qui le contient n'en mesure que 340 (avec 32px de marge). Le dessin n'occupe qu'une partie du cadre, ce qui laisse un vide à droite du logo. J'ai gardé le cadre de Figma tel quel. Faut-il le recadrer sur le dessin ?
100. **Tailles du logo et du drapeau** : ce sont des valeurs en dur dans Figma, portées par les fichiers SVG et non par des tokens (comme auparavant). Faut-il des tokens `size.logo` et `size.flag` ?

