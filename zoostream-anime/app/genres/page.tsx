import Link from 'next/link';
import { getGenres } from '@/lib/scraper';
import { ChevronRight } from 'lucide-react';

export default async function GenresPage() {
  const data = await getGenres();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold text-white">Genre Anime</h1>
        <p className="text-gray-400">Pilih genre favorit Anda</p>
      </div>

      {data.genres.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.genres.map((genre) => (
            <Link
              key={genre.slug}
              href={`/genre/${genre.slug}`}
              className="group p-6 rounded-xl bg-neutral-800/50 hover:bg-neutral-700 border border-neutral-700 hover:border-orange-600 transition-all duration-300 hover:shadow-lg hover:shadow-orange-600/20"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                  {genre.name}
                </h2>
                <ChevronRight className="text-gray-400 group-hover:text-orange-400 transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">Tidak ada genre ditemukan</p>
        </div>
      )}
    </div>
  );
}
