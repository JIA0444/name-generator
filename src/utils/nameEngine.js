// ============================================================
// 本地智能起名引擎（第一阶段离线生成；第二阶段可切换 AI 接口）
// 字库均附带拼音与释义，保证解析内容真实可查、不编造出处
// ============================================================

let uid = 0
const nextId = () => `n_${Date.now()}_${(uid++).toString(36)}${Math.random().toString(36).slice(2, 6)}`

const rand = (arr) => arr[Math.floor(Math.random() * arr.length)]
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5)

// ---------------- 宝宝起名字库 ----------------
// c 汉字 / p 拼音 / m 释义 / s 风格 / g 性别倾向 / w 寓意标签
const BABY_CHARS = [
  { c: '睿', p: 'ruì', m: '深明通达，智慧深远', s: ['大气', '现代'], g: 'boy', w: ['智慧'] },
  { c: '哲', p: 'zhé', m: '聪慧明理，富有哲思', s: ['现代', '大气'], g: 'boy', w: ['智慧'] },
  { c: '彦', p: 'yàn', m: '有才学德行之人', s: ['古风', '大气'], g: 'boy', w: ['成功'] },
  { c: '朗', p: 'lǎng', m: '明朗开阔，光明爽朗', s: ['现代', '大气'], g: 'boy', w: ['健康'] },
  { c: '逸', p: 'yì', m: '安闲洒脱，超凡出众', s: ['诗意', '古风'], g: 'boy', w: ['成功'] },
  { c: '宸', p: 'chén', m: '北极星所在，引申为尊贵', s: ['大气', '古风'], g: 'boy', w: ['成功'] },
  { c: '谦', p: 'qiān', m: '谦逊有礼，虚怀若谷', s: ['古风', '现代'], g: 'boy', w: ['智慧'] },
  { c: '煜', p: 'yù', m: '照耀明亮，光辉灿烂', s: ['大气', '现代'], g: 'boy', w: ['成功'] },
  { c: '泽', p: 'zé', m: '水泽润泽，恩惠广布', s: ['大气', '现代'], g: 'boy', w: ['平安'] },
  { c: '屹', p: 'yì', m: '山势高耸，坚定稳重', s: ['大气'], g: 'boy', w: ['健康'] },
  { c: '瑞', p: 'ruì', m: '祥瑞吉兆，美好将至', s: ['大气', '现代'], g: 'neutral', w: ['平安'] },
  { c: '安', p: 'ān', m: '安定平和，安稳顺遂', s: ['现代', '诗意'], g: 'neutral', w: ['平安'] },
  { c: '宁', p: 'níng', m: '安宁宁静，心境平和', s: ['诗意', '现代'], g: 'neutral', w: ['平安'] },
  { c: '乐', p: 'lè', m: '喜悦快乐，乐观开朗', s: ['现代'], g: 'neutral', w: ['健康'] },
  { c: '嘉', p: 'jiā', m: '美好善良，值得赞许', s: ['现代', '大气'], g: 'neutral', w: ['成功'] },
  { c: '书', p: 'shū', m: '书香致远，知书达理', s: ['诗意', '古风'], g: 'neutral', w: ['智慧'] },
  { c: '知', p: 'zhī', m: '知礼明理，求知若渴', s: ['诗意', '现代'], g: 'neutral', w: ['智慧'] },
  { c: '亦', p: 'yì', m: '文雅从容，如水随形', s: ['诗意', '古风'], g: 'neutral', w: ['平安'] },
  { c: '辰', p: 'chén', m: '星辰时辰，希望与光', s: ['现代', '大气'], g: 'boy', w: ['成功'] },
  { c: '景', p: 'jǐng', m: '前景光明，仰慕景行', s: ['大气', '诗意'], g: 'boy', w: ['成功'] },
  { c: '涵', p: 'hán', m: '涵养包容，内涵深厚', s: ['现代', '诗意'], g: 'neutral', w: ['智慧'] },
  { c: '恒', p: 'héng', m: '持之以恒，意志坚定', s: ['大气', '现代'], g: 'boy', w: ['成功'] },
  { c: '旭', p: 'xù', m: '旭日东升，朝气蓬勃', s: ['大气', '现代'], g: 'boy', w: ['健康'] },
  { c: '霖', p: 'lín', m: '甘霖润物，恩泽绵长', s: ['诗意', '大气'], g: 'boy', w: ['平安'] },
  { c: '岳', p: 'yuè', m: '高山巍峨，稳重可靠', s: ['大气'], g: 'boy', w: ['健康'] },
  { c: '清', p: 'qīng', m: '清澈纯净，清正明朗', s: ['诗意', '古风'], g: 'neutral', w: ['平安'] },
  { c: '妍', p: 'yán', m: '巧慧美丽，百花争妍', s: ['诗意', '现代'], g: 'girl', w: ['成功'] },
  { c: '悦', p: 'yuè', m: '喜悦欢欣，心悦神怡', s: ['现代', '诗意'], g: 'girl', w: ['健康'] },
  { c: '婉', p: 'wǎn', m: '温婉柔美，和顺美好', s: ['古风', '诗意'], g: 'girl', w: ['平安'] },
  { c: '舒', p: 'shū', m: '舒心安然，从容不迫', s: ['现代', '诗意'], g: 'girl', w: ['平安'] },
  { c: '芷', p: 'zhǐ', m: '白芷香草，品性高洁', s: ['古风', '诗意'], g: 'girl', w: ['智慧'] },
  { c: '萱', p: 'xuān', m: '萱草忘忧，快乐无忧', s: ['诗意', '现代'], g: 'girl', w: ['健康'] },
  { c: '彤', p: 'tóng', m: '红色朝阳，热情希望', s: ['现代', '大气'], g: 'girl', w: ['成功'] },
  { c: '琳', p: 'lín', m: '美玉琳琅，珍贵美好', s: ['现代', '大气'], g: 'girl', w: ['成功'] },
  { c: '昕', p: 'xīn', m: '太阳将升，光明初启', s: ['现代', '诗意'], g: 'girl', w: ['成功'] },
  { c: '柔', p: 'róu', m: '温柔和顺，刚柔并济', s: ['诗意', '古风'], g: 'girl', w: ['平安'] },
  { c: '语', p: 'yǔ', m: '妙语如珠，善于表达', s: ['诗意', '现代'], g: 'girl', w: ['智慧'] },
  { c: '瑶', p: 'yáo', m: '美玉琼瑶，温润珍贵', s: ['古风', '大气'], g: 'girl', w: ['成功'] },
  { c: '念', p: 'niàn', m: '念念不忘，情意绵长', s: ['诗意', '古风'], g: 'girl', w: ['平安'] },
  { c: '澜', p: 'lán', m: '波澜壮阔，气象万千', s: ['大气', '诗意'], g: 'girl', w: ['成功'] },
  { c: '怡', p: 'yí', m: '怡然自得，和悦安然', s: ['现代', '诗意'], g: 'girl', w: ['健康'] },
  { c: '梦', p: 'mèng', m: '心怀梦想，志存高远', s: ['诗意'], g: 'girl', w: ['成功'] },
  { c: '诗', p: 'shī', m: '诗书气华，文采斐然', s: ['诗意', '古风'], g: 'girl', w: ['智慧'] },
  { c: '欣', p: 'xīn', m: '欣喜向荣，生机盎然', s: ['现代'], g: 'girl', w: ['健康'] },
  { c: '明', p: 'míng', m: '明理睿智，前途光明', s: ['现代', '大气'], g: 'neutral', w: ['智慧'] },
  { c: '文', p: 'wén', m: '文质彬彬，才华横溢', s: ['古风', '现代'], g: 'neutral', w: ['智慧'] },
  { c: '博', p: 'bó', m: '博学广识，胸怀宽广', s: ['大气', '现代'], g: 'boy', w: ['智慧'] },
  { c: '宇', p: 'yǔ', m: '气宇轩昂，胸怀天地', s: ['大气', '现代'], g: 'boy', w: ['成功'] },
  { c: '健', p: 'jiàn', m: '健朗强韧，身心康泰', s: ['现代'], g: 'boy', w: ['健康'] },
  { c: '松', p: 'sōng', m: '青松挺立，坚韧长青', s: ['古风', '大气'], g: 'boy', w: ['健康'] },
  { c: '云', p: 'yún', m: '云卷云舒，自在从容', s: ['诗意', '古风'], g: 'neutral', w: ['平安'] },
  { c: '星', p: 'xīng', m: '星辰闪耀，志向高远', s: ['诗意', '现代'], g: 'neutral', w: ['成功'] },
  { c: '和', p: 'hé', m: '和顺温良，家和事兴', s: ['古风', '现代'], g: 'neutral', w: ['平安'] },
  { c: '康', p: 'kāng', m: '健康安泰，丰衣足食', s: ['现代', '大气'], g: 'boy', w: ['健康'] },
  { c: '慧', p: 'huì', m: '聪慧敏捷，秀外慧中', s: ['现代', '诗意'], g: 'girl', w: ['智慧'] },
  { c: '锦', p: 'jǐn', m: '前程似锦，锦绣美好', s: ['大气', '古风'], g: 'neutral', w: ['成功'] },
  { c: '雅', p: 'yǎ', m: '温文尔雅，品性高雅', s: ['古风', '诗意'], g: 'girl', w: ['智慧'] },
  { c: '阳', p: 'yáng', m: '阳光开朗，温暖明亮', s: ['现代', '大气'], g: 'boy', w: ['健康'] }
]

