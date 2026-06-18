export type UserRole = 'USER' | 'ADMIN'
export type UserStatus = 'ENABLED' | 'DISABLED'

export interface UserInfo {
  id: number
  phone: string
  nickname: string
  avatar?: string
  role: UserRole
  status: UserStatus
}
