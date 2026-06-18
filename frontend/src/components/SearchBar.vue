<script setup lang="ts">
const model = defineModel<string>({ default: '' })

defineProps<{
  placeholder?: string
}>()

const emit = defineEmits<{
  search: []
}>()
</script>

<template>
  <div class="search-bar">
    <el-input
      v-model="model"
      clearable
      :placeholder="placeholder || '请输入关键词'"
      @keyup.enter="emit('search')"
    />
    <el-button type="primary" @click="emit('search')">搜索</el-button>
  </div>
</template>

<style scoped lang="scss">
.search-bar {
  display: flex;
  gap: 10px;
  width: min(680px, 100%);
}
</style>
