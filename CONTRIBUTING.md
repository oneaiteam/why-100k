# Contributing · 贡献指南 · Guide de contribution

Thank you for helping kids see science in 3D. This guide is in English, with a Chinese summary and a French summary at the end.

[中文摘要](#中文摘要) · [Résumé en français](#résumé-en-français)

**Default standard · 默认标准 · Norme par défaut:** every project document and every scene is trilingual (中文 / EN / FR). 本项目的文档和场景默认都是三语（中文 / EN / FR）。 Par défaut, tous les documents et toutes les scènes du projet sont trilingues (中文 / EN / FR).

## Architecture: one question, one file

Each question lives at `questions/<id>/index.html`, where `<id>` is a six-digit ID such as `000101`.

A page is fully standalone:

- All HTML, CSS, explanation text (中文 / English / Français) and scene code are inside that one file.
- The only runtime dependency is Three.js, loaded through an import map that points at the local copy:

```html
<script type="importmap">{"imports":{"three":"/assets/why3d/three.module.min.js"}}</script>
<script type="module">
  import * as THREE from 'three';
</script>
```

- `assets/why3d/three.module.min.js` imports `./three.core.min.js` from the same folder. Both are Three.js **r180**.
- **Zero external CDN dependencies.** Do not load scripts, fonts, images or models from other sites.
- Pages link back to the site home with `href="/"`. That is fine.

Because the import path is absolute, preview through a local server started at the repository root:

```bash
python3 -m http.server 8000
# open http://localhost:8000/questions/000101/
```

## Add a new question

1. Pick an unused six-digit ID, or ask in a [New question](https://github.com/oneaiteam/why-100k/issues/new?template=new-question.md) issue and a maintainer will assign one.
2. Copy the starter:

   ```bash
   mkdir -p questions/999999
   cp templates/question-template.html questions/999999/index.html
   ```

3. Replace the placeholder ID, title and explanation. Build a 3D scene where the child can change something and immediately see the result.
4. Add an entry to `catalog.json`:

   ```json
   {
     "id": "999999",
     "title": "为什么……？",
     "path": "questions/999999/index.html",
     "live_url": "https://why.oneaiteam.com/q/999999/"
   }
   ```

   If the page is not published on the live site yet, set `"live_url": null`.

## Optimize an existing scene

Edit `questions/<id>/index.html` in place. Good improvements include:

- A clearer cause-and-effect: the control the child moves should visibly change the thing being explained.
- Smoother interaction on touch screens, larger tap targets, readable labels.
- More accurate science, or simpler wording for younger readers.
- Better English and French translations.
- Performance: fewer draw calls, no runaway memory, pause rendering when the tab is hidden.

Please keep one question per pull request when you can, so review stays easy.

## Quality bar

A page is ready when:

- **Kid-friendly explanation.** Short sentences, concrete comparisons, one main idea. Correct science.
- **Genuine 3D interaction.** A real Three.js scene the child can orbit or drag, with controls (sliders, buttons, toggles) that change what happens in the scene. A static picture or a video does not count.
- **Mobile-friendly.** Works at 360px and 390px wide. No horizontal scrolling. Controls stay reachable and are not covered by fixed bars.
- **Trilingual.** 中文 / EN / FR, switchable on the page with buttons marked `data-lang="zh"`, `data-lang="en"` and `data-lang="fr"`. The root `<html lang>` updates with the chosen language.
- **Silent by default.** Any sound starts only after the visitor turns it on. Never autoplay audio.
- **Local Three.js only.** Import map points to `/assets/why3d/three.module.min.js`.
- **Copyright.** The page shows `© One AI Team`.
- **Self-contained and safe for kids.** No tracking, no analytics, no external requests, no personal data.

## Check your work

```bash
node scripts/validate.mjs
```

No dependencies are needed beyond Node.js 18 or newer. The same check runs on every pull request through GitHub Actions.

`scripts/validate.mjs` checks that:

- every `questions/<id>/index.html` and `templates/*.html` exists and is not empty;
- each file has a basic HTML structure (`<!DOCTYPE html>`, `<html>`, `<head>`, `<title>`, `<body>`);
- each page declares the import map for `/assets/why3d/three.module.min.js` and imports `three`;
- no page loads a script or stylesheet from an external `http(s)` URL;
- each page contains `One AI Team`;
- no file contains a personal name that must not appear in copyright notices, and no page contains `noindex`;
- `catalog.json` lists exactly the question folders in `questions/`, and each `path` points to an existing file;
- the local Three.js files are present.

## Pull request checklist

- [ ] `node scripts/validate.mjs` passes.
- [ ] The page works locally at `http://localhost:8000/questions/<id>/`.
- [ ] The 3D scene renders and its controls change the scene.
- [ ] Checked at 360px and 390px wide.
- [ ] 中文 / EN / FR switching works.
- [ ] No sound plays unless the visitor turns it on.
- [ ] No external CDN or tracking.
- [ ] `© One AI Team` is shown.
- [ ] `catalog.json` updated if this is a new question.

## 中文摘要

- **结构**：一题一个文件，路径为 `questions/<id>/index.html`，编号是六位数字。页面内包含全部 HTML、CSS、三语讲解和场景代码。
- **Three.js**：通过 importmap 从本地 `/assets/why3d/three.module.min.js` 引入（Three.js r180），不依赖任何外部 CDN。
- **本地预览**：在仓库根目录运行 `python3 -m http.server 8000`，打开 `http://localhost:8000/questions/000101/`。
- **新题**：复制 `templates/question-template.html` 到新的 `questions/<id>/index.html`，并在 `catalog.json` 中登记。
- **优化**：直接修改对应的 `questions/<id>/index.html`，尽量一个 PR 只改一道题。
- **质量标准**：讲解适合孩子、科学准确；有真正可操作的 3D 场景和交互控件；适配 360px / 390px 手机宽度；支持 中文 / EN / FR 切换；默认无声，由用户手动开启；页脚显示 `© One AI Team`；不含追踪和外部请求。
- **校验**：提交前运行 `node scripts/validate.mjs`，每个 PR 也会自动运行同样的检查。

## Résumé en français

- **Norme par défaut** : tous les documents du projet et toutes les scènes sont trilingues (中文 / EN / FR).
- **Structure** : une question, un fichier, à l'emplacement `questions/<id>/index.html`, où `<id>` est un numéro à six chiffres. La page contient tout le HTML, le CSS, l'explication trilingue et le code de la scène.
- **Three.js** : chargé par une import map depuis la copie locale `/assets/why3d/three.module.min.js` (Three.js r180), sans aucun CDN externe.
- **Aperçu local** : à la racine du dépôt, lancez `python3 -m http.server 8000`, puis ouvrez `http://localhost:8000/questions/000101/`.
- **Nouvelle question** : copiez `templates/question-template.html` vers un nouveau `questions/<id>/index.html`, puis ajoutez l'entrée dans `catalog.json`.
- **Amélioration** : modifiez directement le `questions/<id>/index.html` concerné, idéalement une question par pull request.
- **Critères de qualité** : explication adaptée aux enfants et scientifiquement juste ; vraie scène 3D manipulable avec des commandes ; affichage correct en 360 px et 390 px de large ; bascule 中文 / EN / FR ; son coupé par défaut et activé seulement par le visiteur ; `© One AI Team` affiché ; aucun traceur ni requête externe.
- **Vérification** : lancez `node scripts/validate.mjs` avant d'envoyer. La même vérification tourne automatiquement sur chaque pull request.

© One AI Team