const BABY_STYLE_WORDS = {
  古风: '古韵悠长，有书卷气',
  现代: '简洁明快，时尚大方',
  诗意: '如诗如画，意境优美',
  大气: '格局开阔，气度不凡'
}

// ---------------- 公司 / 店铺字库 ----------------
const COMPANY_CORE = {
  科技: ['云', '智', '数', '芯', '码', '维', '讯', '光', '元', '擎'],
  电商: ['淘', '优选', '荟', '集', '易', '购', '惠', '联', '达', '尚'],
  餐饮: ['味', '香', '鲜', '宴', '厨', '禾', '食', '源', '鼎', '悦'],
  教育: ['学', '知', '博', '启', '慧', '文', '思', '育', '优', '卓'],
  文化: ['文', '墨', '雅', '韵', '艺', '创', '澜', '阁', '章', '境'],
  金融: ['融', '汇', '盈', '信', '鼎', '泰', '恒', '盛', '裕', '邦'],
  医疗健康: ['康', '泰', '仁', '和', '生', '瑞', '安', '宁', '健', '泽'],
  其他: ['创', '达', '盛', '辉', '远', '宏', '博', '优', '恒', '瑞']
}

const COMPANY_SUFFIX = ['科技有限公司', '网络科技有限公司', '信息技术有限公司', '实业有限公司', '控股集团有限公司']
const BRAND_TAIL = ['达', '盛', '泰', '盈', '丰', '隆', '兴', '昌', '汇', '翔']

