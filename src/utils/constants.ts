// API endpoints
export const API_ENDPOINTS = {
  WEATHER: 'https://api.openweathermap.org/data/2.5/weather',
  PRODUCTS: 'https://fakestoreapi.com/products',
  CATEGORIES: 'https://fakestoreapi.com/products/categories',
};

// Mock API keys (for demo purposes - in production, use environment variables)
export const API_KEYS = {
  WEATHER: process.env.NEXT_PUBLIC_WEATHER_API_KEY || 'demo_key',
};

// Default user data for demo
export const DEFAULT_USER = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatar: 'https://i.pravatar.cc/150?img=1',
  location: 'New York',
  preferences: {
    theme: 'light' as const,
    notifications: true,
    favoriteCategories: ['electronics', 'jewelery'],
  },
};

// Product categories
export const PRODUCT_CATEGORIES = [
  'electronics',
  'jewelery',
  'men\'s clothing',
  'women\'s clothing',
];