# BayOSS 湾区开源驿站 · 官方社区网站

> 在开源世界为来来往往的开源人提供一个小小驿站！

本站由纯静态 HTML / CSS / JavaScript 构建，无构建步骤与外部运行时依赖，通过 GitHub Pages 发布于 <https://bayoss.github.io/>。

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 目录结构

- `index.html` — 页面结构与内容（组织介绍、14 个仓库、活动足迹、参与方式、开放资源）
- `styles.css` — 视觉样式，支持昼夜模式与响应式布局
- `app.js` — 主题切换、项目筛选与搜索、移动端导航、微信号复制、滚动显现
- `favicon.svg` — 驿站六边形标识
- `.nojekyll` — 关闭 Jekyll 处理，确保静态文件原样发布

## 内容来源

站点内容整理自 `bayoss` 组织公开资料，包括组织档案、各仓库 README、`community` 社区公约与贡献指南、`community/events/2026-6-27.md` 活动记录、`awesome-opensource-events` 活动清单，以及 GitHub API 仓库元数据快照（2026-12-30）。

## 参与改进

欢迎提 Issue 或 Pull Request：更新项目信息、补充活动回顾、修正文案或改进页面。参与前请先阅读 [社区公约](https://github.com/bayoss/community/blob/main/CODE_OF_CONDUCT.md) 与 [贡献指南](https://github.com/bayoss/community/blob/main/CONTRIBUTING.md)。
