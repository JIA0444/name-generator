<template>
  <div class="home">
    <!-- 宣传区域 -->
    <section class="hero">
      <h1>为每一个珍贵的名字，<br /><span>找到恰到好处的表达</span></h1>
      <p class="hero-sub">AI 智能起名 · 多场景覆盖 · 名字解析一步到位</p>
      <div class="quick-box">
        <input
          v-model="quickName"
          class="quick-input"
          placeholder="输入姓氏或关键词，快速开始起名…"
          @keyup.enter="quickStart"
        />
        <button class="quick-btn" @click="quickStart">快速起名</button>
      </div>
    </section>

    <!-- 起名类型入口 -->
    <section>
      <h2 class="section-title">选择起名场景</h2>
      <div class="type-grid">
        <router-link v-for="t in types" :key="t.to" :to="t.to" class="type-card card">
          <span class="type-icon">{{ t.icon }}</span>
          <h3>{{ t.label }}</h3>
          <p>{{ t.desc }}</p>
        </router-link>
      </div>
    </section>

    <!-- 热门名字推荐 -->
    <section>
      <h2 class="section-title">热门名字推荐</h2>
      <div class="hot-grid">
        <NameCard
          v-for="item in hotNames"
          :key="item.id"
          :item="item"
          :faved="store.isFavorite(item.id)"
          :compared="store.inCompare(item.id)"
          @detail="goDetail"
          @favorite="store.toggleFavorite"
          @copy="doCopy"
          @compare="store.toggleCompare"
        />
      </div>
    </section>

    <!-- 每日精选 -->
    <section>
      <h2 class="section-title">每日精选名字 <span class="daily-date">{{ todayLabel }}</span></h2>
      <p class="daily-sub">根据今日运势节律精选（传统文化娱乐参考），每天更新</p>
      <div class="daily-grid">
        <div v-for="p in dailyPicks" :key="p.id" class="daily-item card" @click="goDetail(p)">
          <p class="daily-name">{{ p.name }}</p>
          <p v-if="p.pinyin" class="daily-pinyin">{{ p.pinyin }}</p>
          <p class="daily-meaning">{{ p.meaning }}</p>
        </div>
      </div>
    </section>

    <!-- 网站特色 -->
    <section>
      <h2 class="section-title">为什么选择名有灵犀</h2>
      <div class="feature-grid">
        <div v-for="f in features" :key="f.title" class="feature-card card">
          <span class="feature-icon">{{ f.icon }}</span>
          <h3>{{ f.title }}</h3>
          <p>{{ f.desc }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import NameCard from '@/components/NameCard.vue'
import { useNameStore } from '@/stores/name'
import { nameEngine } from '@/utils/nameEngine'
import { analysis } from '@/utils/analysis'

const router = useRouter()
const store = useNameStore()
const quickName = ref('')
const hotNames = ref([])
const dailyPicks = ref([])
const todayLabel = new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' })

const types = [
  { to: '/baby', icon: '👶', label: '宝宝起名', desc: '姓氏 · 性别 · 风格 · 寓意' },
  { to: '/company', icon: '🏢', label: '公司起名', desc: '行业 · 经营范围 · 品牌感' },
  { to: '/shop', icon: '🏪', label: '店铺起名', desc: '店铺类型 · 经营特色' },
  { to: '/nickname', icon: '💬', label: '网名生成', desc: '文艺 · 个性 · 古风 · 沙雕' },
  { to: '/pet', icon: '🐱', label: '宠物起名', desc: '种类 · 性格 · 可爱风' },
  { to: '/english', icon: '🌍', label: '英文起名', desc: '英文名 + 中文含义解析' }
]

const features = [
  { icon: '🤖', title: 'AI 智能生成', desc: '理解你的起名需求，生成个性化名字并自动解析寓意。' },
  { icon: '📖', title: '名字深度解析', desc: '拼音、单字含义、整体寓意与文化背景一目了然。' },
  { icon: '🎨', title: '多场景覆盖', desc: '宝宝、公司、店铺、网名、宠物、英文名一站式满足。' },
  { icon: '⭐', title: '便捷管理', desc: '收藏、历史、对比、复制、导出，挑选名字更高效。' }
]

function quickStart() {
  const q = quickName.value.trim()
  if (!q) {
    ElMessage.warning('请输入姓氏或关键词')
    return
  }
  if (/^[\u4e00-\u9fa5]{1,2}$/.test(q)) {
    router.push({ path: '/baby', query: { surname: q } })
  } else {
    router.push({ path: '/nickname', query: { keyword: q } })
  }
}

function goDetail(item) {
  store.setDetail(item)
  router.push('/detail')
}

async function doCopy(item) {
  try {
    await navigator.clipboard.writeText(item.name)
    ElMessage.success(`已复制「${item.name}」`)
  } catch {
    ElMessage.error('复制失败，请手动选择复制')
  }
}

onMounted(() => {
  hotNames.value = [
    ...nameEngine.generate('baby', { surname: '林', gender: '不限' }).slice(0, 3),
    ...nameEngine.generate('english', {}).slice(0, 1)
  ]
  // 每日精选：同一天结果稳定一致
  const pool = [
    ...nameEngine.generate('baby', { surname: '苏', gender: '不限', style: '诗意' }),
    ...nameEngine.generate('baby', { surname: '顾', gender: '不限', style: '古风' }),
    ...nameEngine.generate('english', {})
  ]
  dailyPicks.value = analysis.dailyPicks(pool, 6)
})
</script>

<style scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 24px 48px;
}
.hero {
  text-align: center;
  padding: 56px 20px 44px;
  background: linear-gradient(160deg, #f0eefe 0%, #f7f8fc 70%);
  border-radius: 24px;
}
.hero h1 {
  font-size: 36px;
  line-height: 1.45;
  font-weight: 800;
}
.hero h1 span {
  background: linear-gradient(90deg, #6558e8, #a99cfb);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hero-sub {
  margin: 16px 0 28px;
  color: #62647a;
}
.quick-box {
  display: flex;
  gap: 10px;
  max-width: 520px;
  margin: 0 auto;
  background: #fff;
  padding: 8px;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(101, 88, 232, 0.12);
}
.quick-input {
  flex: 1;
  border: none;
  outline: none;
  padding: 12px 16px;
  font-size: 15px;
  background: transparent;
}
.quick-btn {
  border: none;
  background: linear-gradient(135deg, #6558e8, #8677f2);
  color: #fff;
  padding: 12px 26px;
  border-radius: 12px;
  font-size: 15px;
  cursor: pointer;
  transition: transform 0.2s;
}
.quick-btn:hover {
  transform: translateY(-2px);
}
.type-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
}
.type-card {
  padding: 22px 18px;
  display: block;
}
.type-icon {
  font-size: 30px;
}
.type-card h3 {
  margin: 10px 0 6px;
  font-size: 16px;
}
.type-card p {
  font-size: 12px;
  color: #9295a7;
}
.hot-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}
.daily-date {
  font-size: 13px;
  color: #9295a7;
  font-weight: 400;
}
.daily-sub {
  margin: -8px 0 16px;
  font-size: 12px;
  color: #9295a7;
}
.daily-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 14px;
}
.daily-item {
  padding: 18px;
  cursor: pointer;
}
.daily-name {
  font-size: 20px;
  font-weight: 800;
}
.daily-pinyin {
  font-size: 11px;
  color: #9295a7;
  margin: 4px 0 8px;
}
.daily-meaning {
  font-size: 12px;
  color: #62647a;
  line-height: 1.7;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}
.feature-card {
  padding: 24px 20px;
}
.feature-icon {
  font-size: 28px;
}
.feature-card h3 {
  margin: 12px 0 8px;
  font-size: 16px;
}
.feature-card p {
  font-size: 13px;
  color: #62647a;
  line-height: 1.7;
}
@media (max-width: 768px) {
  .hero h1 {
    font-size: 26px;
  }
  .quick-box {
    flex-direction: column;
  }
}
</style>
