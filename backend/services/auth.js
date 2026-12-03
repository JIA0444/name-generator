// 认证服务：scrypt 密码散列 + HMAC 令牌（不引入第三方依赖，不落盘明文）
import crypto from 'node:crypto'

const TOKEN_SECRET = process.env.TOKEN_SECRET || 'name-generator-dev-secret'
const TOKEN_TTL = 7 * 24 * 60 * 60 * 1000 // 7 天

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex')
  const hash = crypto.scryptSync(password, salt, 32).toString('hex')
  return `${salt}:${hash}`
}

export function verifyPassword(password, stored) {
  const [salt, hash] = String(stored || '').split(':')
  if (!salt || !hash) return false
  const test = crypto.scryptSync(password, salt, 32).toString('hex')
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(test, 'hex'))
}

export function signToken(userId) {
  const payload = `${userId}.${Date.now() + TOKEN_TTL}`
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('hex')
  return `${payload}.${sig}`
}

export function verifyToken(token) {
  const parts = String(token || '').split('.')
  if (parts.length !== 3) return null
  const [userId, exp, sig] = parts
  const payload = `${userId}.${exp}`
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('hex')
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null
  if (Date.now() > Number(exp)) return null
  return userId
}

// 中间件：解析 Authorization: Bearer <token>
export function authMiddleware(req, res, next) {
  const header = req.headers.authorization || ''
  const userId = verifyToken(header.replace(/^Bearer\s+/i, ''))
  if (!userId) return res.status(401).json({ error: '未登录或登录已过期' })
  req.userId = userId
  next()
}
