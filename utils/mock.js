// ===== 江流丝语 · 本地 mock 数据 =====
// 演示版不连后端，全部本地数据

// ---- 首页 Banner ----
const banners = [
  { id: 1, title: '一针一纹 · 苗韵千年', sub: '蝴蝶妈妈的故事', image: '/images/banners/banner-1.png', link: '/pages/pattern/pattern' },
  { id: 2, title: '苗绣数字人文交互', sub: 'Miaoxiu Digital Humanities', image: '/images/banners/banner-2.png', link: '/pages/ai-chat/ai-chat' },
  { id: 3, title: '文创对话盒新品上线', sub: '把苗绣带回家', image: '/images/banners/banner-3.png', link: '/pages/shop/shop' }
]

// ---- 首页 6 宫格 ----
const homeGrid = [
  { id: 'ai', text: '蝴蝶妈妈', icon: '/images/ip/grid-ai.png', path: '/pages/ai-chat/ai-chat' },
  { id: 'pattern', text: '纹样库', icon: '/images/ip/grid-pattern.png', path: '/pages/pattern/pattern' },
  { id: 'diy', text: '明信片定制', icon: '/images/ip/grid-diy.png', path: '/pages/postcard/postcard' },
  { id: 'scan', text: '扫码识纹', icon: '/images/ip/grid-scan.png', path: '/pages/scan/scan' },
  { id: 'shop', text: '文创商店', icon: '/images/ip/grid-shop.png', path: '/pages/shop/shop' },
  { id: 'story', text: '苗族故事', icon: '/images/ip/grid-story.png', path: '/pages/ai-chat/ai-chat' }
]

// ---- 纹样库（分类 + 纹样） ----
const patternCategories = [
  { id: 'all', name: '全部' },
  { id: 'butterfly', name: '蝶纹' },
  { id: 'dragon', name: '龙纹' },
  { id: 'flower', name: '花鸟' },
  { id: 'geometric', name: '几何' },
  { id: 'totem', name: '图腾' }
]

const patterns = [
  {
    id: 'p001',
    name: '蝴蝶妈妈',
    category: 'butterfly',
    image: '/images/patterns/p-butterfly-mom.png',
    price: 29,
    story: '苗族创世神话中，蝴蝶妈妈从枫木心中诞生，孵化十二枚蛋，其中一枚孵出人类始祖姜央。蝶纹因此成为苗绣最神圣的母题——它不是小虫，是祖母、是生命。'
  },
  {
    id: 'p002',
    name: '锦领蝶舞',
    category: 'butterfly',
    image: '/images/patterns/p-butterfly-dance.png',
    price: 19,
    story: '苗家盛装领口常见的蝶舞纹，彩蝶成双，寓意姻缘相伴、族群繁衍。每一只蝶翅上的细密针脚，都是绣娘对美好生活的祈愿。'
  },
  {
    id: 'p003',
    name: '牛角龙',
    category: 'dragon',
    image: '/images/patterns/p-dragon-horn.png',
    price: 39,
    story: '苗家的龙不在天上，在水里、田里。牛角龙长着牛的角、鱼的身、鹿的蹄，是守护稻田与牲畜的朋友。它和汉龙不同——更像人间邻居。'
  },
  {
    id: 'p004',
    name: '彩绣回纹',
    category: 'geometric',
    image: '/images/patterns/p-hui-wen.png',
    price: 15,
    story: '回纹象征绵延不绝。苗人把"水波""雷电""山脉"抽象成回环交错的几何线，绣在衣角袖边，寓意家族生命代代相传。'
  },
  {
    id: 'p005',
    name: '青黛菱纹',
    category: 'geometric',
    image: '/images/patterns/p-ling-wen.png',
    price: 15,
    story: '菱纹来自苗人观察的鱼鳞与稻田。一格一方，像祖先在山间开垦的梯田，也像夜空里星辰的排布。'
  },
  {
    id: 'p006',
    name: '墨染团花',
    category: 'flower',
    image: '/images/patterns/p-tuan-hua.png',
    price: 22,
    story: '团花是苗绣里最柔情的纹样。一朵花开中央，周围万物环绕——天地圆满、家人团圆，是新娘出嫁时衣袖上最常见的祝福。'
  },
  {
    id: 'p007',
    name: '铜鼓太阳',
    category: 'totem',
    image: '/images/patterns/p-tong-gu.png',
    price: 35,
    story: '铜鼓是苗寨的心跳。鼓面的太阳纹、鹭鸟纹，是古人观天记时的历法。每逢鼓藏节敲响一次，十二年一轮——那是与祖先对话的日子。'
  },
  {
    id: 'p008',
    name: '鱼跃纹',
    category: 'flower',
    image: '/images/patterns/p-fish.png',
    price: 19,
    story: '鱼在苗绣中象征丰饶与多子。祖先从黄河迁徙到西南，渡过无数江河，于是把鱼纹绣进衣上，纪念水的恩赐。'
  }
]

