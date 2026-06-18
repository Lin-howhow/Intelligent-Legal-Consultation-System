<script setup lang="ts">
import PageHeader from '../../components/PageHeader.vue'
</script>

<template>
  <div class="page">
    <PageHeader title="案例详情" description="展示案号、法院、判决日期、案情摘要、判决结果和关联法条。" />
    <section class="page-panel">
      <el-descriptions border :column="1">
        <el-descriptions-item label="案号">(2024)京0105民初200号</el-descriptions-item>
        <el-descriptions-item label="审理法院">北京市朝阳区人民法院</el-descriptions-item>
        <el-descriptions-item label="判决日期">2024-05-16</el-descriptions-item>
        <el-descriptions-item label="判决结果">支持部分工资请求</el-descriptions-item>
      </el-descriptions>
      <h3>案情摘要</h3>
      <p>员工主张拖欠工资，法院结合考勤、聊天记录、银行流水认定工资支付事实。</p>
      <h3>关联法条</h3>
      <el-tag>劳动合同法 第三十条</el-tag>
    </section>
  </div>
</template>
