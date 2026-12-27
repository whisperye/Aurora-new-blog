<div align="center">

# Hexo Aurora Starter

一个基于 **Hexo + Aurora 主题**的博客模板，带学习路线、打字机副标题和 GitHub Pages 自动发布。

开箱即用 · 部署到 GitHub Pages · 主题走 npm 依赖，不含主题源码

[![Hexo](https://img.shields.io/badge/Hexo-0E83CD?style=flat-square&logo=hexo&logoColor=white)](https://hexo.io/)
[![Theme](https://img.shields.io/badge/Theme-Aurora-8A2BE2?style=flat-square)](https://github.com/auroral-ui/hexo-theme-aurora)
[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-181717?style=flat-square&logo=github)](https://pages.github.com/)

</div>

---

## ✨ 这个模板包含什么

- **Aurora 主题**（从 npm 安装，不内嵌主题源码或覆盖其首页入口）
- **学习路线板块**：首页展示学习主线与进度
- **打字机副标题、光标特效、可选首页横幅**
- **成长时间轴、生活随笔和系列阅读**：导航中可直接打开两个页面，文章开头的系列目录可在两篇示例之间跳转
- **GitHub Actions 自动部署**到 Pages

定制文件放在 `custom/` 目录，构建时复制主题资源，再由 Hexo 加载需要的样式和脚本。

## 🖥️ 在线演示

想看看 Aurora 博客可以定制成什么样？可以访问作者的个人博客：

- **演示站点**：<https://whisperye.github.io/>

这是效果参考，不是本仓库的部署预览；个人站启用了额外功能。

## 📖 使用手册

首次安装与发布见下方。[博客编辑与发布笔记](博客编辑与发布笔记.md)介绍如何在这份模板里发文章、配图、更新成长时间轴、收录生活随笔和维护系列目录。

## 🚀 快速开始

（如果看不明白可以拿给你的agent部署， 步骤很简单几毛钱就做好了）

实际 Agent 费用取决于模型和服务商；仓库改名、启用 Pages 等操作也可以自己在 GitHub 网页上完成。

### 1. 用它创建你的仓库

点击本仓库页面右上角 **Use this template** → **Create a new repository**，
创建一个公开仓库，命名为 `你的用户名.github.io`，访问地址就是 `https://你的用户名.github.io/`。

> 本模板要求从域名根路径 `/` 提供网站，Aurora 的资源不支持放在 `用户名.github.io/仓库名/` 下。若该账号已经有同名仓库，不必删除或替换现有站点。

**Template 和 Release 有什么区别？** **Use this template** 用来复制一份模板，创建自己的博客仓库。**Release**（比如 `v1.0.0`）则是给某次提交留一个可下载的版本。用模板或部署博客，都不需要先发 Release。

**只是想在本地试用？** 如果项目有公开的 Release，可以下载 **Source code (zip)**，解压后直接从下面的 `npm ci` 开始，不用建自己的 GitHub 仓库。只有使用本模板的 GitHub Pages 自动部署流程时，才需要自己的仓库。

### 2. 克隆到本地并安装依赖

先安装 Git 和 Node.js 24（与自动部署环境一致）。

```bash
git clone https://github.com/你的用户名/你的用户名.github.io.git
cd 你的用户名.github.io
npm ci
npm run apply-custom
```

（CI 部署时会自动执行，本地预览前手动跑一次即可。）

### 3. 改成你的信息

- `_config.yml`：修改博客标题、作者和 `url`，把 `root` 保持为 `/`。首页打字机文案在 `subtitle_quotes`。
- `_config.aurora.yml`：修改 Aurora 显示的作者、站点描述、头像和社交链接。自定义头像请放进 `source/img/`。
- `source/_posts/`：把示例文章换成自己的 Markdown 文章。

### 4. 本地预览

```bash
npm run server
```

浏览器打开 http://localhost:4000 查看效果。

- [成长时间轴](http://localhost:4000/page/timeline/)
- [生活随笔](http://localhost:4000/page/life/)
- [系列阅读示例](http://localhost:4000/post/hello-hexo-aurora/)

也可以用 `npm run build` 生成 `public/`，再用 `npm run check:build` 检查首页资源是否齐全。

### 5. 首次开启 Pages 并发布

1. 打开**新仓库**的 **Settings → Pages → Build and deployment → Source**，选 **GitHub Actions**，不要选 **Deploy from a branch**。
2. 在本地提交你的修改并推送到 `main`：

```bash
git add .
git commit -m "配置我的博客"
git push origin main
```

3. 在 **Actions → Deploy Hexo to GitHub Pages** 查看部署进度。如果已经推送过、没有新提交，点 **Run workflow** 手动触发。如果仓库的 Actions 尚未启用，先在 **Actions** 页面启用。
4. 部署成功后，打开 `https://你的用户名.github.io/`，确认首页和一篇文章都能打开。以后把新文章推送到 `main` 就会自动发布。

## 🧯 部署排障

### 仓库 URL 和博客 URL 填哪个？

例如 GitHub 用户名是 `octocat`，**仓库地址**是 `https://github.com/octocat/octocat.github.io`（用于看源码、进设置或克隆），**博客地址**是 `https://octocat.github.io/`（填到 `_config.yml` 的 `url`，并保持 `root: /`）。部署时，工作流会用 GitHub Pages 返回的站点地址覆盖 `url`，但不会自动解决子路径兼容问题。

### 仓库叫 `test` 或 `testblog`，部署后页面空白或 JS/CSS 返回 404

普通项目仓库的默认网址会带上 `/仓库名/`，但 Aurora 会从域名根路径加载资源，比如 `/static/js/...`。只改 `_config.yml` 的 `url` 不够。

- **没有同名站点仓库**：在测试仓库的 **Settings → General → Repository name** 填 `你的用户名.github.io`，点击 **Rename**。然后按上面的步骤启用 GitHub Actions 部署。
- **已有线上博客**：不要删除或覆盖它。可以换一个 GitHub 测试账号，用该账号的 `用户名.github.io` 仓库；或者给测试仓库绑定一个独立的自定义域名，让它也能从 `/` 提供网站。

### Actions 卡在 `Configure Pages`，或日志显示 `Build with Jekyll`

- **卡在 `actions/configure-pages`**：检查测试仓库 **Settings → Pages** 是否已启用，并把 **Build and deployment → Source** 设为 **GitHub Actions**。
- **显示 `Build with Jekyll`**：通常是用了 **Deploy from a branch**，触发了 GitHub 默认的 Jekyll 构建。切换到 **GitHub Actions** 后，打开 **Actions → Deploy Hexo to GitHub Pages → Run workflow**，选择 `main`。不要重跑旧的 Jekyll 任务。
- **怎么确认新任务成功？** 检查新运行里的 `build` 和 `deploy` 都是绿色，再访问你的博客首页、`/post/hello-hexo-aurora/`（如果保留了示例文章）和 `/page/timeline/`。旧失败记录会保留，不代表这次没有部署成功。

### 换了测试账号，但本机 SSH 还认主账号

仅改仓库名、启用 Pages 或手动运行 Actions，**不用切换本机 Git 账号**；在浏览器登录测试账号即可。要往测试仓库推送代码时，先用 `ssh -T git@github.com` 看 GitHub 识别的是哪个账号。如果它仍然认主账号，给测试账号添加一把独立的 SSH 公钥，在 `~/.ssh/config` 给这把密钥设一个别名（例如 `github-test`），然后只把测试仓库的远程地址改为 `git@github-test:测试用户名/测试用户名.github.io.git`。`git config user.name` 只改提交署名，不切换认证账号。

### `npm ci` 有警告，还能继续吗？

如果 `npm ci` 已成功退出，弃用或依赖审计警告本身不会阻止构建。先运行 `npm run build` 和 `npm run check:build` 确认结果，再单独评估 `npm audit` 报告；不要为消除警告直接运行 `npm audit fix --force`，以免把 Hexo 或主题依赖换到不兼容的版本。

## 📂 目录结构

```text
.
├── .github/workflows/   # 自动部署工作流
├── custom/              # 学习路线、样式和脚本
│   ├── journal/         # 学习路线、时间轴、随笔和系列目录
│   └── source/          # 自定义 CSS / JS
├── scripts/
│   ├── apply-custom.js  # 复制定制资源
│   ├── aurora-custom-assets.js # 加载定制，不覆盖上游首页
│   └── aurora-journal.js # 生成日志页面和系列目录
├── source/
│   ├── _posts/          # 你的文章（Markdown）
│   └── img/             # 图片资源
├── _config.yml          # Hexo 站点配置（含 [改] 标注的占位符）
├── _config.aurora.yml   # Aurora 主题配置
├── package.json         # 依赖与命令（主题在此声明）
└── README.md
```

## 🔧 如何修改定制

- 学习路线：编辑 `custom/journal/learning-routes.ejs`，把 `postUrl('…')` 中的值改为你对应文章的 slug；没写的文章不会显示链接。
- 自定义首页横幅：添加 `source/img/your-banner.jpg`；没有这张图则使用 Aurora 的默认样式。
- 修改 `custom/` 的资源后，可重新运行 `npm run apply-custom` 并重启本地预览。由旧版模板更新时，先运行 `npm ci`，以恢复曾被覆盖的 npm 主题首页。

## 📄 许可证

模板代码采用 [MIT](LICENSE) 许可，可自由使用、修改、商用，但建议保留原作者的署名。
模板中引用的 Aurora 主题遵循其[自身许可证](https://github.com/auroral-ui/hexo-theme-aurora)。
