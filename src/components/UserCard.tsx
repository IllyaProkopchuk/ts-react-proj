import { Badge, Box, Flex, Text } from '@chakra-ui/react'

import type { User } from '@/types/user'

type Props = {
  user: User
}

export const UserCard = ({ user }: Props) => {
  const formattedDate = new Date(user.createdAt).toLocaleDateString()

  return (
    <Box p={4} borderWidth="1px" borderRadius="md">
      <Flex justify="space-between" align="center">
        <Box>
          <Text fontWeight="bold">{user.name}</Text>
          <Text fontSize="sm" color="gray.500">
            {user.email}
          </Text>
        </Box>

        <Badge colorPalette={user.role === 'admin' ? 'red' : 'purple'}>{user.role}</Badge>
      </Flex>

      <Flex mt={2} justify="space-between">
        <Badge colorScheme={user.isActive ? 'green' : 'red'}>
          {user.isActive ? 'Active' : 'Inactive'}
        </Badge>

        <Text fontSize="sm" color="gray.500">
          {formattedDate}
        </Text>
      </Flex>
    </Box>
  )
}
