# RoboEvolve Docs

[RoboEvolve](https://scalelab-evolve.github.io/docs/zh/docs/roboevolve/) · [RoboRSIBench](https://scalelab-evolve.github.io/docs/zh/docs/roborsibench/)

[English](../README.md)

本站使用 Fumadocs，分别提供 RoboRSIBench 接入指南和 RoboEvolve 仿真教程。两个项目各有独立侧栏。本地预览无需安装仿真器或启动模型服务。

## 预览生产版本

准备 Node.js 和 npm。本地预览已在 Node.js 26.13.1 上验证。

```bash
npm ci
npm run types:check
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

打开 [RoboRSIBench](http://localhost:3000/zh/docs/roborsibench) 或 [RoboEvolve](http://localhost:3000/zh/docs/roboevolve)。根路径默认进入中文文档。需要更改页面元数据中的站点地址时，在构建前设置 `SITE_URL`。

## 编辑文档

在同一份工作区内，先停止生产预览，再运行 `npm run dev -- --hostname 127.0.0.1`。在 `content/docs/{zh,en}/<项目名>` 下添加同名 MDX 文件，分别在两个项目语言目录的 `meta.json` 中登记页面。中英文路径保持一致，便于在当前页面切换语言。

使用 `Diagram` 组件绘制 Mermaid 图表。Next.js 配置从本地依赖复制渲染脚本。编辑后重新构建，检查两种语言的图表、搜索结果和链接。

## GitHub Pages

推送至 `main` 后，GitHub Actions 会执行类型检查、静态构建并部署到 GitHub Pages。运行 `npm run build:pages` 可在本地生成相同的 `out/`，预览时将其挂载到 `/docs/`。静态搜索索引和图表脚本均由本站提供。
