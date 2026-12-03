// 用户 / 云端 / 统计 API（经由后端，前端不接触任何密钥）
import axios from 'axios'

const client = axios.create({ baseURL: '/api', timeout: 15000 })

function authHeader(token) {
  return { Authorization: `Bearer ${token}` }
}

export const userApi = {
  async register(username, password) {
    const { data } = await client.post('/auth/register', { username, password })
    return data
  },
  async login(username, password) {
    const { data } = await client.post('/auth/login', { username, password })
    return data
  },
  async me(token) {
    const { data } = await client.get('/auth/me', { headers: authHeader(token) })
    return data.user
  },
  async getCloudFavorites(token) {
    const { data } = await client.get('/favorites', { headers: authHeader(token) })
    return data.items || []
  },
  async syncCloudFavorites(token, items) {
    const { data } = await client.post('/favorites/sync', { items }, { headers: authHeader(token) })
    return data.items || []
  },
  async removeCloudFavorite(token, id) {
    await client.delete(`/favorites/${id}`, { headers: authHeader(token) })
  },
  async track(type) {
    await client.post('/admin/track', { type })
  },
  async getStats(token) {
    const { data } = await client.get('/admin/stats', { headers: authHeader(token) })
    return data
  }
}
