// 名字进阶分析工具：笔画参考 / 谐音检测 / 五行参考 / 每日精选 / 个性化推荐
// 说明：笔画与五行均标注为「传统文化参考」，不具有科学预测能力。

// ---------------- 笔画参考表（常用名字用字 + 常见姓氏，以《通用规范汉字表》为准） ----------------
const STROKES = {
  // 姓氏
  李: 7, 张: 7, 王: 4, 刘: 5, 陈: 7, 杨: 7, 赵: 9, 黄: 12, 周: 8, 吴: 7, 徐: 10, 孙: 6,
  胡: 9, 朱: 6, 高: 10, 林: 8, 何: 7, 郭: 10, 马: 3, 罗: 8, 梁: 11, 宋: 7, 郑: 8, 谢: 12,
  韩: 12, 唐: 10, 冯: 12, 于: 3, 董: 12, 萧: 11, 程: 12, 曹: 11, 袁: 10, 邓: 4, 许: 6,
  沈: 7, 曾: 12, 彭: 12, 吕: 6, 苏: 7, 卢: 5, 蒋: 12, 蔡: 14, 贾: 10, 丁: 2, 魏: 18,
  叶: 5, 余: 7, 杜: 7, 夏: 10, 钟: 14, 汪: 8, 田: 5, 任: 6, 姜: 9, 范: 9, 石: 5, 姚: 9,
  熊: 14, 金: 8, 陆: 7, 孔: 4, 白: 5, 崔: 11, 康: 11, 毛: 4, 秦: 10, 江: 7, 史: 5, 顾: 10,
  侯: 9, 孟: 8, 龙: 16, 万: 15, 段: 9, 雷: 13, 钱: 10, 汤: 6, 尹: 4, 黎: 15, 易: 8, 常: 11,
  武: 8, 乔: 6, 贺: 12, 文: 4, 安: 6, 牛: 4, 温: 13, 季: 8, 俞: 9, 鲁: 15, 葛: 12, 伍: 6,
  // 名字常用字（起名字库）
  睿: 14, 哲: 10, 彦: 9, 朗: 10, 逸: 11, 宸: 10, 谦: 12, 煜: 13, 泽: 8, 屹: 6, 瑞: 13,
  宁: 5, 乐: 5, 嘉: 14, 书: 4, 知: 8, 亦: 6, 辰: 7, 景: 12, 涵: 11, 恒: 9, 旭: 6, 霖: 16,
  岳: 8, 清: 11, 妍: 7, 悦: 10, 婉: 11, 舒: 12, 芷: 7, 萱: 12, 彤: 7, 琳: 12, 昕: 8,
  柔: 9, 语: 9, 瑶: 14, 念: 8, 澜: 15, 怡: 8, 梦: 11, 诗: 8, 欣: 8, 明: 8, 博: 12,
  宇: 6, 健: 10, 松: 8, 云: 4, 星: 9, 和: 8, 康: 11, 慧: 15, 锦: 13, 雅: 12, 阳: 6
}

// ---------------- 谐音避讳词（拼音序列，不含声调） ----------------
const AWKWARD = [
  { seq: ['du', 'zi', 'teng'], tip: '谐音「肚子疼」' },
  { seq: ['shi', 'zhen', 'xiang'], tip: '谐音不雅，请斟酌' },
  { seq: ['fan', 'tong'], tip: '谐音「饭桶」' },
  { seq: ['wang', 'ba'], tip: '谐音不雅，请斟酌' },
  { seq: ['ben', 'dan'], tip: '谐音「笨蛋」' },
  { seq: ['chu', 'sheng'], tip: '谐音「畜生」' },
  { seq: ['da', 'bian'], tip: '谐音不雅，请斟酌' },
  { seq: ['mei', 'yong'], tip: '谐音「没用」' },
  { seq: ['si', 'le'], tip: '谐音不吉，请斟酌' },
  { seq: ['du', 'zi'], tip: '连读谐音「肚子」，建议斟酌' }
]

const stripTone = (p) => String(p || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export const analysis = {
  // 笔画分析（参考）：逐字笔画 + 总格
  strokes(name = '') {
    const chars = [...name].filter((c) => /[\u4e00-\u9fa5]/.test(c))
    const detail = chars.map((c) => ({ char: c, strokes: STROKES[c] ?? null }))
    const known = detail.filter((d) => d.strokes != null)
    const total = known.reduce((s, d) => s + d.strokes, 0)
    return {
      detail,
      total: known.length ? total : null,
      complete: known.length === chars.length,
      rhythm: chars.length <= 2 ? '简短有力，书写利落' : '繁简相间，书写有节奏感'
    }
  },

  // 谐音检测：返回 [] 表示未发现明显问题
  homophoneCheck(name = '', pinyin = '') {
    const syllables = String(pinyin || '')
      .split(/\s+/)
      .map(stripTone)
      .filter(Boolean)
    if (!syllables.length && name) return []
    const hits = []
    for (const item of AWKWARD) {
      const n = item.seq.length
      for (let i = 0; i + n <= syllables.length; i++) {
        if (item.seq.every((s, j) => syllables[i + j] === s)) {
          hits.push({ name: item.seq.join(''), tip: item.tip })
          break
        }
      }
    }
    return hits
  },

  // 五行参考（传统文化参考，非科学预测）：按出生年份天干取五行
  wuxing(birthday = '') {
    const year = Number(String(birthday).slice(0, 4))
    if (!year || year < 1900 || year > 2100) return null
    const stems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']
    const branches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']
    const elements = { 甲: '木', 乙: '木', 丙: '火', 丁: '火', 戊: '土', 己: '土', 庚: '金', 辛: '金', 壬: '水', 癸: '水' }
    const stem = stems[(year - 4) % 10]
    const branch = branches[(year - 4) % 12]
    const el = elements[stem]
    return {
      year,
      ganzhi: `${stem}${branch}`,
      element: el,
      note: `出生于 ${year} 年，年柱「${stem}${branch}」，五行属${el}（传统文化参考，不具有科学预测能力）`,
      suggestion: `起名时可参考与「${el}」意象相合的字，如自然、品德相关用字，取其美好寓意即可。`
    }
  },

  // 每日精选：按日期确定性挑选，同一天结果一致
  dailyPicks(pool = [], count = 6) {
    const day = Number(new Date().toISOString().slice(0, 10).replace(/-/g, ''))
    let seed = day % 2147483647
    const next = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const copied = [...pool]
    const picks = []
    while (picks.length < count && copied.length) {
      picks.push(copied.splice(Math.floor(next() * copied.length), 1)[0])
    }
    return picks
  },

  // 个性化推荐：根据收藏偏好（风格 + 类型）给出推荐标签
  tasteProfile(favorites = []) {
    const styleCount = {}
    const typeCount = {}
    for (const f of favorites) {
      if (f.style) styleCount[f.style] = (styleCount[f.style] || 0) + 1
      if (f.type) typeCount[f.type] = (typeCount[f.type] || 0) + 1
    }
    const top = (obj) => Object.entries(obj).sort((a, b) => b[1] - a[1])[0]?.[0] || ''
    return { favStyle: top(styleCount), favType: top(typeCount) }
  }
}
