import type { UserRole } from '../types/user'

export function canAccess(requiredRole: UserRole | undefined, currentRole?: UserRole) {
  if (!requiredRole) return true
  return requiredRole === currentRole
}
