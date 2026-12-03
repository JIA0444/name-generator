// 用户状态：登录、云端收藏同步、后台统计
import { defineStore } from 'pinia'
import { userApi } from '@/api/user'
import { storage } from '@/utils/storage'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('ng_token') || '',
    user: JSON.parse(localStorage.getItem('ng_user') || 'null'),
    syncing: false
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.token && state.user),
    isAdmin: (state) => Boolean(state.user?.isAdmin)
  },
  actions: {
    async register(username, password) {
      const data = await userApi.register(username, password)
      this.saveSession(data)
    },
    async login(username, password) {
      const data = await userApi.login(username, password)
      this.saveSession(data)
    },
    saveSession({ token, user }) {
      this.token = token
      this.user = user
      localStorage.setItem('ng_token', token)
      localStorage.setItem('ng_user', JSON.stringify(user))
    },
    logout() {
      this.token = ''
      this.user = null
      localStorage.removeItem('ng_token')
      localStorage.removeItem('ng_user')
    },
    // 云端收藏同步：本地合并云端（按 id 去重），再整体上传
    async syncFavorites() {
      if (!this.isLoggedIn) throw new Error('请先登录')
      this.syncing = true
      try {
        const remote = await userApi.getCloudFavorites(this.token)
        const local = storage.getFavorites()
        const map = new Map()
        for (const f of [...remote, ...local]) map.set(f.id, f)
        const merged = [...map.values()]
        localStorage.setItem('ng_favorites', JSON.stringify(merged))
        const uploaded = await userApi.syncCloudFavorites(this.token, merged)
        return uploaded
      } finally {
        this.syncing = false
      }
    },
    async fetchStats() {
      return userApi.getStats(this.token)
    },
    async trackGenerate(type) {
      try {
        await userApi.track(type)
      } catch {
        /* 埋点失败静默 */
      }
    }
  }
})
