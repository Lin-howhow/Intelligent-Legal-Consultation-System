<script setup lang="ts">
import { useRouter } from 'vue-router'
import AppLogo from '../components/AppLogo.vue'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const menus = [
  { label: '数据概览', path: '/admin/dashboard' },
  { label: '用户管理', path: '/admin/users' },
  { label: '法条管理', path: '/admin/laws' },
  { label: '案例管理', path: '/admin/cases' },
  { label: '模板管理', path: '/admin/templates' },
]

function logout() {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <AppLogo />
      <nav>
        <router-link v-for="item in menus" :key="item.path" :to="item.path">
          {{ item.label }}
        </router-link>
      </nav>
    </aside>
    <section class="workspace">
      <header class="topbar">
        <el-button text @click="router.push('/')">返回用户端</el-button>
        <div>
          <span>{{ authStore.user?.nickname || '管理员' }}</span>
          <el-button text @click="logout">退出</el-button>
        </div>
      </header>
      <main class="content">
        <router-view />
      </main>
    </section>
  </div>
</template>

<style scoped lang="scss">
.admin-layout {
  display: grid;
  min-height: 100vh;
  grid-template-columns: 232px 1fr;
}

.sidebar {
  padding: 20px;
  background: #fff;
  border-right: 1px solid #d8dee9;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 28px;
}

nav a {
  padding: 10px 12px;
  color: #4b5563;
  border-radius: 8px;
}

nav a.router-link-active {
  color: #1f6feb;
  background: #edf5ff;
}

.workspace {
  min-width: 0;
}

.topbar {
  display: flex;
  height: 64px;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: #fff;
  border-bottom: 1px solid #d8dee9;
}

.content {
  padding: 24px;
}
</style>
