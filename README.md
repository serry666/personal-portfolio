# 符善玮 · 个人作品集网站

暗色系、克制、带一点技术感的产品经理作品集。React + Vite 实现，面向 PC 大屏浏览，版心 1700px。

> 首页岗位写的是「产品经理 / PRODUCT MANAGER」，文案同时覆盖传统产品与 AI 产品方向。

## 维护内容 + 一键上线（不用改代码）

双击 D:\个人网站建设\维护内容.bat：

- 会打开一个本地编辑页面（http://127.0.0.1:4180），左边按板块分类：基本信息 / 学习坐标 / 关键数字 / 个人优势 / 工具 / 证书 / 实习经历 / 项目经历 / 工作之外 / 工作之外照片 / 联系我；
- 文字直接改输入框，长文本是多行框；数组可以「＋新增 / 删除 / ↑↓ 排序」；
- 图片字段（.jpg/.png/.webp）和 PDF 字段会显示预览，点「选择新文件」即自动上传到 public/assets（或 public/docs）并替换路径；
- 点右上角「保存并上线」会自动写回 src/data/content.json 并执行 pnpm build，然后刷新网站就能看到。

> 数据现在全部放在 portfolio/src/data/content.json，profile.js 只是把它按名字导出，组件不用改。想手改也可以直接改这个 JSON。

## 打开网站（重启电脑后也一样）

日常浏览不需要命令行，也不需要在 DeepSeek Harness 里开会话：

1. **双击桌面的「符善玮作品集」图标**（快捷方式指向 `D:\个人网站建设\打开网站.bat`）；
2. 会弹出一个黑色小窗口，几秒后浏览器自动打开 `http://127.0.0.1:4173/`；
3. 那个黑窗口留着就行，关掉它 = 停止网站（下次再双击图标即可）。

也可以直接双击 `D:\个人网站建设\打开网站.bat`，效果一样。

> 改过文案或图片后，双击 **`重新构建网站.bat`**：它会重新打包 `dist/`，再自动启动并打开页面。
> 想边改边看（热更新）就用命令行 `pnpm dev`，地址是 `http://127.0.0.1:5273/`。

`打开网站.bat` 做的事：找到本机 Node（优先用环境自带的，其次用 PATH 里的 `node`），运行 `portfolio/serve.mjs` —— 一个零依赖静态服务器，把 `dist/` 以正确 MIME 类型发出去（字体、视频、PDF 都正常），端口被占用时直接打开已有服务，不会报错。

> 两个 bat 里的提示文字都是英文：中文 bat 在 cmd 里会因代码页不同出现乱码或解析错误，英文最稳。

## 快速开始（开发用）

```bash
cd portfolio
npm install      # 或 pnpm install
npm run dev      # 打开 http://127.0.0.1:5273/
npm run build    # 产物输出到 dist/
npm run preview  # 预览生产构建
```

> 本机已使用 pnpm 安装完成，直接 `npm run dev` / `pnpm dev` 即可，无需重复安装。
> 若使用 pnpm 11，`pnpm-workspace.yaml` 已放开 esbuild 的安装脚本。

## 目录结构

```
portfolio/
├─ public/
│  ├─ assets/            # 处理后的人像、校徽、项目图、演出图、视频封面
│  ├─ media/             # 两个项目演示视频（H.264 / 720p，浏览器可直接播放）
│  ├─ docs/              # 三份「策划书 / 技术报告」PDF
│  ├─ fonts/             # 本地字体（Inter / JetBrains Mono），不依赖外网
│  ├─ resume.pdf         # 简历 PDF（“查看简历”按钮指向这里）
│  ├─ favicon.png        # 站点图标（3V logo）
│  └─ fonts/             # 霞鹜文楷 / 思源宋体 / Inter / JetBrains Mono / Instrument Serif
└─ src/
   ├─ data/profile.js    # ★ 全站文案与数据都在这里
   ├─ components/        # Nav / Hero / About / Experience / Projects / Beyond / Contact / ShaderBackdrop
   ├─ styles/
   │  ├─ base.css        # 设计变量、排版、导航、Hero
   │  └─ sections.css    # 各模块与响应式
   ├─ App.jsx            # 页面装配 + 滚动进度 + 章节高亮
   └─ main.jsx
```

