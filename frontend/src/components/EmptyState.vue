<script setup lang="ts">
defineProps<{
  text?: string
}>()
</script>

<template>
  <el-empty :description="text || '暂无数据'" />
</template>
