const { postcardBases, patterns } = require('../../utils/mock.js')
const { showDemoTip } = require('../../utils/demo-tip.js')

// 纹样对应SVG图标映射
const patternSvgMap = {
  butterfly: '/images/svg/fly.svg',
  dragon:    '/images/svg/dragon.svg',
  flower:    '/images/svg/tuan.svg',
  geometric: '/images/svg/hui.svg',
  totem:     '/images/svg/sun.svg'
}

const patternBgMap = {
  butterfly: 'linear-gradient(135deg, #7A3A2A, #4E2218)',
  dragon:    'linear-gradient(135deg, #2E5C40, #1A3828)',
  flower:    'linear-gradient(135deg, #A07035, #6B4A2F)',
  geometric: 'linear-gradient(135deg, #4A3A28, #2E2218)',
  totem:     'linear-gradient(135deg, #8A5E28, #5A3C18)'
}

Page({
  data: {
    navTop: 60,
    base: null,
    pattern: null,
    message: '',
    today: '',
    patternSvgMap,
    patternBgMap
  },

  onLoad(options) {
    // 计算导航避让高度
    try {
      const rect = wx.getMenuButtonBoundingClientRect()
      if (rect && rect.bottom) {
        this.setData({ navTop: rect.bottom + 6 })
      } else {
        const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()
        this.setData({ navTop: (info.statusBarHeight || 44) + 12 })
      }
    } catch (e) { /* 保底默认 navTop */ }

    const baseId = options.base || 'b1'
    const patternId = options.pattern || 'p001'
    const message = options.msg ? decodeURIComponent(options.msg) : ''

    const base = postcardBases.find(b => b.id === baseId) || postcardBases[0]
    const pattern = patterns.find(p => p.id === patternId) || patterns[0]

    const d = new Date()
    const today = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`

    this.setData({ base, pattern, message, today })
  },

  onNavBack() {
    wx.navigateBack()
  },

  onShare() {
    showDemoTip(
      '分享给好友',
      '正式版将支持生成苗绣纹样长图卡片，可保存到相册、分享到微信朋友圈或对话。演示版暂未开放。'
    )
  },

  onOrder() {
    showDemoTip(
      '下单实体明信片',
      '正式版将支持微信/支付宝支付，¥58 一套 6 张含快递。明信片为黔东南苗寨手工制作，3-5 个工作日发货。'
    )
  },

  onAgain() {
    wx.navigateBack()
  },

  onShareAppMessage() {
    return {
      title: '我做了一张苗绣明信片 — 江流丝语',
      path: '/pages/home/home'
    }
  }
})
