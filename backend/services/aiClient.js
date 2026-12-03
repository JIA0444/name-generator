// AI 接口客户端（OpenAI 兼容协议）
// 安全约定：API 密钥只从服务端环境变量 AI_API_KEY 读取，
//           前端代码、日志、响应体中均不出现密钥内容。

const AI_BASE_URL = process.env.AI_BASE_URL || 'https://api.openai.com/v1'
const AI_MODEL = process.env.AI_MODEL || 'gpt-4o-mini'

// 调用大语言模型，返回解析后的 items 数组；失败抛出异常由上层回退
export async function callAI(prompt) {
  const apiKey = process.env.AI_API_KEY
  if (!apiKey) {
    const err = new Error('AI_API_KEY 未配置')
    err.code = 'NO_KEY'
    throw err
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20000) // 20s 超时保护

  try {
    const res = await fetch(`${AI_BASE_URL}/chat/completions`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: AI_MODEL,
        temperature: 0.8,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: '你是中文起名专家，只输出符合约定结构的 JSON。' },
          { role: 'user', content: prompt }
        ]
      })
    })

    if (!res.ok) throw new Error(`AI 接口返回 ${res.status}`)
    const data = await res.json()
    const text = data?.choices?.[0]?.message?.content || ''
    return parseItems(text)
  } finally {
    clearTimeout(timer)
  }
}

// 结果解析 + 格式校验 + 去重（防止 AI 返回脏数据污染页面）
export function parseItems(text) {
  let obj
  try {
    obj = JSON.parse(text)
  } catch {
    // 容错：截取首尾大括号之间的内容再解析
    const start = text.indexOf('{')
    const end = text.lastIndexOf('}')
    if (start < 0 || end <= start) throw new Error('AI 返回内容不是合法 JSON')
    obj = JSON.parse(text.slice(start, end + 1))
  }

  const raw = Array.isArray(obj?.items) ? obj.items : []
  const seen = new Set()
  const items = []
  for (const it of raw) {
    if (!it || typeof it.name !== 'string' || !it.name.trim()) continue // 格式校验
    if (typeof it.meaning !== 'string' || !it.meaning.trim()) continue
    const name = it.name.trim()
    if (seen.has(name)) continue // 重复内容检测
    seen.add(name)
    items.push({
      name,
      pinyin: typeof it.pinyin === 'string' ? it.pinyin.trim() : '',
      meaning: it.meaning.trim().slice(0, 120),
      style: typeof it.style === 'string' ? it.style.trim() : '',
      score: Math.min(99, Math.max(0, Math.round(Number(it.score) || 85)))
    })
  }
  if (!items.length) throw new Error('AI 返回有效条目为空')
  return items
}
