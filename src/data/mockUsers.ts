import type { User } from '@/types/user'

export const mockUsers: User[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin',
    isActive: true,
    createdAt: '2024-01-10T10:00:00Z'
  },
  {
    id: 2,
    name: 'Alice Smith',
    email: 'alice@example.com',
    role: 'editor',
    isActive: false,
    createdAt: '2024-02-15T09:00:00Z'
  }
]
