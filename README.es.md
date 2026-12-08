# openprototype

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Herramienta de escritorio para pasar de una idea a un prototipo ejecutable

**Última versión:** [v0.1.0](https://github.com/gatesenman/openprototype/releases/tag/v0.1.0) (prelanzamiento)

Herramienta de escritorio para pasar de una idea a un prototipo ejecutable

## Capturas de pantalla

![Inicio / biblioteca de archivos](docs/screenshots/01-home.png)

*Inicio / biblioteca de archivos*

![Documento de requisitos](docs/screenshots/03-requirements.png)

*Documento de requisitos*

![Lienzo de diseño](docs/screenshots/02-design-canvas.png)

*Lienzo de diseño*

![Diagrama de flujo](docs/screenshots/05-flow.png)

*Diagrama de flujo*

![Mapa del recorrido del usuario](docs/screenshots/04-journey-map.png)

*Mapa del recorrido del usuario*

![Modo de presentación](docs/screenshots/06-preview.png)

*Modo de presentación*

## Requisitos

React 18 + TypeScript + Vite + Zustand + react-konva. Cáscara de escritorio: Tauri 2 (véase `src-tauri/`).

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