// ---------------- 网名模板 ----------------
const NICK_ADJ = ['半山', '南风', '浮光', '清欢', '晚星', '白茶', '云深', '听雨', '拾光', '浅夏', '墨白', '长歌', '山有木', '林间', '一隅', '远山', '枕书', '折纸', '慢半拍', '不晚']
const NICK_NOUN = ['听雨', '入梦', '与鹿', '归舟', '知秋', '拾遗', '煮酒', '观澜', '日记', '来信', '少年', '客', '风', '月色', '岛屿', '温度', '信号', '备忘录']

// ---------------- 宠物字库 ----------------
const PET_CHARS = [
  { c: '团', p: 'tuán', m: '圆滚滚、软乎乎', s: ['可爱'], animal: 'cat' },
  { c: '球', p: 'qiú', m: '像小毛球一样讨喜', s: ['可爱'], animal: 'cat' },
  { c: '豆', p: 'dòu', m: '小巧机灵', s: ['可爱'], animal: 'dog' },
  { c: '奶', p: 'nǎi', m: '奶声奶气，软萌', s: ['可爱'], animal: 'cat' },
  { c: '布', p: 'bù', m: '如布偶般柔软', s: ['可爱'], animal: 'cat' },
  { c: '可乐', p: 'kě lè', m: '带来快乐的小家伙', s: ['俏皮'], animal: 'dog' },
  { c: '旺', p: 'wàng', m: '旺旺叫，活力满满', s: ['吉利'], animal: 'dog' },
  { c: '福', p: 'fú', m: '有福气的小宝贝', s: ['吉利'], animal: 'dog' },
  { c: '麻薯', p: 'má shǔ', m: '软糯有嚼劲', s: ['可爱'], animal: 'cat' },
  { c: '汤圆', p: 'tāng yuán', m: '白白糯糯', s: ['可爱'], animal: 'cat' },
  { c: '闪电', p: 'shǎn diàn', m: '跑得飞快', s: ['酷'], animal: 'dog' },
  { c: '皮蛋', p: 'pí dàn', m: '调皮捣蛋', s: ['俏皮'], animal: 'dog' },
  { c: '雪球', p: 'xuě qiú', m: '雪白蓬松', s: ['可爱'], animal: 'cat' },
  { c: '元宝', p: 'yuán bǎo', m: '招财进宝', s: ['吉利'], animal: 'cat' },
  { c: '拿铁', p: 'ná tiě', m: '咖啡色的温暖', s: ['时尚'], animal: 'dog' },
  { c: '芒果', p: 'máng guǒ', m: '甜甜的热带气息', s: ['可爱'], animal: 'cat' }
]

