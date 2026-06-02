const { patterns } = require('../../utils/mock.js')
const { showDemoTip } = require('../../utils/demo-tip.js')

// 每个纹样 id → 对应母题 SVG（7 个母题）
const MOTIF_MAP = {
  p001: 'fly',
  p002: 'fly',
  p003: 'dragon',
  p004: 'hui',
  p005: 'ling',
  p006: 'tuan',
  p007: 'sun',
  p008: 'fish'
}

// 纹样的"起源探究"扩展文字（比 story 更深入）
const ORIGIN_TEXT = {
  p001: '蝴蝶妈妈信仰来源于苗族最古老的创世神话《蝴蝶妈妈》。相传远古时期，一棵千年枫树被雷击倒，从树心飞出了蝴蝶妈妈。她与水泡恋爱，生下十二枚蛋。正是这十二枚蛋孵化出了世间万物，包括人类始祖姜央。苗人因此把蝶纹视为祖先的象征，每一件绣有蝶纹的衣物都是对生命起源的虔诚记录。',
  p002: '锦领蝶舞纹是苗家姑娘出嫁时，领口最常见的装饰纹样。一双彩蝶相向飞翔，象征着新郎新娘的缘分。苗绣匠人会在蝶翅上以最细密的破线绣技法，将每一根丝线劈成十六股来刺绣，以此寄托对新人婚姻美满的祝福。',
  p003: '苗家牛角龙不同于汉族传统的神龙形象。它长着弯曲的牛角、鱼一样的鳞片和鹿的蹄子，生活在水田和河流之中，是苗人农耕生活的守护神。在苗绣中，龙纹常与水波纹、田螺纹组合出现，表达对稻田丰收的期盼。',
  p004: '回纹是苗绣中历史最为悠久的几何纹样之一，据考证可追溯到新石器时代苗族先民陶器上的装饰纹路。回旋的线条象征着绵延不息的生命力与家族血脉的代代相传。苗人将山脉、水波、雷电等自然景象提炼为这种回环交错的几何语言。',
  p005: '菱纹在苗绣中源于苗人对鱼鳞形态的抽象。迁徙途中渡过无数江河的苗族先民，将鱼视为吉祥与丰饶的象征。菱格的排列方式也与山间梯田的俯视形态惊人相似，由此成为苗绣最常见的底纹之一。',
  p006: '团花纹样起源于苗族传统的圆形宇宙观——天地圆满、万物归一。在苗绣中，一朵盛开的花置于中央，周围以对称的花叶和吉祥纹样环绕，整体形成圆形构图。这种纹样常出现在新娘的袖口和衣领，是最美好的祝福语言。',
  p007: '铜鼓是苗族最重要的礼器和乐器，其鼓面纹样直接影响了苗绣中的太阳纹图案。铜鼓面中央的太阳纹由放射状芒线组成，象征光明与生命力。鼓藏节每十二年举行一次，届时铜鼓齐鸣，苗人认为这是与祖先对话的神圣时刻。',
  p008: '鱼跃纹蕴含了苗族人民在漫长迁徙旅途中对水的深厚感情。苗族历史上曾多次渡越大江大河，鱼成为了水与生命的象征。绣在衣物上的鱼纹不仅寄托着对丰衣足食生活的期盼，也是对祖先翻山越岭、漂泊迁徙岁月的深情纪念。'
}

Page({
  data: {
    navTop: 60,
    pattern: {},
    motif: 'fly',
    relatedPatterns: [],
    relMotifMap: MOTIF_MAP,
    originText: '',
    isFav: false,
    catNameMap: {
      butterfly: '蝶纹',
      dragon: '龙纹',
      flower: '花鸟',
      geometric: '几何',
      totem: '图腾'
    }
  },

  onLoad(options) {
    // 精确计算导航顶部占位
    try {
      const rect = wx.getMenuButtonBoundingClientRect()
      if (rect && rect.bottom) {
        this.setData({ navTop: rect.bottom + 6 })
      } else {
        const info = (wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync())
        this.setData({ navTop: (info.statusBarHeight || 44) + 12 })
      }
    } catch (e) { /* 保底 */ }

    const id = options.id || 'p001'
    const pattern = patterns.find(p => p.id === id) || patterns[0]
    const motif = MOTIF_MAP[pattern.id] || 'fly'

    // 取 2 条相关纹样（同分类优先，排除自身，不足则取其它）
    const sameCategory = patterns.filter(p => p.id !== pattern.id && p.category === pattern.category)
    const others = patterns.filter(p => p.id !== pattern.id && p.category !== pattern.category)
    const relatedPatterns = [...sameCategory, ...others].slice(0, 2)

    const originText = ORIGIN_TEXT[pattern.id] || pattern.story

    this.setData({ pattern, motif, relatedPatterns, originText })
  },

  onBack() {
    wx.navigateBack()
  },

  onSearch() {
    showDemoTip('搜索纹样', '正式版将支持按纹样名、寓意关键词搜索，敬请期待 ❖')
  },

  onFav() {
    const isFav = !this.data.isFav
    this.setData({ isFav })
    wx.showToast({ title: isFav ? '已加入收藏' : '已取消收藏', icon: 'none' })
  },

  onMakeCard() {
    wx.navigateTo({ url: `/pages/postcard/postcard?patternId=${this.data.pattern.id}` })
  },

  onBuy() {
    const p = this.data.pattern
    showDemoTip(
      '购买纹样版权',
      `${p.name} · ¥${p.price}\n\n正式版将对接微信支付，购买后可下载高清矢量文件（AI/SVG/PNG），支持商用授权。`
    )
  },

  onAIChat() {
    wx.navigateTo({ url: `/pages/ai-chat/ai-chat?q=${encodeURIComponent(this.data.pattern.name)}` })
  },

  onVR() {
    showDemoTip('VR陈列馆', '苗绣沉浸式虚拟展馆正在建设中，敬请期待 ❖')
  },

  onRelatedTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/pattern-detail/pattern-detail?id=${id}` })
  },

  onShareAppMessage() {
    const p = this.data.pattern
    return {
      title: `${p.name} — 苗绣纹样 · 江流丝语`,
      path: `/pages/pattern-detail/pattern-detail?id=${p.id}`
    }
  }
})
