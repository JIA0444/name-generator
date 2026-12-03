<template>
  <div class="page">
    <div class="head">
      <div>
        <h1 class="page-title">⭐ 我的收藏</h1>
        <p class="page-desc">
          共 {{ store.favorites.length }} 个收藏名字（本地持久化{{ userStore.isLoggedIn ? ' · 已登录，可云同步多端共享' : ' · 登录后可云同步' }}）。
        </p>
      </div>
      <div class="head-actions">
        <el-button v-if="userStore.isLoggedIn" round :loading="userStore.syncing" @click="doSync">
          ☁️ 云同步（{{ store.favorites.length }}）
        </el-button>
        <el-button v-else round @click="$router.push('/login')">登录解锁云同步</el-button>
        <el-button round :disabled="!store.favorites.length" @click="exportList">导出名单</el-button>
        <el-button type="danger" plain round :disabled="!store.favorites.length" @click="clearAll">清空收藏</el-button>
      </div>
    </div>

    <div v-if="store.favorites.length" class="fav-grid">
      <NameCard
        v-for="item in store.favorites"
        :key="item.id"
        :item="item"
        faved
        :compared="store.inCompare(item.id)"
        @detail="goDetail"
        @favorite="onRemove"
        @copy="doCopy"
        @compare="store.toggleCompare"
      />
    </div>
    <EmptyState v-else icon="⭐" text="还没有收藏任何名字">
      <el-button type="primary" round @click="$router.push('/baby')">去起名</el-button>
    </EmptyState>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import NameCard from '@/components/NameCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import { useNameStore } from '@/stores/name'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const store = useNameStore()
const userStore = useUserStore()

// 云端收藏同步：本地与云端按 id 去重合并
async function doSync() {
  try {
    const items = await userStore.syncFavorites()
    store.favorites = JSON.parse(localStorage.getItem('ng_favorites') || '[]')
    ElMessage.success(`同步完成，云端共 ${items.length} 个收藏`)
  } catch (e) {
    ElMessage.error(e?.response?.data?.error || e?.message || '同步失败，请稍后重试')
  }
}

function goDetail(item) {
  store.setDetail(item)
  router.push('/detail')
}

function onRemove(item) {
  store.removeFavorite(item.id)
  ElMessage.success('已取消收藏')
}

async function clearAll() {
  try {
    await ElMessageBox.confirm('确定清空全部收藏吗？此操作不可恢复。', '提示', { type: 'warning' })
    store.clearFavorites()
    ElMessage.success('已清空')
  } catch {
    /* 用户取消 */
  }
}

function exportList() {
  const csv = store.exportFavorites()
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `名字收藏_${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(a.href)
  ElMessage.success('已导出收藏名单')
}

async function doCopy(item) {
  try {
    await navigator.clipboard.writeText(item.name)
    ElMessage.success(`已复制「${item.name}」`)
  } catch {
    ElMessage.error('复制失败，请手动选择复制')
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
.head-actions {
  display: flex;
  gap: 10px;
}
.fav-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 18px;
  margin-top: 20px;
}
</style>
