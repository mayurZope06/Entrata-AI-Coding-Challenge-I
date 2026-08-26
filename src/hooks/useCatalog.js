import { useState, useMemo } from 'react';
import { products as initialProducts } from '../data/mockProducts';

// Pure business logic extracted for testability
export function processCatalog(products, filters, sort, currentPage, itemsPerPage) {
  const isPriceInvalid = 
    filters.minPrice !== '' && 
    filters.maxPrice !== '' && 
    Number(filters.minPrice) > Number(filters.maxPrice);

  let result = products.filter(p => {
    if (filters.category && p.category !== filters.category) return false;
    if (filters.minPrice !== '' && p.price < Number(filters.minPrice)) return false;
    if (filters.maxPrice !== '' && p.price > Number(filters.maxPrice)) return false;
    if (filters.minRating !== '' && p.rating < Number(filters.minRating)) return false;
    return true;
  });

  if (isPriceInvalid) {
    result = [];
  }

  const filteredCount = result.length;

  if (sort.field !== 'default') {
    result = [...result].sort((a, b) => {
      if (sort.field === 'price') {
        return sort.order === 'asc' ? a.price - b.price : b.price - a.price;
      }
      if (sort.field === 'rating') {
        return sort.order === 'asc' ? a.rating - b.rating : b.rating - a.rating;
      }
      return 0;
    });
  }

  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginated = result.slice(startIdx, startIdx + itemsPerPage);

  return { paginatedProducts: paginated, totalFilteredCount: filteredCount, isPriceInvalid };
}

export function useCatalog() {
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    minRating: ''
  });
  
  const [sort, setSort] = useState({ field: 'default', order: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleSortChange = (field, order) => {
    setSort({ field, order });
    setCurrentPage(1);
  };
  
  const clearFilters = () => {
    setFilters({ category: '', minPrice: '', maxPrice: '', minRating: '' });
    setCurrentPage(1);
  };

  const removeFilter = (key) => {
    setFilters(prev => ({ ...prev, [key]: '' }));
    setCurrentPage(1);
  };

  const { paginatedProducts, totalFilteredCount, isPriceInvalid } = useMemo(() => {
    return processCatalog(initialProducts, filters, sort, currentPage, itemsPerPage);
  }, [filters, sort, currentPage, itemsPerPage]);

  return {
    filters,
    handleFilterChange,
    clearFilters,
    removeFilter,
    sort,
    handleSortChange,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    paginatedProducts,
    totalFilteredCount,
    isPriceInvalid
  };
}
