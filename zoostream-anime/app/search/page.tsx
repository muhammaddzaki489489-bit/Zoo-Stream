'use client';

import { useState, FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search as SearchIcon } from 'lucide-react';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold text-white">Cari Anime</h1>
        <p className="text-gray-400">Temukan anime favorit Anda</p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="max-w-2xl">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari anime..."
              className="w-full px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 focus:border-orange-600 focus:outline-none text-white placeholder-gray-500 transition-colors"
            />
            <SearchIcon className="absolute right-3 top-3.5 text-gray-400" size={20} />
          </div>
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="px-6 py-3 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Searching...' : 'Cari'}
          </button>
        </div>
      </form>

      {/* Results Message */}
      {q && (
        <div className="text-center py-12">
          <p className="text-gray-400">
            Mencari hasil untuk: <span className="text-white font-semibold">"{q}"</span>
          </p>
        </div>
      )}

      {/* Info */}
      {!q && (
        <div className="max-w-2xl bg-neutral-800/50 border border-neutral-700 rounded-lg p-6">
          <h2 className="font-semibold text-white mb-2">💡 Tips Pencarian</h2>
          <ul className="text-gray-400 text-sm space-y-1">
            <li>• Gunakan judul anime dalam Bahasa Indonesia atau Inggris</li>
            <li>• Contoh: "Demon Slayer", "Jujutsu Kaisen", "Naruto"</li>
            <li>• Hasil pencarian akan menampilkan anime yang sesuai</li>
          </ul>
        </div>
      )}
    </div>
  );
}
