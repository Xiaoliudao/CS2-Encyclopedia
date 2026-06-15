# CS2 百科大全

一个使用 React 构建的 CS2 中文百科/指南站点，内容覆盖地图、武器、经济系统和基础机制。项目面向学习、查阅和练习场景，当前以静态前端应用为主。

## 技术栈

- React 18
- React Router
- Vite
- Tailwind CSS
- npm

## 项目结构

```text
.
├── index.html              # Vite 入口 HTML
├── package.json            # npm scripts 和依赖声明
├── vite.config.js          # Vite 配置
├── tailwind.config.js      # Tailwind 配置
├── postcss.config.js       # PostCSS 配置
└── src
    ├── main.jsx            # React 应用入口
    ├── router              # 页面路由
    ├── pages               # 页面组件
    ├── components          # 通用 UI 组件
    ├── components/home     # 首页相关组件
    ├── components/layout   # 页面布局组件
    └── data                # 地图、武器、经济、导航等静态数据
```

## 页面路由

当前主要路由定义在 `src/router/index.jsx`：

- `/`：首页
- `/maps`：地图列表
- `/maps/:slug`：地图详情
- `/weapons`：武器列表
- `/weapons/:slug`：武器详情
- `/economy`：经济系统
- `/mechanics`：机制说明

## 本地开发

第一次拉取项目后安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

默认情况下 Vite 会启动本地开发服务，通常地址类似：

```text
http://localhost:5173/
```

如果本机 IPv6 或权限环境有问题，可以显式指定 IPv4：

```bash
npm run dev -- --host 127.0.0.1
```

## 构建和预览

生成生产构建：

```bash
npm run build
```

构建结果会输出到 `dist/`。

本地预览生产构建：

```bash
npm run preview
```

## Vite 在项目里的作用

Vite 是这个项目的开发服务器和构建工具：

- 开发时负责启动本地服务、加载 `index.html` 和 `src/main.jsx`。
- 支持 React JSX 编译和热更新。
- 构建时把 React、CSS 和静态资源打包到 `dist/`。
- 配合 `@vitejs/plugin-react` 处理 React 相关开发体验。

## Git 忽略规则

仓库包含 `.gitignore`，用于屏蔽不应该提交到 Git 的生成文件和本地环境文件，例如：

- `node_modules/`
- `dist/`
- `.vite/`
- `*.log`
- `.env`
- `.DS_Store`
- `.idea/`
- `.vscode/`
- `coverage/`

依赖应该通过 `package.json` 和 `package-lock.json` 管理，而不是把 `node_modules` 提交进仓库。

## 最近一次清理提交说明

提交 `975a03b Ignore generated dependencies` 做了两件事：

1. 新增 `.gitignore`，明确忽略依赖目录、构建产物、日志、环境变量文件和编辑器/系统生成文件。
2. 执行 `git rm -r --cached node_modules`，把已经被 Git 跟踪的 `node_modules` 从仓库索引中移除。

这里的 `--cached` 很重要：它只是不再让 Git 跟踪这些文件，不会删除本地的 `node_modules` 目录。之后其他人拉取仓库时，需要用 `npm install` 根据 `package-lock.json` 重新安装依赖。

## 常用命令

```bash
npm install
npm run dev
npm run build
npm run preview
```
