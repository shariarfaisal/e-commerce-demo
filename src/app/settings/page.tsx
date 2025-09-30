'use client';

import {
  Box,
  Container,
  Heading,
  Text,
  Card,
  Flex,
  Button,
  Select,
  Input,
} from '@chakra-ui/react';
import Navigation from '@/components/Navigation';
import { DEFAULT_USER, PRODUCT_CATEGORIES } from '@/utils/constants';
import { useState } from 'react';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(
    DEFAULT_USER.preferences.notifications
  );
  const [theme, setTheme] = useState(DEFAULT_USER.preferences.theme);
  const [selectedCategories, setSelectedCategories] = useState(
    DEFAULT_USER.preferences.favoriteCategories
  );

  const handleSave = () => {
    // In a real app, this would save to a database
    alert('Settings saved successfully!');
  };

  return (
    <>
      <Navigation />
      <Container maxW="800px" py={8} mx="auto">
        <Heading as="h1" size="2xl" mb={2} color="gray.800">
          Settings
        </Heading>
        <Text color="gray.600" fontSize="lg" mb={8}>
          Manage your preferences and account settings
        </Text>

        <Flex direction="column" gap={6}>
          {/* Notifications */}
          <Card.Root p={6} boxShadow="md">
            <Heading as="h2" size="md" mb={4} color="gray.700">
              Notifications
            </Heading>
            <Flex justify="space-between" align="center">
              <Box>
                <Text fontWeight="semibold" color="gray.800">
                  Enable Notifications
                </Text>
                <Text fontSize="sm" color="gray.600">
                  Receive updates about products and promotions
                </Text>
              </Box>
              <Input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                w="auto"
                cursor="pointer"
              />
            </Flex>
          </Card.Root>

          {/* Appearance */}
          <Card.Root p={6} boxShadow="md">
            <Heading as="h2" size="md" mb={4} color="gray.700">
              Appearance
            </Heading>
            <Box>
              <Text fontWeight="semibold" color="gray.800" mb={2}>
                Theme
              </Text>
              <Select.Root size="md">
                <Select.Trigger>
                  <Select.ValueText placeholder="Select theme">{theme}</Select.ValueText>
                </Select.Trigger>
                <Select.Content>
                  <Select.Item value="light" onClick={() => setTheme('light')}>Light</Select.Item>
                  <Select.Item value="dark" onClick={() => setTheme('dark')}>Dark</Select.Item>
                </Select.Content>
              </Select.Root>
            </Box>
          </Card.Root>

          {/* Product Preferences */}
          <Card.Root p={6} boxShadow="md">
            <Heading as="h2" size="md" mb={4} color="gray.700">
              Product Preferences
            </Heading>
            <Box>
              <Text fontWeight="semibold" color="gray.800" mb={2}>
                Favorite Categories
              </Text>
              <Text fontSize="sm" color="gray.600" mb={3}>
                Select your favorite product categories
              </Text>
              <Flex gap={2} flexWrap="wrap">
                {PRODUCT_CATEGORIES.map((category) => (
                  <Button
                    key={category}
                    size="sm"
                    variant={
                      selectedCategories.includes(category) ? 'solid' : 'outline'
                    }
                    colorScheme="blue"
                    onClick={() => {
                      setSelectedCategories((prev) =>
                        prev.includes(category)
                          ? prev.filter((c) => c !== category)
                          : [...prev, category]
                      );
                    }}
                  >
                    {category}
                  </Button>
                ))}
              </Flex>
            </Box>
          </Card.Root>

          {/* Save Button */}
          <Button
            colorScheme="blue"
            size="lg"
            onClick={handleSave}
            alignSelf="flex-start"
          >
            Save Settings
          </Button>
        </Flex>
      </Container>
    </>
  );
}