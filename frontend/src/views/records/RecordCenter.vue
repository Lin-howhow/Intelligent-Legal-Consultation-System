<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '../../components/PageHeader.vue'

const active = ref('qa')
const records = [
  { type: 'qa', title: '公司拖欠工资如何维权？', time: '2026-06-19 01:30' },
  { type: 'case', title: '劳动纠纷相似案例检索', time: '2026-06-19 01:22' },
  { type: 'doc', title: '生成民事起诉状', time: '2026-06-19 01:20' },
]
</script>

<template>
  <div class="page">
    <PageHeader title="咨询记录中心" description="统一归集问答、案例检索和文书生成记录。" />
    <section class="page-panel">
      <el-tabs v-model="active">
        <el-tab-pane label="问答记录" name="qa" />
        <el-tab-pane label="案例记录" name="case" />
        <el-tab-pane label="文书记录" name="doc" />
      </el-tabs>
      <el-timeline>
        <el-timeline-item
          v-for="item in records.filter((record) => record.type === active)"
          :key="item.title"
          :timestamp="item.time"
        >
          {{ item.title }}
          <el-button text type="danger">删除</el-button>
        </el-timeline-item>
      </el-timeline>
    </section>
  </div>
</template>
