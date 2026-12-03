<template>
  <div class="page">
    <div class="head">
      <div>
        <h1 class="page-title">🕘 历史记录</h1>
        <p class="page-desc">记录最近的起名条件，可随时再次生成。</p>
      </div>
      <el-button type="danger" plain round :disabled="!store.history.length" @click="clearAll">清空历史</el-button>
    </div>

    <div v-if="store.history.length" class="history-list">
      <div v-for="h in store.history" :key="h.id" class="history-item card">
        <div class="h-main">
          <div class="h-title">
            <el-tag size="small" effect="plain">{{ typeLabel(h.type) }}</el-tag>
            <span class="h-time">{{ formatTime(h.createdAt) }}</span>
          </div>
          <p class="h-cond">起名条件：{{ formatOptions(h.options) }}</p>
          <p class="h-names">生成示例：{{ (h.names || []).join('、') }}</p>
        </div>
        <div class="h-actions">
          <el-button size="small" type="primary" plain @click="regenerate(h)">再次生成</el-button>
          <el-button size="small" type="danger" plain @click="store.removeHistory(h.id)">删除</el-button>
        </div>
      </div>
    </div>
    <EmptyState v-else icon="🕘" text="暂无历史记录">
      <el-button type="primary" round @click="$router.push('/baby')">去起名</el-button>
    </EmptyState>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import EmptyState from '@/components/EmptyState.vue'
import { useNameStore } from '@/stores/name'

const router = useRouter()
const store = useNameStore()

const TYPE_LABELS = {
  baby: '宝宝起名',
  company: '公司起名',
  shop: '店铺起名',
  nickname: '网名生成',
  pet: '宠物起名',
  english: '英文起名'
}

const typeLabel = (t) => TYPE_LABELS[t] || t

const formatTime = (ts) => new Date(ts).toLocaleString('zh-CN')

function formatOptions(options = {}) {
  const map = {
    surname: '姓氏',
    gender: '性别',
    style: '风格',
    wish: '寓意',
    charCount: '字数',
    industry: '行业',
    category: '类型',
    keyword: '关键词',
    feature: '特色',
    animal: '宠物',
    character: '性格'
  }
  const parts = Object.entries(options)
    .filter(([k]) => map[k])
    .map(([k, v]) => `${map[k]}=${v}`)
  return parts.length ? parts.join('，') : '默认条件'
}

async function regenerate(h) {
  await store.generate(h.type, h.options)
  if (store.results.length) {
    ElMessage.success('已重新生成')
    router.push('/result')
  } else {
    ElMessage.error(store.errorMsg || '生成失败')
  }
}

async function clearAll() {
  try {
    await ElMessageBox.confirm('确定清空全部历史记录吗？', '提示', { type: 'warning' })
    store.clearHistory()
    ElMessage.success('已清空')
  } catch {
    /* 用户取消 */
  }
}
</script>

<style scoped>
.head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 16px;
}
.page-title {
  font-size: 28px;
  font-weight: 800;
}
.page-desc {
  margin: 10px 0 0;
  color: #62647a;
}
.history-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 20px;
}
.history-item {
  padding: 18px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.h-title {
  display: flex;
  align-items: center;
  gap: 10px;
}
.h-time {
  font-size: 12px;
  color: #9295a7;
}
.h-cond {
  margin-top: 8px;
  font-size: 13px;
  color: #62647a;
}
.h-names {
  margin-top: 4px;
  font-size: 12px;
  color: #9295a7;
}
.h-actions {
  display: flex;
  gap: 8px;
}
</style>
