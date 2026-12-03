// 后台管理：起名数据统计（仅管理员可见）
import { Router } from 'express'
import { db } from '../data/store.js'
import { authMiddleware } from '../services/auth.js'

const router = Router()

// 起名生成埋点（登录/游客均可用，只做计数，不存内容）
router.post('/track', (req, res) => {
  const type = String(req.body?.type || 'unknown').slice(0, 16)
  const day = new Date().toISOString().slice(0, 10)
  db.update((data) => {
    data.stats.total += 1
    data.stats.byType[type] = (data.stats.byType[type] || 0) + 1
    data.stats.byDay[day] = (data.stats.byDay[day] || 0) + 1
  })
  res.json({ ok: true })
})

// 统计面板（管理员）
router.get('/stats', authMiddleware, (req, res) => {
  const data = db.all()
  const user = data.users.find((u) => u.id === req.userId)
  if (!user?.isAdmin) return res.status(403).json({ error: '无管理员权限' })
  res.json({
    stats: data.stats,
    userCount: data.users.length,
    favoriteCount: data.favorites.length,
    users: data.users.map((u) => ({ username: u.username, isAdmin: u.isAdmin, createdAt: u.createdAt }))
  })
})

export default router
