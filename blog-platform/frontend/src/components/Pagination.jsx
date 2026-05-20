// src/components/Pagination.jsx
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

export default function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.pages <= 1) return null;

  const { page, pages } = pagination;

  const getPageNumbers = () => {
    const pages_arr = [];
    const delta = 2;
    for (let i = Math.max(1, page - delta); i <= Math.min(pages, page + delta); i++) {
      pages_arr.push(i);
    }
    return pages_arr;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      {/* Prev */}
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="p-2 rounded-lg border border-ink-600 hover:border-amber-500/50 hover:text-amber-400
                   disabled:opacity-30 disabled:cursor-not-allowed transition-all text-ink-200"
      >
        <HiChevronLeft className="w-5 h-5" />
      </button>

      {/* First page */}
      {getPageNumbers()[0] > 1 && (
        <>
          <button onClick={() => onPageChange(1)} className="w-9 h-9 rounded-lg border border-ink-600
            hover:border-amber-500/50 hover:text-amber-400 text-sm text-ink-200 transition-all">
            1
          </button>
          {getPageNumbers()[0] > 2 && (
            <span className="text-ink-400 px-1">…</span>
          )}
        </>
      )}

      {/* Page numbers */}
      {getPageNumbers().map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-9 h-9 rounded-lg border text-sm font-medium transition-all duration-200 ${
            p === page
              ? 'border-amber-500 bg-amber-500 text-ink-950 shadow-glow-amber'
              : 'border-ink-600 text-ink-200 hover:border-amber-500/50 hover:text-amber-400'
          }`}
        >
          {p}
        </button>
      ))}

      {/* Last page */}
      {getPageNumbers()[getPageNumbers().length - 1] < pages && (
        <>
          {getPageNumbers()[getPageNumbers().length - 1] < pages - 1 && (
            <span className="text-ink-400 px-1">…</span>
          )}
          <button onClick={() => onPageChange(pages)} className="w-9 h-9 rounded-lg border border-ink-600
            hover:border-amber-500/50 hover:text-amber-400 text-sm text-ink-200 transition-all">
            {pages}
          </button>
        </>
      )}

      {/* Next */}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === pages}
        className="p-2 rounded-lg border border-ink-600 hover:border-amber-500/50 hover:text-amber-400
                   disabled:opacity-30 disabled:cursor-not-allowed transition-all text-ink-200"
      >
        <HiChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
