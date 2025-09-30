import { getProducts, getProductById, getCategories } from '@/services/productService';

// Mock fetch globally
global.fetch = jest.fn();

describe('productService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getProducts', () => {
    it('should fetch all products successfully', async () => {
      const mockProducts = [
        {
          id: 1,
          title: 'Test Product',
          price: 99.99,
          description: 'Test description',
          category: 'electronics',
          image: 'https://example.com/image.jpg',
          rating: { rate: 4.5, count: 100 },
        },
      ];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
      });

      const result = await getProducts();

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockProducts);
      expect(global.fetch).toHaveBeenCalledWith(
        'https://fakestoreapi.com/products',
        expect.any(Object)
      );
    });

    it('should fetch limited products when limit is provided', async () => {
      const mockProducts = [{}, {}, {}];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
      });

      await getProducts(3);

      expect(global.fetch).toHaveBeenCalledWith(
        'https://fakestoreapi.com/products?limit=3',
        expect.any(Object)
      );
    });

    it('should handle fetch errors', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      const result = await getProducts();

      expect(result.success).toBe(false);
      expect(result.error).toBeDefined();
    });
  });

  describe('getProductById', () => {
    it('should fetch a single product by ID', async () => {
      const mockProduct = {
        id: 1,
        title: 'Test Product',
        price: 99.99,
        description: 'Test description',
        category: 'electronics',
        image: 'https://example.com/image.jpg',
        rating: { rate: 4.5, count: 100 },
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockProduct,
      });

      const result = await getProductById(1);

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockProduct);
      expect(global.fetch).toHaveBeenCalledWith(
        'https://fakestoreapi.com/products/1',
        expect.any(Object)
      );
    });

    it('should handle fetch errors for single product', async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      const result = await getProductById(999);

      expect(result.success).toBe(false);
      expect(result.error).toBeDefined();
    });
  });

  describe('getCategories', () => {
    it('should fetch all categories', async () => {
      const mockCategories = ['electronics', 'jewelery', 'men\'s clothing'];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategories,
      });

      const result = await getCategories();

      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockCategories);
      expect(global.fetch).toHaveBeenCalledWith(
        'https://fakestoreapi.com/products/categories',
        expect.any(Object)
      );
    });
  });
});