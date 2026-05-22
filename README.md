# 暖爪宠物洗护 Next.js 版

这个项目已经从单页 `index.html` 迁移到 Next.js App Router 结构。

## 运行

```bash
npm install
npm run dev
```

本地开发地址通常是 `http://localhost:3000`。

## 结构

- `app/layout.jsx`：页面元信息和根布局
- `app/page.jsx`：首页内容与移动菜单、微信提示交互
- `app/globals.css`：全局样式和响应式布局
- `index.html`：迁移前的原始静态页面，保留作备份
