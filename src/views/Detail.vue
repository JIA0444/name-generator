<template>
  <div class="page">
    <EmptyState v-if="!item" icon="🌸" text="未找到名字详情，请先生成名字">
      <el-button type="primary" round @click="$router.push('/baby')">去起名</el-button>
    </EmptyState>

    <template v-else>
      <div class="detail-head card">
        <div>
          <h1 class="name">{{ item.name }}</h1>
          <p v-if="item.pinyin" class="pinyin">{{ item.pinyin }}</p>
          <div class="tags">
            <el-tag v-if="item.style" effect="plain">{{ item.style }}</el-tag>
            <el-tag v-if="item.styleDesc" type="info" effect="plain">{{ item.styleDesc }}</el-tag>
            <el-tag v-if="item.typeLabel" type="warning" effect="plain">{{ item.typeLabel }}</el-tag>
          </div>
        </div>
        <div class="head-actions">
          <div class="score">{{ item.score }}<small>综合参考评分</small></div>
          <el-button type="primary" round @click="onFavorite">{{ store.isFavorite(item.id) ? '已收藏 ⭐' : '收藏 ⭐' }}</el-button>
          <el-button round @click="doCopy">复制</el-button>
          <el-button round @click="doShare">分享 🔗</el-button>
        </div>
      </div>

      <div class="detail-grid">
        <!-- 单字含义 -->
        <section class="block card">
          <h2 class="section-title">单字含义</h2>
          <div v-if="item.charMeanings?.length" class="char-list">
            <div v-for="cm in item.charMeanings" :key="cm.char" class="char-item">
              <span class="char">{{ cm.char }}</span>
              <span class="char-pinyin">{{ cm.pinyin }}</span>
              <p class="char-meaning">{{ cm.meaning }}</p>
            </div>
          </div>
          <p v-else class="plain">该类型以整体名称表意，暂无单字拆解。</p>
        </section>

        <!-- 整体寓意 -->
        <section class="block card">
          <h2 class="section-title">整体寓意</h2>
          <p class="plain">{{ item.meaning }}</p>
          <h3 class="sub-title">读音分析</h3>
          <p class="plain">
            {{ item.pinyin ? `拼音标注为「${item.pinyin}」，` : '' }}名字读起来{{ readComment }}，朗朗上口、便于称呼与传播。
          </p>
        </section>

        <!-- 文化背景 -->
        <section class="block card">
          <h2 class="section-title">文化背景</h2>
          <p class="plain">
            「{{ item.name }}」为常见起名用字组合，字面寓意{{ item.meaning.slice(0, 24) }}… 属于大众喜闻乐见的取名意象。
            本页解析基于汉字通用释义整理，不引用未经核实的诗词出处，避免以讹传讹。
          </p>
          <p v-if="item.type === 'baby'" class="note">
            注：传统五行八字、笔画评分等属于传统文化参考范畴，不具有科学预测能力。
          </p>
        </section>

        <!-- 笔画分析 -->
        <section class="block card">
          <h2 class="section-title">笔画分析 <span class="ref-tag">传统文化参考</span></h2>
          <div class="stroke-row">
            <span v-for="s in strokeInfo.detail" :key="s.char" class="stroke-chip">
              {{ s.char }}<em>{{ s.strokes != null ? s.strokes + ' 画' : '—' }}</em>
            </span>
          </div>
          <p class="plain">
            {{ strokeInfo.complete ? `姓名总格约 ${strokeInfo.total} 画` : '部分生僻字暂无笔画数据' }}，{{ strokeInfo.rhythm }}。
            笔画数据以《通用规范汉字表》为参考。
          </p>
        </section>

        <!-- 谐音检测 -->
        <section class="block card">
          <h2 class="section-title">谐音检测</h2>
          <template v-if="homophones.length">
            <el-alert
              v-for="h in homophones"
              :key="h.name"
              :title="`发现风险谐音：${h.name} —— ${h.tip}`"
              type="warning"
              :closable="false"
              style="margin-bottom: 8px"
            />
          </template>
          <p v-else class="plain">✅ 未发现明显不雅谐音，叫起来顺口得体。</p>
        </section>

        <!-- 五行参考 -->
        <section v-if="wuxingInfo" class="block card">
          <h2 class="section-title">五行参考 <span class="ref-tag">传统文化参考</span></h2>
          <p class="plain">{{ wuxingInfo.note }}</p>
          <p class="plain">{{ wuxingInfo.suggestion }}</p>
        </section>
      </div>

      <!-- 相似名字 / 猜你喜欢 -->
      <section>
        <h2 class="section-title">{{ tasteNote ? '猜你喜欢 · 根据收藏偏好推荐' : '相似名字推荐' }}</h2>
        <div class="similar-grid">
          <NameCard
            v-for="s in similar"
            :key="s.id"
            :item="s"
            :faved="store.isFavorite(s.id)"
            :compared="store.inCompare(s.id)"
            @detail="goDetail"
            @favorite="store.toggleFavorite"
            @copy="doCopyItem"
            @compare="store.toggleCompare"
          />
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import NameCard from '@/components/NameCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import { useNameStore } from '@/stores/name'
import { nameApi } from '@/api/name'
import { analysis } from '@/utils/analysis'

