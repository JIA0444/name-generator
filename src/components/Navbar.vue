<template>
  <header class="navbar">
    <div class="navbar-inner">
      <router-link to="/" class="brand">
        <span class="brand-logo">名</span>
        <span class="brand-name">名有灵犀</span>
      </router-link>
      <nav class="nav-links" :class="{ open: menuOpen }">
        <router-link v-for="link in links" :key="link.to" :to="link.to" class="nav-link" @click="menuOpen = false">
          {{ link.label }}
        </router-link>
      </nav>
      <div class="nav-actions">
        <router-link v-if="userStore.isAdmin" to="/admin" class="icon-btn" title="后台管理">📊</router-link>
        <router-link to="/history" class="icon-btn" title="历史记录">🕘</router-link>
        <router-link to="/compare" class="icon-btn" title="名字对比">⚖️</router-link>
        <router-link to="/favorites" class="icon-btn fav" title="我的收藏">
          ⭐<span v-if="favCount" class="badge">{{ favCount }}</span>
        </router-link>
        <router-link v-if="!userStore.isLoggedIn" to="/login" class="login-btn">登录</router-link>
        <el-dropdown v-else @command="onUserCommand">
          <span class="login-btn user">👤 {{ userStore.user.username }}</span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <button class="menu-toggle" @click="menuOpen = !menuOpen">☰</button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useNameStore } from '@/stores/name'
import { useUserStore } from '@/stores/user'

const store = useNameStore()
const userStore = useUserStore()
const menuOpen = ref(false)
const favCount = computed(() => store.favorites.length)

function onUserCommand(cmd) {
  if (cmd === 'logout') {
    userStore.logout()
    ElMessage.success('已退出登录')
  }
}

const links = [
  { to: '/', label: '首页' },
  { to: '/baby', label: '宝宝起名' },
  { to: '/company', label: '公司起名' },
  { to: '/shop', label: '店铺起名' },
  { to: '/nickname', label: '网名生成' },
  { to: '/pet', label: '宠物起名' },
  { to: '/english', label: '英文起名' }
]
</script>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #eef0f7;
}
.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 24px;
  display: flex;
  align-items: center;
  gap: 24px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  font-size: 18px;
}
.brand-logo {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, #6558e8, #a99cfb);
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 16px;
}
.nav-links {
  display: flex;
  gap: 4px;
  flex: 1;
}
.nav-link {
  padding: 8px 14px;
  border-radius: 10px;
  color: #62647a;
  font-size: 14px;
  transition: all 0.2s;
}
.nav-link:hover {
  color: #6558e8;
  background: #f0eefe;
}
.nav-link.router-link-exact-active {
  color: #6558e8;
  background: #eeecfd;
  font-weight: 600;
}
.nav-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.icon-btn {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: #f5f6fb;
  transition: all 0.2s;
}
.icon-btn:hover {
  background: #eeecfd;
  transform: translateY(-2px);
}
.badge {
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  background: #6558e8;
  color: #fff;
  font-size: 11px;
  display: grid;
  place-items: center;
  padding: 0 4px;
}
.menu-toggle {
  display: none;
  border: none;
  background: #f5f6fb;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  font-size: 18px;
  cursor: pointer;
}
.login-btn {
  padding: 8px 16px;
  border-radius: 10px;
  background: linear-gradient(135deg, #6558e8, #8677f2);
  color: #fff;
  font-size: 13px;
  cursor: pointer;
  border: none;
}
.login-btn.user {
  background: #f0eefe;
  color: #6558e8;
}
@media (max-width: 900px) {
  .nav-links {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #fff;
    flex-direction: column;
    padding: 12px;
    border-bottom: 1px solid #eef0f7;
    display: none;
  }
  .nav-links.open {
    display: flex;
  }
  .menu-toggle {
    display: block;
  }
}
</style>
