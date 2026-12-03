// 起名提示词模板（第四阶段：AI 功能开发）
// 原则：要求模型输出严格 JSON；不编造诗词出处；解析基于汉字通用释义；
//       五行八字类内容仅作传统文化参考表述，不宣称科学预测能力。

const COMMON_RULES = `
输出要求（必须严格遵守）：
1. 只输出一个 JSON 对象，不要输出任何其它文字、解释或代码块标记。
2. JSON 结构为 {"items":[{"name":"...","pinyin":"...","meaning":"...","style":"...","score":0-99}]}。
3. items 数组条数不少于 20 条，name 不得重复。
4. meaning 为每个名字的整体寓意解读，60 字以内，基于汉字通用释义，禁止编造诗词出处。
5. pinyin 使用带声调的拼音；英文名使用常见音标或音译说明。
6. score 为 0-99 的整数参考评分，评分仅供起名参考，不具有科学预测性质。
`

const TEMPLATES = {
  baby: (o) => `你是一位专业的中文起名师。请为姓氏「${o.surname || '李'}」的宝宝起名。
条件：性别${o.gender || '不限'}；名字字数${o.charCount || '不限'}；风格${o.style || '不限'}；寓意期望${o.wish || '不限'}。
${o.mustChars ? `名字中必须包含汉字：${o.mustChars}。` : ''}
${o.avoidChars ? `名字中禁止出现汉字：${o.avoidChars}。` : ''}
${COMMON_RULES}`,

  company: (o) => `你是一位品牌命名专家。请为${o.industry || '综合'}行业的公司起名。
${o.keyword ? `品牌关键词：${o.keyword}。` : ''}
${o.suffix ? `公司后缀：${o.suffix}。` : '公司后缀从「科技有限公司/网络科技有限公司/实业有限公司」中匹配。'}
名称要求朗朗上口、便于注册与传播。${COMMON_RULES}`,

  shop: (o) => `你是一位擅长小店命名的策划。请为「${o.category || '综合'}」类店铺起名。
${o.feature ? `经营特色：${o.feature}。` : ''}
名称要有小店氛围、温馨好记、便于口口相传。${COMMON_RULES}`,

  nickname: (o) => `请生成一批个性化网名，风格为「${o.style || '文艺'}」。
${o.keyword ? `偏好关键词：${o.keyword}。` : ''}
网名要有画面感与辨识度。${COMMON_RULES}`,

  pet: (o) => `请为${o.animal === 'dog' ? '狗狗' : o.animal === 'cat' ? '猫咪' : '宠物'}起名。
${o.character ? `性格特点：${o.character}。` : ''}
名字要软萌可爱、叫起来顺口。${COMMON_RULES}`,

  english: (o) => `请推荐英文名，性别${o.gender || '不限'}，风格${o.style || '不限'}。
meaning 中需包含中文音译、词源与含义解读。${COMMON_RULES}`
}

export function buildPrompt(type, options = {}) {
  const tpl = TEMPLATES[type] || TEMPLATES.nickname
  return tpl(options)
}

export const NAME_TYPES = Object.keys(TEMPLATES)
