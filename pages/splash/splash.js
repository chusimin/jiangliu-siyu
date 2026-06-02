// 开始页 · 江流丝语 · 暖棕国风
Page({
  data: {
    show: false   // 内容淡入标志
  },

  onLoad() {
    // 短暂延迟后触发淡入动画
    setTimeout(() => {
      this.setData({ show: true })
    }, 120)

    // 2.2s 后自动跳转到首页
    this._autoTimer = setTimeout(() => {
      this._goHome()
    }, 2200)
  },

  onUnload() {
    // 清理计时器，防止内存泄漏
    if (this._autoTimer) {
      clearTimeout(this._autoTimer)
      this._autoTimer = null
    }
  },

  // 按钮点击 — 立即跳转
  onEnter() {
    if (this._autoTimer) {
      clearTimeout(this._autoTimer)
      this._autoTimer = null
    }
    this._goHome()
  },

  _goHome() {
    wx.reLaunch({ url: '/pages/home/home' })
  }
})
