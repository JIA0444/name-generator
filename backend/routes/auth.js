// 用户注册 / 登录 / 个人信息
import { Router } from 'express'
import { db } from '../data/store.js'
import { hashPassword, verifyPassword, signToken, authMiddleware } from '../services/auth.js'

const router = Router()
const NAME_RE = /^[\w\u4e00-\u9fa5]{2,20}$/

router.post('/register', (req, res) => {
  const { username, password } = req.body || {}
  if (!NAME_RE.test(String(username || ''))) return res.status(400).json({ error: '用户名需为 2-20 位字母/数字/汉字' })
  if (String(password || '').length < 6) return res.status(400).json({ error: '密码至少 6 位' })

  const created = db.update((data) => {
    if (data.users.some((u) => u.username === username)) return null
    const user = {
      id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      username,
      passwordHash: hashPassword(password),
      isAdmin: data.users.length === 0, // 首位注册用户为管理员
      createdAt: Date.now()
    }
    data.users.push(user)
    return user
  })
  if (!created) return res.status(409).json({ error: '用户名已存在' })
  res.json({ token: signToken(created.id), user: { id: created.id, username: created.username, isAdmin: created.isAdmin } })
})

router.post('/login', (req, res) => {
  const { username, password } = req.body || {}
  const user = db.all().users.find((u) => u.username === String(username || ''))
  if (!user || !verifyPassword(String(password || ''), user.passwordHash)) {
    return res.status(401).json({ error: '用户名或密码错误' })
  }
  res.json({ token: signToken(user.id), user: { id: user.id, username: user.username, isAdmin: user.isAdmin } })
})

router.get('/me', authMiddleware, (req, res) => {
  const user = db.all().users.find((u) => u.id === req.userId)
  if (!user) return res.status(404).json({ error: '用户不存在' })
  res.json({ user: { id: user.id, username: user.username, isAdmin: user.isAdmin } })
})

export default router