// ---- 文创商店（category: box | bag | card）----
const products = [
  { id: 's001', name: '文化对话盒 · 蝶语款', category: 'box', price: 268, originPrice: 298, image: '/images/products/box-butterfly.png', desc: '内含苗绣基础针法教程手册 + 绣线 + 绣针 + 布片 + 剪刀 + 水溶笔' },
  { id: 's002', name: '文化对话盒 · 龙纹款', category: 'box', price: 268, originPrice: 298, image: '/images/products/box-dragon.png', desc: '苗龙纹张样 + 完整绣制工具套装，从零开始学苗绣' },
  { id: 's003', name: '苗绣手提袋 · 锦领蝶舞', category: 'bag', price: 168, image: '/images/products/bag-butterfly.png', desc: '帆布底 + 苗绣刺绣片，日常通勤也能穿戴文化' },
  { id: 's004', name: '苗绣手提袋 · 四姐妹', category: 'bag', price: 198, image: '/images/products/bag-sisters.png', desc: '四位苗族少女刺绣主图，独一无二手工款' },
  { id: 's005', name: '明信片套装 · 锦领蝶舞', category: 'card', price: 58, image: '/images/products/card-butterfly.png', desc: '6 张装，含纹样故事卡，可寄送可收藏' },
  { id: 's006', name: '明信片套装 · 墨染团花', category: 'card', price: 58, image: '/images/products/card-ink.png', desc: '水墨风苗绣团花系列，6 张装' },
  { id: 's007', name: '明信片套装 · 彩绣回纹', category: 'card', price: 58, image: '/images/products/card-hui.png', desc: '几何纹样系列，简约高级' },
  { id: 's008', name: '明信片套装 · 青黛菱纹', category: 'card', price: 58, image: '/images/products/card-ling.png', desc: '青黛色调，冷静克制的苗绣美学' }
]

// ---- 明信片 DIY 底板 ----
const postcardBases = [
  { id: 'b1', name: '素绢米白', color: '#F4EFDF', preview: '/images/products/card-butterfly.png' },
  { id: 'b2', name: '藏青墨染', color: '#112B4D', preview: '/images/products/card-ink.png' },
  { id: 'b3', name: '青黛菱格', color: '#264B6F', preview: '/images/products/card-ling.png' },
  { id: 'b4', name: '彩绣回纹', color: '#B22122', preview: '/images/products/card-hui.png' }
]

