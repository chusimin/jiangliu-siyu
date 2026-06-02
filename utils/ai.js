// ===== 蝴蝶妈妈 AI 问答匹配引擎 =====
// 关键词命中即返回预设答案，否则随机选一条 fallback

const { aiQA, aiFallback } = require('./mock.js')

function pickFallback() {
  if (Array.isArray(aiFallback) && aiFallback.length) {
    return aiFallback[Math.floor(Math.random() * aiFallback.length)]
  }
  return aiFallback
}

function matchAnswer(userInput) {
  if (!userInput || !userInput.trim()) return pickFallback()
  const input = userInput.toLowerCase().trim()
  for (const qa of aiQA) {
    for (const kw of qa.keywords) {
      if (input.includes(kw.toLowerCase())) {
        return qa.answer
      }
    }
  }
  return pickFallback()
}

module.exports = { matchAnswer }
