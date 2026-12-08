# openprototype

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Outil de bureau pour passer d'une idée à un prototype exécutable

**Dernière version:** [v0.1.0](https://github.com/gatesenman/openprototype/releases/tag/v0.1.0) (préversion)

Outil de bureau pour passer d'une idée à un prototype exécutable

## Captures d'écran

![Accueil / bibliothèque de fichiers](docs/screenshots/01-home.png)

*Accueil / bibliothèque de fichiers*

![Document d'exigences](docs/screenshots/03-requirements.png)

*Document d'exigences*

![Canevas de conception](docs/screenshots/02-design-canvas.png)

*Canevas de conception*

![Organigramme](docs/screenshots/05-flow.png)

*Organigramme*

![Carte du parcours utilisateur](docs/screenshots/04-journey-map.png)

*Carte du parcours utilisateur*

![Mode présentation](docs/screenshots/06-preview.png)

*Mode présentation*

## Prérequis

React 18 + TypeScript + Vite + Zustand + react-konva. Coque de bureau : Tauri 2 (voir `src-tauri/`).

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/openprototype/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/openprototype/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

