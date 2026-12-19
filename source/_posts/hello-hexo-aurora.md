---
title: 欢迎使用 Hexo Aurora 博客模板
date: 2026-12-19 16:10:00
cover: /img/avatar.svg
tags:
  - 模板
  - Hexo
---

> 这是一篇示例文章，用来演示这个模板的排版效果。部署成功后，你可以在 `source/_posts/` 目录下把它删掉，换成你自己的文章。

文章开头的「从第一篇开始」是系列阅读示例，点第二篇即可跳到《第一篇生活随笔》。导航里的「成长时间轴」和「生活随笔」也分别展示了这两篇示例的用法。

## 这是二级标题

正文直接写即可，**加粗**、*斜体*、~~删除线~~、`行内代码` 都支持。

> 引用块长这样，适合放提示、引言或说明。

## 代码块

支持多种语言高亮：

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Hexo!");
    }
}
```

```python
def greet(name: str) -> str:
    return f"Hello, {name}!"

print(greet("Aurora"))
```

## 列表

无序列表：

- 第一项
- 第二项
- 第三项

有序列表：

1. 打开终端
2. 执行 `npm run server`
3. 浏览器访问 http://localhost:4000

## 表格

| 命令 | 作用 |
| --- | --- |
| `npm ci` | 安装锁定版本的依赖 |
| `npm run apply-custom` | 应用主题定制 |
| `npm run server` | 本地预览 |
| `git push` | Pages 已选择 GitHub Actions 后，推送到 `main` 触发自动部署 |

## 如何写新文章

1. 在 `source/_posts/` 下新建一个 `.md` 文件
2. 顶部用 front matter 声明标题、日期、标签（参考本文头部）
3. 用 Markdown 写正文
4. 保存后 `git push`，自动部署上线

> 更多玩法参考仓库根目录的 `README.md`。