// ---------------- 英文名字库 ----------------
const ENGLISH_NAMES = [
  { name: 'Ethan', pinyin: 'i-sən', cn: '伊森', origin: '希伯来语', meaning: '坚固、持久，寓意稳重可靠', s: ['经典', '大气'], gender: 'boy' },
  { name: 'Lucas', pinyin: 'lu-kəs', cn: '卢卡斯', origin: '拉丁语', meaning: '光明，寓意带来光与希望', s: ['经典', '现代'], gender: 'boy' },
  { name: 'Oliver', pinyin: 'ɔ-lɪ-vər', cn: '奥利弗', origin: '拉丁语', meaning: '橄榄树，象征和平与生命力', s: ['清新'], gender: 'boy' },
  { name: 'Leo', pinyin: 'li-oʊ', cn: '利奥', origin: '拉丁语', meaning: '狮子，寓意勇敢自信', s: ['大气', '现代'], gender: 'boy' },
  { name: 'Ryan', pinyin: 'raɪ-ən', cn: '瑞安', origin: '爱尔兰语', meaning: '小国王，寓意领导力', s: ['经典'], gender: 'boy' },
  { name: 'Nathan', pinyin: 'neɪ-θən', cn: '内森', origin: '希伯来语', meaning: '赠予，寓意被珍视', s: ['经典'], gender: 'boy' },
  { name: 'Felix', pinyin: 'fi-lɪks', cn: '菲利克斯', origin: '拉丁语', meaning: '幸运、成功', s: ['时尚'], gender: 'boy' },
  { name: 'Oscar', pinyin: 'ɔs-kər', cn: '奥斯卡', origin: '古英语', meaning: '神圣的守护者', s: ['经典', '大气'], gender: 'boy' },
  { name: 'Emma', pinyin: 'e-mə', cn: '艾玛', origin: '日耳曼语', meaning: '完整、包容，寓意温柔坚定', s: ['经典'], gender: 'girl' },
  { name: 'Olivia', pinyin: 'oʊ-lɪ-vi-ə', cn: '奥利维亚', origin: '拉丁语', meaning: '橄榄枝，象征和平优雅', s: ['优雅', '经典'], gender: 'girl' },
  { name: 'Sophia', pinyin: 'soʊ-fi-ə', cn: '索菲亚', origin: '希腊语', meaning: '智慧', s: ['优雅', '大气'], gender: 'girl' },
  { name: 'Chloe', pinyin: 'kloʊ-i', cn: '克洛伊', origin: '希腊语', meaning: '青翠嫩芽，寓意生机', s: ['清新', '现代'], gender: 'girl' },
  { name: 'Stella', pinyin: 'ste-lə', cn: '斯特拉', origin: '拉丁语', meaning: '星辰', s: ['优雅', '现代'], gender: 'girl' },
  { name: 'Iris', pinyin: 'aɪ-rɪs', cn: '艾瑞斯', origin: '希腊语', meaning: '彩虹，象征美好与信使', s: ['清新'], gender: 'girl' },
  { name: 'Hannah', pinyin: 'hæ-nə', cn: '汉娜', origin: '希伯来语', meaning: '优雅、恩典', s: ['经典'], gender: 'girl' },
  { name: 'Aria', pinyin: 'ɑː-ri-ə', cn: '阿里亚', origin: '意大利语', meaning: '咏叹调，寓意艺术气质', s: ['时尚', '优雅'], gender: 'girl' },
  { name: 'Zoe', pinyin: 'zoʊ-i', cn: '佐伊', origin: '希腊语', meaning: '生命，寓意活力', s: ['现代', '清新'], gender: 'girl' }
]

