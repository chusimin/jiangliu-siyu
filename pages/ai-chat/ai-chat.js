// ===== 智能助手 · 丝丝 · 暖棕国风 VI =====
// 问答逻辑：matchAnswer (utils/ai.js) 关键词匹配 → aiQA 命中 → 否则 aiFallback 随机

const { matchAnswer } = require('../../utils/ai.js')
const { aiSuggestions } = require('../../utils/mock.js')

let msgId = 0
const newMsg = (role, text) => ({ id: ++msgId, role, text })

Page({
  data: {
    // 导航安全区
    navTop: 44,

    // 消息流
    messages: [],

    // 推荐问：取 aiSuggestions 前两条作为常驻 chips（欢迎态横排 / 对话中浮动）
    chips: [],

    // 输入
    inputVal: '',

    // 状态
    typing: false,
    showSuggest: true,
    showWelcome: true,

    // scroll 锚点
    scrollTo: ''
  },

  onLoad() {
    // 计算自定义导航高度（状态栏 + 胶囊底部留白）
    try {
      const rect = wx.getMenuButtonBoundingClientRect()
      if (rect && rect.bottom) {
        this.setData({ navTop: rect.bottom + 6 })
      } else {
        const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()
        this.setData({ navTop: (info.statusBarHeight || 44) + 12 })
      }
    } catch (e) { /* 保底默认 navTop */ }

    // 初始化推荐问 chips：取 aiSuggestions 前两条
    const chips = Array.isArray(aiSuggestions) ? aiSuggestions.slice(0, 2) : []
    this.setData({ chips })
  },

  onShow() {
    // 不设置 TabBar selected，因为 ai-chat 是 navigateTo 进入的非 tab 页
  },

  // —— 返回 ——
  onBack() {
    wx.navigateBack({ delta: 1 })
  },

  // —— 输入 ——
  onInput(e) {
    this.setData({ inputVal: e.detail.value })
  },

  // —— 发送（输入栏按钮 / 键盘确认）——
  onSend() {
    const text = this.data.inputVal.trim()
    if (!text) return
    this.sendMessage(text)
  },

  // —— Hero badge 点击发预置问题 ——
  onBadgeTap() {
    this.sendMessage('苗绣的有趣历史？')
  },

  // —— Info 卡点击 ——
  onInfoCardTap() {
    this.sendMessage('起源介绍：蝴蝶妈妈的故事')
  },

  // —— chip 点击 ——
  onChipTap(e) {
    const text = e.currentTarget.dataset.text
    if (text) this.sendMessage(text)
  },

  // —— plus 图标（预留扩展）——
  onPlusTab() {
    // 此版本无附件上传，轻触提示
    wx.showToast({ title: '更多功能即将上线', icon: 'none', duration: 1500 })
  },

  // —— 核心：发送消息 + 匹配回答 ——
  sendMessage(text) {
    const userMsg = newMsg('user', text)
    const msgs = [...this.data.messages, userMsg]
    this.setData({
      messages: msgs,
      inputVal: '',
      typing: true,
      showSuggest: false,
      showWelcome: false,
      scrollTo: 'msg-' + userMsg.id
    })
    // 80ms 后再次强制滚到底
    setTimeout(() => this._scrollBottom(), 80)

    // 模拟 AI 思考延迟 800~1400ms
    const delay = 800 + Math.floor(Math.random() * 600)
    setTimeout(() => {
      const answer = matchAnswer(text)   // utils/ai.js 关键词引擎
      const aiMsg = newMsg('ai', answer)
      const newMsgs = [...this.data.messages, aiMsg]
      this.setData({
        messages: newMsgs,
        typing: false,
        showSuggest: true,
        scrollTo: 'msg-' + aiMsg.id
      })
      setTimeout(() => this._scrollBottom(), 80)
    }, delay)
  },

  // 滚到最新消息
  _scrollBottom() {
    const msgs = this.data.messages
    if (msgs.length) {
      this.setData({ scrollTo: 'msg-' + msgs[msgs.length - 1].id })
    }
  },

  onShareAppMessage() {
    return {
      title: '和丝丝聊聊苗绣吧 — 江流丝语',
      path: '/pages/ai-chat/ai-chat'
    }
  }
})
