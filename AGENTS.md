# AGENTS.md

## 项目
ezeggw 的个人主页。纯静态站点：原生 HTML / CSS / JS，**无框架、无构建、无 CDN、无后端**。风格为「方格草稿本 × 碳基模型档案」。

## 文件职责
- `index.html`：全部结构、`title` / `description` / OG / Twitter / canonical 元信息
- `styles.css`：全部样式（设计变量 → 基础 → 组件 → 动效 → 响应式）
- `script.js`：单个 IIFE，负责参数滑块、旁批滚动出现、导航高亮、年份
- `assets/`：`favicon.svg`、自托管子集字体（woff2）
- `image/portrait.jpg`：网页用头像（900×900）；`image/og-cover.png`：1200×630 分享封面
- `image/个人介绍用这个图.jpg`、`image/先不用.jpg`：用户原始素材，**勿删改**
- `introduce/个人介绍.docx`：自述原文来源；正文只允许加 `<mark>` / `<u>` 包裹，不得改写

## 命令
- 预览：`python -m http.server 8000` → `http://localhost:8000`（`file://` 下字体被 CORS 拦截，会退回系统楷体）
- 无构建 / lint / 测试；改完必须用真实浏览器检查桌面与 390 / 320 宽度

## 设计令牌（`styles.css :root`，改样式必须复用）
| 变量 | 值 | 语义 |
|---|---|---|
| `--paper` / `--desk` | `#f8fafc` / `#e3eaf1` | 方格纸 / 桌面底色 |
| `--ink` | `#16204a` | 正文（蓝黑墨水，不用纯黑） |
| `--pen` / `--pen-deep` | `#1d3fbf` / `#152f96` | 蓝墨水：标题、链接、按钮、线框、图标 |
| `--red` | `#c92f24` | 红笔：旁批、印章、警示、当前导航、强调 |
| `--highlight` | `#ffe45c` | 荧光笔：重点高亮、完成态、便签 |
| `--pencil` | `#56637c` | 铅笔灰：注释、辅助信息 |
| `--rule` | `rgba(29,63,191,.28)` | 虚线分隔 |
| `--font-hand` | LXGW WenKai + 楷体回退 | 正文、批注、按钮 |
| `--font-data` | JetBrains Mono + WenKai | 编号、数据、标签（中文自动回落 WenKai） |
| `--maxw` | `1180px` | 页面最大宽度 |

- 字号：正文 17–18px / 行高 1.9；`h1` `clamp(3.1rem, 6.4vw, 5.5rem)`；`h2` `clamp(1.9rem, 3.4vw, 2.7rem)`；字重只用 400 / 500，**不用 700**
- 页面：28px 细网格 + 140px 粗网格；左侧双红线装订线；`.page` 圆角 4px
- 手绘感：不规则圆角、±1.5°–4° 微旋转、虚线、黄胶带、红色圆章；保持克制，一屏只有一个视觉重点
- 禁止：通用 SaaS 卡片、渐变光晕、玻璃拟态、霓虹暗色、紫色渐变、默认 Inter/Roboto、新增色相

## 组件约定
- 区块：`<section class="section" id="...">` + `<header class="section-head">`，`h2` 内用 `<span class="h-no">0N</span>` 圈号，下接 `.section-note`
- 按钮：`.btn` + `.btn-primary`（蓝底白字、硬阴影）/ `.btn-ghost`（白底描边）；不用 `→` 装饰
- 红色旁批：`.note-row`（可 `.plain` / `.key`）+ `.margin-note`（`style="--tilt:±Ndeg"` + 手绘箭头 SVG）
- 印章：`.stamp-watch`、`.verdict-ok / -risk / -low / -dream`、`.tuner-stamp`、`.tuner-badge`
- 互动：`.tuner` 参数调节器（`#paramSlider` 2–100，文案在 `script.js` 的 `messages`）、`.checklist`（每项是真实 checkbox，可点击打勾，勾选时荧光笔扫过文字）、`.sticky-quote`、首屏 `.photo-swap` 头像彩蛋（点击切换 `portrait.jpg` ↔ `先不用.jpg`，说明文字同步换成“搞错了，这个才是”）
- 网格背景与红线只在 `.page` 上；移动端（≤760px）页面全宽、去阴影、`--pad-left:34px / --pad-right:20px`

## 断点
`960` 首屏单列 · `900` 评测/白日梦/联系单列 · `860` 旁批改行内 · `760` 移动端纸页 · `620` 评测行堆叠 · `480` 隐藏品牌 2B 标 · `360` 窄屏微调

## JS 约定
- 单 IIFE + `'use strict'`，无依赖；开头给 `<html>` 加 `.js`
- 渐进增强：无 JS 时所有内容可见可读，隐藏态只挂在 `.js` / 动画媒体查询下；只写 `textContent`
- 滑块：同步 `#paramValue`、`#paramStatus`、`--fill`、meter `aria-valuenow`、slider `aria-valuetext`，≥60 切 `.is-dreaming` + 印章，重置后焦点回到滑块
- `IntersectionObserver`：旁批 `.margin-note.is-visible` 只触发一次；导航 `.is-active` + `aria-current="true"`
- 动效只保留首屏入场、旁批盖章、滑块反馈；不逐区块滚动淡入；必须尊重 `prefers-reduced-motion`

## 质量底线
- 可访问性：语义化地标、单 `h1`、skip link、`:focus-visible`（2.5px `--pen`）、装饰元素 `aria-hidden`、图片有具体 `alt`
- 对比度 ≥ 4.5：正文/批注只用现有令牌，不得调浅 `--pencil` / `--red`
- 响应式：1440 / 1024 / 820 / 768 / 390 / 360 / 320 均无横向溢出；320px 顶栏可容纳 4 个导航项
- `prefers-reduced-motion: reduce` 下无动画；禁用 JS 时旁批与默认文案正常显示

## 内容与 SEO
- 不编造经历；素材只来自 `个人介绍.docx`、头像与 GitHub `ezeggw`；不擅自公开邮箱
- 站点假设部署在 `https://ezeggw.github.io/personal-website/`；换域名需同步改 `canonical`、`og:url`、`og:image`、`twitter:image`
- 首屏文案或头像变更后，需重新生成 `image/og-cover.png`（1200×630）
- 可见文案新增汉字后，重做字体子集（否则回退系统字体）：
  `python -m fontTools.subset 源.ttf --text-file=chars.txt --flavor=woff2 --no-hinting --layout-features="*" --output-file=assets/fonts/wenkai-regular.woff2`
