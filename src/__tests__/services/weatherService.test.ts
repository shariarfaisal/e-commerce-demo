import { getWeather } from '@/services/weatherService';

// Mock the constants
jest.mock('@/utils/constants', () => ({
  API_ENDPOINTS: {
    WEATHER: 'https://api.openweathermap.org/data/2.5/weather',
  },
  API_KEYS: {
    WEATHER: 'demo_key',
  },
}));

describe('weatherService', () => {
  describe('getWeather', () => {
    it('should return mock weather data when API key is demo_key', async () => {
      const result = await getWeather('New York');

      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();
      expect(result.data?.location).toBe('New York');
      expect(result.data?.temperature).toBe(22);
      expect(result.data?.description).toBe('partly cloudy');
    });

    it('should return weather data with all required fields', async () => {
      const result = await getWeather('London');

      expect(result.success).toBe(true);
      expect(result.data).toHaveProperty('location');
      expect(result.data).toHaveProperty('temperature');
      expect(result.data).toHaveProperty('feels_like');
      expect(result.data).toHaveProperty('humidity');
      expect(result.data).toHaveProperty('description');
      expect(result.data).toHaveProperty('icon');
      expect(result.data).toHaveProperty('wind_speed');
    });

    it('should handle different locations', async () => {
      const result1 = await getWeather('Tokyo');
      const result2 = await getWeather('Paris');

      expect(result1.success).toBe(true);
      expect(result2.success).toBe(true);
      expect(result1.data?.location).toBe('Tokyo');
      expect(result2.data?.location).toBe('Paris');
    });
  });
});