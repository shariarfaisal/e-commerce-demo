import {
  calculateCartTotal,
  addToCart,
  removeFromCart,
  updateQuantity,
  getCartItemCount,
} from '@/utils/cartUtils';
import type { Cart, Product } from '@/types';

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  price: 99.99,
  description: 'Test description',
  category: 'electronics',
  image: 'https://example.com/image.jpg',
  rating: { rate: 4.5, count: 100 },
};

describe('cartUtils', () => {
  describe('calculateCartTotal', () => {
    it('should calculate total for empty cart', () => {
      expect(calculateCartTotal([])).toBe(0);
    });

    it('should calculate total for cart with items', () => {
      const items = [
        { product: mockProduct, quantity: 2 },
        { product: { ...mockProduct, id: 2, price: 50 }, quantity: 1 },
      ];
      expect(calculateCartTotal(items)).toBe(249.98); // (99.99 * 2) + (50 * 1)
    });
  });

  describe('addToCart', () => {
    it('should add new item to empty cart', () => {
      const cart: Cart = { items: [], total: 0 };
      const result = addToCart(cart, mockProduct);

      expect(result.items.length).toBe(1);
      expect(result.items[0].quantity).toBe(1);
      expect(result.total).toBe(99.99);
    });

    it('should increment quantity for existing item', () => {
      const cart: Cart = {
        items: [{ product: mockProduct, quantity: 1 }],
        total: 99.99,
      };
      const result = addToCart(cart, mockProduct);

      expect(result.items.length).toBe(1);
      expect(result.items[0].quantity).toBe(2);
      expect(result.total).toBe(199.98);
    });
  });

  describe('removeFromCart', () => {
    it('should remove item from cart', () => {
      const cart: Cart = {
        items: [{ product: mockProduct, quantity: 2 }],
        total: 199.98,
      };
      const result = removeFromCart(cart, 1);

      expect(result.items.length).toBe(0);
      expect(result.total).toBe(0);
    });
  });

  describe('updateQuantity', () => {
    it('should update item quantity', () => {
      const cart: Cart = {
        items: [{ product: mockProduct, quantity: 1 }],
        total: 99.99,
      };
      const result = updateQuantity(cart, 1, 3);

      expect(result.items[0].quantity).toBe(3);
      expect(result.total).toBe(299.97);
    });

    it('should remove item if quantity is 0', () => {
      const cart: Cart = {
        items: [{ product: mockProduct, quantity: 1 }],
        total: 99.99,
      };
      const result = updateQuantity(cart, 1, 0);

      expect(result.items.length).toBe(0);
      expect(result.total).toBe(0);
    });
  });

  describe('getCartItemCount', () => {
    it('should return 0 for empty cart', () => {
      expect(getCartItemCount({ items: [], total: 0 })).toBe(0);
    });

    it('should count all items in cart', () => {
      const cart: Cart = {
        items: [
          { product: mockProduct, quantity: 2 },
          { product: { ...mockProduct, id: 2 }, quantity: 3 },
        ],
        total: 0,
      };
      expect(getCartItemCount(cart)).toBe(5);
    });
  });
});