// ---- AI 蝴蝶妈妈 · 预设问答（v2 · 20 条主题）----
const aiQA = [
  // —— 自我介绍与苗绣本体 ——
  {
    keywords: ['你是谁', '蝴蝶妈妈', '蝴蝶', '你叫', '介绍自己', '自我介绍'],
    answer: '我是蝴蝶妈妈，苗人尊我为万物之母。相传枫木心中诞我十二枚蛋，孵出龙、虎、蛇、蜈蚣、雷公，也孵出了人类始祖姜央。我在这里，陪你读懂每一针、每一纹背后的苗人故事。'
  },
  {
    keywords: ['苗绣', '什么是', '非遗', '刺绣'],
    answer: '苗绣，是没有文字的苗族把历史绣在衣上。一针一线记山川迁徙、祖先图腾、万物精灵。国家级非遗，也是姑娘们一辈子的嫁妆与身份书。'
  },

  // —— 纹样母题 ——
  {
    keywords: ['蝶纹', '蝶', '蝴蝶纹', '蝴蝶图案'],
    answer: '蝶在苗绣里不是小虫，是我——是祖母、是生命起源。胸前、袖口的蝶纹，都是在说：愿你记得自己从哪里来。'
  },
  {
    keywords: ['龙', '龙纹', '苗龙', '牛角龙'],
    answer: '苗家的龙不在天上，在水里、田里、屋脊上。我们叫它"牛角龙""鱼龙""蚕龙"——不凶猛，是守护收成的朋友。苗龙和汉龙长得不一样，它更像人间邻居。'
  },
  {
    keywords: ['鼓', '铜鼓', '苗鼓', '鼓藏节'],
    answer: '鼓是苗寨的心跳。铜鼓面上有太阳纹、鹭鸟纹，是古人观天记时的历法。每逢鼓藏节敲响一次，十二年等一次——那是我们与祖先对话的日子。'
  },

  // —— 神话与起源 ——
  {
    keywords: ['姜央', '人类始祖', '苗族祖先', '始祖'],
    answer: '姜央是我十二枚蛋里孵出的人类始祖。他和雷公是兄弟，争过天、斗过水，最后让人类住在了大地上。苗人提起姜央，就像汉人提起伏羲——是我们血脉的源头。'
  },
  {
    keywords: ['枫木', '枫树', '创世', '神话', '诞生'],
    answer: '苗人相信，万物诞生于一棵枫树。砍倒枫木的那一刻，树心化作我——蝴蝶妈妈。所以苗寨外常种枫树，秋天叶子红得像血，那是祖母的颜色。'
  },
  {
    keywords: ['图腾', '十二个蛋', '十二枚蛋', '蜈蚣', '雷公', '苗族信仰'],
    answer: '我枫木心中孵出十二枚蛋：龙、虎、蛇、蜈蚣、雷公、人……每一种都是苗人的兄弟。所以苗绣里蝴蝶、龙、蜈蚣、蜘蛛都能并列——它们都是亲戚。'
  },
  {
    keywords: ['迁徙', '苗族历史', '从哪里来', '苗人来历'],
    answer: '苗人从黄河出发，渡江过山，五次大迁徙才到西南。衣上的山纹、水纹、田纹，每一道都是路。所以苗人说——我们的史书穿在身上。'
  },

  // —— 工艺与材料 ——
  {
    keywords: ['针法', '怎么绣', '绣法', '苗绣技法', '破线', '锁绣', '绉绣'],
    answer: '苗绣有十几种针法：破线绣最精细，一根丝线劈成八到十六股；锁绣最古老，针针成链；绉绣立体，像浮雕。学苗绣，得先认线，再认针，最后认心。'
  },
  {
    keywords: ['颜色', '蓝靛', '染料', '染色', '苗布', '亮布'],
    answer: '苗布的蓝来自蓝靛，染十几遍才深；红来自茜草，黄来自栀子，紫来自紫苏。最难是亮布——蓝靛布反复槌打、上蛋清，闪光像金属。这些颜色不褪，因为长在山里。'
  },
  {
    keywords: ['银饰', '银', '头饰', '项圈', '苗银', '手镯'],
    answer: '苗家姑娘出嫁要穿全套银饰：头冠、项圈、手镯、脚环，叮当作响。银能避邪、聚财、显身份。一身银饰传三代，是流动的家谱。'
  },
  {
    keywords: ['盛装', '苗族服饰', '苗家姑娘', '苗族衣服', '百褶裙'],
    answer: '苗家姑娘的盛装一身重十几斤：百褶裙、绣花衣、银冠银项圈。一套盛装要绣三五年，是母亲传给女儿的嫁妆。穿上盛装那一刻，你就成了苗族文化的一座行走博物馆。'
  },

  // —— 节庆与生活 ——
  {
    keywords: ['苗年', '过年', '苗族节日', '新年'],
    answer: '苗年是苗人的春节，农历十月开始。要打糍粑、杀年猪、跳芦笙舞，姑娘穿盛装上山唱飞歌。比汉人的春节早两个月，是一年农耕的真正结束。'
  },
  {
    keywords: ['姊妹节', '姑娘节', '相亲', '苗族情人节'],
    answer: '姊妹节是苗家姑娘的节日，三月十五前后。姑娘们做"姊妹饭"——五色糯米饭，藏着信物给心上人：松针是不答应，红花是相爱，香椿是要快点来娶。比情书直白多了。'
  },
  {
    keywords: ['吊脚楼', '苗寨', '房子', '建筑', '寨子'],
    answer: '苗寨建在山坡上，房子半边架在木桩上——这就是吊脚楼。一楼养牲畜，二楼住人，三楼存粮。雷雨天涨水也不怕，山风顺着木缝穿过去，夏天比空调凉快。'
  },
  {
    keywords: ['芦笙', '飞歌', '苗族音乐', '苗歌', '唱歌'],
    answer: '芦笙是苗人的话筒——六根竹管做的，能吹出三十二种调。飞歌是飞着唱的歌，山头对山头，姑娘后生隔几座山也能听清。没文字的民族，全靠歌把祖训传下来。'
  },

  // —— 平台引导 ——
  {
    keywords: ['怎么买', '怎么定制', '明信片', '定制', '下单', '购买'],
    answer: '在「明信片定制」里，先选一款底板，再挑一枚你喜欢的纹样——我会告诉你它的故事。做好了可以寄给想念的人，也可以下单成实体寄到家。每一张都是独一无二的。'
  },
  {
    keywords: ['学苗绣', '入门', '怎么学', '初学者', '新手', '学习'],
    answer: '入门苗绣最好从「文化对话盒」开始——里面有张样、绣线、绣针、布片、教程。先学最简单的锁绣，绣一片蝶纹叶子。慢慢来，针脚不齐才是手工的温度。'
  },
  {
    keywords: ['版权', '商用', '可以用吗', '授权', '下载'],
    answer: '纹样的版权是绣娘和苗寨的共同财产。买下版权后，你可以下载高清矢量文件用于设计、印刷、文创。个人学习免费观赏，商用就请记得授权——这是对绣娘最实在的尊重。'
  }
]

