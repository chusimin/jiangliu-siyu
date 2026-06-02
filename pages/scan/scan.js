// 扫一扫 · AR 苗绣识别（暖棕国风）
const { patterns } = require('../../utils/mock.js')

Page({
  data: {
    navTop: 44,       // 顶部安全占位（状态栏 + 胶囊），onLoad 精确计算
    scanning: false,  // 扫描线动画开关
    recognized: false,// 是否已识别到结果
    story: '',        // 江江讲解文案
    resultId: 'p001' // 识别结果 pattern id（演示固定）
  },

  onLoad() {
    // 精确计算导航头高度
    try {
      const rect = wx.getMenuButtonBoundingClientRect()
      if (rect && rect.bottom) {
        this.setData({ navTop: rect.bottom + 6 })
      } else {
        const info = (wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync())
        this.setData({ navTop: (info.statusBarHeight || 44) + 12 })
      }
    } catch (e) { /* 保底用默认 navTop */ }

    // 页面加载后自动开始扫描演示
    this._startScanDemo()
  },

  // 开始扫描动画，1.8s 后展示结果卡
  _startScanDemo() {
    const pattern = patterns.find(p => p.id === this.data.resultId) || patterns[0]
    // 取 pattern.story 作为江江讲解文案
    const story = pattern ? pattern.story : '苗绣承载着苗族千年文化，每一针每一线都是祖先留给后人的史诗。'

    this.setData({ scanning: true, recognized: false, story })

    setTimeout(() => {
      this.setData({ scanning: false, recognized: true })
      wx.vibrateShort({ type: 'light' })
    }, 1800)
  },

  // 底部"重新扫描"按钮 / 中间圆形扫描按钮
  onStartScan() {
    if (this.data.scanning) return
    this.setData({ recognized: false, scanning: false })
    // 短暂延迟后重新触发动画
    setTimeout(() => { this._startScanDemo() }, 120)
  },

  // 重新扫描（重置）
  onRescan() {
    if (this.data.scanning) return
    this.setData({ recognized: false, scanning: false })
    setTimeout(() => { this._startScanDemo() }, 120)
  },

  // 相册（演示态提示）
  onAlbum() {
    wx.showToast({ title: '演示版暂不支持相册导入', icon: 'none', duration: 1800 })
  },

  // 标签点击（中国非物质文化遗产苗绣 ›）
  onLabelTap() {
    wx.navigateTo({ url: '/pages/pattern/pattern' })
  },

  // 查看完整纹样详情
  onGoDetail() {
    const id = this.data.resultId
    wx.navigateTo({ url: `/pages/pattern-detail/pattern-detail?id=${id}` })
  },

  // 返回
  onBack() {
    wx.navigateBack()
  }
})
