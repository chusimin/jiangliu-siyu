const { patterns } = require('../../utils/mock.js')
const { showDemoTip } = require('../../utils/demo-tip.js')

Page({
  data: {
    pattern: null,
    isFav: false,
    catEmoji: {
      butterfly: '🦋',
      dragon: '🐉',
      flower: '❀',
      geometric: '◈',
      totem: '☀'
    },
    catName: {
      butterfly: '蝶纹',
      dragon: '龙纹',
      flower: '花鸟',
      geometric: '几何',
      totem: '图腾'
    }
  },

  onLoad(options) {
    const id = options.id || 'p001'
    const pattern = patterns.find(p => p.id === id) || patterns[0]
    this.setData({ pattern })
    wx.setNavigationBarTitle({ title: pattern.name })
  },

  onFav() {
    const isFav = !this.data.isFav
    this.setData({ isFav })
    wx.showToast({ title: isFav ? '已加入收藏' : '已取消收藏', icon: 'none' })
  },

  onMakeCard() {
    wx.navigateTo({
      url: `/pages/postcard/postcard?patternId=${this.data.pattern.id}`
    })
  },

  onBuy() {
    showDemoTip(
      '购买纹样版权',
      `${this.data.pattern.name} · ¥${this.data.pattern.price}\n\n正式版将对接微信/支付宝支付，购买后可下载高清矢量文件（AI/SVG/PNG），支持商用授权。`
    )
  },

  onAskMom() {
    wx.navigateTo({
      url: `/pages/ai-chat/ai-chat?q=${encodeURIComponent(this.data.pattern.name)}`
    })
  },

  onShareAppMessage() {
    const p = this.data.pattern
    return {
      title: `${p.name} — 苗绣纹样 · 江流丝语`,
      path: `/pages/pattern-detail/pattern-detail?id=${p.id}`
    }
  }
})
