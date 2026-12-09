# aletheic.github.io

aletheic 的个人网站源码。中文为主，提供英文版本。使用 Astro 构建，部署在 GitHub Pages。

线上地址：https://aletheics.github.io

## 技术栈

- Astro 7，静态输出
- 内容集合 + Markdown
- 手写 CSS，无 UI 框架
- GitHub Actions 自动构建和部署

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 输出到 dist/
npm run preview  # 预览构建结果
```

## 内容维护

- 写笔记：在 `src/content/notes/zh/` 和 `src/content/notes/en/` 各放一个同名 Markdown 文件。frontmatter 需要 `title`、`description`、`date`、`tags`、`lang`；两种语言之间用 `translation` 互链，填对方文件名（不含扩展名）。
- 项目条目：`src/data/projects.ts`，中英文描述都在里面。
- 页面文案：`src/views/` 下每个页面顶部的 `copy` 对象。
- 导航等零散文案：`src/i18n/ui.ts`。

## 笔记与搜索

笔记页 `/notes/` 和 `/en/notes/` 参照 Claude 的 Resources / Articles 页面：左侧分类与 RSS 订阅栏、72px 衬线标题、搜索框、标签筛选和卡片网格。页面文件是 `src/views/NotesIndexView.astro`，样式在 `src/styles/notes.css`。

- 笔记页内搜索会匹配标题、描述、标签和正文，并同步到 URL 的 `?q=` 与 `?tag=` 参数
- 全站搜索入口在页头、首页搜索框，快捷键为 `Ctrl/Cmd + K`；笔记页按 `/` 聚焦页内搜索
- 搜索索引在构建时生成：`/search-index.json`（中文）和 `/en/search-index.json`（英文），来源是笔记正文、项目条目和静态页面，逻辑在 `src/lib/search.ts`
- 搜索弹窗样式在 `src/styles/search.css`，打开逻辑在 `src/layouts/BaseLayout.astro`

站点配色参照 Claude Resources：`#FAF9F5` 背景、`#141413` 主文字、`#5E5D59` 次级文字、`#E8E6DC` / `#DEDCD1` 边框、`#D97757` / `#C2452D` 橙色强调。

## OpenContinue 产品页

`/opencontinue/` 和 `/en/opencontinue/` 是独立的产品落地页，使用 `src/layouts/ProductLayout.astro`、`src/views/OpenContinueView.astro` 和 `src/styles/product.css`。项目列表通过 `src/data/projects.ts` 里的 `page` 字段链接到该页。

配色参照 Claude Code 产品页：`#FAF9F5` 背景、`#141413` 主文字、`#5E5D59` 次级文字、`#E8E6DC`/`#D1CFC5` 边框、`#D97757`/`#C2452D` 橙色强调、`#1F6FE5` 蓝色强调。标题使用衬线字体，正文使用系统无衬线字体。

仓库里附带了两篇示例笔记，发布前可以改写或删除。

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并发布。仓库的 Settings → Pages 中，Source 需要选择 **GitHub Actions**。

## 自定义域名

以后想换域名，在仓库 Settings → Pages 里绑定，并把 `astro.config.mjs` 里的 `site` 改成新域名。
