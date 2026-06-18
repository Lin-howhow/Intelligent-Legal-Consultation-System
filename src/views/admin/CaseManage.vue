<script setup lang="ts">
import PageHeader from '../../components/PageHeader.vue'

const cases = [
  { id: 1, caseNo: '(2024)京0105民初200号', court: '北京市朝阳区人民法院', judgeDate: '2024-05-16' },
]
</script>

<template>
  <div class="page">
    <PageHeader title="案例管理" description="管理员维护案例数据，支持批量导入导出并同步检索库。" />
    <section class="page-panel">
      <div class="toolbar">
        <el-button type="primary">新增案例</el-button>
        <el-button>批量导入</el-button>
        <el-button>导出</el-button>
      </div>
      <el-table :data="cases" style="margin-top: 16px">
        <el-table-column prop="caseNo" label="案号" />
        <el-table-column prop="court" label="法院" />
        <el-table-column prop="judgeDate" label="判决日期" />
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