const router = useRouter()
const store = useNameStore()
const item = computed(() => store.lastDetail)

const similar = computed(() => (item.value ? nameApi.similar(item.value, store.results, 4) : []))

// 进阶分析
const strokeInfo = computed(() => analysis.strokes(item.value?.name || ''))
const homophones = computed(() => analysis.homophoneCheck(item.value?.name || '', item.value?.pinyin || ''))
const wuxingInfo = computed(() =>
  item.value?.type === 'baby' ? analysis.wuxing(store.currentOptions?.birthday || '') : null
)
// 个性化推荐：有收藏偏好时提示
const tasteNote = computed(() => {
  const { favStyle } = analysis.tasteProfile(store.favorites)
  return favStyle && favStyle === item.value?.style ? favStyle : ''
})

const readComment = computed(() => {
  const len = (item.value?.name || '').length
  return len <= 2 ? '简洁有力' : '抑扬有致'
})

function goDetail(s) {
  store.setDetail(s)
  router.push('/detail')
}

function onFavorite() {
  store.toggleFavorite(item.value)
  ElMessage.success(store.isFavorite(item.value.id) ? '已加入收藏' : '已取消收藏')
}

async function doCopy() {
  await doCopyItem(item.value)
}

// 分享：优先系统分享，降级为复制分享文案
async function doShare() {
  const text = `【名有灵犀】我找到一个好名字：${item.value.name}${item.value.pinyin ? `（${item.value.pinyin}）` : ''} —— ${item.value.meaning}`
  if (navigator.share) {
    try {
      await navigator.share({ title: '名有灵犀 · 起名分享', text })
      return
    } catch {
      /* 用户取消分享则继续降级 */
    }
  }
  try {
    await navigator.clipboard.writeText(text)
    ElMessage.success('分享文案已复制，可粘贴给好友')
  } catch {
    ElMessage.error('分享失败，请手动复制')
  }
}

async function doCopyItem(target) {
  try {
    await navigator.clipboard.writeText(target.name)
    ElMessage.success(`已复制「${target.name}」`)
  } catch {
    ElMessage.error('复制失败，请手动选择复制')
  }
}
</script>

<style scoped>
.detail-head {
  padding: 28px 32px;
  display: flex;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}
.name {
  font-size: 40px;
  font-weight: 800;
  letter-spacing: 2px;
}
.pinyin {
  color: #9295a7;
  margin: 8px 0 14px;
}
.tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.head-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}
.score {
  font-size: 32px;
  font-weight: 800;
  color: #6558e8;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.score small {
  font-size: 12px;
  color: #9295a7;
  font-weight: 400;
}
.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 18px;
  margin-top: 18px;
}
.block {
  padding: 22px 26px;
}
.block .section-title {
  margin-top: 0;
}
.char-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.char-item {
  display: grid;
  grid-template-columns: 46px 90px 1fr;
  align-items: center;
  gap: 12px;
}
.char {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: #f0eefe;
  color: #6558e8;
  font-size: 22px;
  font-weight: 700;
  display: grid;
  place-items: center;
}
.char-pinyin {
  color: #9295a7;
  font-size: 13px;
}
.char-meaning {
  color: #62647a;
  font-size: 13px;
  line-height: 1.7;
}
.plain {
  color: #62647a;
  font-size: 14px;
  line-height: 1.9;
}
.sub-title {
  margin: 16px 0 6px;
  font-size: 15px;
}
.note {
  margin-top: 12px;
  font-size: 12px;
  color: #e8935a;
}
.ref-tag {
  font-size: 11px;
  font-weight: 400;
  color: #e8935a;
  background: #fdf1e8;
  padding: 2px 8px;
  border-radius: 8px;
}
.stroke-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.stroke-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 14px;
  background: #f0eefe;
  border-radius: 12px;
  font-size: 20px;
  font-weight: 700;
  color: #6558e8;
}
.stroke-chip em {
  font-style: normal;
  font-size: 11px;
  font-weight: 400;
  color: #9295a7;
}
.similar-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 18px;
}
</style>
