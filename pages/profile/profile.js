const { profileMenu } = require('../../utils/mock.js')
const { showDemoTip } = require('../../utils/demo-tip.js')

Page({
  data: {
    user: {
      nickname: '苗绣访客',
      id: '2026042101'
    },
    stats: {
      cards: 3,
      favs: 7,
      orders: 2,
      points: 120
    },
    menu: profileMenu
  },

  onEdit() {
    showDemoTip('编辑个人资料', '正式版将支持修改昵称、头像、苗绣 ID 等信息。演示版暂未开放。')
  },

  onMenuTap(e) {
    const id = e.currentTarget.dataset.id
    const map = {
      order: '订单列表',
      fav: '我的收藏',
      card: '我的明信片',
      address: '收货地址',
      coupon: '优惠券',
      about: '关于江流丝语',
      service: '联系客服',
      setting: '设置'
    }
    const title = map[id] || '该功能'
    showDemoTip(title, `正式版将提供完整的${title}管理功能。演示版暂未开放。`)
  },

  onAskMom() {
    wx.navigateTo({ url: '/pages/ai-chat/ai-chat' })
  },

  onShareAppMessage() {
    return {
      title: '江流丝语 — 苗绣数字人文交互平台',
      path: '/pages/home/home'
    }
  }
})
