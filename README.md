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

### 1. 用它创建你的仓库

点击本仓库页面右上角 **Use this template** → **Create a new repository**，
创建一个公开仓库，命名为 `你的用户名.github.io`，访问地址就是 `https://你的用户名.github.io/`。

> 本模板要求从域名根路径 `/` 提供网站，Aurora 的资源不支持放在 `用户名.github.io/仓库名/` 下。若该账号已经有同名仓库，不必删除或替换现有站点。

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
