<template>
  <div class="empty-box">
    <div class="empty-icon">{{ icon }}</div>
    <p class="empty-text">{{ text }}</p>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  icon: { type: String, default: '🌸' },
  text: { type: String, default: '暂无数据' }
})
</script>

<style scoped>
.empty-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 60px 20px;
  background: #fff;
  border-radius: 16px;
}
.empty-icon {
  font-size: 44px;
}
.empty-text {
  color: #9295a7;
  font-size: 14px;
}
</style>
