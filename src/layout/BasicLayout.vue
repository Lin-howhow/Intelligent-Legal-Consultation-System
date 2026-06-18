<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import AppLogo from '../components/AppLogo.vue'
import DisclaimerBar from '../components/DisclaimerBar.vue'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const navItems = [
  { label: '首页', path: '/' },
  { label: '智能问答', path: '/qa' },
  { label: '知识库', path: '/knowledge' },
  { label: '案例匹配', path: '/cases/similarity' },
  { label: '文书生成', path: '/documents/create' },
  { label: '我的记录', path: '/records' },
]

const activePath = computed(() => router.currentRoute.value.path)

function logout() {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="layout">
    <header class="header">
      <AppLogo />
      <nav class="nav">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :class="{ active: activePath === item.path }"
          :to="item.path"
        >
          {{ item.label }}
        </router-link>
      </nav>
      <div class="actions">
        <el-button v-if="authStore.isAdmin" text @click="router.push('/admin/dashboard')">
          管理后台
        </el-button>
        <el-button v-if="authStore.isLoggedIn" text @click="router.push('/profile')">
          {{ authStore.user?.nickname || '个人中心' }}
        </el-button>
        <el-button v-if="authStore.isLoggedIn" @click="logout">退出</el-button>
        <el-button v-else type="primary" @click="router.push('/login')">登录</el-button>
      </div>
    </header>
    <main class="main">
      <router-view />
    </main>
    <DisclaimerBar />
  </div>
</template>

<style scoped lang="scss">
.layout {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
}

.header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  height: 64px;
  gap: 24px;
  align-items: center;
  padding: 0 28px;
  background: #fff;
  border-bottom: 1px solid #d8dee9;
}

.nav {
  display: flex;
  flex: 1;
  gap: 4px;
  align-items: center;
}

.nav a {
  padding: 8px 12px;
  color: #4b5563;
  border-radius: 8px;
}

.nav a.active,
.nav a.router-link-active {
  color: #1f6feb;
  background: #edf5ff;
}

.actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.main {
  width: min(1180px, calc(100% - 40px));
  flex: 1;
  margin: 24px auto;
}
</style>