// ---------------- 评分 ----------------
function scoreName(name, styleMatch = true, wishMatch = true) {
  let base = 82 + Math.floor(Math.random() * 10)
  if (styleMatch) base += 4
  if (wishMatch) base += 3
  if (name.length === 2 || name.length === 3) base += 1
  return Math.min(99, base)
}

// ---------------- 生成：宝宝名字 ----------------
function generateBaby(options) {
  const { surname = '', gender = '不限', style = '', wish = '', mustChars = '', avoidChars = '', charCount = '不限' } = options
  const must = mustChars ? mustChars.split('') : []
  const avoid = avoidChars ? avoidChars.split('') : []
  const wantLen = charCount === '两字' ? 2 : charCount === '三字' ? 3 : 0

  let pool = BABY_CHARS.filter((item) => !avoid.includes(item.c))
  if (gender === '男孩') pool = pool.filter((item) => item.g === 'boy' || item.g === 'neutral')
  if (gender === '女孩') pool = pool.filter((item) => item.g === 'girl' || item.g === 'neutral')
  if (style) pool = pool.filter((item) => item.s.includes(style))
  if (wish) pool = pool.filter((item) => item.w.includes(wish))
  if (pool.length < 4) pool = BABY_CHARS.filter((item) => !avoid.includes(item.c)) // 兜底防过筛为空

  const results = []
  const seen = new Set()
  const target = 24
  let guard = 0
  while (results.length < target && guard++ < 400) {
    let given = []
    // 指定用字优先：必须出现在名字里
    const mustPool = must.filter((c) => BABY_CHARS.some((b) => b.c === c))
    if (mustPool.length) {
      given = [...shuffle(mustPool).slice(0, wantLen === 3 ? 2 : 1)]
    }
    const need = (wantLen || (Math.random() > 0.5 ? 2 : 3)) - given.length
    const picks = shuffle(pool).filter((item) => !given.includes(item.c)).slice(0, Math.max(need, 1))
    given = [...given, ...picks.map((item) => item.c)]
    const fullName = surname + given.join('')
    if (seen.has(fullName)) continue
    seen.add(fullName)

    const chars = given.map((c) => BABY_CHARS.find((b) => b.c === c)).filter(Boolean)
    const pinyin = [surname, ...chars.map((c) => c.p)].join(' ')
    const meaning = `${chars.map((c) => `${c.c}（${c.m}）`).join(' + ')}，寄托${[...new Set(chars.flatMap((c) => c.w))].join('、')}之愿`
    const styleLabel = style || chars[0]?.s[0] || '现代'
    results.push({
      id: nextId(),
      name: fullName,
      pinyin,
      meaning,
      charMeanings: chars.map((c) => ({ char: c.c, pinyin: c.p, meaning: c.m })),
      style: styleLabel,
      styleDesc: BABY_STYLE_WORDS[styleLabel] || '',
      wish: wish || [...new Set(chars.flatMap((c) => c.w))][0] || '平安',
      score: scoreName(fullName, !style || chars.some((c) => c.s.includes(style)), !wish || chars.some((c) => c.w.includes(wish))),
      type: 'baby',
      typeLabel: '宝宝起名'
    })
  }
  return results
}

