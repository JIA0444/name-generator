// 云端收藏同步：登录后可将本地收藏合并到云端，多端共享
import { Router } from 'express'
import { db } from '../data/store.js'
import { authMiddleware } from '../services/auth.js'

const router = Router()
router.use(authMiddleware)

// 拉取云端收藏
router.get('/', (req, res) => {
  const items = db.all().favorites.filter((f) => f.userId === req.userId)
  res.json({ items })
})

// 同步（整体合并写入：按 id 去重，以最新为准）
router.post('/sync', (req, res) => {
  const incoming = Array.isArray(req.body?.items) ? req.body.items : []
  const cleaned = incoming
    .filter((it) => it && typeof it.name === 'string' && it.name.trim())
    .slice(0, 500) // 数量上限保护
    .map((it) => ({
      id: String(it.id || `c_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`),
      userId: req.userId,
      name: it.name.trim().slice(0, 32),
      pinyin: String(it.pinyin || '').slice(0, 64),
      meaning: String(it.meaning || '').slice(0, 200),
      style: String(it.style || '').slice(0, 16),
      type: String(it.type || '').slice(0, 16),
      typeLabel: String(it.typeLabel || '').slice(0, 16),
      score: Math.min(99, Math.max(0, Number(it.score) || 0)),
      savedAt: Number(it.savedAt) || Date.now()
    }))

  const merged = db.update((data) => {
    const others = data.favorites.filter((f) => f.userId !== req.userId)
    const mine = data.favorites.filter((f) => f.userId === req.userId)
    const map = new Map()
    for (const f of [...mine, ...cleaned]) map.set(f.id, f)
    data.favorites = [...others, ...map.values()]
    return data.favorites.filter((f) => f.userId === req.userId)
  })
  res.json({ items: merged })
})

// 删除云端收藏
router.delete('/:id', (req, res) => {
  db.update((data) => {
    data.favorites = data.favorites.filter((f) => !(f.userId === req.userId && f.id === req.params.id))
  })
  res.json({ ok: true })
})

export default router
