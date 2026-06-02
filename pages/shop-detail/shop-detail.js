// 商品详情 · 暖棕国风
const { products } = require('../../utils/mock.js')
const { showDemoTip } = require('../../utils/demo-tip.js')

// 每个 category 对应的 art 配置（与商店列表一致）
const artConfig = {
  box:  { artIdx: 0, motifSvg: '/images/svg/tuan.svg',   artIcon: '/images/svg/box.svg' },
  bag:  { artIdx: 1, motifSvg: '/images/svg/fly.svg',    artIcon: '/images/svg/bag.svg' },
  card: { artIdx: 2, motifSvg: '/images/svg/hui.svg',    artIcon: '/images/svg/heart.svg' }
}

Page({
  data: {
    navTop: 60,
    product: null,
    isFav: false,
    artIdx: 0,
    motifSvg: '/images/svg/tuan.svg',
    artIcon: '/images/svg/box.svg'
  },

  onLoad(options) {
    // 计算 navTop
    try {
      const rect = wx.getMenuButtonBoundingClientRect()
      if (rect && rect.bottom) {
        this.setData({ navTop: rect.bottom + 6 })
      } else {
        const info = (wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync())
        this.setData({ navTop: (info.statusBarHeight || 44) + 12 })
      }
    } catch (e) { /* 保底 */ }

    // 读取商品
    const id = options.id || 's001'
    const product = products.find(p => p.id === id) || products[0]
    const cfg = artConfig[product.category] || { artIdx: 0, motifSvg: '/images/svg/sun.svg', artIcon: '/images/svg/tuan.svg' }
    this.setData({
      product,
      artIdx: cfg.artIdx,
      motifSvg: cfg.motifSvg,
      artIcon: cfg.artIcon
    })
    wx.setNavigationBarTitle({ title: product.name })
  },

  onBack() { wx.navigateBack() },

  onFav() {
    const isFav = !this.data.isFav
    this.setData({ isFav })
    wx.showToast({ title: isFav ? '已收藏' : '已取消收藏', icon: 'none', duration: 1200 })
  },

  onService() {
    showDemoTip('联系客服', '正式版将开通在线客服（工作日 9:00-21:00），提供选品咨询、定制建议、售后服务。演示版暂未开放。')
  },

  onAddCart() {
    showDemoTip('加入购物车', `${this.data.product.name} 已加入购物车。\n正式版购物车功能上线后即可结算，敬请期待 ❖`)
  },

  onBuy() {
    showDemoTip(
      '立即购买',
      `${this.data.product.name}\n¥${this.data.product.price}\n\n正式版将对接微信支付，3-5 个工作日内由贵州黔东南苗寨发货。`
    )
  },

  onShareAppMessage() {
    const p = this.data.product || {}
    return {
      title: `${p.name || '苗绣文创'} ¥${p.price || ''} — 江流丝语`,
      path: `/pages/shop-detail/shop-detail?id=${p.id || 's001'}`
    }
  }
})
