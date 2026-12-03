<template>
  <div class="name-card card">
    <div class="card-top">
      <div class="name-wrap">
        <h3 class="name">{{ item.name }}</h3>
        <p v-if="item.pinyin" class="pinyin">{{ item.pinyin }}</p>
      </div>
      <div class="score" :class="scoreClass">{{ item.score }}<small>分</small></div>
    </div>
    <div class="tags">
      <el-tag v-if="item.style" size="small" effect="plain" type="info">{{ item.style }}</el-tag>
      <el-tag v-if="item.wish" size="small" effect="plain" type="success">{{ item.wish }}</el-tag>
      <el-tag v-if="item.typeLabel" size="small" effect="plain">{{ item.typeLabel }}</el-tag>
    </div>
    <p class="meaning">{{ item.meaning }}</p>
    <div class="actions">
      <el-button size="small" type="primary" plain @click="$emit('detail', item)">查看详情</el-button>
      <el-button size="small" :type="faved ? 'warning' : 'info'" plain @click="$emit('favorite', item)">
        {{ faved ? '已收藏' : '收藏' }}
      </el-button>
      <el-button size="small" plain @click="$emit('copy', item)">复制</el-button>
      <el-button size="small" :type="compared ? 'success' : 'info'" plain @click="$emit('compare', item)">
        {{ compared ? '已加入对比' : '对比' }}
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  item: { type: Object, required: true },
  faved: Boolean,
  compared: Boolean
})
defineEmits(['detail', 'favorite', 'copy', 'compare'])

const scoreClass = computed(() => (props.item.score >= 90 ? 'high' : props.item.score >= 85 ? 'mid' : 'low'))
</script>

<style scoped>
.name-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}
.name {
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #25263a;
}
.pinyin {
  font-size: 12px;
  color: #9295a7;
  margin-top: 4px;
}
.score {
  font-size: 20px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 10px;
}
.score.high {
  color: #35b88a;
  background: #e9f8f2;
}
.score.mid {
  color: #6558e8;
  background: #eeecfd;
}
.score.low {
  color: #e8935a;
  background: #fdf1e8;
}
.score small {
  font-size: 11px;
  margin-left: 2px;
}
.tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.meaning {
  font-size: 13px;
  color: #62647a;
  line-height: 1.7;
  flex: 1;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
</style>
