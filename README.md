# Frieren の Mimic

Mini-jeu incrémental de fan, inspiré de la scène du mimic de *Frieren*. Frieren adore les coffres, mais presque tous sont des mimics : libérez-la, recrutez l'équipe et trouvez les vrais coffres.

Tout le jeu tient dans un seul fichier, [frieren-no-mimic.html](frieren-no-mimic.html) : pas d'installation, pas de serveur, pas de dépendance.

<p align="center"><img src="docs/capture.jpg" alt="Frieren mordue par un mimic à l'étage 23" width="320"></p>

## Sommaire

- [Jouer](#jouer)
- [But du jeu](#but-du-jeu)
- [Déroulement d'un combat](#déroulement-dun-combat)
- [L'équipe](#léquipe)
- [Le grimoire](#le-grimoire)
- [Étages, élites et boss](#étages-élites-et-boss)
- [New Game+](#new-game)
- [Succès](#succès)
- [Confort de jeu](#confort-de-jeu)
- [Sauvegarde](#sauvegarde)
- [Technique](#technique)
- [Équilibrage](#équilibrage)
- [Limites connues](#limites-connues)
- [Crédits](#crédits)

## Jouer

Téléchargez `frieren-no-mimic.html` et ouvrez-le dans un navigateur récent (Chrome, Edge, Firefox, Safari), sur ordinateur ou sur téléphone.

Une connexion n'est utile que pour charger les deux polices d'écriture ; sans elle, le jeu fonctionne avec les polices du système.

## But du jeu

Atteindre **100 % de chance de vrai coffre**. On part de 2 %, et la chance monte de quatre façons :

| Source | Gain |
|---|---|
| Chaque vrai coffre ouvert (sort « Champ de fleurs ») | +0,15 point |
| Prière à la statue de Himmel (20 niveaux) | +0,2 point par niveau |
| Premier grand mimic vaincu à chaque palier de 10 étages | +2 points |
| Bénédiction « Fleur bleue de Himmel » (New Game+) | +2 points, pour toujours |

Une longue série sans vrai coffre finit toujours par en donner un.

## Déroulement d'un combat

1. On ouvre un coffre, au clic ou automatiquement.
2. Si c'est un mimic, il avale Frieren et la mord toutes les 1,4 s.
3. Les clics, Stark et Fern lui font perdre des PV ; Sein soigne Frieren en continu.
4. Mimic vaincu : de l'or et de l'XP pour Fern et Stark.
5. À 0 PV, Frieren est recrachée 2 étages plus bas. Rien n'est perdu.

## L'équipe

L'or sert à recruter et à renforcer l'équipe. Chaque niveau coûte 35 % de plus que le précédent.

| Amélioration | Effet par niveau | Coût initial |
|---|---|---|
| Stark, le guerrier | +0,4 clic auto/s et +0,5 dégât par clic ; ouvre aussi les coffres | 30 |
| Fern, l'apprentie | +5 coups par seconde | 25 |
| Soins de Sein | Lancers de soin plus fréquents (5 % des PV max par lancer, 20/s au plus) | 15 |
| Le steak d'Eisen | +10 % de PV max | 20 |
| Ultime de Fern | Mana plein : 25× les dégâts/s de Fern d'un coup ; recharge plus rapide | 300 |
| Ultime de Stark | Endurance pleine : 25× les dégâts/s de Stark d'un coup ; recharge plus rapide | 300 |
| Prière à la statue de Himmel | +0,2 point de chance de vrai coffre (20 niveaux au plus) | 400 |

Fern et Stark gagnent aussi des niveaux avec l'XP des combats : +10 % de dégâts par niveau.

## Le grimoire

Chaque vrai coffre fait fleurir le champ de fleurs et propose **deux sorts au choix** parmi quatre. Un sort déjà connu gagne un niveau.

| Sort | Effet par niveau |
|---|---|
| Zoltraak | Dégâts ×1,5 |
| Diagoldze | Or gagné ×1,5 |
| Attaque en série | Clics auto et coups de Fern ×1,25 |
| Magie défensive | PV max ×1,5 |
| Champ de fleurs (automatique) | Chance de vrai coffre +0,15 point |

Le bouton « Choix des sorts » permet de passer en choix automatique avec un sort prioritaire. Pendant une absence, le choix est fait au hasard entre les deux sorts proposés.

## Étages, élites et boss

- **Étages** : on monte d'un étage tous les 4 mimics vaincus, à condition que Frieren termine le combat avec au moins 80 % de ses PV. Les mimics gagnent 25 % de PV et 20 % de dégâts par étage, et rapportent 20 % d'or en plus.
- **Élites** : à partir de l'étage 2, un mimic sur dix est un « Mimic de l'ère de Flamme » : 6 fois plus de PV, 30 % de dégâts en plus, 10 fois plus d'or.
- **Boss** : tous les 10 étages, un grand mimic garde le passage (20 fois plus de PV, 2 fois plus de dégâts, 25 fois plus d'or). Le vaincre pour la première fois donne +2 points de chance. Après un échec, il faut gagner 8 combats avant de retenter, puis 16, 32 et 64 au plus.
- **Décor** : le donjon change de teinte tous les 10 étages.

## New Game+

À 100 % de chance, l'aventure repart : le grimoire et l'étage reviennent à zéro, les mimics deviennent 12 fois plus coriaces et généreux à chaque boucle. L'équipe, ses niveaux et l'or sont conservés.

À chaque boucle, on choisit une **bénédiction permanente** parmi trois tirées au hasard :

| Bénédiction | Effet |
|---|---|
| Héritage de Flamme | Dégâts ×3 |
| Bénédiction de la Déesse | PV max ×3 |
| Trésor de Heiter | Or gagné ×3 |
| Fleur bleue de Himmel | +2 points de chance de vrai coffre |
| Enseignement de Serie | XP de Fern et de Stark ×3 |

## Succès

Quinze succès, de « Premier mimic » à « Mille ans de plus » (trois New Game+), en passant par « 暗いよ、怖いよ！ » (être recrachée 10 fois) et « Magie éclair » (atteindre 100 % en moins de 20 minutes).

## Confort de jeu

- **Achat automatique** : achète en continu l'amélioration la moins chère.
- **Achat par ×1, ×10 ou max**.
- **Progression hors-ligne** : jusqu'à 2 h d'absence sont rattrapées au retour, avec un résumé.
- **Son et vibrations** : désactivés par défaut.
- **Partager mon score** : copie un résumé de la partie.
- **Deux thèmes**, clair et sombre, selon le réglage du système.
- **Mise en page adaptative** : une colonne sur téléphone, deux sur tablette et ordinateur, trois sur grand écran.

## Sauvegarde

La progression est enregistrée dans le navigateur (`localStorage`, clé `vraicoffre`), toutes les 5 secondes et à la fermeture de l'onglet. Elle est donc propre à un navigateur et à un appareil.

Pour changer d'appareil, la section « Sauvegarde » du jeu exporte un code à coller de l'autre côté avec « Importer ». Les sauvegardes d'anciennes versions sont converties, et une sauvegarde abîmée est réparée au chargement.

## Technique

- **Un seul fichier** : HTML, CSS et JavaScript, sans bibliothèque ni étape de compilation. Les images sont intégrées en WebP encodé en base64.
- **Boucle de jeu** : un pas toutes les 100 ms, calculé sur le temps réellement écoulé. Quand l'onglet est en arrière-plan ou fermé, le temps manquant est rejoué par pas de 0,25 s, sans effets visuels.
- **Scène** : un SVG qui assemble des images découpées en pièces (couvercle, base, crocs, Frieren, grimoire, bulle). Les animations sont en CSS : le couvercle se soulève, Frieren plonge dans la gueule, puis deux poses alternent pendant qu'elle se débat.
- **Affichage** : chaque texte et chaque barre n'est réécrit que si sa valeur a changé.
- **Accessibilité** : bouton d'action au clavier, annonces du journal de combat, respect du réglage « réduire les animations ».

## Équilibrage

Les valeurs ont été réglées avec un simulateur qui joue des parties complètes à la place d'un joueur (clics au début, achat automatique, différentes stratégies de sorts).

| Mesure | Résultat simulé |
|---|---|
| Premier vrai coffre | 1 à 4 minutes |
| Première partie jusqu'à 100 % | 20 à 33 minutes selon les sorts choisis |
| Défaites pendant la première partie | 4 à 12 |
| New Game+ 2 et 3 | environ 14 minutes chacun |
| New Game+ 4 à 7 | 20 à 50 minutes |
| New Game+ 8 | environ 5 heures : c'est le mur de fin |

Ces chiffres viennent de la simulation, pas de mesures sur de vrais joueurs.

## Limites connues

- Les New Game+ 2 et 3 sont plus rapides que la première partie ; la difficulté ne remonte qu'à partir du quatrième.
- Le coffre du boss est violet quand il est fermé, mais brun une fois Frieren mordue.
- Le texte de la bulle « 暗いよ、怖いよ！ » dépend d'une police japonaise présente sur l'appareil.
- Le simulateur d'équilibrage et les images sources ne sont pas dans ce dépôt.

## Crédits

- **Illustrations** : générées par IA avec Gemini, puis détourées, découpées et animées à la main en CSS.
- **Code** : écrit avec l'aide de Claude Code.
- **Polices** : Cormorant Garamond et Alegreya Sans (Google Fonts).
- ***Frieren*** (*Sōsō no Frieren*) appartient à ses ayants droit. Ce projet est un jeu de fan, non officiel et non commercial.
