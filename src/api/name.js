// 起名 API 层
// 第一阶段：调用本地起名引擎（纯前端，无需密钥）。
// 第二阶段：切换 useAI=true 时请求后端 /api/generate；
//   AI 服务的 API 密钥只保存在服务端环境变量中，前端代码不接触任何密钥。
import axios from 'axios'
import { nameEngine } from '@/utils/nameEngine'
import { validator } from '@/utils/validator'

const USE_AI = false // 第二阶段接入后端后改为 true

const client = axios.create({
  baseURL: '/api',
  timeout: 15000
})

// 调用 AI 起名（经由后端代理，前端不持有密钥）
async function generateByAI(type, options) {
  try {
    const { data } = await client.post('/generate', { type, options })
    // 格式校验：AI 返回的异常条目在此拦截，不进入页面
    const items = validator.sanitizeNameItems(data?.items)
    if (!items.length) throw new Error('empty')
    return items
  } catch (err) {
    // 异常处理：接口失败时回退本地引擎，保证页面不白屏、不崩溃
    console.warn('[name-api] AI 接口不可用，已回退本地引擎：', err?.message)
    return nameEngine.generate(type, options)
  }
}

export const nameApi = {
  async generate(type, options = {}) {
    if (USE_AI) return generateByAI(type, options)
    // 模拟网络延迟，保持加载动画体验一致
    await new Promise((r) => setTimeout(r, 400 + Math.random() * 500))
    return nameEngine.generate(type, options)
  },
  similar(item, all, count) {
    return nameEngine.similar(item, all, count)
  }
}
