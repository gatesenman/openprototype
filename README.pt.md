# openprototype

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Ferramenta de ambiente de trabalho para passar de uma ideia a um protótipo executável

**Última versão:** [v0.1.0](https://github.com/gatesenman/openprototype/releases/tag/v0.1.0) (pré-lançamento)

Ferramenta de ambiente de trabalho para passar de uma ideia a um protótipo executável

## Capturas de ecrã

![Início / biblioteca de ficheiros](docs/screenshots/01-home.png)

*Início / biblioteca de ficheiros*

![Documento de requisitos](docs/screenshots/03-requirements.png)

*Documento de requisitos*

![Tela de conceção](docs/screenshots/02-design-canvas.png)

*Tela de conceção*

![Fluxograma](docs/screenshots/05-flow.png)

*Fluxograma*

![Mapa da jornada do utilizador](docs/screenshots/04-journey-map.png)

*Mapa da jornada do utilizador*

![Modo de apresentação](docs/screenshots/06-preview.png)

*Modo de apresentação*

## Requisitos

React 18 + TypeScript + Vite + Zustand + react-konva. Invólucro de ambiente de trabalho: Tauri 2 (ver `src-tauri/`).

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

