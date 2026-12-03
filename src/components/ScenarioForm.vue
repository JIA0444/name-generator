<template>
  <div class="scenario-form card">
    <el-form label-position="top" @submit.prevent>
      <div class="field-grid">
        <el-form-item v-for="field in fields" :key="field.key" :label="field.label + (field.required ? ' *' : '')">
          <el-select
            v-if="field.type === 'select'"
            v-model="form[field.key]"
            :placeholder="field.placeholder || '请选择'"
            clearable
            style="width: 100%"
          >
            <el-option
              v-for="opt in field.options"
              :key="typeof opt === 'object' ? opt.value : opt"
              :label="typeof opt === 'object' ? opt.label : opt"
              :value="typeof opt === 'object' ? opt.value : opt"
            />
          </el-select>
          <el-date-picker
            v-else-if="field.type === 'date'"
            v-model="form[field.key]"
            type="date"
            value-format="YYYY-MM-DD"
            :placeholder="field.placeholder || '选择日期'"
            style="width: 100%"
          />
          <el-input
            v-else
            v-model="form[field.key]"
            :placeholder="field.placeholder || '请输入'"
            clearable
          />
          <p v-if="errors[field.key]" class="field-error">{{ errors[field.key] }}</p>
        </el-form-item>
      </div>
      <div class="form-actions">
        <el-button type="primary" size="large" round :loading="store.loading" @click="submit">
          ✨ {{ submitLabel }}
        </el-button>
        <el-button size="large" round @click="reset">重置</el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useNameStore } from '@/stores/name'
import { validator } from '@/utils/validator'

const props = defineProps({
  type: { type: String, required: true },
  fields: { type: Array, required: true },
  submitLabel: { type: String, default: '智能生成名字' },
  defaults: { type: Object, default: () => ({}) }
})

const router = useRouter()
const store = useNameStore()
const form = reactive({})
const errors = reactive({})

watch(
  () => props.defaults,
  (val) => Object.assign(form, val),
  { immediate: true, deep: true }
)

function reset() {
  props.fields.forEach((f) => (form[f.key] = props.defaults?.[f.key] ?? ''))
  Object.keys(errors).forEach((k) => delete errors[k])
}

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  for (const field of props.fields) {
    const value = form[field.key]
    if (field.required && validator.required(value, field.label)) {
      errors[field.key] = `请填写${field.label}`
      continue
    }
    if (field.key === 'surname' && value) {
      const msg = validator.surname(value)
      if (msg) errors[field.key] = msg
    }
    if ((field.key === 'mustChars' || field.key === 'avoidChars') && value) {
      const msg = validator.charList(value)
      if (msg) errors[field.key] = msg
    }
  }
  return Object.keys(errors).length === 0
}

async function submit() {
  if (!validate()) {
    ElMessage.warning('请检查表单填写内容')
    return
  }
  const options = {}
  props.fields.forEach((f) => {
    if (form[f.key] !== undefined && form[f.key] !== '') options[f.key] = form[f.key]
  })
  // 用字参数拆分为单字数组（供引擎过滤）
  if (options.mustChars) options.mustChars = validator.splitChars(options.mustChars).join('')
  if (options.avoidChars) options.avoidChars = validator.splitChars(options.avoidChars).join('')
  const items = await store.generate(props.type, options)
  if (items.length) {
    router.push('/result')
  } else {
    ElMessage.error(store.errorMsg || '生成失败，请稍后重试')
  }
}
</script>

<style scoped>
.scenario-form {
  padding: 28px;
}
.field-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 8px 24px;
}
.field-error {
  color: #f56c6c;
  font-size: 12px;
  margin-top: 4px;
}
.form-actions {
  margin-top: 12px;
  display: flex;
  gap: 12px;
}
</style>
