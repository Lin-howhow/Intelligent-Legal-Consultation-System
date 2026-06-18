import request from './request'
import type { UserInfo } from '../types/user'

export interface LoginParams {
  phone: string
  password?: string
  code?: string
}

export interface LoginResult {
  token: string
  user: UserInfo
}

export function loginApi(params: LoginParams) {
  return request.post<unknown, LoginResult>('/auth/login', params)
}

export function registerApi(params: { phone: string; password: string; code: string }) {
  return request.post<unknown, LoginResult>('/auth/register', params)
}

export function getCurrentUserApi() {
  return request.get<unknown, UserInfo>('/users/me')
}
