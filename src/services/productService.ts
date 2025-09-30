import { API_ENDPOINTS } from '@/utils/constants';
import type { Product, ApiResponse } from '@/types';

/**
 * Fetch all products
 */
export async function getProducts(limit?: number): Promise<ApiResponse<Product[]>> {
  try {
    const url = limit
      ? `${API_ENDPOINTS.PRODUCTS}?limit=${limit}`
      : API_ENDPOINTS.PRODUCTS;

    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error(`Product API error: ${response.status}`);
    }

    const data: Product[] = await response.json();

    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : 'Failed to fetch products',
    };
  }
}

/**
 * Fetch products by category
 */
export async function getProductsByCategory(
  category: string
): Promise<ApiResponse<Product[]>> {
  try {
    const url = `${API_ENDPOINTS.PRODUCTS}/category/${encodeURIComponent(category)}`;

    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error(`Product API error: ${response.status}`);
    }

    const data: Product[] = await response.json();

    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'Failed to fetch products by category',
    };
  }
}

/**
 * Fetch single product by ID
 */
export async function getProductById(
  id: number
): Promise<ApiResponse<Product>> {
  try {
    const url = `${API_ENDPOINTS.PRODUCTS}/${id}`;

    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error(`Product API error: ${response.status}`);
    }

    const data: Product = await response.json();

    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : 'Failed to fetch product',
    };
  }
}

/**
 * Fetch all categories
 */
export async function getCategories(): Promise<ApiResponse<string[]>> {
  try {
    const response = await fetch(API_ENDPOINTS.CATEGORIES, {
      next: { revalidate: 86400 }, // Cache for 24 hours
    });

    if (!response.ok) {
      throw new Error(`Categories API error: ${response.status}`);
    }

    const data: string[] = await response.json();

    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : 'Failed to fetch categories',
    };
  }
}