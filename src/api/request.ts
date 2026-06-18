import axios, { type AxiosResponse } from 'axios'
import { ElMessage } from 'element-plus'
import router from '../router'
import { clearToken, getToken } from '../utils/auth'
import type { ApiResponse } from '../types/api'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
})

request.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

const unwrapResponse = (response: AxiosResponse): unknown => {
  const result = response.data as ApiResponse
  if (result.code === 200) return result.data
  if (result.code === 401) {
    clearToken()
    router.replace('/login')
  }
  ElMessage.error(result.msg || '请求失败')
  return Promise.reject(result)
}

request.interceptors.response.use(
  unwrapResponse as never,
  (error) => {
    ElMessage.error(error?.response?.data?.msg || '网络异常，请稍后重试')
    return Promise.reject(error)
  },
)

export default request
