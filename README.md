# Webpack 5 核心原理与应用实践示例

这是一个基于 Webpack 5 的示例项目，演示了 Webpack 5 的核心配置与最佳实践。项目集成了 TypeScript、SCSS、ESLint 等现代前端开发工具。

## 项目特性

- **Webpack 5** 配置，支持开发与生产环境
- **TypeScript** 支持，包含类型检查
- **SCSS/Sass** 样式预处理器
- **ESLint** 代码规范检查
- **PostCSS** 与 Autoprefixer 样式处理
- **热更新** 开发体验
- **代码分割** 与长期缓存优化
- **开发服务器** 配置

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

启动开发服务器，启用热更新和自动打开浏览器：

```bash
npm run serve
```

开发模式下构建（不启动服务器）：

```bash
npm run dev
```

### 生产构建

```bash
npm run build
```

### 代码检查与类型检查

```bash
npm run lint        # 代码规范检查
npm run lint:fix    # 自动修复 lint 问题
npm run typecheck   # TypeScript 类型检查
npm run check       # 同时运行 lint 和类型检查
```

## 项目结构

```
webpack-examples/
├── dist/                # 构建输出目录
├── public/              # 静态资源目录
│   └── index.html       # HTML 模板
├── src/                 # 源代码目录
│   ├── index.ts         # 入口文件
│   ├── styles/          # 样式文件
│   │   └── index.scss   # SCSS 样式
│   └── types.d.ts       # TypeScript 类型声明
├── webpack.config.js    # Webpack 配置
├── tsconfig.json        # TypeScript 配置
├── eslint.config.cjs    # ESLint 配置
├── postcss.config.js    # PostCSS 配置
├── package.json         # 项目配置
└── README.md           # 项目文档
```

## 技术栈

- **Webpack 5**: 模块打包工具
- **TypeScript**: 类型安全的 JavaScript
- **SCSS**: CSS 预处理器
- **ESLint**: 代码质量工具
- **PostCSS**: CSS 转换工具，包含 Autoprefixer
- **Babel**: JavaScript 转译器
- **ForkTsCheckerWebpackPlugin**: 在单独的进程中进行 TypeScript 类型检查

## 核心配置亮点

### 开发环境优化

- 使用 `eval-source-map` 提供详细的源码映射
- 热更新（HMR）功能
- 自动打开浏览器
- 错误覆盖显示
- 代理配置，支持 API 跨域请求

### 生产环境优化

- 使用 `hidden-source-map` 保护源码隐私
- 文件名带内容哈希，实现长期缓存
- CSS 单独提取并压缩
- 代码分割，提取第三方库和公共代码
- 运行时代码单独提取

### 代码分割配置

- **vendor 分割**: 提取 node_modules 中的第三方库
- **common 分割**: 提取项目中的公共代码
- **runtime 分割**: 提取 Webpack 运行时代码

### 加载器配置

- **TypeScript**: 使用 ts-loader 处理 TypeScript 文件
- **SCSS/Sass**: 使用 sass-loader 处理 SCSS 文件
- **CSS**: 使用 css-loader 和 postcss-loader 处理 CSS 文件
- 开发环境使用 style-loader，生产环境使用 MiniCssExtractPlugin

## 开发服务器

开发服务器配置了以下特性：

- 主机: `localhost`
- 端口: `8080`
- 支持历史模式路由
- 静态文件服务
- Gzip 压缩
- API 代理配置

## 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目
