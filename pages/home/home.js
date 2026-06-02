const { banners, homeGrid, patterns } = require('../../utils/mock.js')
const { showDemoTip } = require('../../utils/demo-tip.js')

Page({
  data: {
    banners,
    homeGrid: [
      { id: 'pattern', text: '纹藏库', icon: '/images/ip/grid-pattern.png', path: '/pages/pattern/pattern' },
      { id: 'diy', text: '绣寄情', icon: '/images/ip/grid-diy.png', path: '/pages/postcard/postcard' },
      { id: 'scan', text: 'AR寻秘', icon: '/images/ip/grid-scan.png', path: '/pages/scan/scan' },
      { id: 'ai', text: '对话盒', icon: '/images/ip/grid-ai.png', path: '/pages/ai-chat/ai-chat' },
      { id: 'story', text: '社区', icon: '/images/ip/grid-story.png', path: '/pages/ai-chat/ai-chat' },
      { id: 'shop', text: '发现', icon: '/images/ip/grid-shop.png', path: '/pages/shop/shop' }
    ],
    featuredCards: [
      { title: '苗族文化相关知识', sub: '起源介绍：蝴蝶妈妈的故事', image: '/images/banners/banner-2.png' },
      { title: '苗绣纹样图鉴', sub: '探索千年纹样的奥秘', image: '/images/banners/banner-1.png' },
      { title: '非遗传承之路', sub: '苗绣工艺的前世今生', image: '/images/banners/banner-3.png' }
    ]
  },

  onSearch() {
    showDemoTip('搜索功能', '正式版将支持按纹样名、文创品类、故事关键词搜索。演示版暂未开放。')
  },

  onBannerTap(e) {
    wx.switchTab({ url: '/pages/pattern/pattern' })
  },

  onGridTap(e) {
    const path = e.currentTarget.dataset.path
    if (path.includes('pattern') || path.includes('shop')) {
      wx.switchTab({ url: path })
    } else {
      wx.navigateTo({ url: path })
    }
  },

  onAITap() {
    wx.navigateTo({ url: '/pages/ai-chat/ai-chat' })
  },

  onFeaturedTap(e) {
    wx.switchTab({ url: '/pages/pattern/pattern' })
  },

  onCreateTap() {
    wx.navigateTo({ url: '/pages/postcard/postcard' })
  },

  onShareAppMessage() {
    return {
      title: '江流丝语 — 一针一纹 · 苗韵千年',
      path: '/pages/home/home'
    }
  }
})
