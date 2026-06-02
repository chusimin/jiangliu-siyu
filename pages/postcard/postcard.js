const { postcardBases, patterns } = require('../../utils/mock.js')

Page({
  data: {
    step: 1,
    bases: postcardBases,
    patterns: patterns.slice(0, 6),
    chosenBase: null,
    chosenPattern: null,
    message: '',
    userName: '苗绣访客',
    today: '',
    canNext: false,
    catEmoji: {
      butterfly: '🦋',
      dragon: '🐉',
      flower: '❀',
      geometric: '◈',
      totem: '☀'
    }
  },

  onLoad(options) {
    const d = new Date()
    const today = `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`
    this.setData({ today })

    if (options && options.patternId) {
      const p = patterns.find(i => i.id === options.patternId)
      if (p) this.setData({ chosenPattern: p })
    }
  },

  onPickBase(e) {
    const id = e.currentTarget.dataset.id
    const item = this.data.bases.find(b => b.id === id)
    this.setData({ chosenBase: item, canNext: true })
  },

  onPickPattern(e) {
    const id = e.currentTarget.dataset.id
    const item = this.data.patterns.find(p => p.id === id)
    this.setData({ chosenPattern: item, canNext: true })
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
    this.setData({ step: step + 1, canNext: step === 1 ? !!this.data.chosenPattern : true })
  },

  onBack() {
    if (this.data.step > 1) {
      this.setData({ step: this.data.step - 1, canNext: true })
    }
  },

  onGenerate() {
    const { chosenBase, chosenPattern, message } = this.data
    wx.navigateTo({
      url: `/pages/postcard-result/postcard-result?base=${chosenBase.id}&pattern=${chosenPattern.id}&msg=${encodeURIComponent(message)}`
    })
  }
})
