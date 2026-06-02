# 图片替换清单 · 江流丝语

> 用途：后期手动替换占位图时的指南。
> 当前所有占位图都是 1-2 KB 的色块或纯 SVG 导出的极简形状，**不是真实苗绣素材**。

---

## ⚠️ 必须先看的核心说明

**当前项目里没有任何 `<image>` 标签**——所有"图片"都是用 emoji 字符 + CSS 背景色块占位渲染的。

所以替换图片是**两步操作**：

| 模块 | 操作 |
|---|---|
| ✅ **tabbar/**（底部导航 8 张） | 替换 PNG **即立即生效**（`app.json` 直接读 PNG 文件） |
| ⚠️ **banners / ip / patterns / products** | 替换 PNG 后**还需要改对应 wxml**，把 `<text>{{emoji}}</text>` 改成 `<image src="{{item.image}}" mode="aspectFill" />`，否则视觉不变 |

**推荐做法**：先把 tabbar 8 张换掉（最直观）→ 跑一遍看效果 → 再按下面 4 个模块依次「换图 + 改 wxml」。

---

## 1. tabbar/ 底部导航图标 ✅ 替换即生效

**目录**：`images/tabbar/`
**引用位置**：`app.json` 的 `tabBar.list` 字段
**推荐尺寸**：81 × 81 px（微信小程序官方标准，60-81 之间均可），PNG 透明背景

| 文件 | 状态 | 用途 | 推荐风格 |
|---|---|---|---|
| `home.png` | 未激活 | 首页 | 灰色线性图标，比如苗绣门符号 ❖ |
| `home-active.png` | 激活态 | 首页（选中） | 同上但用品牌色 `#112B4D` 藏青 |
| `pattern.png` | 未激活 | 纹样库 | 灰色，比如纹样网格 |
| `pattern-active.png` | 激活态 | 纹样库（选中） | 藏青 |
| `shop.png` | 未激活 | 文创商店 | 灰色，比如对话盒 / 礼盒 |
| `shop-active.png` | 激活态 | 文创（选中） | 藏青 |
| `profile.png` | 未激活 | 个人中心 | 灰色，比如蝴蝶 / 人物剪影 |
| `profile-active.png` | 激活态 | 个人中心（选中） | 藏青 |

---

## 2. banners/ 首页顶部轮播大图

**目录**：`images/banners/`
**当前引用**：`utils/mock.js` 的 `banners` 数组（`image` 字段）
**实际渲染**：未生效（home.wxml 没用 `<image>` 标签）
**推荐尺寸**：750 × 320 rpx（小程序顶部 banner 黄金比例），PNG 或 JPG

| 文件 | 主题（mock.js 已写好文案） |
|---|---|
| `banner-1.png` | 主题"一针一纹 · 苗韵千年" / 副标"蝴蝶妈妈的故事" → 推荐蝶纹大图 + 深色调 |
| `banner-2.png` | 主题"苗绣数字人文交互" / 副标 Miaoxiu Digital Humanities → 推荐 AI 元素 + 苗绣抽象图 |
| `banner-3.png` | 主题"文创对话盒新品上线" / 副标"把苗绣带回家" → 推荐对话盒实物图 |

### ⚠️ wxml 改造（必做）

在 `pages/home/home.wxml` 找到 `.banner-card` 容器（约第 28-37 行），把里面的 emoji 装饰改成：

```xml
<swiper-item wx:for="{{banners}}" wx:key="id" bindtap="onBannerTap" data-link="{{item.link}}">
  <view class="banner-card">
    <image class="banner-img" src="{{item.image}}" mode="aspectFill" />
    <view class="banner-mask"></view>
    <view class="banner-title">{{item.title}}</view>
    <view class="banner-sub">{{item.sub}}</view>
    <view class="banner-badge">点击进入 ›</view>
  </view>
</swiper-item>
```

并在 `home.wxss` 加 `.banner-img { width: 100%; height: 100%; position: absolute; inset: 0; }` 和 `.banner-mask { position: absolute; inset: 0; background: linear-gradient(180deg, transparent, rgba(0,0,0,0.5)); }`。

---

## 3. ip/ IP 形象与 6 宫格图标

**目录**：`images/ip/`
**当前引用**：`utils/mock.js` 的 `homeGrid`（`icon` 字段） + `app.js` 默认头像
**实际渲染**：未生效

| 文件 | 用途 | 推荐尺寸 |
|---|---|---|
| `ip-girl.png` | 苗族姑娘 IP 默认头像（`app.js` `globalData.userInfo.avatar`） | 200 × 200 rpx 圆形 |
| `grid-ai.png` | 6 宫格"蝴蝶妈妈" | 80 × 80 rpx 方形 |
| `grid-pattern.png` | 6 宫格"纹样库" | 同上 |
| `grid-diy.png` | 6 宫格"明信片定制" | 同上 |
| `grid-scan.png` | 6 宫格"扫码识纹" | 同上 |
| `grid-shop.png` | 6 宫格"文创商店" | 同上 |
| `grid-story.png` | 6 宫格"苗族故事" | 同上 |

### ⚠️ wxml 改造（必做）

在 `pages/home/home.wxml` 找到 `.grid-item` 循环（约第 46-52 行），把 `<text class="grid-emoji">{{iconEmoji[item.id]}}</text>` 改成：

```xml
<image class="grid-icon-img" src="{{item.icon}}" mode="aspectFit" />
```

并在 `home.wxss` 加 `.grid-icon-img { width: 80rpx; height: 80rpx; }`。

头像处（多处用 🦋）：在 `pages/profile/profile.wxml`、`pages/ai-chat/ai-chat.wxml` 的 `.pf-avatar-emoji`、`.hero-avatar-emoji`、`.msg-avatar-emoji` 等位置，把 `<text>🦋</text>` 改成 `<image src="/images/ip/ip-girl.png" />`。

---

## 4. patterns/ 纹样图（8 张苗绣纹样）

**目录**：`images/patterns/`
**当前引用**：`utils/mock.js` 的 `patterns` 数组（`image` 字段）
**实际渲染**：未生效
**推荐尺寸**：方形 400 × 400 rpx，PNG 透明背景或浅色背景

| 文件 | 纹样名 | 分类 |
|---|---|---|
| `p-butterfly-mom.png` | 蝴蝶妈妈 | butterfly（蝶纹）|
| `p-butterfly-dance.png` | 锦领蝶舞 | butterfly |
| `p-dragon-horn.png` | 牛角龙 | dragon（龙纹）|
| `p-hui-wen.png` | 彩绣回纹 | geometric（几何）|
| `p-ling-wen.png` | 青黛菱纹 | geometric |
| `p-tuan-hua.png` | 墨染团花 | flower（花鸟）|
| `p-tong-gu.png` | 铜鼓太阳 | totem（图腾）|
| `p-fish.png` | 鱼跃纹 | flower |

### ⚠️ wxml 改造（必做，5 处）

把 `<text class="*-emoji">{{catEmoji[item.category]}}</text>` 全部改成 `<image src="{{item.image}}" mode="aspectFit" />`，涉及：

| 文件 | 位置 |
|---|---|
| `pages/home/home.wxml` | `.pat-cover` 区域（featuredPatterns 循环内） |
| `pages/pattern/pattern.wxml` | `.pat-cover` 区域（pat-grid 循环内） |
| `pages/pattern-detail/pattern-detail.wxml` | `.pd-hero` 顶部大图 |
| `pages/postcard/postcard.wxml` | `.pat-preview`（步骤 2 选纹样） |
| `pages/postcard-result/postcard-result.wxml` | `.rc-pattern`（成品卡纹样位） |

---

## 5. products/ 文创商品图（8 张）

**目录**：`images/products/`
**当前引用**：`utils/mock.js` 的 `products` 数组（`image` 字段）+ `postcardBases`（`preview` 字段）
**实际渲染**：未生效
**推荐尺寸**：方形 400 × 400 rpx，浅色背景实物图

| 文件 | 商品名 | 分类 |
|---|---|---|
| `box-butterfly.png` | 文化对话盒 · 蝶语款 | box |
| `box-dragon.png` | 文化对话盒 · 龙纹款 | box |
| `bag-butterfly.png` | 苗绣手提袋 · 锦领蝶舞 | bag |
| `bag-sisters.png` | 苗绣手提袋 · 四姐妹 | bag |
| `card-butterfly.png` | 明信片套装 · 锦领蝶舞 | card |
| `card-ink.png` | 明信片套装 · 墨染团花 | card |
| `card-hui.png` | 明信片套装 · 彩绣回纹 | card |
| `card-ling.png` | 明信片套装 · 青黛菱纹 | card |

### ⚠️ wxml 改造（必做，3 处）

把 `<text class="prod-emoji">` 类的占位改成 `<image src="{{item.image}}" mode="aspectFit" />`，涉及：

| 文件 | 位置 |
|---|---|
| `pages/home/home.wxml` | `.prod-cover` 区域（featuredProducts 循环内） |
| `pages/shop/shop.wxml` | `.prod-cover` 区域（prod-grid 循环内） |
| `pages/shop-detail/shop-detail.wxml` | `.sd-hero` 顶部大图 |

---

## 6. 父目录现有真实素材（建议优先利用）

项目根目录（`<本地项目根目录>`）已经有这些**真实苗绣高清素材**：

| 文件 | 大小 | 建议用途 |
|---|---|---|
| `大排版1.jpg` | 23 MB | 切图源：可裁切出 banner / 商品图 |
| `大排版2.jpg` | 22 MB | 同上 |
| `大排版3.jpg` | 28 MB | 同上 |
| `最后出图.zip` | 70 MB | 解压看里面是否有现成各页面的设计稿 |
| `f918617cc3d5d5e1116abc183cba08e.jpg` | 1.4 MB | 单图，看内容决定用途 |
| `247088febaa7ec1ca471d664cadeea1.jpg` | 296 KB | 单图 |
| `3265a4bbcca713fb2e29e1c4c732222.jpg` | 260 KB | 单图 |
| 飞书 wiki 设计稿链接 | - | 含 logo、IP 形象、各页面图标、文创产品图——首选 |

**建议工作流**：
1. 解压 `最后出图.zip`，看里面是否包含项目结构对应的设计稿
2. 飞书 wiki 取 logo 和 IP 形象（替换 `ip/ip-girl.png`）
3. 大排版图裁切：每个纹样切出 400×400 方图（对应 patterns/ 8 张）
4. tabbar/ 8 张图可以自己用 Figma 或在线 SVG 编辑器画（最简单，最直观）

---

## 7. 替换后的快速校验

每替换一组图，可以这样验证：

1. **tabbar**：直接在微信开发者工具刷新，底部 4 个 tab 图标立即变化
2. **banner / 纹样 / 商品 / IP**：替换 PNG 后必须改对应 wxml（按本文件每节末尾「⚠️ wxml 改造」操作），否则**看不到任何变化**
3. **整体演示前**：建议用真机预览（开发者工具 → 预览 → 用手机扫码），iOS 和安卓的 emoji 渲染差异在替换图后就消失了

---

> **本清单生成时间**：2026-05-21
> **当前完成度**：UI 骨架 85% / 真实素材接入 0%（占位符全在）
> **预计替换全部图片工作量**：3-5 小时（含 wxml 改造）
