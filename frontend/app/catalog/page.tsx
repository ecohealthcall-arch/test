'use client';

import { useState, useEffect, useCallback } from 'react';
import { CatalogFilters } from '@/components/catalog-filters';
import { ProductGrid } from '@/components/product-grid';
import { Product } from '@/lib/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

export default function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<{ category?: string; sort?: string }>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleFilterChange = useCallback((newFilters: { category?: string; sort?: string }) => {
    setFilters(prev => {
      if (prev.category === newFilters.category && prev.sort === newFilters.sort) return prev;
      return newFilters;
    });
  }, []);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    // Формируем параметры запроса в формате, совместимом со Strapi v5
    const params = new URLSearchParams();
    params.append('populate[0]', 'images');
    params.append('populate[1]', 'category');
    
    if (filters.category) {
      params.append('filters[category][slug][$eq]', filters.category);
    }
    
    if (filters.sort) {
      params.append('sort', filters.sort);
    }

    const url = `${API_URL}/api/products?${params.toString()}`;
    console.log('[Catalog] Fetching products from:', url);

    try {
      const res = await fetch(url);
      console.log('[Catalog] Response status:', res.status, res.statusText);
      
      if (!res.ok) {
        const errorText = await res.text();
        console.error('[Catalog] Error response body:', errorText);
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      
      const json = await res.json();
      console.log('[Catalog] Response data:', json);
      
      if (json.data) {
        setProducts(json.data);
      } else {
        console.warn('[Catalog] No data in response:', json);
        setProducts([]);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      console.error('[Catalog] Error fetching products:', errorMessage);
      setError(errorMessage);
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-center mb-6">
        Каталог товарів
      </h1>
      <CatalogFilters onFilterChange={handleFilterChange} />
      {isLoading ? (
        <div className="text-center py-12">Завантаження товарів...</div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-600 mb-2">Помилка завантаження товарів</p>
          <p className="text-sm text-gray-500">{error}</p>
          <button 
            onClick={fetchProducts}
            className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
          >
            Спробувати знову
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          Товари не знайдено
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
}
