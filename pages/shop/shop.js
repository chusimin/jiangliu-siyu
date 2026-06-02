// 文创商店 · 暖棕国风
const { products } = require('../../utils/mock.js')
const { showDemoTip } = require('../../utils/demo-tip.js')

const categories = [
  { id: 'all',  name: '推荐' },
  { id: 'box',  name: '特色' },
  { id: 'bag',  name: '文创' },
  { id: 'card', name: '工艺品' },
  { id: 'gift', name: '礼包' }
]

// 每个商品art配置：渐变色索引(0-3) + 水印母题 + 中心图标
const artConfig = {
  box: { artIdx: 0, motifSvg: '/images/svg/tuan.svg',   artIcon: '/images/svg/box.svg' },
  bag: { artIdx: 1, motifSvg: '/images/svg/fly.svg',    artIcon: '/images/svg/bag.svg' },
  card:{ artIdx: 2, motifSvg: '/images/svg/hui.svg',    artIcon: '/images/svg/heart.svg' }
}

// 组装带 art 信息的商品列表
function buildProducts(list) {
  return list.map((p, i) => {
    const cfg = artConfig[p.category] || { artIdx: i % 4, motifSvg: '/images/svg/sun.svg', artIcon: '/images/svg/tuan.svg' }
    return Object.assign({}, p, cfg)
  })
}

const allProducts = buildProducts(products)

function filterByCat(catId) {
  if (catId === 'all') return allProducts
  // 'box' → box, 'bag' → bag, 'card' → card（原mock category字段一致）
  // 特色/文创/工艺品分别映射
  const map = { box: 'box', bag: 'bag', card: 'card', gift: null }
  const target = map[catId]
  if (target === null) return []   // 礼包演示版空
  return allProducts.filter(p => p.category === target)
}

Page({
  data: {
    navTop: 60,
    categories,
    activeCat: 'all',
    deliveryMode: 'store',   // 'store' | 'mail'
    filteredProducts: allProducts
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
    } catch (e) { /* 保底 */ }
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 })
    }
  },

  onSegStore() { this.setData({ deliveryMode: 'store' }) },
  onSegMail()  { this.setData({ deliveryMode: 'mail' }) },

  onSearch() {
    showDemoTip('搜索', '正式版将支持按商品名称、苗绣母题、礼品套装关键词搜索，敬请期待 ❖')
  },

  onPromoBand() {
    wx.navigateTo({ url: '/pages/shop-detail/shop-detail?id=s001' })
  },

  onCatTap(e) {
    const id = e.currentTarget.dataset.id
    if (id === 'gift') {
      showDemoTip('礼包', '苗绣文化礼包套装正式版上线后开放，敬请期待 ❖')
      return
    }
    const filtered = filterByCat(id)
    this.setData({ activeCat: id, filteredProducts: filtered })
  },

  onProdTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/shop-detail/shop-detail?id=${id}` })
  },

  onShareAppMessage() {
    return { title: '苗绣文创商店 — 江流丝语', path: '/pages/shop/shop' }
  }
})
