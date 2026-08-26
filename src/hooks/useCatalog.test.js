import { describe, it, expect } from 'vitest';
import { processCatalog } from './useCatalog';

describe('processCatalog business logic', () => {
  const mockProducts = [
    { id: '1', category: 'Audio', price: 100, rating: 4 },
    { id: '2', category: 'Audio', price: 200, rating: 5 },
    { id: '3', category: 'Cameras', price: 300, rating: 3 },
    { id: '4', category: 'Laptops', price: 1000, rating: 5 },
  ];

  const defaultFilters = { category: '', minPrice: '', maxPrice: '', minRating: '' };
  const defaultSort = { field: 'default', order: 'asc' };
  
  it('should return all products when no filters are applied', () => {
    const { paginatedProducts, totalFilteredCount, isPriceInvalid } = 
      processCatalog(mockProducts, defaultFilters, defaultSort, 1, 10);
      
    expect(totalFilteredCount).toBe(4);
    expect(paginatedProducts.length).toBe(4);
    expect(isPriceInvalid).toBe(false);
  });

  it('should filter by category', () => {
    const filters = { ...defaultFilters, category: 'Audio' };
    const { paginatedProducts } = processCatalog(mockProducts, filters, defaultSort, 1, 10);
    
    expect(paginatedProducts.length).toBe(2);
    expect(paginatedProducts.every(p => p.category === 'Audio')).toBe(true);
  });

  it('should filter by price range', () => {
    const filters = { ...defaultFilters, minPrice: '150', maxPrice: '500' };
    const { paginatedProducts } = processCatalog(mockProducts, filters, defaultSort, 1, 10);
    
    expect(paginatedProducts.length).toBe(2); // IDs 2 and 3
    expect(paginatedProducts.some(p => p.id === '1')).toBe(false);
    expect(paginatedProducts.some(p => p.id === '4')).toBe(false);
  });

  it('should handle invalid price range gracefully', () => {
    const filters = { ...defaultFilters, minPrice: '500', maxPrice: '150' };
    const { paginatedProducts, totalFilteredCount, isPriceInvalid } = 
      processCatalog(mockProducts, filters, defaultSort, 1, 10);
    
    expect(isPriceInvalid).toBe(true);
    expect(paginatedProducts.length).toBe(0);
    expect(totalFilteredCount).toBe(0);
  });

  it('should combine multiple filters (AND logic)', () => {
    const filters = { category: 'Audio', minPrice: '150', maxPrice: '', minRating: '5' };
    const { paginatedProducts } = processCatalog(mockProducts, filters, defaultSort, 1, 10);
    
    // Only product 2 matches Audio, >=150, rating>=5
    expect(paginatedProducts.length).toBe(1);
    expect(paginatedProducts[0].id).toBe('2');
  });

  it('should sort by price ascending', () => {
    const sort = { field: 'price', order: 'asc' };
    const { paginatedProducts } = processCatalog(mockProducts, defaultFilters, sort, 1, 10);
    
    expect(paginatedProducts[0].price).toBe(100);
    expect(paginatedProducts[3].price).toBe(1000);
  });

  it('should sort by rating descending', () => {
    const sort = { field: 'rating', order: 'desc' };
    const { paginatedProducts } = processCatalog(mockProducts, defaultFilters, sort, 1, 10);
    
    expect(paginatedProducts[0].rating).toBe(5);
    expect(paginatedProducts[1].rating).toBe(5); // Stable or order maintained for ties
  });

  it('should correctly paginate results', () => {
    const { paginatedProducts: page1 } = processCatalog(mockProducts, defaultFilters, defaultSort, 1, 2);
    const { paginatedProducts: page2 } = processCatalog(mockProducts, defaultFilters, defaultSort, 2, 2);
    
    expect(page1.length).toBe(2);
    expect(page1[0].id).toBe('1');
    expect(page1[1].id).toBe('2');
    
    expect(page2.length).toBe(2);
    expect(page2[0].id).toBe('3');
    expect(page2[1].id).toBe('4');
  });

  it('should filter by maximum price alone', () => {
    const filters = { ...defaultFilters, maxPrice: '200' };
    const { paginatedProducts } = processCatalog(mockProducts, filters, defaultSort, 1, 10);
    
    expect(paginatedProducts.length).toBe(2); // IDs 1 and 2
    expect(paginatedProducts.every(p => p.price <= 200)).toBe(true);
  });

  it('should filter by minimum rating alone', () => {
    const filters = { ...defaultFilters, minRating: '5' };
    const { paginatedProducts } = processCatalog(mockProducts, filters, defaultSort, 1, 10);
    
    expect(paginatedProducts.length).toBe(2); // IDs 2 and 4
    expect(paginatedProducts.every(p => p.rating >= 5)).toBe(true);
  });

  it('should return empty results when no products match', () => {
    const filters = { ...defaultFilters, category: 'Phones' }; // Doesn't exist in mockProducts
    const { paginatedProducts, totalFilteredCount } = processCatalog(mockProducts, filters, defaultSort, 1, 10);
    
    expect(paginatedProducts.length).toBe(0);
    expect(totalFilteredCount).toBe(0);
  });

  it('should not mutate the original product array when sorting', () => {
    const originalOrder = [...mockProducts];
    const sort = { field: 'price', order: 'desc' }; // Would flip the order
    processCatalog(mockProducts, defaultFilters, sort, 1, 10);
    
    expect(mockProducts[0].id).toBe(originalOrder[0].id);
    expect(mockProducts[3].id).toBe(originalOrder[3].id);
  });
});
