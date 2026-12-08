# OpenPrototype

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

OpenPrototype — 从想法到可运行原型的桌面工具

**最新发行版:** [v0.1.0](https://github.com/gatesenman/openprototype/releases/tag/v0.1.0) (预发布)

AI 驱动的产品原型工具。**需求文档驱动**：先写/管理需求 Markdown，再由 AI 生成可继续手动编辑的结构化页面（不是图片），在自由画布上微调、连线跳转，并导出可演示的静态原型。

> 文件后缀：`.gpo`（Generative Prototype Object）。

> 以下截图为软件实际运行界面（深灰 Figma 风格主题）。

从模板新建文件，或打开最近的 `.gpo` 设计。

左侧 Markdown 编辑（支持 `/` 斜杠命令插入章节模板），右侧实时渲染；可直接「✦ 生成页面 / 多页流程」。

左侧图层树、中间多框架无限画布、右侧 Figma 风格属性面板（位置 / 布局 / 外观 / 填充 / 描边 / 效果 / 约束 / 导出）。下图为 AI 一键生成的「App 首页 → 详情页 → 完成页」高保真页面。

自动汇总各框架之间的跳转连线，俯瞰整套原型的导航结构。

人物画像 + 阶段矩阵（用户行为 / 触点 / 心声 / 痛点 / 机会点）+ 情绪曲线（随各阶段情绪实时重算），支持 AI 一键生成、增删改、Markdown/CSV 导出。

设备外壳预览，点击页面内可交互元素体验原型跳转。

```
需求 Markdown  →  AI 生成页面(结构化元数据)  →  画布手动微调  →  Flow 跳转连线  →  导出可演示 HTML
```

## 界面截图

![首页 · 文件库](docs/screenshots/01-home.png)

*首页 · 文件库*

![需求文档](docs/screenshots/03-requirements.png)

*需求文档*

![设计画布](docs/screenshots/02-design-canvas.png)

*设计画布*

![流程图](docs/screenshots/05-flow.png)

*流程图*

![用户旅程地图](docs/screenshots/04-journey-map.png)

*用户旅程地图*

![演示模式](docs/screenshots/06-preview.png)

*演示模式*

## 运行环境

React 18 + TypeScript + Vite + Zustand + react-konva。桌面壳：Tauri 2（见 `src-tauri/`）。

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/openprototype/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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

