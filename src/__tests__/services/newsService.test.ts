import { getNews } from '@/services/newsService';

// Mock the constants
jest.mock('@/utils/constants', () => ({
  API_ENDPOINTS: {
    NEWS: 'https://newsapi.org/v2/top-headlines',
  },
  API_KEYS: {
    NEWS: 'demo_key',
  },
}));

describe('newsService', () => {
  describe('getNews', () => {
    it('should return mock news data when API key is demo_key', async () => {
      const result = await getNews();

      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();
      expect(Array.isArray(result.data)).toBe(true);
      expect(result.data!.length).toBeGreaterThan(0);
    });

    it('should return news articles with all required fields', async () => {
      const result = await getNews('technology');

      expect(result.success).toBe(true);
      const article = result.data![0];
      expect(article).toHaveProperty('id');
      expect(article).toHaveProperty('title');
      expect(article).toHaveProperty('description');
      expect(article).toHaveProperty('content');
      expect(article).toHaveProperty('author');
      expect(article).toHaveProperty('source');
      expect(article).toHaveProperty('url');
      expect(article).toHaveProperty('imageUrl');
      expect(article).toHaveProperty('publishedAt');
      expect(article).toHaveProperty('category');
    });

    it('should handle category parameter', async () => {
      const result1 = await getNews('technology');
      const result2 = await getNews('business');

      expect(result1.success).toBe(true);
      expect(result2.success).toBe(true);
      expect(result1.data![0].category).toBe('technology');
      expect(result2.data![0].category).toBe('business');
    });

    it('should return multiple articles', async () => {
      const result = await getNews();

      expect(result.success).toBe(true);
      expect(result.data!.length).toBeGreaterThanOrEqual(3);
    });
  });
});