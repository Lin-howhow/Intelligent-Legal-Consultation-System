<script setup lang="ts">
import { reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '../../stores/auth'
import { isPhone, isValidPassword } from '../../utils/validate'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const form = reactive({ phone: '13900000000', password: '123456' })

function submit(role: 'USER' | 'ADMIN' = 'USER') {
  if (!isPhone(form.phone)) {
    ElMessage.warning('请输入正确的手机号')
    return
  }
  if (!isValidPassword(form.password)) {
    ElMessage.warning('密码长度至少 6 位')
    return
  }
  authStore.mockLogin(role)
  router.push((route.query.redirect as string) || (role === 'ADMIN' ? '/admin/dashboard' : '/qa'))
}
</script>

<template>
  <el-card shadow="never">
    <template #header>
      <strong>用户登录</strong>
    </template>
    <el-form label-position="top">
      <el-form-item label="手机号码">
        <el-input v-model="form.phone" maxlength="11" placeholder="请输入手机号" />
      </el-form-item>
      <el-form-item label="登录密码">
        <el-input v-model="form.password" show-password placeholder="请输入密码" />
      </el-form-item>
      <el-button class="full-width" type="primary" @click="submit('USER')">普通用户登录</el-button>
      <el-button class="full-width admin" @click="submit('ADMIN')">管理员演示登录</el-button>
      <div class="links">
        <router-link to="/register">还没有账号？去注册</router-link>
      </div>
    </el-form>
  </el-card>
</template>

<style scoped lang="scss">
.admin {
  margin: 12px 0 0;
}

.links {
  margin-top: 16px;
  text-align: center;
}
</style>
