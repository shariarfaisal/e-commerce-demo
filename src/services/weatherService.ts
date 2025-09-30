import { API_ENDPOINTS, API_KEYS } from '@/utils/constants';
import { kelvinToCelsius } from '@/utils/formatters';
import type { WeatherData, WeatherResponse, ApiResponse } from '@/types';

/**
 * Fetch weather data for a given location
 */
export async function getWeather(
  location: string
): Promise<ApiResponse<WeatherData>> {
  try {
    // For demo purposes, if no API key is set, return mock data
    if (API_KEYS.WEATHER === 'demo_key') {
      return getMockWeatherData(location);
    }

    const url = `${API_ENDPOINTS.WEATHER}?q=${encodeURIComponent(
      location
    )}&appid=${API_KEYS.WEATHER}`;

    const response = await fetch(url, {
      next: { revalidate: 600 }, // Cache for 10 minutes
    });

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    const data: WeatherResponse = await response.json();

    const weatherData: WeatherData = {
      location: data.name,
      temperature: kelvinToCelsius(data.main.temp),
      feels_like: kelvinToCelsius(data.main.feels_like),
      humidity: data.main.humidity,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      wind_speed: data.wind.speed,
    };

    return {
      success: true,
      data: weatherData,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : 'Failed to fetch weather data',
    };
  }
}

/**
 * Get mock weather data for demo purposes
 */
function getMockWeatherData(location: string): ApiResponse<WeatherData> {
  const mockData: WeatherData = {
    location,
    temperature: 22,
    feels_like: 20,
    humidity: 65,
    description: 'partly cloudy',
    icon: '02d',
    wind_speed: 3.5,
  };

  return {
    success: true,
    data: mockData,
  };
}