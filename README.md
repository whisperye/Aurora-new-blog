<div align="center">

# Hexo Aurora Starter

一个基于 **Hexo + Aurora 主题**的博客模板，带学习路线、互动代码卡片等开箱即用的定制。

开箱即用 · 部署到 GitHub Pages · 主题走 npm 依赖，不含主题源码

[![Hexo](https://img.shields.io/badge/Hexo-0E83CD?style=flat-square&logo=hexo&logoColor=white)](https://hexo.io/)
[![Theme](https://img.shields.io/badge/Theme-Aurora-8A2BE2?style=flat-square)](https://github.com/auroral-ui/hexo-theme-aurora)
[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-181717?style=flat-square&logo=github)](https://pages.github.com/)

</div>

---

## ✨ 这个模板包含什么

- **Aurora 主题**（通过 `npm install` 自动安装，不内嵌主题源码）
- **学习路线板块**：首页展示学习主线与进度
- **互动式代码卡片**：Java 等语言的可运行代码示例
- **首页横幅 + 打字机副标题 + 光标特效**
- **journal 定制**：时间轴、生活随笔、系列阅读、日历
- **GitHub Actions 自动部署**到 Pages

定制文件统一放在 `custom/` 目录，通过 `npm run apply-custom` 覆盖到主题。

## 🖥️ 在线演示

想看看这个模板搭出来的博客长什么样？可以访问作者用本模板搭建的真实博客：

- **演示站点**：<https://whisperye.github.io/>

（该站点为作者的个人博客，仅作效果参考，模板本身不包含任何个人内容。）

## 📖 使用手册

本仓库附带一份完整的**博客编辑与发布笔记**（`博客编辑与发布笔记.md`），
涵盖了从写文章、配封面、加算法动画到发布上线、排查常见问题的全流程，
是你部署后最实用的操作参考。建议在开始前先通读一遍。

## 🚀 快速开始

### 1. 用它创建你的仓库

点击本仓库页面右上角 **Use this template** → **Create a new repository**，
仓库名建议用 `你的用户名.github.io`（这样能直接得到 `https://你的用户名.github.io/`）。

### 2. 克隆到本地并安装依赖

```bash
git clone https://github.com/你的用户名/你的仓库名.git
cd 你的仓库名
npm install
```

### 3. 应用定制文件

```bash
npm run apply-custom
```

（CI 部署时会自动执行，本地预览前手动跑一次即可。）

### 4. 本地预览

```bash
npm run server
```

浏览器打开 http://localhost:4000 查看效果。

### 5. 改成你的信息

编辑 `_config.yml`，把标注了 `[改]` 的字段（标题、作者、GitHub 用户名、URL 等）改成你自己的。

> **重要：关于部署路径**：Aurora 主题的资源路径在打包时固定为根路径 `/`，
> 因此**只支持部署在根路径**（即 `你的用户名.github.io` 这种仓库）。
> 部署到 `用户名.github.io/仓库名/` 这种子路径会导致资源 404。
> 所以使用本模板时，请把仓库命名为 `你的用户名.github.io`。

### 6. 写文章并发布

文章放在 `source/_posts/`，Markdown 格式。写好推上去即可自动部署：

```bash
git add .
git commit -m "post: 发布新文章"
git push origin main
```

推送后 GitHub Actions 会自动构建并部署，稍等片刻即可访问。

## 📂 目录结构

```text
.
├── .github/workflows/   # 自动部署工作流
├── custom/              # 主题定制文件（学习路线、代码卡片、特效等）
│   ├── journal/         # journal 页面定制
│   ├── layout/          # 首页布局改动
│   └── source/          # 自定义 CSS / JS / 图片
├── scripts/
│   └── apply-custom.js  # 把 custom/ 覆盖到主题的脚本
├── source/
│   ├── _posts/          # 你的文章（Markdown）
│   └── img/             # 图片资源
├── _config.yml          # Hexo 站点配置（含 [改] 标注的占位符）
├── package.json         # 依赖与命令（主题在此声明）
└── README.md
```

## 🔧 如何修改定制

定制文件都在 `custom/` 下。修改后重新执行 `npm run apply-custom` 即可生效。
如果升级了 Aurora 主题（改 `package.json` 里的版本号后 `npm install`），
再跑一次 `apply-custom` 就会把定制重新覆盖到新版主题上。

## 📄 许可证

模板代码采用 [MIT](LICENSE) 许可，可自由使用、修改、商用，但建议保留原作者的署名。
模板中引用的 Aurora 主题遵循其[自身许可证](https://github.com/auroral-ui/hexo-theme-aurora)。
