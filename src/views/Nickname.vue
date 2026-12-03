<template>
  <div class="page">
    <h1 class="page-title">💬 网名生成</h1>
    <p class="page-desc">生成个性化网名，覆盖文艺、个性、古风、简约、沙雕等多种风格。</p>
    <ScenarioForm type="nickname" :fields="fields" submit-label="生成网名" />
  </div>
</template>

<script setup>
import ScenarioForm from '@/components/ScenarioForm.vue'

const fields = [
  { key: 'style', label: '网名风格', type: 'select', required: true, options: ['文艺', '个性', '可爱', '古风', '简约', '沙雕'], placeholder: '请选择' },
  { key: 'keyword', label: '偏好关键词', type: 'input', placeholder: '选填，如：风、月' }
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
