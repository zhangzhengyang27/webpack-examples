const path = require("path")
const ESLintPlugin = require("eslint-webpack-plugin")
const MiniCssExtractPlugin = require("mini-css-extract-plugin")
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin")
const HTMLWebpackPlugin = require("html-webpack-plugin")
const ForkTsCheckerWebpackPlugin = require("fork-ts-checker-webpack-plugin")

console.log("process.env.NODE_ENV", process.env.NODE_ENV)
const isDev = process.env.NODE_ENV !== "production"

module.exports = {
  entry: "./src/index.ts",
  mode: isDev ? "development" : "production",
  // 生产环境使用 hidden-source-map，不暴露源码但保留 source map 用于错误追踪
  devtool: isDev ? "eval-source-map" : "hidden-source-map",
  output: {
    // 生产环境使用 contenthash 实现长期缓存
    // 开发环境也使用 [name] 占位符，避免与 runtimeChunk 冲突
    filename: isDev ? "[name].js" : "[name].[contenthash].js",
    path: path.resolve(__dirname, "dist"),
    clean: true
  },
  // 开发服务器配置
  devServer: {
    // 服务器主机名
    host: "localhost",
    // 服务器端口号
    port: 8080,
    // 启用热更新
    hot: true,
    // 自动打开浏览器
    open: true,
    // 开发环境下启用 gzip 压缩
    compress: true,
    // 静态文件目录
    static: {
      directory: path.join(__dirname, "public")
    },
    // 代理配置，可用于解决跨域问题
    proxy: [
      {
        context: ["/api"],
        target: "http://localhost:3000",
        pathRewrite: { "^/api": "" },
        changeOrigin: true
      }
    ],
    // 历史模式路由支持
    historyApiFallback: true,
    // 开发环境下显示编译错误
    client: {
      overlay: {
        errors: true,
        warnings: false
      }
    }
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: "ts-loader"
      },
      {
        test: /\.css$/,
        use: [isDev ? "style-loader" : MiniCssExtractPlugin.loader, "css-loader", "postcss-loader"]
      },
      {
        test: /\.(scss|sass)$/,
        use: [isDev ? "style-loader" : MiniCssExtractPlugin.loader, "css-loader", "postcss-loader", "sass-loader"]
      }
    ]
  },
  resolve: {
    extensions: [".ts", ".tsx", ".js"]
  },
  plugins: [
    new ESLintPlugin({
      extensions: ["js", "ts", "tsx"],
      emitWarning: process.env.NODE_ENV !== "production",
      // 使用 ESLint 9.x 的 FlatESLint API
      eslintPath: require.resolve("eslint/use-at-your-own-risk"),
      // 指定配置文件
      configType: "flat",
      context: path.resolve(__dirname, "src")
    }),
    // TypeScript 类型检查插件，在单独的进程中运行，不阻塞构建
    new ForkTsCheckerWebpackPlugin({
      async: isDev, // 开发环境异步检查，不阻塞构建
      typescript: {
        configFile: path.resolve(__dirname, "tsconfig.json")
      }
    }),
    // 只在生产环境使用 MiniCssExtractPlugin，开发环境使用 style-loader
    ...(isDev
      ? []
      : [
          new MiniCssExtractPlugin({
            filename: "[name].[contenthash].css"
          })
        ]),
    new HTMLWebpackPlugin({
      template: "./public/index.html",
      filename: "index.html",
      inject: "body",
      scriptLoading: "defer"
    })
  ],
  optimization: {
    minimizer: ["...", new CssMinimizerPlugin()],
    // 代码分割配置
    splitChunks: {
      chunks: "all",
      cacheGroups: {
        // 提取第三方库
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: "vendors",
          priority: 10,
          reuseExistingChunk: true
        },
        // 提取公共代码
        common: {
          minChunks: 2,
          priority: 5,
          reuseExistingChunk: true
        }
      }
    },
    // 运行时代码单独提取（仅生产环境，开发环境不需要）
    ...(isDev
      ? {}
      : {
          runtimeChunk: {
            name: "runtime"
          }
        })
  }
}
