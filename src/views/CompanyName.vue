<template>
  <div class="page">
    <h1 class="page-title">🏢 公司起名</h1>
    <p class="page-desc">根据行业与经营特色生成朗朗上口、便于传播的公司名称。</p>
    <ScenarioForm type="company" :fields="fields" submit-label="生成公司名称" />
  </div>
</template>

<script setup>
import ScenarioForm from '@/components/ScenarioForm.vue'

const fields = [
  { key: 'industry', label: '所属行业', type: 'select', required: true, options: ['科技', '电商', '餐饮', '教育', '文化', '金融', '医疗健康', '其他'], placeholder: '请选择' },
  { key: 'keyword', label: '品牌关键词', type: 'input', placeholder: '选填，如：云、创' },
  { key: 'suffix', label: '公司后缀', type: 'select', options: ['科技有限公司', '网络科技有限公司', '信息技术有限公司', '实业有限公司', '控股集团有限公司'], placeholder: '默认智能匹配' }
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
