<template>
  <div class="page login-page">
    <div class="login-card card">
      <h1 class="title">{{ isRegister ? '注册账号' : '登录' }}</h1>
      <p class="sub">登录后可云端同步收藏，多端共享心仪名字</p>
      <el-form label-position="top" @submit.prevent>
        <el-form-item label="用户名">
          <el-input v-model="username" placeholder="2-20 位字母/数字/汉字" maxlength="20" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="password" type="password" show-password placeholder="至少 6 位" maxlength="32" />
        </el-form-item>
        <el-button type="primary" size="large" round style="width: 100%" :loading="loading" @click="submit">
          {{ isRegister ? '注册并登录' : '登录' }}
        </el-button>
      </el-form>
      <p class="switch">
        {{ isRegister ? '已有账号？' : '还没有账号？' }}
        <a @click="isRegister = !isRegister">{{ isRegister ? '去登录' : '立即注册' }}</a>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()
const username = ref('')
const password = ref('')
const isRegister = ref(false)
const loading = ref(false)

async function submit() {
  if (!username.value.trim() || password.value.length < 6) {
    ElMessage.warning('请输入用户名和至少 6 位密码')
    return
  }
  loading.value = true
  try {
    if (isRegister.value) await userStore.register(username.value.trim(), password.value)
    else await userStore.login(username.value.trim(), password.value)
    ElMessage.success(isRegister.value ? '注册成功，已登录' : '登录成功')
    router.push('/favorites')
  } catch (e) {
    ElMessage.error(e?.response?.data?.error || '操作失败，请稍后重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
}
.login-card {
  width: 100%;
  max-width: 420px;
  padding: 36px 32px;
}
.title {
  font-size: 26px;
  font-weight: 800;
}
.sub {
  margin: 8px 0 24px;
  color: #9295a7;
  font-size: 13px;
}
.switch {
  margin-top: 18px;
  text-align: center;
  font-size: 13px;
  color: #9295a7;
}
.switch a {
  color: #6558e8;
  cursor: pointer;
  font-weight: 600;
}
</style>
