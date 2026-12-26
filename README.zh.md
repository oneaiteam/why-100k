# 3D 十万个为什么 · 3D 100,000 Whys

**面向孩子和家长的开源交互式 3D 科学百科。**

[English](README.md) | [中文](README.zh.md) | [Français](README.fr.md) · [在线网站](https://why.oneaiteam.com/) · [交互精选](https://why.oneaiteam.com/rich/)

每一道题都是一个独立的 HTML 页面：用中文 / English / Français 讲清楚一个孩子会问的「为什么」，再配一个可以拖动、滑动、亲手玩的真 3D 场景。不需要构建，不需要打包，不依赖任何外部 CDN。用浏览器打开就能玩。

本项目的文档和场景默认都是三语（中文 / EN / FR）。

## 在线体验

| 编号 | 问题 | 在线页面 |
| --- | --- | --- |
| 000101 | 为什么行星都绕着太阳转？ | [why.oneaiteam.com/q/000101/](https://why.oneaiteam.com/q/000101/) |
| 000245 | 为什么太阳对行星的引力只沿连线方向而不改变角动量？ | [why.oneaiteam.com/q/000245/](https://why.oneaiteam.com/q/000245/) |
| 000250 | 为什么太阳和行星其实是在绕共同质心旋转？ | [why.oneaiteam.com/q/000250/](https://why.oneaiteam.com/q/000250/) |
| 000261 | 为什么行星绕太阳一圈叫一年？ | [why.oneaiteam.com/q/000261/](https://why.oneaiteam.com/q/000261/) |

本仓库收录 10 个精选 3D 场景。完整合集在[交互精选页](https://why.oneaiteam.com/rich/)。本仓库的题目清单见 [`catalog.json`](catalog.json)。

## 本地预览

```bash
git clone https://github.com/oneaiteam/why-100k.git
cd why-100k
python3 -m http.server 8000
```

然后打开 <http://localhost:8000/questions/000101/>。

请在仓库根目录启动服务。每个页面都从绝对路径 `/assets/why3d/three.module.min.js` 加载 Three.js，直接双击 HTML 文件（`file://`）打开时 3D 场景不会加载。

## 目录结构

```
questions/<id>/index.html   每道题一个独立的交互 3D 页面
templates/question-template.html   带注释的新题起步模板
assets/why3d/               本地托管的 Three.js r180（MIT）
catalog.json                本仓库题目索引
scripts/validate.mjs        检查每个页面（CI 也会运行）
```

## 参与共建

欢迎家长、老师、和大人一起动手的小朋友，以及开发者。

- **提议一道新的「为什么」**：提交 [新问题](https://github.com/oneaiteam/why-100k/issues/new?template=new-question.md) Issue。
- **改进已有场景**：提交 [改进场景](https://github.com/oneaiteam/why-100k/issues/new?template=improve-scene.md) Issue，或直接发 Pull Request。
- **用一个 PR 新增或优化一道题**：
  1. 把 `templates/question-template.html` 复制为 `questions/<id>/index.html`（新题），或直接修改已有的 `questions/<id>/index.html`。
  2. 保持页面独立：一个 HTML 文件，Three.js 从 `/assets/why3d/` 引入，不用 CDN。
  3. 如果是新题，把它加进 `catalog.json`。
  4. 运行 `node scripts/validate.mjs`，并在手机宽度（360px 和 390px）下预览。
  5. 提交 PR，说明孩子现在能看到或做到什么以前做不到的事。

详细要求和质量标准见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可

- **代码**（HTML 结构、脚本、样式、工具）：[MIT License](LICENSE)，Copyright (c) 2026 One AI Team。
- **教育内容**（讲解文字、翻译、题目）：[CC BY 4.0](CONTENT-LICENSE.md)，© One AI Team。
- `assets/why3d/` 中的 **Three.js**：MIT，Copyright © 2010-2025 three.js authors，见 [assets/why3d/THREE-LICENSE.txt](assets/why3d/THREE-LICENSE.txt)。

© One AI Team

## 支持 / 自愿打赏

如果你愿意支持 One AI Team 的开源与创作，可以通过这一个 EVM 地址自愿打赏：

```
0x74c55952496A25f3CA3197BE65645007fe28769F
```

该地址可接收任意 EVM 兼容网络上的任意代币（例如 Ethereum、Arbitrum、Optimism、Polygon、Base、BNB Chain 等网络上的 ETH、USDT、USDC 或任意 ERC-20 代币）。请勿从 TRON、Solana 等非 EVM 链发送。

打赏完全自愿，且不可退还；它不构成投资、股权、捐赠收据，也不代表购买任何商品或服务。
