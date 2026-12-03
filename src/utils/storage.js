// 本地存储工具：收藏、历史、偏好（刷新后数据仍然存在）
const KEYS = {
  favorites: 'ng_favorites',
  history: 'ng_history',
  prefs: 'ng_prefs'
}

function read(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export const storage = {
  // ---------- 收藏 ----------
  getFavorites() {
    return read(KEYS.favorites)
  },
  isFavorite(id) {
    return read(KEYS.favorites).some((item) => item.id === id)
  },
  addFavorite(item) {
    const list = read(KEYS.favorites)
    if (list.some((f) => f.id === item.id)) return false // 去重：不允许重复收藏
    list.unshift({ ...item, savedAt: Date.now() })
    return write(KEYS.favorites, list)
  },
  removeFavorite(id) {
    return write(KEYS.favorites, read(KEYS.favorites).filter((f) => f.id !== id))
  },
  clearFavorites() {
    return write(KEYS.favorites, [])
  },
  exportFavorites() {
    const list = read(KEYS.favorites)
    const header = '名字,拼音,类型,风格,寓意,收藏时间'
    const rows = list.map((f) =>
      [
        f.name,
        f.pinyin || '',
        f.typeLabel || '',
        f.style || '',
        (f.meaning || '').replace(/,/g, '，'),
        new Date(f.savedAt).toLocaleString('zh-CN')
      ].join(',')
    )
    return [header, ...rows].join('\n')
  },

  // ---------- 历史 ----------
  getHistory() {
    return read(KEYS.history)
  },
  addHistory(record) {
    const list = read(KEYS.history)
    list.unshift({
      ...record,
      id: `h_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      createdAt: Date.now()
    })
    return write(KEYS.history, list.slice(0, 50)) // 最多保留 50 条
  },
  removeHistory(id) {
    return write(KEYS.history, read(KEYS.history).filter((h) => h.id !== id))
  },
  clearHistory() {
    return write(KEYS.history, [])
  },

  // ---------- 偏好 ----------
  getPrefs() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.prefs) || '{}')
    } catch {
      return {}
    }
  },
  setPrefs(prefs) {
    localStorage.setItem(KEYS.prefs, JSON.stringify({ ...this.getPrefs(), ...prefs }))
  }
}
