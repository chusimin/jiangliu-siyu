const { showDemoTip } = require('../../utils/demo-tip.js')

Page({
  data: {
    navTop: 60  // 顶部安全占位（状态栏 + 胶囊），onLoad 精确计算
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
      this.getTabBar().setData({ selected: 3 })
    }
  },

  // —— 查看信息 ——
  onViewInfo() {
    showDemoTip('查看我的信息', '正式版上线后开放，可查看和编辑个人资料 ❖')
  },

  // —— 菜单点击 ——
  onMenuTap(e) {
    const id = e.currentTarget.dataset.id
    const title = e.currentTarget.dataset.title || id
    const map = {
      wallet:   '正式版上线后开放，可查看和使用优惠券包 ❖',
      booking:  '正式版上线后开放，可管理苗绣体验预约记录 ❖',
      medal:    '正式版上线后开放，积累苗绣学习勋章成就 ❖',
      about:    '正式版上线后开放，了解江流丝语品牌故事 ❖',
      feedback: '正式版上线后开放，欢迎提交您的宝贵意见 ❖',
      service:  '正式版上线后开放，将为您提供专业客服支持 ❖',
      setting:  '正式版上线后开放，可配置通知、隐私等偏好 ❖',
      star:     '正式版上线后开放，可查看收藏的纹样与内容 ❖'
    }
    showDemoTip(title, map[id] || '正式版上线后开放，敬请期待 ❖')
  },

  // —— promo 卡 → 文创商店 ——
  onPromo() {
    wx.switchTab({ url: '/pages/shop/shop' })
  },

  onShareAppMessage() {
    return {
      title: '江流丝语 — 一针一纹 · 苗韵千年',
      path: '/pages/home/home'
    }
  }
})
