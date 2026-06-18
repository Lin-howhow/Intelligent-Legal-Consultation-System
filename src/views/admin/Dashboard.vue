<script setup lang="ts">
import PageHeader from '../../components/PageHeader.vue'

const stats = [
  { label: '注册用户', value: 128 },
  { label: '法条数量', value: 2456 },
  { label: '案例数量', value: 860 },
  { label: '今日问答', value: 42 },
]
</script>

<template>
  <div class="page">
    <PageHeader title="管理后台" description="展示系统运行基础统计数据。" />
    <section class="page-grid">
      <el-card v-for="item in stats" :key="item.label" shadow="never">
        <p class="muted">{{ item.label }}</p>
        <strong class="stat">{{ item.value }}</strong>
      </el-card>
    </section>
  </div>
</template>

<style scoped>
.stat {
  font-size: 32px;
}
</style>