## 改文案 / 换内容

几乎不用碰组件，改 `src/data/profile.js` 即可：

- `profile`：姓名、身份、联系方式、简历路径、Hero 人物主图、Currently / Previously
- `heroPhotos`：首屏照片堆叠（自动轮播 + 缩略图手动切换）
- `aboutFacts`、`strengths`、`education`（「学习坐标」两张卡片：`photo` 校园照、`degree`/`status`/`tier` 徽章、`major`、`period`、`place`、`focus`）、`skills`、`certificates`（荣誉 `honors` 已从页面移除，数据仍保留）
- `internship`：实习经历卡片（公司、时间、四条要点、右侧指标）
- `projects`：每个项目的标题、副标、`blocks`（问题 / 策略 / 结果）、`metrics`、`tags`、
  `media`（图片、图注、`fit: 'contain'` 表示完整显示不裁切）、
  `demo`（演示视频 + 封面 + 时长 + 标题文案）、`plan`（策划书 PDF 地址与按钮文案）。
  页面上渲染成三张卡片（主图 / 年份 / 标题 / 三行简介 / 关键词），点卡片在**页内弹窗**里看完整内容；弹窗支持 ESC 与点击遮罩关闭、打开时锁定页面滚动。
- `beyond` / `beyondGallery`：工作之外的三块内容与演出照片（3D 环形画廊，自动旋转，悬停 / 聚焦暂停，离开视口自动停转）

> 项目卡片里的图文两栏等高：图片区用绝对定位铺满行高，文字卡片 `align-items: stretch`，所以无论文字多长，左右两块始终同高；关于我左栏（人像 + 简介 + 关键数字）底边对齐，工作之外三张卡的统计数字统一贴底。

换图：把新图放进 `public/assets/`，改对应 `src` 即可；视频放 `public/media/`，PDF 放 `public/docs/`。

## 素材说明

- **人像**：直接使用新版证件照自带的透明通道，做了「白边反预乘 + 内缩 1px + 羽化」处理，去掉发梢白边；底部渐隐融入页面，输出 `portrait.webp`（透明，约 80KB）。
- **首页主图**：`首页主图.png`（HEIC，已用 ffmpeg 转码）按原始 3:4 构图出图，只做轻度暗角与中间调提亮，装进带描边和光晕的照片卡片。
- **校徽**：源文件本身是透明 PNG，提亮后以 24px 放在校名左侧。
- **项目图**：PPT / 文档截图统一转 JPEG；流程图、技术路线这类信息密度高的图用 `contain` 完整展示，不做裁切。稷灵的项目 LOGO 用白底 JPG（黑底版会和深色页面糊在一起）。
- **视频**：`叩诊演示视频.mp4`（1080p / 92s）与 `稷灵演示视频.mp4`（HEVC / 180s，浏览器不兼容 HEVC）统一转码为 H.264 720p + faststart（12.4MB / 7.8MB），并抽取封面帧。
- **策划书**：`智叩新程` 与 `技术研究报告` 由 Word 导出为 PDF，`慧稷灵耕` 使用原 PDF。

## 设计说明

- **配色**：近黑底 `#08090A` + 暖白字 `#F0EEE8` + 单一强调色荧光绿 `#CFF75B`（只用在编号、指标、分隔等极小面积）。
- **Logo**：导航左上角使用 `public/assets/logo-3v.png`（源文件 `图片视频资料/网站logo.png`，已按亮度抠底成透明 PNG，高 32px），站点图标同步换成 `public/favicon.png`。
- **字体**：
  - 标题（除首页 Hero 外的大标题、模块名、项目名、联系页标语）用 **霞鹜文楷 LXGW WenKai**（开源楷体，本地按 unicode-range 分片，浏览器只下载用到的字）；
  - 正文小字用 **思源宋体 / Noto Serif SC Variable**（本地 self-host，101 个 unicode-range 分片；系统宋体作为兜底）；
  - 首页 Hero、导航、按钮、数字等 UI 用 **Inter**；
  - 编号、图注、指标用 **JetBrains Mono**；
  - 小节英文名、照片署名、CURRENTLY 等小号英文用 **Instrument Serif Italic**（衬线斜体）。
  全部本地化，不依赖外网。
