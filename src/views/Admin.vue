<template>
  <div class="page">
    <h1 class="page-title">📊 后台管理 · 起名数据统计</h1>
    <p class="page-desc">仅管理员可见。统计起名生成次数、类型分布与用户规模。</p>

    <EmptyState v-if="!userStore.isAdmin" icon="🔒" text="需要管理员权限，请使用管理员账号登录">
      <el-button type="primary" round @click="$router.push('/login')">去登录</el-button>
    </EmptyState>

    <template v-else-if="stats">
      <div class="stat-grid">
        <div class="stat-card card">
          <p class="stat-num">{{ stats.stats?.total || 0 }}</p>
          <p class="stat-label">累计起名次数</p>
        </div>
        <div class="stat-card card">
          <p class="stat-num">{{ stats.userCount }}</p>
          <p class="stat-label">注册用户</p>
        </div>
        <div class="stat-card card">
          <p class="stat-num">{{ stats.favoriteCount }}</p>
          <p class="stat-label">云端收藏总数</p>
        </div>
        <div class="stat-card card">
          <p class="stat-num">{{ todayCount }}</p>
          <p class="stat-label">今日起名次数</p>
        </div>
      </div>

      <section class="block card">
        <h2 class="section-title">类型分布</h2>
        <div v-for="(cnt, type) in stats.stats?.byType || {}" :key="type" class="bar-row">
          <span class="bar-label">{{ typeLabel(type) }}</span>
          <div class="bar-track">
            <div class="bar-fill" :style="{ width: barWidth(cnt) }"></div>
          </div>
          <span class="bar-num">{{ cnt }}</span>
        </div>
        <p v-if="!Object.keys(stats.stats?.byType || {}).length" class="plain">暂无数据</p>
      </section>

      <section class="block card">
        <h2 class="section-title">用户列表</h2>
        <table class="user-table">
          <thead>
            <tr><th>用户名</th><th>角色</th><th>注册时间</th></tr>
          </thead>
          <tbody>
            <tr v-for="u in stats.users" :key="u.username">
              <td>{{ u.username }}</td>
              <td><el-tag size="small" :type="u.isAdmin ? 'success' : 'info'" effect="plain">{{ u.isAdmin ? '管理员' : '用户' }}</el-tag></td>
              <td>{{ new Date(u.createdAt).toLocaleString('zh-CN') }}</td>
            </tr>
          </tbody>
        </table>
      </section>
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import EmptyState from '@/components/EmptyState.vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const stats = ref(null)

const TYPE_LABELS = { baby: '宝宝起名', company: '公司起名', shop: '店铺起名', nickname: '网名生成', pet: '宠物起名', english: '英文起名' }
const typeLabel = (t) => TYPE_LABELS[t] || t

const todayCount = computed(() => stats.value?.stats?.byDay?.[new Date().toISOString().slice(0, 10)] || 0)
const maxCount = computed(() => Math.max(1, ...Object.values(stats.value?.stats?.byType || {})))
const barWidth = (cnt) => `${Math.round((cnt / maxCount.value) * 100)}%`

onMounted(async () => {
  if (!userStore.isAdmin) return
  try {
    stats.value = await userStore.fetchStats()
  } catch {
    /* 拉取失败时展示空态 */
  }
})
</script>

<style scoped>
.page-title {
  font-size: 28px;
  font-weight: 800;
}
.page-desc {
  margin: 10px 0 24px;
  color: #62647a;
}
.stat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}
.stat-card {
  padding: 24px;
  text-align: center;
}
.stat-num {
  font-size: 34px;
  font-weight: 800;
  color: #6558e8;
}
.stat-label {
  margin-top: 6px;
  font-size: 13px;
  color: #9295a7;
}
.block {
  margin-top: 18px;
  padding: 22px 26px;
}
.bar-row {
  display: grid;
  grid-template-columns: 90px 1fr 60px;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.bar-label {
  font-size: 13px;
  color: #62647a;
}
.bar-track {
  height: 12px;
  background: #f0f1f8;
  border-radius: 6px;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #6558e8, #a99cfb);
  border-radius: 6px;
}
.bar-num {
  font-size: 13px;
  color: #6558e8;
  font-weight: 700;
}
.user-table {
  width: 100%;
  border-collapse: collapse;
}
.user-table th,
.user-table td {
  text-align: left;
  padding: 12px 10px;
  font-size: 13px;
  color: #62647a;
  border-bottom: 1px solid #f0f1f8;
}
.plain {
  color: #9295a7;
  font-size: 13px;
}
</style>
