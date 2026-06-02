const { patternCategories, patterns } = require('../../utils/mock.js')

Page({
  data: {
    categories: patternCategories,
    patterns,
    activeCat: 'all',
    filteredPatterns: patterns,
    catEmoji: {
      butterfly: '🦋',
      dragon: '🐉',
      flower: '❀',
      geometric: '◈',
      totem: '☀'
    }
  },

  onCatTap(e) {
    const id = e.currentTarget.dataset.id
    const filtered = id === 'all' ? patterns : patterns.filter(p => p.category === id)
    this.setData({ activeCat: id, filteredPatterns: filtered })
  },

  onScan() {
    wx.navigateTo({ url: '/pages/scan/scan' })
  },

  onPatternTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/pattern-detail/pattern-detail?id=${id}` })
  },

  onShareAppMessage() {
    return {
      title: '苗绣纹样数据库 — 江流丝语',
      path: '/pages/pattern/pattern'
    }
  }
})
