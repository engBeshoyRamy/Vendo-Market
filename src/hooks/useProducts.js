/**
 * useProducts Hook
 * Location: /src/hooks/useProducts.js
 * 
 * Custom hook for fetching and managing products with pagination
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import storageService from '../services/storageService';

export const useProducts = (filters = {}, page = 1, pageSize = 20) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    pageSize: 20,
    totalProducts: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  // Fetch products
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API delay for realism
      await new Promise(resolve => setTimeout(resolve, 300));

      const result = storageService.getProductsPaginated(page, pageSize, filters);
      
      setProducts(result.products);
      setPagination(result.pagination);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, JSON.stringify(filters)]);

  // Fetch on mount and when dependencies change
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Refresh function
  const refresh = useCallback(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    products,
    loading,
    error,
    pagination,
    refresh,
  };
};

/**
 * Hook for fetching products by category
 */
export const useProductsByCategory = (categoryId, page = 1, pageSize = 20) => {
  return useProducts({ categoryId, status: 'approved' }, page, pageSize);
};

/**
 * Hook for searching products
 */
export const useProductSearch = (searchQuery, page = 1, pageSize = 20) => {
  return useProducts({ search: searchQuery, status: 'approved' }, page, pageSize);
};

/**
 * Hook for getting featured products
 */
export const useFeaturedProducts = (limit = 10) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 200));
      const featured = storageService.getFeaturedProducts(limit);
      setProducts(featured);
      setLoading(false);
    };

    fetchFeatured();
  }, [limit]);

  return { products, loading };
};

/**
 * Hook for getting single product by ID
 */
export const useProduct = (productId) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);

      try {
        await new Promise(resolve => setTimeout(resolve, 200));
        const found = storageService.getProductById(productId);
        
        if (!found) {
          throw new Error('Product not found');
        }
        
        setProduct(found);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  return { product, loading, error };
};