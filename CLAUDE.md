# Frieren の Mimic — consignes pour l'agent

Mini-jeu incrémental de fan, en français. Tout le jeu tient dans `index.html` (HTML, CSS, JS et images en base64), sans dépendance ni étape de build. Le site https://kazafk.github.io/mikanomimic/ sert la branche `main` telle quelle.

La personne qui travaille avec toi peut débuter. Explique ce que tu fais en français simple, sans jargon inutile, et fais toi-même les commandes git plutôt que de les lui dicter.

## Règles impératives

1. **Ne jamais pousser sur `main`.** Toujours une branche, puis une pull request (voir « Déroulement »). Ne fusionne pas toi-même : c'est Kazafk qui relit et fusionne.
2. **Ne jamais lire `index.html` en entier.** Il contient des lignes de plusieurs centaines de milliers de caractères (images en base64) qui saturent le contexte. Lance `node tools/vue.js` et lis `vue.html`, une copie où les images sont remplacées par `data:B64[taille]`. Les numéros de ligne sont les mêmes dans les deux fichiers. Modifie ensuite `index.html` par remplacement de chaîne exacte (outil Edit), jamais en réécrivant le fichier. `vue.html` est ignoré par git : ne le modifie pas, régénère-le.
3. **Un seul fichier, zéro dépendance.** Pas de framework, pas de CDN, pas de fichier image séparé, pas de build.
4. **Ne pas casser les sauvegardes.** Voir « Sauvegardes ».
5. **Tout le texte du jeu est en français**, avec les accents, l'apostrophe typographique `’` et la virgule décimale (passer par `fmt()` et `pc()`).
6. **Vérifier avant de proposer** : simulateur pour toute modification des règles ou des chiffres, navigateur pour tout changement visuel (voir « Vérifier »).
7. **Jeu de fan non commercial.** Ne copie aucune image officielle de *Frieren* (captures, artworks) dans le dépôt. Les illustrations sont générées puis retouchées.
8. **Vie privée.** Dans les commits, utilise l'adresse `noreply` GitHub du contributeur, pas son adresse personnelle. N'écris ni clé d'API ni mot de passe dans le dépôt.

## Déroulement d'une contribution

```
git checkout main && git pull
git checkout -b <type>/<sujet-court>      # ex. fix/bulle-decalee, feat/nouveau-sort, docs/readme
# ... modifications, vérifications ...
git add -A && git commit -m "Phrase courte en français"
git push -u origin <branche>
gh pr create --fill                        # puis complète le modèle de PR
```

- Une PR par sujet, la plus petite possible.
- Message de commit : une phrase en français décrivant l'effet (« Corrige la bulle décalée sur téléphone »). Ajoute `Fixes #12` dans le corps si la PR règle l'issue 12.
- Si une règle du jeu change, dis-le dans la PR : le wiki (dépôt séparé `mikanomimic.wiki`) devra être mis à jour après fusion.
- Si `gh` n'est pas installé ou connecté, guide la personne : `gh auth login`.
- Adresse de commit : `git config user.email "<id>+<login>@users.noreply.github.com"` (visible dans GitHub, Settings, Emails).

## Carte de `index.html`

Ordre du fichier : `<style>` (thèmes, mise en page, animations), le HTML (colonne A : en-tête, objectif, arène ; colonne B : équipe, grimoire, divers), puis un seul `<script>`.

