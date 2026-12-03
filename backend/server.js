// 名有灵犀 · 后端服务
// 职责：接收前端起名请求 → 调用 AI 接口（密钥仅存服务端环境变量）→ 校验/去重 → 返回；
//       AI 不可用时返回空 items 并标记 fallback，由前端本地引擎兜底，保证页面永不崩溃。
import express from 'express'
import cors from 'cors'
import { buildPrompt, NAME_TYPES } from './services/prompts.js'
import { callAI } from './services/aiClient.js'
import authRoutes from './routes/auth.js'
import favoritesRoutes from './routes/favorites.js'
import adminRoutes from './routes/admin.js'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json({ limit: '256kb' })) // 限制请求体大小，防御异常输入

// 账号体系 / 云端收藏 / 后台统计
app.use('/api/auth', authRoutes)
app.use('/api/favorites', favoritesRoutes)
app.use('/api/admin', adminRoutes)

// 健康检查
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'name-generator-backend', version: '1.0.0', aiConfigured: Boolean(process.env.AI_API_KEY) })
})

// 智能起名
app.post('/api/generate', async (req, res) => {
  const { type = 'nickname', options = {} } = req.body || {}

  if (!NAME_TYPES.includes(type)) {
    return res.status(400).json({ items: [], error: '不支持的起名类型' })
  }
  // 输入清洗：只保留字符串字段并截断，防止异常输入
  const clean = {}
  for (const [k, v] of Object.entries(options || {})) {
    if (typeof v === 'string') clean[k] = v.trim().slice(0, 32)
  }

  try {
    const items = await callAI(buildPrompt(type, clean))
    res.json({ items, source: 'ai' })
  } catch (err) {
    // 异常处理：不向客户端泄露内部错误细节与任何凭据信息
    console.warn('[generate] AI 调用失败，触发前端本地回退：', err.code || err.message)
    res.json({ items: [], source: 'fallback', fallback: true })
  }
})

app.listen(PORT, () => {
  console.log(`名有灵犀后端服务已启动: http://localhost:${PORT}`)
  console.log(`AI 接口状态: ${process.env.AI_API_KEY ? '已配置' : '未配置（将使用前端本地引擎兜底）'}`)
})
