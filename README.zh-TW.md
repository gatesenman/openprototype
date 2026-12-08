# OpenPrototype

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

OpenPrototype — 從想法到可運行原型的桌面工具

**最新發行版:** [v0.1.0](https://github.com/gatesenman/openprototype/releases/tag/v0.1.0) (預先發行)

AI 驅動的產品原型工具。**需求文檔驅動**：先寫/管理需求 Markdown，再由 AI 生成可繼續手動編輯的結構化頁面（不是圖片），在自由畫布上微調、連線跳轉，並匯出可演示的靜態原型。

> 文件後綴：`.gpo`（Generative Prototype Object）。

> 以下截圖爲軟體實際運行介面（深灰 Figma 風格主題）。

從模板新建文件，或打開最近的 `.gpo` 設計。

左側 Markdown 編輯（支持 `/` 斜槓命令插入章節模板），右側即時渲染；可直接「✦ 生成頁面 / 多頁流程」。

左側圖層樹、中間多框架無限畫布、右側 Figma 風格屬性面板（位置 / 布局 / 外觀 / 填充 / 描邊 / 效果 / 約束 / 匯出）。下圖爲 AI 一鍵生成的「App 首頁 → 詳情頁 → 完成頁」高保真頁面。

自動匯總各框架之間的跳轉連線，俯瞰整套原型的導航結構。

人物畫像 + 階段矩陣（使用者行爲 / 觸點 / 心聲 / 痛點 / 機會點）+ 情緒曲線（隨各階段情緒即時重算），支持 AI 一鍵生成、增刪改、Markdown/CSV 匯出。

設備外殼預覽，點擊頁面內可互動元素體驗原型跳轉。

```
需求 Markdown  →  AI 生成頁面(結構化元資料)  →  畫布手動微調  →  Flow 跳轉連線  →  匯出可演示 HTML
```

## 介面截圖

![首頁 · 文件庫](docs/screenshots/01-home.png)

*首頁 · 文件庫*

![需求文檔](docs/screenshots/03-requirements.png)

*需求文檔*

![設計畫布](docs/screenshots/02-design-canvas.png)

*設計畫布*

![流程圖](docs/screenshots/05-flow.png)

*流程圖*

![使用者旅程地圖](docs/screenshots/04-journey-map.png)

*使用者旅程地圖*

![演示模式](docs/screenshots/06-preview.png)

*演示模式*

## 執行環境

React 18 + TypeScript + Vite + Zustand + react-konva。桌面殼：Tauri 2（見 `src-tauri/`）。

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/openprototype/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

