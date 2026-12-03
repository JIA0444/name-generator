<template>
  <div class="page">
    <h1 class="page-title">👶 宝宝起名</h1>
    <p class="page-desc">根据姓氏、性别、风格与寓意期望，为宝宝生成不少于 20 个名字，并附拼音与解析。</p>
    <ScenarioForm type="baby" :fields="fields" :defaults="defaults" submit-label="为宝宝起名" />
    <div class="tips card">
      <h3>起名小贴士</h3>
      <ul>
        <li>可填写「指定用字」让名字包含期望的汉字，「避免用字」排除不喜欢的字。</li>
        <li>出生日期为选填项，仅用于记录，不影响名字生成。</li>
        <li>所有名字解析仅供传统文化参考，不具有科学预测性质。</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import ScenarioForm from '@/components/ScenarioForm.vue'

const route = useRoute()

const fields = [
  { key: 'surname', label: '姓氏', type: 'input', required: true, placeholder: '如：林' },
  { key: 'gender', label: '性别', type: 'select', required: true, options: ['男孩', '女孩', '不限'], placeholder: '请选择' },
  { key: 'birthday', label: '出生日期', type: 'date', placeholder: '选填' },
  { key: 'charCount', label: '名字字数', type: 'select', options: ['两字', '三字', '不限'], placeholder: '默认不限' },
  { key: 'style', label: '名字风格', type: 'select', options: ['古风', '现代', '诗意', '大气'], placeholder: '默认不限' },
  { key: 'wish', label: '寓意要求', type: 'select', options: ['平安', '智慧', '健康', '成功'], placeholder: '默认不限' },
  { key: 'mustChars', label: '指定用字', type: 'input', placeholder: '选填，如：睿、安' },
  { key: 'avoidChars', label: '避免用字', type: 'input', placeholder: '选填，如：刚、强' }
]

const defaults = {
  surname: typeof route.query.surname === 'string' ? route.query.surname : '',
  gender: '不限',
  charCount: '不限'
}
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
.tips {
  margin-top: 24px;
  padding: 22px 26px;
}
.tips h3 {
  margin-bottom: 10px;
}
.tips li {
  margin-left: 18px;
  color: #62647a;
  font-size: 13px;
  line-height: 2;
}
</style>
