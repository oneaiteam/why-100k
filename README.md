# 3D 100,000 Whys · 3D 十万个为什么

**An open-source, interactive 3D science encyclopedia for kids and parents.**

[English](README.md) | [中文](README.zh.md) | [Français](README.fr.md) · [Live site](https://why.oneaiteam.com/) · [Interactive showcase](https://why.oneaiteam.com/rich/)

Every question is one standalone HTML page: a kid-friendly explanation in 中文 / English / Français, plus a real 3D scene you can drag, slide and play with. No build step, no bundler, no external CDN. Open a file in a browser and it runs.

By default, every project document and every scene is trilingual (中文 / EN / FR).

## See it live

| ID | Question | Live page |
| --- | --- | --- |
| 000101 | 为什么行星都绕着太阳转？ · Why do planets orbit the Sun? | [why.oneaiteam.com/q/000101/](https://why.oneaiteam.com/q/000101/) |
| 000245 | 为什么太阳对行星的引力只沿连线方向而不改变角动量？ · Why does the Sun's gravity act only along the line to a planet and leave angular momentum unchanged? | [why.oneaiteam.com/q/000245/](https://why.oneaiteam.com/q/000245/) |
| 000250 | 为什么太阳和行星其实是在绕共同质心旋转？ · Why do the Sun and the planets actually orbit their common center of mass? | [why.oneaiteam.com/q/000250/](https://why.oneaiteam.com/q/000250/) |
| 000261 | 为什么行星绕太阳一圈叫一年？ · Why is one trip around the Sun called a year? | [why.oneaiteam.com/q/000261/](https://why.oneaiteam.com/q/000261/) |

This repository ships a curated showcase of 10 scenes. The full collection lives on the [interactive showcase](https://why.oneaiteam.com/rich/). The list in this repo is in [`catalog.json`](catalog.json).

## Preview locally

```bash
git clone https://github.com/oneaiteam/why-100k.git
cd why-100k
python3 -m http.server 8000
```

Then open <http://localhost:8000/questions/000101/>.

Serve from the repository root. Each page loads Three.js from the absolute path `/assets/why3d/three.module.min.js`, so opening the HTML file directly (`file://`) will not load the 3D scene.

## What's in the box

```
questions/<id>/index.html   one standalone interactive 3D page per question
templates/question-template.html   commented starter for a new question
assets/why3d/               Three.js r180 (MIT), served locally
catalog.json                index of the questions in this repo
scripts/validate.mjs        checks every page (also runs in CI)
```

## Contribute

Parents, teachers, kids with a grown-up, and developers are all welcome.

- **Suggest a new "Why" question**: open a [New question](https://github.com/oneaiteam/why-100k/issues/new?template=new-question.md) issue.
- **Improve an existing scene**: open an [Improve a scene](https://github.com/oneaiteam/why-100k/issues/new?template=improve-scene.md) issue, or send a pull request directly.
- **Add or optimize a question in one pull request**:
  1. Copy `templates/question-template.html` to `questions/<id>/index.html` (new question), or edit an existing `questions/<id>/index.html`.
  2. Keep the page standalone: one HTML file, Three.js imported from `/assets/why3d/`, no CDN.
  3. If you add a new question, add it to `catalog.json`.
  4. Run `node scripts/validate.mjs` and preview on a phone-sized window (360px and 390px wide).
  5. Open the pull request and describe what a child can now see or do that they could not before.

Details and the quality bar are in [CONTRIBUTING.md](CONTRIBUTING.md).

## License

- **Code** (HTML structure, scripts, styles, tooling): [MIT License](LICENSE), Copyright (c) 2026 One AI Team.
- **Educational content** (explanations, translations, question text): [CC BY 4.0](CONTENT-LICENSE.md), © One AI Team.
- **Three.js** in `assets/why3d/`: MIT, Copyright © 2010-2025 three.js authors. See [assets/why3d/THREE-LICENSE.txt](assets/why3d/THREE-LICENSE.txt).

© One AI Team

## Support / Voluntary Tipping

If you would like to support One AI Team's open-source and creative work, you can send a voluntary tip to this single EVM address:

```
0x74c55952496A25f3CA3197BE65645007fe28769F
```

It accepts any token on any EVM-compatible network (for example ETH, USDT, USDC, or any ERC-20 on Ethereum, Arbitrum, Optimism, Polygon, Base, BNB Chain, and others). Please do not send from non-EVM chains such as TRON or Solana.

Tips are purely voluntary and non-refundable, and are not an investment, equity, a donation receipt, or a purchase of goods or services.
