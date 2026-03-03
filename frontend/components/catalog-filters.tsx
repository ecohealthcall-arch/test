'use client';

import { useEffect, useRef, useState } from 'react';
import { Category } from '@/lib/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

async function getCategories() {
  try {
    const res = await fetch(`${API_URL}/api/categories?fields[0]=name&fields[1]=slug`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    const json = await res.json();
    return Array.isArray(json.data) ? json.data : [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

interface CatalogFiltersProps {
  onFilterChange: (filters: { category?: string; sort?: string }) => void;
}

export function CatalogFilters({ onFilterChange }: CatalogFiltersProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<string>('');

  // Ref to avoid stale closure / infinite re-render loop when onFilterChange is in deps
  const onFilterChangeRef = useRef(onFilterChange);
  useEffect(() => {
    onFilterChangeRef.current = onFilterChange;
  }, [onFilterChange]);

  useEffect(() => {
    getCategories().then(setCategories);
    // Initial call to set default filters — use ref to avoid infinite loop
    onFilterChangeRef.current({ category: '', sort: '' });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCategoryChange = (val: string) => {
    setSelectedCategory(val);
    onFilterChange({ category: val, sort: sortOrder });
  };

  const handleSortChange = (val: string) => {
    setSortOrder(val);
    onFilterChange({ category: selectedCategory, sort: val });
  };

  return (
    <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <div>
        <label htmlFor="category" className="mr-2 font-medium">Категорія:</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="rounded-md border-muted bg-background p-2"
        >
          <option value="">Всі</option>
          {categories.map((cat) => (
            <option key={cat.documentId ?? String(cat.id)} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="sort" className="mr-2 font-medium">Сортувати:</label>
        <select
          id="sort"
          value={sortOrder}
          onChange={(e) => handleSortChange(e.target.value)}
          className="rounded-md border-muted bg-background p-2"
        >
          <option value="">За замовчуванням</option>
          <option value="price:asc">Ціна: від низької до високої</option>
          <option value="price:desc">Ціна: від високої до низької</option>
        </select>
      </div>
    </div>
  );
}
