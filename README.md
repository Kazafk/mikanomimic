# Frieren の Mimic

Mini-jeu incrémental de fan, inspiré de la scène du mimic de *Frieren*. Tout tient dans un seul fichier : [frieren-no-mimic.html](frieren-no-mimic.html).

## Jouer

Ouvrez `frieren-no-mimic.html` dans un navigateur. Aucune installation, aucun serveur.

## Principe

- Ouvrez des coffres. Presque tous sont des mimics qui avalent Frieren : tapez pour la libérer et gagner de l'or.
- Avec l'or, recrutez l'équipe (Stark, Fern, Sein, Eisen), qui combat et ouvre les coffres à votre place, y compris en votre absence (jusqu'à 2 h).
- Chaque vrai coffre augmente la chance d'en trouver d'autres et propose deux sorts au choix.
- Tous les 10 étages, un grand mimic garde le passage.
- Objectif : atteindre 100 % de chance de vrai coffre, puis recommencer en New Game+ avec une bénédiction permanente.

## Technique

- HTML, CSS et JavaScript sans dépendance ; les images sont intégrées au fichier.
- La progression est enregistrée dans le navigateur (`localStorage`). Un code d'export permet de la transférer.
- Mise en page adaptative, du petit téléphone au grand écran.

## Crédits

- Les illustrations ont été générées par IA (Gemini), puis détourées et animées en CSS.
- *Frieren* (Sōsō no Frieren) appartient à ses ayants droit. Ce projet est un jeu de fan non officiel et non commercial.
