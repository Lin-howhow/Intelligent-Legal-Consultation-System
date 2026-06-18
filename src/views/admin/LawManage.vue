<script setup lang="ts">
import PageHeader from '../../components/PageHeader.vue'

const laws = [
  { id: 1, lawName: '劳动合同法', articleNo: '第三十条', chapter: '劳动报酬' },
]
</script>

<template>
  <div class="page">
    <PageHeader title="法条管理" description="管理员维护法条数据，后续支持 Excel 批量导入并同步 ES。" />
    <section class="page-panel">
      <div class="toolbar">
        <el-button type="primary">新增法条</el-button>
        <el-button>批量导入</el-button>
      </div>
      <el-table :data="laws" style="margin-top: 16px">
        <el-table-column prop="lawName" label="法律名称" />
        <el-table-column prop="articleNo" label="法条编号" />
        <el-table-column prop="chapter" label="章节" />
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
