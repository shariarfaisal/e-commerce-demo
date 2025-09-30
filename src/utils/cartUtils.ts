import type { Cart, CartItem, Product } from '@/types';

/**
 * Calculate cart total
 */
export function calculateCartTotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);
}

/**
 * Add item to cart
 */
export function addToCart(cart: Cart, product: Product): Cart {
  const existingItem = cart.items.find(
    (item) => item.product.id === product.id
  );

  let newItems: CartItem[];

  if (existingItem) {
    newItems = cart.items.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  } else {
    newItems = [...cart.items, { product, quantity: 1 }];
  }

  return {
    items: newItems,
    total: calculateCartTotal(newItems),
  };
}

/**
 * Remove item from cart
 */
export function removeFromCart(cart: Cart, productId: number): Cart {
  const newItems = cart.items.filter((item) => item.product.id !== productId);

  return {
    items: newItems,
    total: calculateCartTotal(newItems),
  };
}

/**
 * Update item quantity
 */
export function updateQuantity(
  cart: Cart,
  productId: number,
  quantity: number
): Cart {
  if (quantity <= 0) {
    return removeFromCart(cart, productId);
  }

  const newItems = cart.items.map((item) =>
    item.product.id === productId ? { ...item, quantity } : item
  );

  return {
    items: newItems,
    total: calculateCartTotal(newItems),
  };
}

/**
 * Get cart item count
 */
export function getCartItemCount(cart: Cart): number {
  return cart.items.reduce((count, item) => count + item.quantity, 0);
}