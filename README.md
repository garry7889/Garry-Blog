# Garry-Blog

Garry 的个人博客，基于 [Tailwind Next.js Starter Blog](https://github.com/timlrx/tailwind-nextjs-starter-blog) 搭建。

- 线上地址：https://garry7889.github.io/Garry-Blog/
- 源码仓库：https://github.com/garry7889/Garry-Blog

## 本地开发

```bash
yarn
yarn dev
```

Windows PowerShell 如遇 Contentlayer 路径问题：

```powershell
$env:PWD = (Get-Location).Path
yarn dev
```

## 写文章

在 `data/blog/` 下新建 `.mdx` 文件，写好 frontmatter 后 `git push`，GitHub Actions 会自动部署到 Pages。

## 主要配置

| 文件 | 说明 |
|------|------|
| `data/siteMetadata.js` | 站点名称、链接、邮箱等 |
| `data/authors/default.mdx` | 关于页 |
| `data/headerNavLinks.ts` | 导航 |
| `data/blog/*.mdx` | 博客文章 |
