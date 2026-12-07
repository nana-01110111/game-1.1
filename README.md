# 魔女游戏厅 · 单机版

这是从完整版复制出来的纯静态版本，删除了所有需要后端的功能：

- 没有账号、注册、登录、验证码
- 没有排行榜、段位、个人战绩、在线对战
- 没有 API 请求、WebSocket、服务器依赖

保留下来的内容：

- 扫雷（三级难度）
- 贪吃蛇
- 俄罗斯方块
- 五子棋（人机 + 本地双人）
- 国际象棋（人机 + 本地双人）
- 中国象棋（人机 + 本地双人）

所有游戏都在浏览器里运行，AI 和规则也是本地代码。

## 本地预览

最简单的打开方式：直接双击 `index.html`。

`index.html` 已经把 CSS 和全部游戏脚本内联成单文件，因此不需要服务器，也不受浏览器对 `file://` 下 ES 模块的限制。

也可以启动本地静态服务器：

    cd game-hall-static
    npm start

打开 http://127.0.0.1:5173/ 。

## 部署到 GitHub Pages

1. 把这个目录作为 GitHub 仓库的根目录。
2. 确保 .nojekyll 已一起上传。
3. 仓库 Settings → Pages → Source 选择 “Deploy from a branch”。
4. 选择 main 分支和 / (root)。
5. 保存后访问：

    https://<用户名>.github.io/<仓库名>/

如果仓库名是 <用户名>.github.io，地址就是：

    https://<用户名>.github.io/

单文件 `index.html` 不依赖站点根路径，放在项目页子目录也能正常打开。

## 目录

    index.html              可直接双击打开的单文件版（CSS/JS 已内联）
    css/style.css           源样式
    js/app.js               路由源码
    js/bundle.js            打包后的浏览器脚本
    js/pages/home.js        首页
    js/games-meta.js        游戏目录
    js/games/*.js           六款游戏
    js/engines/*.js         棋类规则与 AI
    js/canvas.js            Canvas 工具
    js/util.js              工具函数
    serve.mjs               本地静态预览服务器
    .nojekyll               GitHub Pages 配置
