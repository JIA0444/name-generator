<template>
  <div class="page">
    <h1 class="page-title">🏪 店铺起名</h1>
    <p class="page-desc">根据店铺类型与经营特色，生成温馨好记、有小店气质的名称。</p>
    <ScenarioForm type="shop" :fields="fields" submit-label="生成店铺名称" />
  </div>
</template>

<script setup>
import ScenarioForm from '@/components/ScenarioForm.vue'

const fields = [
  { key: 'category', label: '店铺类型', type: 'select', required: true, options: ['餐饮', '电商', '文化', '教育', '医疗健康', '其他'], placeholder: '请选择' },
  { key: 'feature', label: '经营特色', type: 'input', placeholder: '选填，如：手作、烘焙' }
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
