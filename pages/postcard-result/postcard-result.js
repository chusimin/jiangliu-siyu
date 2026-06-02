const { postcardBases, patterns } = require('../../utils/mock.js')
const { showDemoTip } = require('../../utils/demo-tip.js')

Page({
  data: {
    base: null,
    pattern: null,
    message: '',
    today: '',
    catEmoji: {
      butterfly: '🦋',
      dragon: '🐉',
      flower: '❀',
      geometric: '◈',
      totem: '☀'
    }
  },

  onLoad(options) {
    const baseId = options.base || 'b1'
    const patternId = options.pattern || 'p001'
    const message = options.msg ? decodeURIComponent(options.msg) : ''

    const base = postcardBases.find(b => b.id === baseId) || postcardBases[0]
    const pattern = patterns.find(p => p.id === patternId) || patterns[0]

    const d = new Date()
    const today = `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`

    this.setData({ base, pattern, message, today })
  },

  onShare() {
    showDemoTip('分享给好友', '正式版将支持生成苗绣纹样长图卡片，可保存到相册、分享到微信朋友圈或对话。演示版暂未开放。')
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
