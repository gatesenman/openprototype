# openprototype

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Настольный инструмент, чтобы перейти от идеи к исполняемому прототипу

**Последний выпуск:** [v0.1.0](https://github.com/gatesenman/openprototype/releases/tag/v0.1.0) (предварительный выпуск)

Настольный инструмент, чтобы перейти от идеи к исполняемому прототипу

## Снимки экрана

![Главная / библиотека файлов](docs/screenshots/01-home.png)

*Главная / библиотека файлов*

![Документ требований](docs/screenshots/03-requirements.png)

*Документ требований*

![Холст проектирования](docs/screenshots/02-design-canvas.png)

*Холст проектирования*

![Блок-схема](docs/screenshots/05-flow.png)

*Блок-схема*

![Карта пути пользователя](docs/screenshots/04-journey-map.png)

*Карта пути пользователя*

![Режим презентации](docs/screenshots/06-preview.png)

*Режим презентации*

## Требования

React 18 + TypeScript + Vite + Zustand + react-konva. Оболочка рабочего стола: Tauri 2 (см. `src-tauri/`).

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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

