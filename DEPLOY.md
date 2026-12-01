# 部署上线教程（从零到有网址）

这个网站是纯静态站（Vite 打包成 `dist`），**不需要买服务器、不需要数据库**。
下面按「最省事 → 最灵活」给出 4 种方式，选一种即可。

---

## 0. 上线前确认（30 秒）

```powershell
cd D:\个人网站建设\portfolio
pnpm build
```

看到 `✓ built in ...` 就说明能正常打包，产物在 `portfolio\dist`（约 78 MB，主要是 PDF 和视频）。

> 想先本地确认成品：双击 `D:\个人网站建设\打开网站.bat`，浏览器打开 `http://127.0.0.1:4173/`。

---

## 方式 A：GitHub + Vercel（推荐，改完自动更新）

**适合：** 以后还会经常改内容，想「推上去就自动上线」。

### A1. 把代码推到 GitHub

1. 注册/登录 [github.com](https://github.com)；
2. 右上角 **+ → New repository**，名字填 `portfolio`，**Private** 或 Public 都行，**不要**勾选 README/gitignore，点 Create；
3. 在本机执行（把 `你的用户名` 换成自己的）：

```powershell
cd D:\个人网站建设\portfolio
git init
git add .
git commit -m "init portfolio"
git branch -M main
git remote add origin https://github.com/你的用户名/portfolio.git
git push -u origin main
```

> 首次 push 会弹出登录窗口，按提示用浏览器授权即可。

### A2. 在 Vercel 导入

1. 打开 [vercel.com](https://vercel.com) → 用 **GitHub 账号**登录；
2. **Add New… → Project** → 找到刚建的 `portfolio` 仓库 → **Import**；
3. 配置一般会被自动识别（仓库里已带 `vercel.json`），确认三项：
   - Framework Preset：**Vite**
   - Build Command：**pnpm build**
   - Output Directory：**dist**
4. 点 **Deploy**，等 1–2 分钟。

### A3. 拿到网址

部署成功后会给你一个 `https://portfolio-xxxx.vercel.app`（可在 Project → Settings → Domains 看到）。
以后每次 `git push`，Vercel 会自动重新部署。

---

## 方式 B：Vercel CLI（不想用 Git）

**适合：** 就想一条命令推上去。

```powershell
npm i -g vercel        # 只需安装一次
cd D:\个人网站建设\portfolio
pnpm build
vercel login           # 浏览器里点确认
vercel --prod          # 生产环境部署
```

按提示一路回车（项目名可直接回车用默认），最后会输出 `https://xxx.vercel.app`。

以后更新：重新 `pnpm build` + `vercel --prod` 即可。

---

## 方式 C：Netlify 拖拽（最快，1 分钟）

**适合：** 完全不想碰命令行和 Git。

1. `pnpm build`（如果已经是最新可跳过）；
2. 打开 [app.netlify.com/drop](https://app.netlify.com/drop)；
3. 把 **`D:\个人网站建设\portfolio\dist` 整个文件夹**拖进网页；
4. 几秒后得到 `https://xxxx.netlify.app`。

> 注意拖的是 **dist** 文件夹，不是 portfolio。
> 以后更新：再拖一次新的 dist（会生成新地址，若想固定地址建议注册后「Deploy manually」到同一站点）。

---

## 方式 D：GitHub Pages（免费但要改配置）

**适合：** 只想要一个免费静态托管、能接受 `用户名.github.io/portfolio` 这种地址。

1. 按 A1 把代码推到 GitHub；
2. 仓库 **Settings → Pages** → Source 选 **GitHub Actions**；
3. 新建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with: { version: 9 }
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: pnpm }
      - run: pnpm install
      - run: pnpm build
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
  deploy:
    needs: build
    permissions: { pages: write, id-token: write }
    environment: { name: github-pages, url: "${{ steps.deployment.outputs.page_url }}" }
    runs-on: ubuntu-latest
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

> ⚠️ **重要**：本站的图片/PDF 用的是绝对路径（`/assets/...`、`/docs/...`）。放在 `用户名.github.io/portfolio/` 这种子路径下会 404。
> 解决办法二选一：
> 1. 仓库名用 `用户名.github.io`（根路径）；
> 2. 绑定自定义域名（见下）。
> 若一定要用子路径，需要把 `public` 里的引用改成相对路径，工作量大，不推荐。

---

## 绑定自己的域名（可选）

**Vercel**：Project → Settings → Domains → 输入域名（如 `fushanwei.com`）→ 按提示到域名商处添加：
- `A` 记录 → `76.76.21.21`
- 或 `CNAME` → `cname.vercel-dns.com`
等几十秒生效，Vercel 会自动签 HTTPS 证书。

**Netlify**：Site settings → Domain management → Add domain，同样按提示加 `CNAME`。

---

## 以后怎么更新内容（重点）

你的网站有本地维护工具，**改内容不需要碰代码**：

1. 双击 `D:\个人网站建设\维护内容.bat`；
2. 改文字 / 换图片 / 加项目；
3. 点右上角 **「保存并生效」**（会自动写数据 + 打包）；
4. 让线上更新：
   - 方式 A（GitHub）：`git add . && git commit -m "update" && git push` → 自动部署；
   - 方式 B（CLI）：`vercel --prod`；
   - 方式 C（拖拽）：重新拖一次 `dist`。

---

## 常见问题

| 现象 | 原因 / 解决 |
|---|---|
| 打开是空白页 | 打开 F12 看 Console；多半是 `dist` 没重新打包，重跑 `pnpm build` |
| 改了内容线上没变 | 只点了「保存」没打包，或没重新部署；本地按 Ctrl+F5 强刷 |
| 图片/PDF 404 | 路径写成了绝对路径且部署在子目录；用 Vercel/Netlify 根路径即可正常 |
| 字体加载慢 | 字体已本地化（`public/fonts`，10 MB），首屏后会走缓存 |
| 部署体积大 | 当前约 78 MB（PDF 37 MB + 视频 20 MB + 图片 10 MB + 字体 10 MB），Vercel/Netlify 免费额度完全够；若要更小可压缩 `public/docs` 里的 PDF |
| 视频不自动播放 | 浏览器策略要求用户交互，点一下播放即可 |

---

## 我建议的路线

1. **今天先用方式 C（拖拽 dist）** 拿到一个能发出去的链接，验证线上效果；
2. 同时按 **方式 A** 配置 GitHub + Vercel，以后改内容只需 push；
3. 有域名再绑定，`https://你的域名` 就是最终成品。

> 需要我帮你把 `.github/workflows/deploy.yml` 也建好、或者把某个 PDF 压缩到 1/3 体积，随时说。
