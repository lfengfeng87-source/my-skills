---
name: webman-procell-frontend
description: 本项目（webman / Procell pri-cella 站点）前端开发规范与样式系统。当需要在该 webman 项目中新建/修改页面视图（HTML 模板）、按现有站点样式实现 PSD/数据页面、或对接 Bootstrap4+UnoCSS 设计系统时触发。涵盖 ThinkPHP 模板引擎、布局继承链、共享变量、品牌色/字号工具类、CDN 约定、JS 栈与数据流转。
---
# webman / Procell 前端开发技能

> 用于 `D:\workspace\code\webman` 这个 webman(PHP) 电商站点。站点是 Odoo 风格的细胞培养产品站（Procell / pri-cella）。
> 触发场景：新建或修改 `app/view/**` 下的页面、按现有样式实现设计稿/数据页、对接该站的设计系统。

## 0. 任务范围约定（用户 2026-08-06 明确）⚠️

- **只写前端页面（HTML 模板）**：即 `app/view/**` 下的 `*.html`。**不写 PHP 后端**——不要写控制器（`app/controller/*`）、不要写路由（`config/route.php`）、不要写模型/API。
- **图片缺失用占位（公网 picphoto）**：没有真实图就用公网占位图服务**直接显示**，不要留空或放本地缺图。推荐 **`https://picsum.photos/seed/<seed>/<宽>/<高>`**（seed 用产品名/区块名，保证刷新稳定）。例：`<img class="img-fluid" src="https://picsum.photos/seed/msc/600/400" alt="Human MSC">`。占位期可不用 `lazy_load`（直接 src 即可，预览更直观）；真实接口数据接入后再换回 `__OSS__` + `lazy_load`。
  - ⚠️ 用户在中国大陆：`picsum.photos` 偶尔偏慢。若预览加载不出，临时改用 `https://placehold.co/<宽>x<高>` 或 `https://dummyimage.com/<宽>x<高>` 文本占位。
- **数据缺失用静态占位**：没有真实接口数据就写**静态示例数据**（直接把值写死在模板里，或写 `{foreach}` 遍历一个手动构造的数组），保证页面视觉完整、可预览。
- 小测试 / 原型阶段默认走「前端独立模式」（见第 8 节模式 A）。待用户确认要接真实后端时再补控制器/路由。

## 1. 技术栈总览

- **后端框架**：webman（PHP），控制器在 `app/controller/`（页面）、`app/api/controller/`（JSON API）。
- **模板引擎**：ThinkPHP 模板（`topthink/think-template`），在 `config/view.php` 中 handler 设为 `support\view\ThinkPHP`。
  - ⚠️ 不是 Blade、不是 Twig、不是原生 HTML。语法见第 2 节。
- **CSS 三层**：
  1. **Bootstrap 4.6.1**（CDN：`__OSS__/bootstrap-4.6.1-dist/css/bootstrap.min.css`，JS 在 footer）
  2. **UnoCSS（运行时版 / attributify 模式，`uno-` 前缀）**——见 `app/view/public/header.html` 加载的 `preset-wind3` + `preset-attributify` + `core.global.js`。**无需构建步骤**，浏览器运行时生效。
  3. **自定义 `public/assets/css/base.min.css`**（品牌覆盖 + 工具类）
- **图标**：自研 iconfont（`/assets/iconfont/iconfont.css`，用法 `<i class="icon iconfont icon-xxx">`）+ Font Awesome 4/5（CDN）。
- **JS 全局库**（footer 统一加载，子页面勿重复引入）：jQuery(`$`)、Vue3(`Vue`)、axios、layui+cascader、viewerjs、swiper、GSAP、animejs、store2、clipboard、crypto-js、file-saver、simple-scrollspy、自定义 `request.js` + `vue-extension.js`、Bootstrap JS + popper。`/assets/js/base.min.js` 提供 `toast()`/`loadingFunc()`/`initCartNum()` 等助手。

