# Contribuer à Frieren の Mimic

Merci de vouloir aider ! Ce guide suppose que vous débutez et que vous travaillez avec Claude (Claude Code). Vous n'avez pas besoin de savoir coder : vous décrivez ce que vous voulez, Claude fait les modifications, et Kazafk relit avant publication.

## En deux mots

1. Vous ne modifiez jamais directement la version publiée (la branche `main`).
2. Chaque changement passe par une **pull request** (PR) : une proposition que Kazafk relit puis fusionne. Le site se met à jour tout seul après la fusion.

## Installation, une seule fois

1. Installez [Git](https://git-scm.com/downloads), [GitHub CLI](https://cli.github.com/) et [Claude Code](https://claude.com/claude-code). Node.js et Python servent aux outils de vérification ; Claude vous dira s'ils manquent.
2. Dans un terminal, lancez ces commandes l'une après l'autre :

```
gh auth login
gh repo clone Kazafk/mikanomimic
cd mikanomimic
claude
```

Claude lit automatiquement le fichier [CLAUDE.md](CLAUDE.md), qui contient tout ce qu'il doit savoir sur le projet. Vous n'avez rien à lui expliquer.

Les fois suivantes, il suffit de revenir dans le dossier `mikanomimic` et de lancer `claude`.

## Proposer un changement

Dites simplement à Claude ce que vous voulez, par exemple :

> Traite l'issue #7 et ouvre une pull request.

> La bulle de Frieren est décalée sur mon téléphone, corrige-la et ouvre une pull request.

Claude crée une branche, fait la modification, la vérifie, puis ouvre la PR et vous donne son lien. Relisez la description, essayez le jeu en local si Claude vous le propose, et c'est tout : Kazafk prend le relais.

Si Kazafk demande une correction dans la PR, donnez le lien de la PR à Claude et demandez-lui de traiter les commentaires.

## Signaler un problème ou une idée

Pas besoin de PR pour ça : ouvrez une [issue](https://github.com/Kazafk/mikanomimic/issues/new/choose). Un bon signalement contient une capture d'écran et l'appareil utilisé. Pour un problème d'équilibrage, ajoutez l'étage, le nombre de New Game+ et les chiffres affichés.

## Ce qu'il faut savoir sur le projet

- Tout le jeu est dans un seul fichier, `index.html`. C'est voulu : pas d'installation, pas de serveur.
- Les joueurs ont des parties en cours : un changement ne doit pas effacer leur sauvegarde.
- Les règles et les chiffres se vérifient avec un simulateur (`tools/sim.js`) avant d'être proposés.
- Les illustrations sont générées par IA puis retouchées ; on n'utilise aucune image officielle de l'anime.
- La [documentation du jeu](https://github.com/Kazafk/mikanomimic/wiki) est dans le wiki.

## En cas de doute

Demandez à Claude d'expliquer ce qu'il s'apprête à faire avant de le faire, ou posez la question dans l'issue concernée. Rien de ce que vous faites sur une branche ne peut casser le jeu publié.
