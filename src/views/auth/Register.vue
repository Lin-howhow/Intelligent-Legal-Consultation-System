<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '../../stores/auth'
import { isPhone, isValidPassword } from '../../utils/validate'

const router = useRouter()
const authStore = useAuthStore()
const form = reactive({ phone: '', code: '123456', password: '' })

function submit() {
  if (!isPhone(form.phone)) return ElMessage.warning('请输入正确的手机号')
  if (!isValidPassword(form.password)) return ElMessage.warning('密码长度至少 6 位')
  authStore.mockLogin('USER')
  router.push('/qa')
}
</script>

<template>
  <el-card shadow="never">
    <template #header>
      <strong>用户注册</strong>
    </template>
    <el-form label-position="top">
      <el-form-item label="手机号码">
        <el-input v-model="form.phone" maxlength="11" placeholder="请输入手机号" />
      </el-form-item>
      <el-form-item label="短信验证码">
        <el-input v-model="form.code" placeholder="测试环境默认 123456" />
      </el-form-item>
      <el-form-item label="登录密码">
        <el-input v-model="form.password" show-password placeholder="至少 6 位" />
      </el-form-item>
      <el-button class="full-width" type="primary" @click="submit">注册并进入系统</el-button>
      <div class="links">
        <router-link to="/login">已有账号？去登录</router-link>
      </div>
    </el-form>
  </el-card>
</template>

<style scoped lang="scss">
.links {
  margin-top: 16px;
  text-align: center;
}
</style>
