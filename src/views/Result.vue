<template>
  <div class="page">
    <div class="result-head">
      <div>
        <h1 class="page-title">✨ 起名结果</h1>
        <p class="page-desc">共生成 {{ store.results.length }} 个名字，可排序、筛选、换一批。</p>
      </div>
      <div class="head-actions">
        <el-button type="primary" round :loading="store.loading" @click="regenerate">🔄 换一批</el-button>
        <el-button round @click="$router.push(comparePath)">⚖️ 去对比（{{ store.compareList.length }}）</el-button>
      </div>
    </div>

    <!-- 筛选工具条 -->
    <div class="toolbar card">
      <div class="tool-item">
        <span class="tool-label">排序</span>
        <el-radio-group v-model="sortBy" size="small">
          <el-radio-button value="score">按评分</el-radio-button>
          <el-radio-button value="default">默认</el-radio-button>
        </el-radio-group>
      </div>
      <div class="tool-item">
        <span class="tool-label">风格</span>
        <el-select v-model="styleFilter" size="small" clearable placeholder="全部风格" style="width: 140px">
          <el-option v-for="s in styles" :key="s" :label="s" :value="s" />
        </el-select>
      </div>
    </div>

    <Loading v-if="store.loading" />
    <div v-else-if="visibleResults.length" class="result-grid">
      <NameCard
        v-for="item in visibleResults"
        :key="item.id"
        :item="item"
        :faved="store.isFavorite(item.id)"
        :compared="store.inCompare(item.id)"
        @detail="goDetail"
        @favorite="onFavorite"
        @copy="doCopy"
        @compare="onCompare"
      />
    </div>
    <EmptyState v-else icon="🔍" text="没有符合条件的名字，试试调整筛选或重新生成">
      <el-button type="primary" round @click="regenerate">重新生成</el-button>
    </EmptyState>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import NameCard from '@/components/NameCard.vue'
import Loading from '@/components/Loading.vue'
import EmptyState from '@/components/EmptyState.vue'
import { useNameStore } from '@/stores/name'

const router = useRouter()
const store = useNameStore()
const sortBy = ref('default')
const styleFilter = ref('')

const styles = computed(() => [...new Set(store.results.map((r) => r.style).filter(Boolean))])

const visibleResults = computed(() => {
  let list = store.results
  if (styleFilter.value) list = list.filter((r) => r.style === styleFilter.value)
  if (sortBy.value === 'score') list = [...list].sort((a, b) => b.score - a.score)
  return list
})

const comparePath = '/compare'

function goDetail(item) {
  store.setDetail(item)
  router.push('/detail')
}

function onFavorite(item) {
  store.toggleFavorite(item)
  ElMessage.success(store.isFavorite(item.id) ? '已加入收藏' : '已取消收藏')
}

function onCompare(item) {
  store.toggleCompare(item)
  ElMessage.success(store.inCompare(item.id) ? '已加入对比' : '已移出对比')
}

async function doCopy(item) {
  try {
    await navigator.clipboard.writeText(item.name)
    ElMessage.success(`已复制「${item.name}」`)
  } catch {
    ElMessage.error('复制失败，请手动选择复制')
  }
}

async function regenerate() {
  const items = await store.generate(store.currentType, store.currentOptions)
  if (!items.length) ElMessage.error(store.errorMsg || '生成失败，请稍后重试')
}
</script>

<style scoped>
.page-title {
  font-size: 28px;
  font-weight: 800;
}
.page-desc {
  margin: 10px 0 0;
  color: #62647a;
}
.result-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 16px;
}
.head-actions {
  display: flex;
  gap: 10px;
}
.toolbar {
  margin: 20px 0;
  padding: 14px 20px;
  display: flex;
  gap: 28px;
  align-items: center;
  flex-wrap: wrap;
}
.tool-item {
  display: flex;
  align-items: center;
  gap: 10px;
}
.tool-label {
  font-size: 13px;
  color: #9295a7;
}
.result-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 18px;
}
</style>
