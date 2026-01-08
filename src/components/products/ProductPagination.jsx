/**
 * ProductPagination Component
 * Location: /src/components/products/ProductPagination.jsx
 * 
 * Pagination controls for product listings
 */

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const ProductPagination = ({ 
  pagination, 
  onPageChange,
  onPageSizeChange 
}) => {
  const { 
    currentPage, 
    totalPages, 
    totalProducts, 
    pageSize,
    hasNextPage, 
    hasPreviousPage 
  } = pagination;

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 7;

    if (totalPages <= maxPagesToShow) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show first, last, current and surrounding pages
      pages.push(1);
      
      if (currentPage > 3) {
        pages.push('...');
      }
      
      for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
        pages.push(i);
      }
      
      if (currentPage < totalPages - 2) {
        pages.push('...');
      }
      
      pages.push(totalPages);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 px-4">
      {/* Results Info */}
      <div className="text-sm text-gray-600">
        Showing {Math.min((currentPage - 1) * pageSize + 1, totalProducts)} - {Math.min(currentPage * pageSize, totalProducts)} of {totalProducts} products
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center gap-2">
        {/* First Page */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onPageChange(1)}
          disabled={!hasPreviousPage}
          className={`p-2 rounded-lg border transition-colors ${
            hasPreviousPage
              ? 'border-gray-300 hover:bg-gray-100 text-gray-700'
              : 'border-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <ChevronsLeft size={18} />
        </motion.button>

        {/* Previous Page */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPreviousPage}
          className={`p-2 rounded-lg border transition-colors ${
            hasPreviousPage
              ? 'border-gray-300 hover:bg-gray-100 text-gray-700'
              : 'border-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <ChevronLeft size={18} />
        </motion.button>

        {/* Page Numbers */}
        <div className="flex items-center gap-1">
          {pageNumbers.map((page, index) => {
            if (page === '...') {
              return (
                <span key={`ellipsis-${index}`} className="px-2 text-gray-400">
                  ...
                </span>
              );
            }

            return (
              <motion.button
                key={page}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onPageChange(page)}
                className={`min-w-[40px] h-10 px-3 rounded-lg border font-medium transition-colors ${
                  currentPage === page
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'border-gray-300 hover:bg-gray-100 text-gray-700'
                }`}
              >
                {page}
              </motion.button>
            );
          })}
        </div>

        {/* Next Page */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNextPage}
          className={`p-2 rounded-lg border transition-colors ${
            hasNextPage
              ? 'border-gray-300 hover:bg-gray-100 text-gray-700'
              : 'border-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <ChevronRight size={18} />
        </motion.button>

        {/* Last Page */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onPageChange(totalPages)}
          disabled={!hasNextPage}
          className={`p-2 rounded-lg border transition-colors ${
            hasNextPage
              ? 'border-gray-300 hover:bg-gray-100 text-gray-700'
              : 'border-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <ChevronsRight size={18} />
        </motion.button>
      </div>

      {/* Page Size Selector */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Show:</span>
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value={12}>12</option>
          <option value={20}>20</option>
          <option value={40}>40</option>
          <option value={60}>60</option>
          <option value={100}>100</option>
        </select>
      </div>
    </div>
  );
};

export default ProductPagination;