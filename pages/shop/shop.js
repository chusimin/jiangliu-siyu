const { products } = require('../../utils/mock.js')

const categories = [
  { id: 'all', name: '全部', icon: '❖' },
  { id: 'box', name: '对话盒', icon: '▣' },
  { id: 'bag', name: '手提袋', icon: '▤' },
  { id: 'card', name: '明信片', icon: '✉' }
]

// 按 product.category 字段精确匹配（mock.js 中商品已标注）
function matchCategory(prod, catId) {
  if (catId === 'all') return true
  return prod.category === catId
}

Page({
  data: {
    categories,
    products,
    activeCat: 'all',
    filteredProducts: products,
    prodEmoji: ['▣', '🦋', '❖', '✉']
  },

  onCatTap(e) {
    const id = e.currentTarget.dataset.id
    const filtered = products.filter(p => matchCategory(p, id))
    this.setData({ activeCat: id, filteredProducts: filtered })
  },

  onProdTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/shop-detail/shop-detail?id=${id}` })
  },

  onShareAppMessage() {
    return {
      title: '苗绣文创商店 — 江流丝语',
      path: '/pages/shop/shop'
    }
  }
})
