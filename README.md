# 阙翊不可被告资料

阙佳慧 × 康楚翊 同人文创作资料站的静态网页框架。纯 HTML + CSS + 原生 JS，不依赖任何框架、CDN 或构建工具，可以直接丢进 GitHub Pages。

## 目录结构

```
quekang-archive/
├── index.html              # 首页（人设 + 人物资料）
├── page/
│   ├── Timeline.html       # 时间线：搜索 + 视角切换
│   ├── Materials.html      # 物料：标签筛选
│   ├── StorySettings.html  # 同人文设定：标签筛选
│   ├── StoryFramework.html # 同人文构思框架：五个板块
│   └── Inspiration.html    # 灵感：标签筛选
├── assets/
│   ├── css/style.css       # 全站样式（改配色只动这里）
│   ├── js/data.js          # ★ 所有内容都在这个文件里
│   ├── js/app.js           # 渲染与交互逻辑（一般不用改）
│   └── img/                # 放图片
└── README.md
```

六个栏目：**人设 / 时间线 / 物料 / 同人文设定 / 构思框架 / 灵感**。

- **人设（首页）**：同一页里分两块——「人设」写同人创作里对角色的塑造（性格、称呼、细节），「人物资料」放真人可考据的公开资料。
- **时间线**：按日期记录事件，支持关键词搜索和视角切换。
- **物料**：同人文、图片、视频等，支持标签筛选。
- **同人文设定**：AU、paro、世界观等创作设定，支持按标签筛选。
- **构思框架**：分人物设定、剧情构思、世界观、整体框架、细节五个板块。
- **灵感**：随手记下的点子、场景、台词，支持标签筛选。

## 怎么加内容

**只改 `assets/js/data.js`**，其他文件都不用动。

- 里面每一条 `[待补充：xxx]` 都是占位文字，页面上会显示成黄色高亮，填完就替换掉。
- 人设写在 `personas`，人物资料写在 `profiles`（两者都显示在首页），同人文设定写在 `storySettings`，构思框架写在 `storyFramework`，灵感写在 `inspirations`，时间线写在 `timeline`，物料写在 `materials`。
- 数据用 `key: value` 格式，每条记录用 `{ }` 包起来，记录之间用逗号分隔。
- 时间线的 `view` 字段只能填 `que`、`kang`、`both` 三个值之一，对应「阙视角 / 康视角 / 双人」。
- 日期建议写成 `2024.01.01`（月和日补零），搜索才能按日期精确匹配。
- `tags` 是标签数组，物料页、同人文设定页和灵感页会据此自动生成筛选按钮。
- `link` 留空字符串 `""` 就不显示链接按钮。

改完保存，刷新浏览器就能看到。

### 换顶部大图

把图片放进 `assets/img/`，然后在 `data.js` 里改：

```js
heroImage: "assets/img/你的图片.jpg",
```

留空字符串就显示占位条。

### 改配色

打开 `assets/css/style.css`，最上面 `:root` 里集中了所有颜色变量，改 `--accent`（强调色）和 `--bg`（背景色）就能整体换风格。

## 本地预览

直接双击 `index.html` 就能看。如果想让搜索等交互在更接近线上的环境里跑，可以起一个本地服务器：

```bash
cd quekang-archive
python -m http.server 8000
```

然后浏览器打开 `http://localhost:8000`。

## 推到 GitHub Pages

1. 在 GitHub 新建一个仓库，名字随意，比如 `quekang-archive`。
2. 把整个 `quekang-archive` 文件夹里的内容（不是文件夹本身）上传到仓库。
3. 进仓库 **Settings → Pages**。
4. **Build and deployment** 里：
   - Source 选 `Deploy from a branch`
   - Branch 选 `main`，目录选 `/ (root)`，点 Save。
5. 等一两分钟，页面会生成在 `https://你的用户名.github.io/仓库名/`。

以后每次改完 `data.js`，push 上去，Pages 会自动更新。

### 想用自定义域名

在仓库根目录新建一个纯文本文件 `CNAME`，内容只写你的域名（例如 `archive.example.com`），然后在域名服务商那里加一条 CNAME 解析指向 `你的用户名.github.io`。

## 注意

- 这是纯静态站，没有后台投稿功能。
- 站内搜索是前端过滤，数据量大（几百条以上）也没问题，但内容都在 `data.js` 里，访客打开页面时会一起下载，不建议放几十 MB 的图片。
- 图片请先压缩再上传，单张控制在 1MB 以内比较合适。
