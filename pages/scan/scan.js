Page({
  data: {
    scanning: false,
    recognized: false,
    resultName: '',
    resultId: ''
  },

  onSimulate() {
    this.setData({ scanning: true })
    setTimeout(() => {
      this.setData({
        scanning: false,
        recognized: true,
        resultName: '蝴蝶妈妈（p001）',
        resultId: 'p001'
      })
      wx.vibrateShort({ type: 'light' })
    }, 1800)
  },

  onRescan() {
    this.setData({ recognized: false, scanning: false })
  },

  onGoResult() {
    const id = this.data.resultId
    wx.redirectTo({ url: `/pages/pattern-detail/pattern-detail?id=${id}` })
  },

  onBack() {
    wx.navigateBack()
  }
})
