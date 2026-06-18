<script setup lang="ts">
import PageHeader from '../../components/PageHeader.vue'

const documents = [
  { id: 1, title: '劳动纠纷民事起诉状', type: '民事起诉状', createTime: '2026-06-19 01:20' },
  { id: 2, title: '个人借条', type: '借条', createTime: '2026-06-18 22:10' },
]
</script>

<template>
  <div class="page">
    <PageHeader title="我的文书" description="保存用户生成过的文书，支持预览、重命名、下载和删除。" />
    <section class="page-panel">
      <el-table :data="documents">
        <el-table-column prop="title" label="文书标题" />
        <el-table-column prop="type" label="类型" width="160" />
        <el-table-column prop="createTime" label="生成时间" width="190" />
        <el-table-column label="操作" width="220">
          <template #default>
            <el-button text type="primary">预览</el-button>
            <el-button text>下载</el-button>
            <el-button text type="danger">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>
  </div>
</template>
