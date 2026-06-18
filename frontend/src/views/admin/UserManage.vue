<script setup lang="ts">
import PageHeader from '../../components/PageHeader.vue'

const users = [
  { id: 1, phone: '13800000000', nickname: '系统管理员', role: 'ADMIN', status: 'ENABLED' },
  { id: 2, phone: '13900000000', nickname: '普通用户', role: 'USER', status: 'ENABLED' },
]
</script>

<template>
  <div class="page">
    <PageHeader title="用户管理" description="分页查看注册用户，支持禁用、解封和模糊搜索。" />
    <section class="page-panel">
      <div class="toolbar">
        <el-input placeholder="手机号 / 昵称" style="width: 280px" />
        <el-button type="primary">搜索</el-button>
      </div>
      <el-table :data="users" style="margin-top: 16px">
        <el-table-column prop="phone" label="手机号" />
        <el-table-column prop="nickname" label="昵称" />
        <el-table-column prop="role" label="角色" />
        <el-table-column prop="status" label="状态" />
        <el-table-column label="操作">
          <template #default>
            <el-button text type="warning">禁用</el-button>
            <el-button text type="success">解封</el-button>
          </template>
        </el-table-column>
      </el-table>
    </section>
  </div>
</template>
