<template>
  <div class="app-shell">
    <Navbar />
    <main>
      <router-view v-slot="{ Component }">
        <component :is="Component" />
      </router-view>
    </main>
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <span class="logo">名</span>
          <div>
            <p class="title">名有灵犀 · AI 智能起名</p>
            <p class="sub">智能化 · 个性化 · 多场景起名服务平台</p>
          </div>
        </div>
        <div class="footer-links">
          <router-link to="/baby">宝宝起名</router-link>
          <router-link to="/company">公司起名</router-link>
          <router-link to="/favorites">我的收藏</router-link>
          <router-link to="/history">历史记录</router-link>
        </div>
        <p class="disclaimer">
          本站名字解析与评分仅供起名参考与传统文化娱乐，不构成任何科学预测或专业建议。
        </p>
        <p class="copyright">© 2026 名有灵犀 · 项目版本 V1.0</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
main {
  flex: 1;
}
.footer {
  background: #fff;
  border-top: 1px solid #eef0f7;
  margin-top: 40px;
}
.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.footer-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}
.logo {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, #6558e8, #a99cfb);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 800;
}
.title {
  font-weight: 700;
}
.sub {
  font-size: 12px;
  color: #9295a7;
}
.footer-links {
  display: flex;
  gap: 18px;
  font-size: 13px;
  color: #62647a;
}
.footer-links a:hover {
  color: #6558e8;
}
.disclaimer,
.copyright {
  font-size: 12px;
  color: #9295a7;
}
</style>
