import request from './request'
import type { PageResult } from '../types/api'
import type { UserInfo } from '../types/user'

export function getAdminUsersApi(params: { keyword?: string; page: number; pageSize: number }) {
  return request.get<unknown, PageResult<UserInfo>>('/admin/users', { params })
}

export function updateUserStatusApi(id: number, status: 'ENABLED' | 'DISABLED') {
  return request.patch<unknown, void>(`/admin/users/${id}/status`, { status })
}
