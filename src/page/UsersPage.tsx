import { Box, Spinner, Stack, Text } from '@chakra-ui/react'

import { UserCard } from '../components/UserCard'
import { UsersFilters } from '../components/UsersFilters'
import { useUsers } from '../hooks/useUsers'

export const UsersPage = () => {
  const {
    users,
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
  } = useUsers()

  if (loading) {
    return (
      <Box p="8">
        <Spinner />
      </Box>
    )
  }

  if (error) {
    return (
      <Box p={8}>
        <Text color="red.500">{error}</Text>
      </Box>
    )
  }

  return (
    <Box p={8}>
      <UsersFilters
        search={search}
        setSearch={setSearch}
        selectedRole={selectedRole}
        setSelectedRole={setSelectedRole}
        activeOnly={activeOnly}
        setActiveOnly={setActiveOnly}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {users.length === 0 ? (
        <Text>No users found</Text>
      ) : (
        <Stack gap={4}>
          {users.map(user => (
            <UserCard key={user.id} user={user} />
          ))}
        </Stack>
      )}
    </Box>
  )
}