// ---------------- 生成：公司 / 店铺名字 ----------------
function generateCompany(options) {
  const { industry = '其他', keyword = '', suffix = '' } = options
  const cores = COMPANY_CORE[industry] || COMPANY_CORE.其他
  const results = []
  const seen = new Set()
  while (results.length < 20 && seen.size < 400) {
    const a = rand(cores)
    const b = Math.random() > 0.5 ? rand(BRAND_TAIL) : rand(cores)
    const brand = (keyword ? keyword + a : a + b).slice(0, 4)
    const name = brand + (suffix || rand(COMPANY_SUFFIX))
    if (seen.has(name)) continue
    seen.add(name)
    results.push({
      id: nextId(),
      name,
      pinyin: '',
      meaning: `「${brand}」取${industry}行业意象，字面明快好记，寓意品牌声名远播、${rand(['稳健发展', '基业长青', '客户信赖', '蒸蒸日上'])}`,
      charMeanings: [],
      style: '大气',
      styleDesc: '朗朗上口，便于传播',
      score: scoreName(name),
      type: 'company',
      typeLabel: '公司起名'
    })
  }
  return results
}

function generateShop(options) {
  const { category = '其他', feature = '' } = options
  const cores = COMPANY_CORE[category] || COMPANY_CORE.其他
  const tails = ['小铺', '工坊', '小院', '集', '家', '时光', '记', '轩']
  const results = []
  const seen = new Set()
  while (results.length < 20 && seen.size < 400) {
    const a = rand(cores)
    const b = rand(NICK_ADJ)
    const brand = feature ? `${b}${feature.slice(0, 2)}` : `${b}${a}`
    const name = brand + rand(tails)
    if (seen.has(name)) continue
    seen.add(name)
    results.push({
      id: nextId(),
      name,
      pinyin: '',
      meaning: `店名取意「${brand}」，突出${feature || category}的经营特色，氛围亲切好记，便于熟客口口相传`,
      charMeanings: [],
      style: '清新',
      styleDesc: '小店气质，温馨好记',
      score: scoreName(name),
      type: 'shop',
      typeLabel: '店铺起名'
    })
  }
  return results
}

// ---------------- 生成：网名 ----------------
function generateNickname(options) {
  const { style = '文艺' } = options
  const results = []
  const seen = new Set()
  const styleHint = { 文艺: '文艺安静', 个性: '个性鲜明', 可爱: '软萌可爱', 古风: '古风雅致', 简约: '简约高级', 沙雕: '轻松好笑' }[style] || '自然随性'
  while (results.length < 20 && seen.size < 400) {
    let name
    if (style === '沙雕') name = `${rand(['摆烂', '躺平', '干饭', '熬夜', '摸鱼', '秃头', '快乐', '减肥'])}${rand(['中', 'ing', '选手', '大师', '失败', '冠军', '实习生'])}`
    else if (style === '简约') name = rand(['山', '海', '云', '光', '岛', '风', '木', '一', '白', '南']) + rand(['。', '与', '说', '眠', '迟', '野', '间', '序'])
    else name = rand(NICK_ADJ) + rand(NICK_NOUN)
    if (seen.has(name)) continue
    seen.add(name)
    results.push({
      id: nextId(),
      name,
      pinyin: '',
      meaning: `${styleHint}风格的网名，「${name}」画面感强、辨识度高，适合社交平台使用`,
      charMeanings: [],
      style,
      styleDesc: styleHint,
      score: scoreName(name),
      type: 'nickname',
      typeLabel: '网名生成'
    })
  }
  return results
}

