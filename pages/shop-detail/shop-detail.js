const { products } = require('../../utils/mock.js')
const { showDemoTip } = require('../../utils/demo-tip.js')

Page({
  data: {
    product: null,
    isFav: false,
    coverIdx: 0,
    coverEmoji: '❖'
  },

  onLoad(options) {
    const id = options.id || 's001'
    const idx = products.findIndex(p => p.id === id)
    const product = products[idx] || products[0]
    const emojis = ['▣', '🦋', '❖', '✉']
    this.setData({
      product,
      coverIdx: (idx >= 0 ? idx : 0) % 4,
      coverEmoji: emojis[(idx >= 0 ? idx : 0) % 4]
    })
    wx.setNavigationBarTitle({ title: product.name })
  },

  onFav() {
    const isFav = !this.data.isFav
    this.setData({ isFav })
    wx.showToast({ title: isFav ? '已收藏' : '已取消收藏', icon: 'none' })
  },

  onService() {
    showDemoTip('联系客服', '正式版将开通在线客服（工作日 9:00-21:00），提供选品咨询、定制建议、售后服务。演示版暂未开放。')
  },

  onAddCart() {
    wx.showToast({ title: '已加入购物车', icon: 'success' })
  },

  onBuy() {
    showDemoTip(
      '确认购买',
      `${this.data.product.name}\n¥${this.data.product.price}\n\n正式版将对接微信/支付宝支付，3-5 个工作日内由黔东南苗寨发货。`
    )
  },

  onShareAppMessage() {
    const p = this.data.product
    return {
      title: `${p.name} ¥${p.price} — 江流丝语文创`,
      path: `/pages/shop-detail/shop-detail?id=${p.id}`
    }
  }
})
