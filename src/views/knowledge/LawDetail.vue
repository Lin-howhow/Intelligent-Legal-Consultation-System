<script setup lang="ts">
import PageHeader from '../../components/PageHeader.vue'
</script>

<template>
  <div class="page">
    <PageHeader title="法条详情" description="展示法条编号、章节、正文、生效日期和发布部门。" />
    <section class="page-panel">
      <el-descriptions border :column="1">
        <el-descriptions-item label="法律名称">中华人民共和国劳动合同法</el-descriptions-item>
        <el-descriptions-item label="法条编号">第三十条</el-descriptions-item>
        <el-descriptions-item label="章节">劳动报酬</el-descriptions-item>
        <el-descriptions-item label="生效日期">2013-07-01</el-descriptions-item>
        <el-descriptions-item label="发布部门">全国人大常委会</el-descriptions-item>
      </el-descriptions>
      <h3>条款正文</h3>
      <p>用人单位应当按照劳动合同约定和国家规定，向劳动者及时足额支付劳动报酬。</p>
    </section>
  </div>
</template>