- **版式**：12 栅格 + 1700px 版心；每个章节固定一屏（min-height: 100svh，内容垂直居中），点击导航栏会整屏落到对应板块，不会出现半屏内容或多余滚动。章节统一「编号徽标 / 中文标题 / 英文索引 + 右侧一句话注解」的表头。
- **层次**：导航与主要卡片（实习卡、关键数字、项目文案、联系信息、工具条）都用「深色半透明 + backdrop-blur」的玻璃底，既和背景拉开对比，又能透出下面的着色器光雾。
- **动效**：IntersectionObserver 淡入上移、图片缓慢推近、Hero 背景极慢漂移、演出图 3D 环形画廊（自动旋转 / 悬停暂停）；全部支持 `prefers-reduced-motion`。
- **着色器背景**：`ShaderBackdrop` 用一整屏 WebGL 片元着色器画「动态光雾 + 光波」——三层 simplex 噪声做域扭曲，形成缓慢流动的绿色/青色雾团，再叠两条被噪声推着走横向软光带；最后用暗角 + 胶片颗粒收边。颜色取自站点配色（荧光绿 / 薄荷绿 / 青 / 紫），全部用 `mix` 混合而非叠加，保证底色始终压得很暗。分辨率按 `min(dpr,1.5) × 0.8` 渲染再拉伸（省一半像素），`ResizeObserver` 自适应任意尺寸，`prefers-reduced-motion` 时只画一帧静态图。整层 `z-index: 0`、`pointer-events: none`，内容层 `z-index: 1` 压在上面；再加一层「上暗下亮」的渐变，保证文字和图片不被影响。
- **细节**：固定导航毛玻璃、右侧章节刻度（≥1780px）、顶部 1px 滚动进度、Hero 成都实时时钟、图注写作 `FIG.01 —`。

## 已知取舍

1. Hero 人物目前是「照片卡片」而不是抠图：这张照片是海边实景，抠人之后黑衣服会融进近黑页面；卡片方案在深色页面上更自然。若之后拿到纯色背景的全身照，可以换成抠图 + 边缘渐隐。
2. 项目图来自 PPT 与文档截图，浅底图片与深色页面反差较大，目前用深色画框 + 完整显示（contain）来统一。
3. 视频为 720p 转码，兼顾体积与清晰度；如需 1080p 或自动播放，可再调整。

## 下一步可做

1. 项目详情页（点击卡片进入 case study），把策划书内容拆成可读的图文页面；
2. Hero 换成清爽背景的人像并做抠图版；
3. 英文版切换、深浅主题；
4. 性能与 SEO（预加载首屏图、og:image、站点地图）。

> `_tools/` 是开发用的截图脚本（headless Chrome），与站点无关；`preview/` 里是各页面的效果截图。

## 部署上线

详细步骤见 `DEPLOY.md`（GitHub+Vercel / Vercel CLI / Netlify 拖拽 / GitHub Pages 四种方式）。

最简单的一次性发布：双击 `D:\个人网站建设\发布上线.bat`，它会自动打包，然后把 `dist` 打开——
- 想用命令行：先 `npm i -g vercel`，之后一键 `vercel --prod`；
- 不想装任何东西：把打开的 `dist` 文件夹拖到 https://app.netlify.com/drop。

仓库里已带 `vercel.json` / `netlify.toml`（构建命令、输出目录、缓存头都已配置好），
在 Vercel/Netlify 导入时直接按默认走即可。