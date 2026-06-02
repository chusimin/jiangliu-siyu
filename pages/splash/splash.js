Page({
  data: {
    ready: false,
    show: false
  },

  onLoad() {
    setTimeout(() => {
      this.setData({ show: true })
    }, 200)

    setTimeout(() => {
      this.setData({ ready: true })
    }, 2000)
  },

  onEnter() {
    wx.switchTab({ url: '/pages/home/home' })
  }
})
