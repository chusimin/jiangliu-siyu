const { patternCategories, patterns } = require('../../utils/mock.js')
const { showDemoTip } = require('../../utils/demo-tip.js')

// 每个纹样 id → 对应的母题 SVG 文件名（7 个母题：fly dragon sun tuan hui ling fish）
const MOTIF_MAP = {
  p001: 'fly',    // 蝴蝶妈妈 → 蝴蝶
  p002: 'fly',    // 锦领蝶舞 → 蝴蝶
  p003: 'dragon', // 牛角龙  → 牛角龙
  p004: 'hui',    // 彩绣回纹 → 回纹
  p005: 'ling',   // 青黛菱纹 → 菱纹
  p006: 'tuan',   // 墨染团花 → 团花
  p007: 'sun',    // 铜鼓太阳 → 铜鼓太阳
  p008: 'fish'    // 鱼跃纹  → 鱼跃
}

Page({
  data: {
    navTop: 60,
    categories: patternCategories,
    patterns,
    activeCat: 'all',
    filteredPatterns: patterns,
    motifMap: MOTIF_MAP
  },

  onLoad() {
    try {
      const rect = wx.getMenuButtonBoundingClientRect()
      if (rect && rect.bottom) {
        this.setData({ navTop: rect.bottom + 6 })
      } else {
        const info = (wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync())
        this.setData({ navTop: (info.statusBarHeight || 44) + 12 })
      }
    } catch (e) { /* 保底用默认 navTop */ }
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
    }
  },

  onCatTap(e) {
    const id = e.currentTarget.dataset.id
    const filtered = id === 'all'
      ? patterns
      : patterns.filter(p => p.category === id)
    this.setData({ activeCat: id, filteredPatterns: filtered })
  },

  onSearch() {
    showDemoTip('搜索纹样', '正式版将支持按纹样名、寓意关键词搜索，敬请期待 ❖')
  },

  onPatternTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/pattern-detail/pattern-detail?id=${id}` })
  },

  onShareAppMessage() {
    return {
      title: '苗绣纹样大全 — 江流丝语',
      path: '/pages/pattern/pattern'
    }
  }
})