## 2. ThinkPHP 模板语法速查

```html
{extend name="base" /}                 <!-- 或 products/base / about/base / support/base ... -->
{block name="meta"}…{/block}           <!-- title / keywords / description -->
{block name="css"}<style>…</style>{/block}   <!-- 页面级样式 -->
{block name="breadcrumb"}…{/block}      <!-- 模块基布局提供 -->
{block name="banner"}…{/block}
{block name="main_content"}…{/block}   <!-- 主内容区（必填） -->
{block name="js"}<script>…</script>{/block}  <!-- 页面级脚本，放最后 -->

{include file="public/header" /}        <!-- 由 base 布局已包含，子页面勿手写 -->
{include file="public/footer" /}

<!-- 输出 -->
{$var}        {$var??'默认值'}        {$arr['k']}        {$obj->prop}
{$x|raw}      <!-- 输出 DB 中的 HTML 字符串（SEO/描述）必须加 |raw，否则被转义 -->
{$x|default=''}

<!-- 控制 -->
{if $a}{else/}{/if}
{foreach $list as $k=>$v}…{/foreach}
{empty name="x"}…{else/}…{/empty}
{notempty name="x"}…{/notempty}

<!-- 模板内调用 PHP -->
{:get_sku_final_price($sku['cat'],$sku['size'])}
{:str_replace(' ','-',strtolower($value->name))}
```

## 3. 布局继承链（关键）

```
app/view/base.html           顶层外壳：<head> + public/header + <main class="page landing-page"><div class="container"> + public/footer + js 块
   └─ app/view/products/base.html     商品/列表基：加 breadcrumb、banner、SEO、加购弹窗 + 加购 JS
   └─ app/view/about/base.html        关于/资讯基
   └─ app/view/support/base.html      资源/学院/协议基
   └─ app/view/product/detail_base.html  商品详情基
   └─ app/view/user/base.html / shop/shop_base / promotion/base / policy/base
        └─ 具体页面（如 searches/index.html extends products/base）
```

- **规则**：新内容页应 `extend` 最贴近的**模块基布局**（列表/商品 → `products/base`；资讯/关于 → `about/base`；资源 → `support/base`），不要直接 extend `base`，以便继承面包屑/SEO/弹窗。
- 404/500/jump 等通用页可直接 extend `base`。
- ⚠️ `index/index.html`（首页）是**遗留独立页**（自己手写 head 并 include header/footer，不 extend base）。**新页面不要照搬首页写法**。
- `public/header` 与 `public/footer` 由 base 布局包含，**子页面不要再 include**。

## 4. 全局共享视图变量（由 `app/controller/Baseview::beforeAction` 注入）

控制器必须 `extends Baseview` 并在 `beforeAction(Request $request)` 中先 `parent::beforeAction($request)`，否则以下变量缺失会导致导航/页脚/加购异常：

| 变量 | 含义 |
|---|---|
| `$menus` | 顶栏导航树（Websitemenu 根的子节点），header 用 `{foreach $menus as $key=>$vo}` 渲染多级下拉 |
| `$login` | 当前登录用户对象或 null（header 用 `{empty name="login"}` 判断） |
| `$category` | 搜索分类列表（search_category_seq>0） |
| `$canonical` | 当前 canonical URL |
| `$menu` | 当前菜单模型（按 route/path 匹配），含 `page_title`/`page_keywords`/`page_description`/`parent`/`name`/`url` |
| `$category_current` | GoodstypeWeb（按 menu name 匹配） |
| `$CLIENT_COUNTRY` | 访客国家码（CDN 头或 ipdata），用于条件显示（如 `'US' != $CLIENT_COUNTRY`） |
| `$r_standard` | `<sup>®</sup>` |
| `$cur_cate` | 当前分类（搜索/列表页） |

## 5. 设计令牌（照此对齐站点风格）

