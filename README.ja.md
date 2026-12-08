# openprototype

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

アイデアから実行可能なプロトタイプへ進むデスクトップツール

**最新リリース:** [v0.1.0](https://github.com/gatesenman/openprototype/releases/tag/v0.1.0) (プレリリース)

アイデアから実行可能なプロトタイプへ進むデスクトップツール

## スクリーンショット

![ホーム / ファイルライブラリ](docs/screenshots/01-home.png)

*ホーム / ファイルライブラリ*

![要件文書](docs/screenshots/03-requirements.png)

*要件文書*

![デザインキャンバス](docs/screenshots/02-design-canvas.png)

*デザインキャンバス*

![フローチャート](docs/screenshots/05-flow.png)

*フローチャート*

![ユーザージャーニーマップ](docs/screenshots/04-journey-map.png)

*ユーザージャーニーマップ*

![プレゼンテーションモード](docs/screenshots/06-preview.png)

*プレゼンテーションモード*

## 動作環境

React 18 + TypeScript + Vite + Zustand + react-konva。デスクトップシェル：Tauri 2（`src-tauri/` を参照）。

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

