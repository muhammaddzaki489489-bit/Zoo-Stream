'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Props {
  title: string;
  viewAllHref: string;
  children: React.ReactNode;
}

export function HorizontalScroller({ title, viewAllHref, children }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xl md:text-2xl font-bold text-white">
          {title}
        </h2>
        <Link
          href={viewAllHref}
          className="flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors text-sm font-medium"
        >
          View All
          <ChevronRight size={18} />
        </Link>
      </div>

      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 pb-2">
          {children}
        </div>
      </div>
    </div>
  );
}
