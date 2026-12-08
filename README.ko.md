# openprototype

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

아이디어에서 실행 가능한 프로토타입으로 가는 데스크톱 도구

**최신 릴리스:** [v0.1.0](https://github.com/gatesenman/openprototype/releases/tag/v0.1.0) (미리 보기 릴리스)

아이디어에서 실행 가능한 프로토타입으로 가는 데스크톱 도구

## 스크린샷

![홈 / 파일 라이브러리](docs/screenshots/01-home.png)

*홈 / 파일 라이브러리*

![요구사항 문서](docs/screenshots/03-requirements.png)

*요구사항 문서*

![디자인 캔버스](docs/screenshots/02-design-canvas.png)

*디자인 캔버스*

![순서도](docs/screenshots/05-flow.png)

*순서도*

![사용자 여정 지도](docs/screenshots/04-journey-map.png)

*사용자 여정 지도*

![프레젠테이션 모드](docs/screenshots/06-preview.png)

*프레젠테이션 모드*

## 요구 사항

React 18 + TypeScript + Vite + Zustand + react-konva. 데스크톱 셸: Tauri 2(`src-tauri/`를 보세요).

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

