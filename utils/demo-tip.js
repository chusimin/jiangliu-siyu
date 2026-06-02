// ===== 江流丝语 · 演示版限制统一提示 =====
// 所有"演示版未开放"类提示统一走这里，避免 Toast/Modal 文案混乱

function showDemoTip(title, content) {
  wx.showModal({
    title: title || '演示版限制',
    content: content || '该功能正式版上线后开放，敬请期待 ❖',
    showCancel: false,
    confirmText: '我知道了',
    confirmColor: '#6B4A2F'
  })
}

module.exports = { showDemoTip }