| Élément | Rôle |
|---|---|
| `const KEY=...,NGX=...` | Toutes les constantes d'équilibrage sur une ligne |
| `IMG` | Images en base64 (clé → data URI). Les `href` du SVG sont posés en JS à partir de cet objet |
| `SP`, `CHO`, `BL`, `UP`, `ACH` | Sorts, sorts proposés au choix, bénédictions, améliorations d'équipe, succès |
| `S` / `fresh()` / `adopt(o)` | État du jeu, état neuf, validation et migration d'une sauvegarde |
| `maxHP`, `clickDmg`, `hitDmg`, `chance`, `cost`, `nm` | Formules |
| `open`, `attack`, `defeat`, `realChest`, `learn` | Déroulement d'un combat |
| `ngPlus`, `bless`, `nm`, `nmm` | New Game+. `nm()` multiplie l'or et l'XP (×2 par boucle), `nmm()` les PV et dégâts des mimics (×1,25 par boucle, plafonné selon les bénédictions pour que l'étage 1 reste battable) |
| `autoBuy`, `autoClick` | Automatismes |
| `step(dt)`, `tick()` | Boucle de jeu : `tick` toutes les 100 ms, rattrapage silencieux de l'absence (2 h max) |
| `render()` | Affichage. Utilise `N`, `T`, `W`, `D`, `C`, qui n'écrivent dans le DOM que si la valeur change |
| `fmt(n)`, `pc(x)` | Format des nombres : k, M, Md, puis `1,01×10²⁷` |
| `silent` | Vrai pendant le rattrapage : aucun effet visuel ni sonore ne doit s'y déclencher |

Scène : `<svg id="chest" viewBox="-52 -50 314 220">` dans `.scene`. Groupes : `.parts` (couvercle, base, crocs, Frieren qui saute), `.bite` (quatre poses `iB1` à `iB4` qui alternent par les `@keyframes fra` à `frd`), `.wedge`, `.aura`. Le décor est en deux images (`bgw` mur, `bgf` sol) posées par `.scene::before` et `::after`. Classes d'état sur `#chest` : `mimic`, `eat`, `chomp`, `real`, `boss`, `hit`, `shake`.

Les règles du jeu vues par le joueur sont décrites dans le wiki : https://github.com/Kazafk/mikanomimic/wiki

## Sauvegardes

L'état `S` est enregistré dans `localStorage` sous la clé `vraicoffre`. Des joueurs ont des parties en cours.

- Tout nouveau champ de `S` doit être ajouté dans `fresh()` avec une valeur par défaut, et validé dans `adopt()` (les nombres passent par la liste traitée avec `num`).
- Ne renomme pas et ne change pas le sens d'un champ existant sans écrire la migration dans `adopt()`.
- Ne change pas `KEY`.
- Teste le chargement d'une ancienne sauvegarde : dans la console du navigateur, regarde `localStorage.vraicoffre` avant et après.

## Vérifier

**Règles et chiffres** — le simulateur joue des parties complètes sans navigateur :

```
node tools/sim.js index.html 2 rand 4
```

Cela joue 2 parties, sorts choisis au hasard, 4 boucles dont 3 New Game+ ; compter une à deux minutes. Repères actuels : première partie 19 à 28 min, 15 à 45 défaites, étage final 200 à 260 ; chaque New Game+ 13 à 18 min, 15 à 45 défaites, environ 1 100 niveaux achetés par boucle. Lance-le avant et après ta modification et donne les deux résultats dans la PR. Les résultats varient d'une partie à l'autre : ne conclus pas sur une seule.

**Affichage** — sers le dossier puis ouvre la page :

```
python -m http.server 8765        # puis http://localhost:8765
```

Regarde en largeur téléphone (375 px) et ordinateur, et vérifie qu'il n'y a pas d'erreur dans la console. Depuis la console, tu peux placer le jeu dans une situation donnée : `S.stage=35; S.up.hp=200; S.php=maxHP(); render()`. La teinte du mur change avec l'étage ; les thèmes clair et sombre suivent le système.

## Images

Les illustrations sont générées par IA (Gemini) sur fond vert uni `#00FF00`, détourées, redimensionnées, puis intégrées en WebP base64.

```
python tools/images/detourage.py entree.png sortie.webp 440     # détoure et met à 440 px de large (Pillow requis)
node tools/images/integrer.js <clé> sortie.webp                  # remplace ou ajoute IMG[clé] dans index.html
```

- Portraits : 176×176, fond uni coloré, sans détourage.
- Poses dans le mimic : 440 px de large, coffre strictement identique d'une pose à l'autre (les générer dans la même conversation en demandant de ne changer que les membres). Compte les jambes et les mains avant d'intégrer.
- `tools/images/recepteur.py` sert à récupérer une image depuis une page du navigateur vers `tools/images/recu/` quand le téléchargement direct n'est pas possible.
- Poids : `index.html` pèse environ 520 Ko. Chaque image ajoutée compte ; indique le poids avant et après dans la PR.

## À ne pas faire

- Ajouter un fichier de build, un `package.json`, un framework ou un moteur 3D (voir l'issue #2).
- Reformater ou « nettoyer » le code existant en passant : le style compact est voulu, et un gros diff rend la relecture impossible.
- Modifier les réglages du dépôt, GitHub Pages ou le wiki sans demande explicite de Kazafk.
