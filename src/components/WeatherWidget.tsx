'use client';

import { Box, Text, Flex, Spinner } from '@chakra-ui/react';
import type { WeatherData } from '@/types';

interface WeatherWidgetProps {
  weather: WeatherData | null;
  loading?: boolean;
}

export default function WeatherWidget({ weather, loading }: WeatherWidgetProps) {
  if (loading) {
    return (
      <Box
        bg="blue.50"
        p={6}
        borderRadius="lg"
        boxShadow="md"
        textAlign="center"
      >
        <Spinner size="lg" color="blue.500" />
      </Box>
    );
  }

  if (!weather) {
    return (
      <Box
        bg="red.50"
        p={6}
        borderRadius="lg"
        boxShadow="md"
      >
        <Text color="red.600">Unable to load weather data</Text>
      </Box>
    );
  }

  return (
    <Box
      bg="blue.50"
      p={6}
      borderRadius="lg"
      boxShadow="md"
      w="full"
    >
      <Flex justify="space-between" align="center" mb={4}>
        <Box>
          <Text fontSize="sm" color="gray.600">
            {weather.location}
          </Text>
          <Text fontSize="4xl" fontWeight="bold" color="blue.600">
            {weather.temperature}°C
          </Text>
        </Box>
        <Box textAlign="right">
          <Text fontSize="lg" textTransform="capitalize" color="gray.700">
            {weather.description}
          </Text>
        </Box>
      </Flex>

      <Flex gap={6} mt={4} flexWrap="wrap">
        <Box>
          <Text fontSize="xs" color="gray.600">
            Feels like
          </Text>
          <Text fontSize="lg" fontWeight="semibold" color="gray.700">
            {weather.feels_like}°C
          </Text>
        </Box>
        <Box>
          <Text fontSize="xs" color="gray.600">
            Humidity
          </Text>
          <Text fontSize="lg" fontWeight="semibold" color="gray.700">
            {weather.humidity}%
          </Text>
        </Box>
        <Box>
          <Text fontSize="xs" color="gray.600">
            Wind Speed
          </Text>
          <Text fontSize="lg" fontWeight="semibold" color="gray.700">
            {weather.wind_speed} m/s
          </Text>
        </Box>
      </Flex>
    </Box>
  );
}