const { matchAnswer } = require('../../utils/ai.js')
const { aiSuggestions } = require('../../utils/mock.js')

let msgId = 0
const newMsg = (role, text) => ({ id: ++msgId, role, text })

Page({
  data: {
    messages: [],
    suggestions: [
      '"蝴蝶妈妈"对于苗绣的意义？',
      '长江流域苗绣的种类和经典具体纹样',
      '苗龙和汉龙有什么不同？',
      '怎么定制明信片？'
    ],
    inputVal: '',
    typing: false,
    showSuggest: true,
    showWelcome: true,
    scrollTo: ''
  },

  onBack() {
    wx.navigateBack({ delta: 1 })
  },

  onInput(e) {
    this.setData({ inputVal: e.detail.value })
  },

  onSend() {
    const text = this.data.inputVal.trim()
    if (!text) return
    this.sendMessage(text)
  },

  onSuggestTap(e) {
    const text = e.currentTarget.dataset.text
    this.sendMessage(text)
  },

  sendMessage(text) {
    const userMsg = newMsg('user', text)
    const nextMessages = [...this.data.messages, userMsg]
    this.setData({
      messages: nextMessages,
      inputVal: '',
      typing: true,
      showSuggest: false,
      showWelcome: false,
      scrollTo: 'msg-' + userMsg.id
    })

    setTimeout(() => this.scrollToBottom(), 80)

    const delay = 800 + Math.random() * 600
    setTimeout(() => {
      const answer = matchAnswer(text)
      const aiMsg = newMsg('ai', answer)
      this.setData({
        messages: [...this.data.messages, aiMsg],
        typing: false,
        scrollTo: 'msg-' + aiMsg.id,
        showSuggest: true
      })
      setTimeout(() => this.scrollToBottom(), 80)
    }, delay)
  },

  scrollToBottom() {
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
