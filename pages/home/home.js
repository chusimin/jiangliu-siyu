const { showDemoTip } = require('../../utils/demo-tip.js')

Page({
  data: {
    navTop: 60,   // 顶部安全占位（状态栏 + 胶囊），onLoad 精确计算
    homeGrid: [
      { id: 'lib',   text: '纹藏库', icon: '/images/svg/lib.svg',   path: '/pages/pattern/pattern', tab: true },
      { id: 'heart', text: '绣寄情', icon: '/images/svg/heart.svg', path: '/pages/postcard/postcard' },
      { id: 'ar',    text: 'AR寻秘', icon: '/images/svg/ar.svg',    path: '/pages/scan/scan', style: 'hot' },
      { id: 'box',   text: '对话盒', icon: '/images/svg/box.svg',   path: '/pages/shop/shop', tab: true, style: 'soft' },
      { id: 'comm',  text: '社区',   icon: '/images/svg/comm.svg',  demo: '社区功能' },
      { id: 'eye',   text: '发现',   icon: '/images/svg/eye.svg',   demo: '发现频道' }
    ]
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
      this.getTabBar().setData({ selected: 0 })
    }
  },

  // —— 顶部 ——
  onScan() { wx.navigateTo({ url: '/pages/scan/scan' }) },
  onSearch() { showDemoTip('搜索', '正式版将支持按纹样名、文创品类、故事关键词搜索，敬请期待 ❖') },

  // —— Banner / 每日精选 ——
  onBanner() { wx.navigateTo({ url: '/pages/pattern-detail/pattern-detail?id=p001' }) },
  onFeatured() { wx.navigateTo({ url: '/pages/pattern-detail/pattern-detail?id=p001' }) },
  onFeaturedMore() { wx.switchTab({ url: '/pages/pattern/pattern' }) },

  // —— 6 宫格 ——
  onGrid(e) {
    const it = e.currentTarget.dataset.item
    if (it.demo) return showDemoTip(it.text, it.demo + '正式版上线后开放，敬请期待 ❖')
    if (it.tab) return wx.switchTab({ url: it.path })
    wx.navigateTo({ url: it.path })
  },

  // —— AI / 创作 ——
  onAI() { wx.navigateTo({ url: '/pages/ai-chat/ai-chat' }) },
  onCreate() { wx.navigateTo({ url: '/pages/postcard/postcard' }) },

  onShareAppMessage() {
    return { title: '江流丝语 — 一针一纹 · 苗韵千年', path: '/pages/home/home' }
  }
})
