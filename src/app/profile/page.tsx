'use client';

import {
  Box,
  Container,
  Heading,
  Text,
  Flex,
  Card,
  Badge,
  Image,
} from '@chakra-ui/react';
import Navigation from '@/components/Navigation';
import { DEFAULT_USER } from '@/utils/constants';

export default function ProfilePage() {
  return (
    <>
      <Navigation />
      <Container maxW="1200px" py={8} mx="auto">
        <Heading as="h1" size="2xl" mb={8} color="gray.800">
          Profile
        </Heading>

        <Card.Root maxW="600px" p={6} boxShadow="lg" mx="auto">
          <Flex direction="column" align="center" mb={6}>
            <Box
              w="120px"
              h="120px"
              borderRadius="full"
              overflow="hidden"
              mb={4}
              bg="gray.200"
            >
              <Image
                src={DEFAULT_USER.avatar}
                alt={DEFAULT_USER.name}
                w="full"
                h="full"
                objectFit="cover"
              />
            </Box>
            <Heading as="h2" size="xl" mb={2} color="gray.800">
              {DEFAULT_USER.name}
            </Heading>
            <Text color="gray.600" fontSize="lg">
              {DEFAULT_USER.email}
            </Text>
          </Flex>

          <Box>
            <Heading as="h3" size="md" mb={4} color="gray.700">
              Profile Information
            </Heading>

            <Flex direction="column" gap={4}>
              <Box>
                <Text fontWeight="semibold" color="gray.600" fontSize="sm">
                  User ID
                </Text>
                <Text fontSize="lg" color="gray.800">
                  {DEFAULT_USER.id}
                </Text>
              </Box>

              <Box>
                <Text fontWeight="semibold" color="gray.600" fontSize="sm">
                  Location
                </Text>
                <Text fontSize="lg" color="gray.800">
                  {DEFAULT_USER.location}
                </Text>
              </Box>

              <Box>
                <Text fontWeight="semibold" color="gray.600" fontSize="sm">
                  Preferred Theme
                </Text>
                <Badge colorScheme="blue" fontSize="md" mt={1}>
                  {DEFAULT_USER.preferences.theme}
                </Badge>
              </Box>

              <Box>
                <Text fontWeight="semibold" color="gray.600" fontSize="sm" mb={2}>
                  Favorite Product Categories
                </Text>
                <Flex gap={2} flexWrap="wrap">
                  {DEFAULT_USER.preferences.favoriteCategories.map((category) => (
                    <Badge key={category} colorScheme="green" fontSize="sm">
                      {category}
                    </Badge>
                  ))}
                </Flex>
              </Box>

              <Box>
                <Text fontWeight="semibold" color="gray.600" fontSize="sm">
                  Notifications
                </Text>
                <Badge
                  colorScheme={
                    DEFAULT_USER.preferences.notifications ? 'green' : 'red'
                  }
                  fontSize="md"
                  mt={1}
                >
                  {DEFAULT_USER.preferences.notifications ? 'Enabled' : 'Disabled'}
                </Badge>
              </Box>
            </Flex>
          </Box>
        </Card.Root>
      </Container>
    </>
  );
}