export type UserRole = 'admin' | 'editor' | 'viewer'

export type User = {
  id: number
  name: string
  email: string
  role: UserRole
  isActive: boolean
  createdAt: string
}
