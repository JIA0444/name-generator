<template>
  <div class="page">
    <h1 class="page-title">🌍 英文起名</h1>
    <p class="page-desc">生成英文名并提供音译、词源与中文含义解析。</p>
    <ScenarioForm type="english" :fields="fields" submit-label="生成英文名" />
  </div>
</template>

<script setup>
import ScenarioForm from '@/components/ScenarioForm.vue'

const fields = [
  { key: 'gender', label: '性别', type: 'select', required: true, options: ['男孩', '女孩', '不限'], placeholder: '请选择' },
  { key: 'style', label: '名字风格', type: 'select', options: ['经典', '现代', '清新', '优雅', '大气'], placeholder: '默认不限' }
]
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
</style>
