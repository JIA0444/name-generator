// 全局状态管理：生成结果、收藏、历史、对比
import { defineStore } from 'pinia'
import { nameApi } from '@/api/name'
import { storage } from '@/utils/storage'
import { useUserStore } from '@/stores/user'

export const useNameStore = defineStore('name', {
  state: () => ({
    results: [], // 当前结果列表
    currentType: 'baby',
    currentOptions: {},
    loading: false,
    errorMsg: '',
    favorites: storage.getFavorites(),
    history: storage.getHistory(),
    compareList: [], // 参与对比的名字（2-4 个）
    lastDetail: null // 详情页临时数据
  }),
  getters: {
    isFavorite: (state) => (id) => state.favorites.some((f) => f.id === id),
    inCompare: (state) => (id) => state.compareList.some((c) => c.id === id)
  },
  actions: {
    async generate(type, options, { recordHistory = true } = {}) {
      this.loading = true
      this.errorMsg = ''
      try {
        const items = await nameApi.generate(type, options)
        this.results = items
        this.currentType = type
        this.currentOptions = options
        // 起名数据统计埋点（尽力而为，不阻塞主流程）
        useUserStore().trackGenerate(type)
        if (recordHistory && items.length) {
          this.addHistory({ type, options, count: items.length, names: items.slice(0, 5).map((i) => i.name) })
        }
        return items
      } catch (e) {
        this.errorMsg = '生成失败，请稍后重试'
        this.results = []
        return []
      } finally {
        this.loading = false
      }
    },
    setResults(items) {
      this.results = items
    },
    setDetail(item) {
      this.lastDetail = item
    },
    toggleFavorite(item) {
      if (storage.isFavorite(item.id)) {
        storage.removeFavorite(item.id)
      } else {
        storage.addFavorite(item)
      }
      this.favorites = storage.getFavorites()
    },
    removeFavorite(id) {
      storage.removeFavorite(id)
      this.favorites = storage.getFavorites()
    },
    clearFavorites() {
      storage.clearFavorites()
      this.favorites = []
    },
    exportFavorites() {
      return storage.exportFavorites()
    },
    addHistory(record) {
      storage.addHistory(record)
      this.history = storage.getHistory()
    },
    removeHistory(id) {
      storage.removeHistory(id)
      this.history = storage.getHistory()
    },
    clearHistory() {
      storage.clearHistory()
      this.history = []
    },
    toggleCompare(item) {
      const idx = this.compareList.findIndex((c) => c.id === item.id)
      if (idx >= 0) {
        this.compareList.splice(idx, 1)
      } else {
        if (this.compareList.length >= 4) {
          this.compareList.shift() // 最多对比 4 个
        }
        this.compareList.push(item)
      }
    },
    clearCompare() {
      this.compareList = []
    }
  }
})
