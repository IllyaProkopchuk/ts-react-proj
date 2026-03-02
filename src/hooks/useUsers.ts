import { useEffect, useMemo, useState } from 'react'

import type { User, UserRole } from '@/types/user'

import { mockUsers } from '../data/mockUsers'

type SortOrder = 'asc' | 'desc'

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const [search, setSearch] = useState('')
  const [selectedRole, setSelectedRole] = useState<UserRole | 'all'>('all')
  const [activeOnly, setActiveOnly] = useState(false)
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setUsers(mockUsers)
        setLoading(false)
      } catch {
        setError('Failed to load users')
        setLoading(false)
      }
    }, 800)

    return () => clearTimeout(timer)
  }, [])

  const filteredUsers = useMemo(() => {
    let result = [...users]

    if (search) {
      const lower = search.toLowerCase()
      result = result.filter(
        user => user.name.toLowerCase().includes(lower) || user.email.toLowerCase().includes(lower)
      )
    }

    if (selectedRole !== 'all') {
      result = result.filter(user => user.role === selectedRole)
    }

    if (activeOnly) {
      result = result.filter(user => user.isActive)
    }

    result.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime()
      const dateB = new Date(b.createdAt).getTime()

      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA
    })

    return result
  }, [users, search, selectedRole, activeOnly, sortOrder])

  return {
    users: filteredUsers,
    loading,
    error,
    search,
    setSearch,
    selectedRole,
    setSelectedRole,
    activeOnly,
    setActiveOnly,
    sortOrder,
    setSortOrder
  }
}
