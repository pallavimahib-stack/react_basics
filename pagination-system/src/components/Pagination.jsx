import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ itemsPerPage, totalItems, currentPage, paginate, nextPage, prevPage }) => {
  const pageNumbers = [];
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Determine which page numbers to show (simple windowing)
  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, currentPage + 2);

  // Adjust if we are near the ends to always show 5 pages if possible
  if (currentPage <= 3) {
    endPage = Math.min(5, totalPages);
  } else if (currentPage >= totalPages - 2) {
    startPage = Math.max(1, totalPages - 4);
  }

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <nav aria-label="Pagination Navigation">
      <ul className="pagination">
        <li>
          <button 
            onClick={prevPage} 
            disabled={currentPage === 1}
            className="page-btn nav-btn"
            aria-label="Previous Page"
          >
            <ChevronLeft size={16} /> Prev
          </button>
        </li>
        
        {startPage > 1 && (
          <>
            <li>
              <button onClick={() => paginate(1)} className="page-btn">1</button>
            </li>
            {startPage > 2 && <li className="dots">...</li>}
          </>
        )}

        {pageNumbers.map(number => (
          <li key={number}>
            <button 
              onClick={() => paginate(number)} 
              className={`page-btn ${currentPage === number ? 'active' : ''}`}
            >
              {number}
            </button>
          </li>
        ))}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <li className="dots">...</li>}
            <li>
              <button onClick={() => paginate(totalPages)} className="page-btn">{totalPages}</button>
            </li>
          </>
        )}

        <li>
          <button 
            onClick={nextPage} 
            disabled={currentPage === totalPages}
            className="page-btn nav-btn"
            aria-label="Next Page"
          >
            Next <ChevronRight size={16} />
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
