import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { loginApi, registerApi } from '../api/auth'
import type { LoginParams } from '../api/auth'
import { clearToken, getToken, setToken } from '../utils/auth'
import type { UserInfo } from '../types/user'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(getToken() || '')
  const user = ref<UserInfo | null>(null)
  const isLoggedIn = computed(() => Boolean(token.value))
  const isAdmin = computed(() => user.value?.role === 'ADMIN')

  async function login(params: LoginParams) {
    const result = await loginApi(params)
    token.value = result.token
    user.value = result.user
    setToken(result.token)
  }

  async function register(params: { phone: string; password: string; code: string }) {
    const result = await registerApi(params)
    token.value = result.token
    user.value = result.user
    setToken(result.token)
  }

  function mockLogin(role: 'USER' | 'ADMIN' = 'USER') {
    token.value = `mock-${role.toLowerCase()}-token`
    user.value = {
      id: role === 'ADMIN' ? 1 : 2,
      phone: role === 'ADMIN' ? '13800000000' : '13900000000',
      nickname: role === 'ADMIN' ? '系统管理员' : '普通用户',
      role,
      status: 'ENABLED',
    }
    setToken(token.value)
  }

  function logout() {
    token.value = ''
    user.value = null
    clearToken()
  }

  return {
    token,
    user,
    isLoggedIn,
    isAdmin,
    login,
    register,
    mockLogin,
    logout,
  }
})