// ---------------- 生成：宠物名字 ----------------
function generatePet(options) {
  const { animal = 'cat', character = '' } = options
  const pool = PET_CHARS.filter((p) => p.animal === animal || Math.random() > 0.5)
  const results = []
  const seen = new Set()
  const animalLabel = animal === 'dog' ? '狗狗' : animal === 'cat' ? '猫咪' : '宠物'
  while (results.length < 20 && seen.size < 400) {
    const pick = rand(pool)
    const name = Math.random() > 0.6 ? pick.c : pick.c + rand(['儿', '仔', '宝', '酱', '球'])
    if (seen.has(name)) continue
    seen.add(name)
    results.push({
      id: nextId(),
      name,
      pinyin: pick.p,
      meaning: `${pick.m}，贴合${animalLabel}${character ? `「${character}」的性格` : '活泼亲人'}，叫起来顺口`,
      charMeanings: [{ char: pick.c, pinyin: pick.p, meaning: pick.m }],
      style: pick.s[0],
      styleDesc: pick.s.join('、'),
      score: scoreName(name),
      type: 'pet',
      typeLabel: '宠物起名'
    })
  }
  return results
}

// ---------------- 生成：英文名 ----------------
function generateEnglish(options) {
  const { gender = '不限', style = '' } = options
  let pool = ENGLISH_NAMES.filter((e) => gender === '不限' || e.gender === (gender === '男孩' ? 'boy' : 'girl'))
  if (style) {
    const filtered = pool.filter((e) => e.s.includes(style))
    if (filtered.length) pool = filtered
  }
  return pool.map((e) => ({
    id: nextId(),
    name: e.name,
    pinyin: e.pinyin,
    meaning: `中文音译「${e.cn}」，源自${e.origin}，${e.meaning}`,
    charMeanings: [{ char: e.name, pinyin: e.pinyin, meaning: e.meaning }],
    style: e.s[0],
    styleDesc: e.s.join('、'),
    score: scoreName(e.name, true, true),
    type: 'english',
    typeLabel: '英文起名'
  }))
}

// ---------------- 生成：随机 ----------------
function generateRandom() {
  const roll = Math.random()
  if (roll < 0.3) return generateNickname({ style: '文艺' })
  if (roll < 0.55) return generatePet({ animal: Math.random() > 0.5 ? 'cat' : 'dog' })
  if (roll < 0.8) return generateEnglish({ gender: '不限' })
  return generateBaby({ surname: rand(['林', '陈', '苏', '沈', '顾', '叶']), gender: '不限' })
}

// ---------------- 统一入口 ----------------
export const nameEngine = {
  generate(type, options = {}) {
    let list
    switch (type) {
      case 'baby':
        list = generateBaby(options)
        break
      case 'company':
        list = generateCompany(options)
        break
      case 'shop':
        list = generateShop(options)
        break
      case 'nickname':
        list = generateNickname(options)
        break
      case 'pet':
        list = generatePet(options)
        break
      case 'english':
        list = generateEnglish(options)
        break
      default:
        list = generateRandom()
    }
    return shuffle(list)
  },
  // 相似名字推荐（同类型内取风格接近的）
  similar(item, all = [], count = 4) {
    return all
      .filter((x) => x.id !== item.id && x.type === item.type)
      .sort((a, b) => (b.style === item.style) - (a.style === item.style))
      .slice(0, count)
  }
}
