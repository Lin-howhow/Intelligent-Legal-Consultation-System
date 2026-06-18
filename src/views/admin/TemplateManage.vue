<script setup lang="ts">
import PageHeader from '../../components/PageHeader.vue'

const templates = [
  { id: 1, templateName: '民事起诉状', variableCount: 8 },
  { id: 2, templateName: '劳动合同', variableCount: 12 },
  { id: 3, templateName: '个人借条', variableCount: 6 },
]
</script>

<template>
  <div class="page">
    <PageHeader title="文书模板管理" description="维护模板内容和变量占位符，例如 {{ 原告姓名 }}。" />
    <section class="page-panel">
      <el-button type="primary">新增模板</el-button>
      <el-table :data="templates" style="margin-top: 16px">
        <el-table-column prop="templateName" label="模板名称" />
        <el-table-column prop="variableCount" label="变量数量" />
        <el-table-column label="操作">
          <template #default>
            <el-button text type="primary">编辑</el-button>
            <el-button text type="danger">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>
  </div>
</template>