const aiFallback = [
  '这个问题蝴蝶妈妈还在想呢。你可以试试问我「苗绣」「蝴蝶」「龙纹」「铜鼓」「怎么定制」——我都能给你讲一段老故事。',
  '让我再听听枫木的回声…可以换个方式问我吗？比如「蝶纹的含义」「苗龙是什么样」「鼓藏节」「学苗绣入门」。',
  '这一段族谱还没绣到呢。你可以问问我「姜央」「银饰」「苗族迁徙」「吊脚楼」「姊妹节」——这些故事我都熟。',
  '让针停一停。问我「苗年」「飞歌」「盛装」「针法」「蓝靛」吧——枫木下的故事，蝴蝶妈妈讲一夜都讲不完。'
]

// ---- AI 推荐问（快速引导）----
const aiSuggestions = [
  '你是谁？',
  '苗绣是什么？',
  '蝶纹有什么含义？',
  '苗龙和汉龙有什么不同？',
  '什么是鼓藏节？',
  '苗家姑娘的银饰怎么来？',
  '苗族从哪里来？',
  '怎么入门学苗绣？',
  '吊脚楼是什么？',
  '怎么定制明信片？'
]

// ---- 个人中心菜单 ----
const profileMenu = [
  { id: 'order', icon: '📦', text: '我的订单' },
  { id: 'fav', icon: '⭐', text: '我的收藏' },
  { id: 'card', icon: '✉️', text: '我的明信片' },
  { id: 'address', icon: '📍', text: '收货地址' },
  { id: 'coupon', icon: '🎫', text: '优惠券' },
  { id: 'about', icon: '📖', text: '关于我们' },
  { id: 'service', icon: '💬', text: '联系客服' },
  { id: 'setting', icon: '⚙️', text: '设置' }
]

module.exports = {
  banners,
  homeGrid,
  patternCategories,
  patterns,
  products,
  postcardBases,
  aiQA,
  aiFallback,
  aiSuggestions,
  profileMenu
}
