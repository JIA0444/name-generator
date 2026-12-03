<template>
  <div class="page">
    <h1 class="page-title">🐱 宠物起名</h1>
    <p class="page-desc">根据宠物种类与性格，生成软萌可爱、叫起来顺口的名字。</p>
    <ScenarioForm type="pet" :fields="fields" submit-label="为宠物起名" />
  </div>
</template>

<script setup>
import ScenarioForm from '@/components/ScenarioForm.vue'

const fields = [
  { key: 'animal', label: '宠物种类', type: 'select', required: true, options: [{ label: '猫咪', value: 'cat' }, { label: '狗狗', value: 'dog' }], placeholder: '请选择' },
  { key: 'character', label: '性格特点', type: 'input', placeholder: '选填，如：粘人、调皮' }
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
