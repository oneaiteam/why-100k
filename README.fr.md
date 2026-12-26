# 3D 100 000 Pourquoi · 3D 十万个为什么

**Une encyclopédie scientifique 3D interactive et open source, pour les enfants et leurs parents.**

[English](README.md) | [中文](README.zh.md) | [Français](README.fr.md) · [Site en ligne](https://why.oneaiteam.com/) · [Vitrine interactive](https://why.oneaiteam.com/rich/)

Chaque question tient dans une seule page HTML autonome : une explication adaptée aux enfants en 中文 / English / Français, et une vraie scène 3D que l'on peut faire tourner, faire glisser et manipuler. Aucune compilation, aucun bundler, aucun CDN externe. Ouvrez la page dans un navigateur, et c'est parti.

Par défaut, tous les documents et toutes les scènes de ce projet sont trilingues (中文 / EN / FR).

## À voir en ligne

| N° | Question | Page en ligne |
| --- | --- | --- |
| 000101 | 为什么行星都绕着太阳转？ · Pourquoi toutes les planètes tournent-elles autour du Soleil ? | [why.oneaiteam.com/q/000101/](https://why.oneaiteam.com/q/000101/) |
| 000245 | 为什么太阳对行星的引力只沿连线方向而不改变角动量？ · Pourquoi la force centrale du Soleil agit-elle uniquement selon la ligne Soleil-planète et conserve-t-elle le moment cinétique ? | [why.oneaiteam.com/q/000245/](https://why.oneaiteam.com/q/000245/) |
| 000250 | 为什么太阳和行星其实是在绕共同质心旋转？ · Pourquoi le Soleil et les planètes tournent-ils autour d'un centre de masse commun ? | [why.oneaiteam.com/q/000250/](https://why.oneaiteam.com/q/000250/) |
| 000261 | 为什么行星绕太阳一圈叫一年？ · Pourquoi appelle-t-on une année un tour complet d'une planète autour du Soleil ? | [why.oneaiteam.com/q/000261/](https://why.oneaiteam.com/q/000261/) |

Ce dépôt propose une sélection de 10 scènes. La collection complète se trouve sur la [vitrine interactive](https://why.oneaiteam.com/rich/). La liste des questions de ce dépôt est dans [`catalog.json`](catalog.json).

## Aperçu en local

```bash
git clone https://github.com/oneaiteam/why-100k.git
cd why-100k
python3 -m http.server 8000
```

Ouvrez ensuite <http://localhost:8000/> pour la page d'accueil locale, ou <http://localhost:8000/questions/000101/> pour une scène.

Lancez le serveur depuis la racine du dépôt. Chaque page charge Three.js depuis le chemin absolu `/assets/why3d/three.module.min.js` : si vous ouvrez le fichier HTML directement (`file://`), la scène 3D ne se chargera pas.

## Contenu du dépôt

```
questions/<id>/index.html   une page 3D interactive autonome par question
templates/question-template.html   modèle de départ commenté pour une nouvelle question
assets/why3d/               Three.js r180 (MIT), servi en local
catalog.json                index des questions de ce dépôt
scripts/validate.mjs        vérifie chaque page (exécuté aussi par la CI)
index.html                  page d'accueil locale avec sélecteur 中文 / EN / FR
```

## Contribuer

Les parents, les enseignants, les enfants accompagnés d'un adulte et les développeurs sont tous les bienvenus.

- **Proposer une nouvelle question « Pourquoi »** : ouvrez une issue [New question](https://github.com/oneaiteam/why-100k/issues/new?template=new-question.md).
- **Améliorer une scène existante** : ouvrez une issue [Improve a scene](https://github.com/oneaiteam/why-100k/issues/new?template=improve-scene.md), ou envoyez directement une pull request.
- **Ajouter ou améliorer une question en une seule pull request** :
  1. Copiez `templates/question-template.html` vers `questions/<id>/index.html` (nouvelle question), ou modifiez un `questions/<id>/index.html` existant.
  2. Gardez la page autonome : un seul fichier HTML, Three.js importé depuis `/assets/why3d/`, sans CDN.
  3. Rédigez l'explication et les libellés en 中文 / EN / FR, la norme par défaut du projet.
  4. S'il s'agit d'une nouvelle question, ajoutez-la à `catalog.json`.
  5. Lancez `node scripts/validate.mjs` et vérifiez l'affichage sur une fenêtre de largeur mobile (360 px et 390 px).
  6. Ouvrez la pull request et décrivez ce que l'enfant peut désormais voir ou faire, et qu'il ne pouvait pas faire avant.

Les détails et les critères de qualité sont dans [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

- **Code** (structure HTML, scripts, styles, outils) : [licence MIT](LICENSE), Copyright (c) 2026 One AI Team.
- **Contenu pédagogique** (explications, traductions, énoncés des questions) : [CC BY 4.0](CONTENT-LICENSE.md), © One AI Team.
- **Three.js** dans `assets/why3d/` : MIT, Copyright © 2010-2025 three.js authors. Voir [assets/why3d/THREE-LICENSE.txt](assets/why3d/THREE-LICENSE.txt).

© One AI Team

## Soutien / Pourboire volontaire

Si vous souhaitez soutenir le travail open source et créatif de One AI Team, vous pouvez envoyer un pourboire volontaire à cette unique adresse EVM :

```
0x74c55952496A25f3CA3197BE65645007fe28769F
```

Elle accepte n’importe quel jeton sur n’importe quel réseau compatible EVM (par exemple ETH, USDT, USDC ou tout ERC-20 sur Ethereum, Arbitrum, Optimism, Polygon, Base, BNB Chain, etc.). Merci de ne rien envoyer depuis une chaîne non EVM comme TRON ou Solana.

Les pourboires sont purement volontaires et non remboursables ; ils ne constituent ni un investissement, ni une participation, ni un reçu de don, ni un achat de biens ou de services.