- **品牌主色 teal**：`#2ebac0`（主）、hover `#1f7e82` / `#34b0b5`。`base.min.css` 中已把 Bootstrap 的 `.bg-primary`/`.btn-primary`/`.text-primary` **覆盖为 teal**。直接用语义类即可，勿写死 `#007bff`。
- **字号工具类（自定义，优先于 inline font-size）**：`.fs_12 .fs_13 .fs_14 .fs_15 .fs_16 .fs_18 .fs_20 .fs_22 .fs_24 .fs_28 .fs_30 .fs_32 .fs_34 .fs_36 .fs_40 .fs_44 .fs_46 .fs_48`。约定：正文 `.fs_14`，区块标题 `.fs_18`~`.fs_24`（`main h1,h2` 在 ≥992px 时为 24px）。
- **间距**：Bootstrap 4 工具类（`.mb-3 .py-2 .px-3 .mx-lg-4` 等）+ UnoCSS 任意值（`uno-px-[12px]` `uno-mr-[20px]`）。
- **响应式断点**：`lg=992px`。移动端 `<992` 用 `d-none d-lg-block` / `d-block d-lg-flex` 切换；UnoCSS 用 `md:uno-*`（注意 UnoCSS 这里 `md` 指 ≥768，与 BS 的 `lg` 不同，混用时留意）。
- **按钮**：`.bg-primary.text-white.rounded.py-2.px-3.font-weight-bold`（主操作）、`.btn-border`（teal 描边按钮）。
- **图片**：
  - 懒加载固定写法（生产/真实数据）：`<img class="lazy_load img-fluid" src="__OSS__/images/loading.png" data-src="__OSS__/images/xxx.webp" alt="...">`
  - 普通：`.img-fluid`（响应式）。
  - **占位图（无真实图时，前端独立模式）**：直接 `https://picsum.photos/seed/<seed>/<w>/<h>`（见第 0 节范围约定），不用 `lazy_load`。
- **卡片/列表项**：`.pro_item`（hover 边框变 `#2ebac0`）、`.fea-list`、`.card`。
- **产品卡加购**：元素加 `class="addToCart"` 且 `data-image-src="..."`，`products/base` 已委托绑定弹窗，勿重复写逻辑。

## 6. 资源 / CDN 约定

- `__OSS__` = `//oss.pri-cella.com`（阿里云 OSS CDN）。**所有图片、vendor 脚本、bootstrap CSS、font-awesome、swiper、viewerjs、layui、unocss 运行时、animate.css 均走 `__OSS__`**。
- 本地资源：`/assets/css/base.min.css?version=YYYYMMDD`、`/assets/js/base.min.js?...`、`/assets/iconfont/iconfont.css`、`/assets/favicon.ico`。
- UnoCSS 运行时在 `public/header.html` 已加载，**新页面直接用 `uno-*` 属性即可**（如 `!hover:uno-bg-[#1f7e82]`、`md:uno-text-size-[24px]`、`uno-flex uno-items-center`），无需构建；但需在浏览器验证 preset-wind3 支持该值。
- ⚠️ 子页面**不要**再引入 jQuery/Vue/bootstrap 等全局库（已统一在 footer）。

## 7. 数据流转 / 控制器约定

- 控制器：`app/controller/<Module>Controller.php`，命名空间 `app\controller`，页面控制器 `extends Baseview`。
- 渲染：`return view('module/page', ['var' => $data]);` → 解析到 `app/view/module/page.html`。
- 路由：`config/route.php`（`Route::get('/path', [Ctrl::class,'method'])->name('x')`；支持 `{param}` 与正则）。
- 模型：`app/model`（Eloquent / `illuminate/database`）。产品相关：`ProductProduct`、`ProductSkus`、`Banner`、`Blog`、`Websitemenu`、`GoodstypeWeb` 等。
- 列表/搜索视图接收的产品数据结构（**前端独立模式**下直接用下列静态示例数组占位，写死在模板或构造一个本地 array）：
  - `name`；`images`（数组 `{image_link, image_alt}`，取 `{$product['images'][0]['image_link']??'__OSS__/images/nopic.jpg'}`）
  - `skus`（数组 `{cat, size, price, promotion}`；价格 `{$product['skus'][0]['price']}`；促销价判断 `empty(floatval($sku['promotion']))`）
  - `sort_i`（1/6 = 血清类特殊处理 → 显示 Inquire 而非加购）
  - `compositions_with` / `compositions_without`（数组 `{concentration, composition_title}`）
  - `manual`（手册 PDF 链接，可空）
