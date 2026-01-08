/**
 * useCategories Hook
 * Location: /src/hooks/useCategories.js
 * 
 * Custom hook for fetching and managing categories
 */

import { useState, useEffect } from 'react';
import { categories, getCategoryById, getCategoryBySlug } from '../data/categories';
import storageService from '../services/storageService';

export const useCategories = () => {
  const [categoriesWithCount, setCategoriesWithCount] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Get product counts for each category
      const stats = storageService.getCategories();
      
      const enrichedCategories = categories.map(cat => {
        const stat = stats.find(s => s.id === cat.id);
        return {
          ...cat,
          productCount: stat?.count || 0,
        };
      });
      
      setCategoriesWithCount(enrichedCategories);
      setLoading(false);
    };

    fetchCategories();
  }, []);

  return {
    categories: categoriesWithCount,
    loading,
  };
};

/**
 * Hook for getting a single category by ID
 */
export const useCategory = (categoryId) => {
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategory = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const found = getCategoryById(categoryId);
      setCategory(found);
      setLoading(false);
    };

    if (categoryId) {
      fetchCategory();
    }
  }, [categoryId]);

  return { category, loading };
};

/**
 * Hook for getting a category by slug (for URLs)
 */
export const useCategoryBySlug = (slug) => {
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategory = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const found = getCategoryBySlug(slug);
      setCategory(found);
      setLoading(false);
    };

    if (slug) {
      fetchCategory();
    }
  }, [slug]);

  return { category, loading };
};