import React, { useState } from 'react';
import { Filter } from 'lucide-react';
import { useCatalog } from './hooks/useCatalog';
import { FilterSidebar } from './components/FilterSidebar';
import { ActiveFilters } from './components/ActiveFilters';
import { SortSelect } from './components/SortSelect';
import { ProductCard } from './components/ProductCard';
import { Pagination } from './components/Pagination';

export default function App() {
  const {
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
  } = useCatalog();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  return (
    <div className="container">
      <header className="app-header">
        <h1>Tech Catalog</h1>
        <button 
          className="mobile-toggle"
          onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
        >
          <Filter size={16} style={{ display: 'inline', marginRight: '4px' }}/> 
          Filters
        </button>
      </header>

      <div className="main-layout">
        <FilterSidebar 
          filters={filters}
          onFilterChange={handleFilterChange}
          isInvalidPrice={isPriceInvalid}
          isOpen={isMobileFilterOpen}
        />

        <main className="content-area">
          <div className="toolbar">
            <div className="results-count">
              Showing {paginatedProducts.length} of {totalFilteredCount} products
            </div>
            <SortSelect sort={sort} onSortChange={handleSortChange} />
          </div>

          <ActiveFilters 
            filters={filters} 
            onRemove={removeFilter} 
            onClearAll={clearFilters} 
          />

          {!isPriceInvalid && paginatedProducts.length > 0 ? (
            <>
              <div className="product-grid">
                {paginatedProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              
              <Pagination 
                currentPage={currentPage}
                totalItems={totalFilteredCount}
                itemsPerPage={itemsPerPage}
                onPageChange={setCurrentPage}
              />
            </>
          ) : (
            <div className="empty-state">
              <h2>No products found</h2>
              <p>Try adjusting your filters or search criteria.</p>
              <button 
                onClick={clearFilters}
                style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: 'var(--primary)', color: 'white', borderRadius: '4px', cursor: 'pointer', border: 'none' }}
              >
                Clear all filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
