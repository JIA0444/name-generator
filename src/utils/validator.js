// 输入校验工具
export const validator = {
  // 校验姓氏：1-2 个汉字
  surname(value) {
    if (!value || !value.trim()) return '请填写姓氏'
    if (!/^[\u4e00-\u9fa5]{1,2}$/.test(value.trim())) return '姓氏需为 1-2 个汉字'
    return ''
  },
  // 校验必填文本
  required(value, label = '该项') {
    if (!value || !String(value).trim()) return `请填写${label}`
    return ''
  },
  // 校验指定/避免用字（可空，非空则须为汉字）
  charList(value) {
    if (!value || !value.trim()) return ''
    if (!/^[\u4e00-\u9fa5、,，\s]+$/.test(value.trim())) return '仅支持汉字，多个字可用顿号分隔'
    return ''
  },
  // 拆分用字字符串 -> 字符数组
  splitChars(value) {
    return (value || '').split(/[、,，\s]+/).filter(Boolean)
  },
  // AI 返回结果的格式校验：缺失关键字段的条目直接丢弃，避免污染页面
  sanitizeNameItems(items) {
    if (!Array.isArray(items)) return []
    return items.filter(
      (item) =>
        item &&
        typeof item.name === 'string' &&
        item.name.trim() &&
        typeof item.meaning === 'string' &&
        item.meaning.trim()
    )
  }
}
