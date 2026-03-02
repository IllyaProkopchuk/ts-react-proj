import { useEffect, useState } from 'react'

import { useDebounceValue } from '@/hooks/useDebounceValue'
import { Button, HStack, Input, NativeSelect, Switch } from '@chakra-ui/react'

import type { UserRole } from '@/types/user'

type Props = {
  search: string
  setSearch: (value: string) => void
  selectedRole: UserRole | 'all'
  setSelectedRole: (role: UserRole | 'all') => void
  activeOnly: boolean
  setActiveOnly: (value: boolean) => void
  sortOrder: 'asc' | 'desc'
  setSortOrder: (value: 'asc' | 'desc') => void
}

export const UsersFilters = ({
  search,
  setSearch,
  selectedRole,
  setSelectedRole,
  activeOnly,
  setActiveOnly,
  sortOrder,
  setSortOrder
}: Props) => {
  const [localSearch, setLocalSearch] = useState(search)
  const debouncedInput = useDebounceValue(localSearch, 300)

  useEffect(() => {
    setLocalSearch(search)
  }, [search])

  useEffect(() => {
    setSearch(debouncedInput)
  }, [debouncedInput, setSearch])

  return (
    <HStack gap={4} mb={4} flexWrap="wrap">
      <Input
        placeholder="Search..."
        value={localSearch}
        onChange={e => setLocalSearch(e.target.value)}
        maxW="250px"
      />

      <NativeSelect.Root maxW="180px">
        <NativeSelect.Field
          value={selectedRole}
          onChange={e => setSelectedRole(e.target.value as UserRole | 'all')}
        >
          <option value="all">All roles</option>
          <option value="admin">Admin</option>
          <option value="editor">Editor</option>
          <option value="viewer">Viewer</option>
        </NativeSelect.Field>
        <NativeSelect.Indicator />
      </NativeSelect.Root>

      <Switch.Root checked={activeOnly} onCheckedChange={e => setActiveOnly(e.checked)}>
        <Switch.HiddenInput />
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Label>Active only</Switch.Label>
      </Switch.Root>

      <Button size="sm" onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}>
        Sort: {sortOrder}
      </Button>
    </HStack>
  )
}
