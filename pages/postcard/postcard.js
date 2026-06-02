const { postcardBases, patterns } = require('../../utils/mock.js')

// 纹样对应SVG图标映射
const patternSvgMap = {
  butterfly: '/images/svg/fly.svg',
  dragon:    '/images/svg/dragon.svg',
  flower:    '/images/svg/tuan.svg',
  geometric: '/images/svg/hui.svg',
  totem:     '/images/svg/sun.svg'
}

// 纹样对应底色（暖棕系，替代 emoji）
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
    step: 1,
    bases: postcardBases,
    patterns: patterns.slice(0, 6),
    chosenBase: null,
    chosenPattern: null,
    message: '',
    today: '',
    canNext: false,
    patternSvgMap,
    patternBgMap,
    // 实时预览用
    previewVisible: false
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

    const d = new Date()
    const today = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`
    this.setData({ today })

    // 支持从纹样详情页带入 patternId
    if (options && options.patternId) {
      const p = patterns.find(i => i.id === options.patternId)
      if (p) this.setData({ chosenPattern: p, step: 2 })
    }
  },

  onNavBack() {
    wx.navigateBack()
  },

  onPickBase(e) {
    const id = e.currentTarget.dataset.id
    const item = this.data.bases.find(b => b.id === id)
    this.setData({ chosenBase: item, canNext: true })
  },

  onPickPattern(e) {
    const id = e.currentTarget.dataset.id
    const item = this.data.patterns.find(p => p.id === id)
    this.setData({
      chosenPattern: item,
      canNext: true
    })
  },

  onMsgInput(e) {
    this.setData({ message: e.detail.value })
  },

  onNext() {
    const { step, chosenBase, chosenPattern } = this.data
    if (step === 1 && !chosenBase) {
      wx.showToast({ title: '请先选一款底板', icon: 'none' })
      return
    }
    if (step === 2 && !chosenPattern) {
      wx.showToast({ title: '请先选一枚纹样', icon: 'none' })
      return
    }
    const nextStep = step + 1
    // 进入步骤3时，如果已有纹样则可完成
    const canNext = nextStep === 3 ? true : (nextStep === 2 ? !!this.data.chosenPattern : true)
    this.setData({ step: nextStep, canNext })
  },

  onPrev() {
    if (this.data.step > 1) {
      this.setData({ step: this.data.step - 1, canNext: true })
    } else {
      wx.navigateBack()
    }
  },

  onQuickMsg(e) {
    const msg = e.currentTarget.dataset.msg || ''
    this.setData({ message: msg })
  },

  onGenerate() {
    const { chosenBase, chosenPattern, message } = this.data
    if (!chosenBase || !chosenPattern) {
      wx.showToast({ title: '请完成全部步骤', icon: 'none' })
      return
    }
    wx.navigateTo({
      url: `/pages/postcard-result/postcard-result?base=${chosenBase.id}&pattern=${chosenPattern.id}&msg=${encodeURIComponent(message)}`
    })
  },

  onShareAppMessage() {
    return { title: '江流丝语 — 定制一张苗绣明信片', path: '/pages/home/home' }
  }
})
