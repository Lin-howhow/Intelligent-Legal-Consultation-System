<script setup lang="ts">
import PageHeader from '../../components/PageHeader.vue'
import { useAuthStore } from '../../stores/auth'

const authStore = useAuthStore()
</script>

<template>
  <div class="page">
    <PageHeader title="个人中心" description="维护昵称、头像和登录密码，当前为前端原型展示。" />
    <section class="page-panel">
      <el-descriptions border :column="1">
        <el-descriptions-item label="昵称">{{ authStore.user?.nickname }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ authStore.user?.phone }}</el-descriptions-item>
        <el-descriptions-item label="角色">{{ authStore.user?.role }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ authStore.user?.status }}</el-descriptions-item>
      </el-descriptions>
      <el-button class="edit" type="primary">编辑资料</el-button>
    </section>
  </div>
</template>

<style scoped>
.edit {
  margin-top: 16px;
}
</style>