- **前端独立模式（无后端）数据写法示例**：
  ```html
  {php}$demo = [['name'=>'Human MSC','images'=>[['image_link'=>'__OSS__/images/nopic.jpg','image_alt'=>'']],'skus'=>[['cat'=>'T25','size'=>'','price'=>'120.00','promotion'=>'']]]];{/php}
  {foreach $demo as $product}
    … <!-- 复用第 5 节的产品卡写法 -->
  {/foreach}
  ```
  （`{php}` 块在 ThinkPHP 模板里可用，仅占位演示；接真实后端后删掉即可。）

## 4b. 前端独立模式的共享变量防御（重要）

前端独立模式下**没有控制器注入** `$menus`/`$login`/`$category`/`$canonical`/`$menu`/`$CLIENT_COUNTRY` 等。为避免页面 fatal：
- 在页面 / 基布局引用处一律用默认值：`{$menus ?? []}`、`{$login ?? null}`、`{$category ?? []}`、`{$canonical ?? ''}`、`{$menu ?? null}`、`{$CLIENT_COUNTRY ?? ''}`。
- `__OSS__` 常量由 webman 在渲染时替换；纯静态预览若无法跑后端，可临时把 `__OSS__` 当作字面量（图片走占位）。
- 加购弹窗/表单在无后端时不会真提交，仅保证 DOM 与交互结构完整、视觉可预览即可。

## 8. 按设计稿/数据落地新页面的标准流程

1. 选对模块基布局 `extend`（商品/列表→`products/base`；关于/资讯→`about/base`；资源→`support/base`）。
2. 把 PSD 区块映射到 Bootstrap 栅格（`container`/`row`/`col-*-*`）+ UnoCSS 任意值补一次性间距/定位。
3. 用站点令牌：`.bg-primary` `.text-primary` `.fs_*` `.btn-border` `.lazy_load`+`data-src`（图片）。
4. 写控制器（`extends Baseview`，`beforeAction` 调 parent，准备数据）+ 若新 URL 则在 `config/route.php` 加路由。
5. 页面级样式放 `{block name="css"}`，脚本放 `{block name="js"}`（位于 footer 之后）。
6. 浏览器自测：导航/页脚是否正常（共享变量在）、`<992px` 响应式、图片懒加载、加购弹窗。
7. 提交：用户要求**每次改动都要 commit 并 push**（见用户偏好）；大任务按小节增量提交。

## 9. 常见坑

- 普通页必须 `extend` 基布局，否则导航/页脚/共享变量缺失。
- DB 来的 HTML（SEO、描述、富文本）输出要 `|raw`，否则被转义。
- UnoCSS 是运行时，没有构建产物，最终要在浏览器确认生效。
- 图片一律走 `__OSS__` 或 `/assets`，勿写 localhost 路径。
- 顶栏 `.head_con` 是 `position-fixed`，内容已在 `base` 的 `container` 内，正常无需额外补 padding。
- 移动端有 `.mobile-bottom-nav`（`pc-hide`）固定底栏；桌面 `.d-none.d-lg-*` 切换。
- 加购/表单 AJAX 用 `.ajax-submit` + `/api/...`，结果用 `toast()` / `#myModal_ajaxform` 处理，勿自造。

