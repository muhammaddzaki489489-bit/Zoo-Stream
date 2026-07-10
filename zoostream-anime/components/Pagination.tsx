'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PaginationInfo } from '@/lib/scraper';

interface Props {
  pagination: PaginationInfo;
  basePath: string;
}

export function Pagination({ pagination, basePath }: Props) {
  if (!pagination.hasNext && pagination.current === 1) {
    return null;
  }

  const prevPage = pagination.current > 1 ? pagination.current - 1 : null;
  const nextPage = pagination.hasNext ? pagination.current + 1 : null;

  const getPrevUrl = () => {
    if (prevPage === 1) return basePath;
    return `${basePath}?page=${prevPage}`;
  };

  const getNextUrl = () => {
    return `${basePath}?page=${nextPage}`;
  };

  return (
    <div className="flex items-center justify-center gap-2 py-8">
      {prevPage ? (
        <Link
          href={getPrevUrl()}
          className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors"
        >
          <ChevronLeft size={18} />
          <span className="hidden sm:inline">Previous</span>
        </Link>
      ) : (
        <button
          disabled
          className="flex items-center gap-2 px-4 py-2 bg-neutral-900 text-gray-500 rounded-lg cursor-not-allowed"
        >
          <ChevronLeft size={18} />
          <span className="hidden sm:inline">Previous</span>
        </button>
      )}

      <div className="px-4 py-2 bg-neutral-900 rounded-lg text-white text-sm font-medium">
        Page {pagination.current} {pagination.total && `of ${pagination.total}`}
      </div>

      {nextPage ? (
        <Link
          href={getNextUrl()}
          className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={18} />
        </Link>
      ) : (
        <button
          disabled
          className="flex items-center gap-2 px-4 py-2 bg-neutral-900 text-gray-500 rounded-lg cursor-not-allowed"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={18} />
        </button>
      )}
    </div>
  );
}
