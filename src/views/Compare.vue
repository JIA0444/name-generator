<template>
  <div class="page">
    <div class="head">
      <div>
        <h1 class="page-title">⚖️ 名字对比</h1>
        <p class="page-desc">选择 2-4 个名字横向对比，帮助你做出选择。</p>
      </div>
      <el-button type="danger" plain round :disabled="!store.compareList.length" @click="store.clearCompare()">
        清空对比
      </el-button>
    </div>

    <template v-if="store.compareList.length >= 2">
      <div class="compare-table card">
        <table>
          <thead>
            <tr>
              <th class="label-col">对比项</th>
              <th v-for="item in store.compareList" :key="item.id">
                <div class="th-name">{{ item.name }}</div>
                <el-button size="small" text type="danger" @click="store.toggleCompare(item)">移除</el-button>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="label-col">拼音读音</td>
              <td v-for="item in store.compareList" :key="item.id">{{ item.pinyin || '—' }}</td>
            </tr>
            <tr>
              <td class="label-col">名字寓意</td>
              <td v-for="item in store.compareList" :key="item.id">{{ item.meaning }}</td>
            </tr>
            <tr>
              <td class="label-col">字形特点</td>
              <td v-for="item in store.compareList" :key="item.id">
                {{ (item.name || '').length }} 字 {{ (item.name || '').length <= 2 ? '· 简洁端正' : '· 错落有致' }}
              </td>
            </tr>
            <tr>
              <td class="label-col">名字风格</td>
              <td v-for="item in store.compareList" :key="item.id">
                <el-tag size="small" effect="plain">{{ item.style || '—' }}</el-tag>
              </td>
            </tr>
            <tr>
              <td class="label-col">推荐评分</td>
              <td v-for="item in store.compareList" :key="item.id">
                <span class="score">{{ item.score }} 分</span>
              </td>
            </tr>
            <tr>
              <td class="label-col">操作</td>
              <td v-for="item in store.compareList" :key="item.id">
                <el-button size="small" type="primary" plain @click="goDetail(item)">查看详情</el-button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="compare-tip">💡 提示：评分仅供起名参考，最重要的还是名字是否合乎你的心意与家庭期望。</p>
    </template>

    <EmptyState v-else icon="⚖️" text="请先选择至少 2 个名字加入对比">
      <el-button type="primary" round @click="$router.push('/result')">去挑选名字</el-button>
    </EmptyState>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import { useNameStore } from '@/stores/name'

const router = useRouter()
const store = useNameStore()

function goDetail(item) {
  store.setDetail(item)
  router.push('/detail')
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
.compare-table {
  margin-top: 20px;
  padding: 8px;
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  min-width: 640px;
}
th,
td {
  padding: 16px 18px;
  text-align: left;
  font-size: 13px;
  color: #62647a;
  line-height: 1.8;
  border-bottom: 1px solid #f0f1f8;
  vertical-align: top;
}
thead th {
  background: #faf9fe;
}
.label-col {
  width: 110px;
  font-weight: 700;
  color: #25263a;
}
.th-name {
  font-size: 18px;
  font-weight: 800;
  color: #25263a;
}
.score {
  color: #6558e8;
  font-weight: 700;
}
.compare-tip {
  margin-top: 14px;
  font-size: 13px;
  color: #9295a7;
}
</style>
