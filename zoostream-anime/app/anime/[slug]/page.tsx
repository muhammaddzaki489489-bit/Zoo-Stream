import Image from 'next/image';
import Link from 'next/link';
import { getDetail } from '@/lib/scraper';
import { PlayCircle, ChevronRight } from 'lucide-react';

export default async function AnimeDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const data = await getDetail(params.slug);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-neutral-800 to-neutral-900 border border-neutral-700">
        {data.poster && (
          <div className="relative w-full h-64 md:h-96">
            <Image
              src={data.poster}
              alt={data.title}
              fill
              className="object-cover blur-sm opacity-30"
            />
          </div>
        )}

        <div className="absolute inset-0 p-6 flex flex-col md:flex-row gap-6 items-start">
          {/* Poster */}
          {data.poster && (
            <div className="w-40 h-56 relative rounded-lg overflow-hidden shadow-2xl flex-shrink-0">
              <Image
                src={data.poster}
                alt={data.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          {/* Info */}
          <div className="flex-1 space-y-4">
            <h1 className="text-3xl md:text-5xl font-bold text-white">{data.title}</h1>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 text-sm">
              {data.info.status && (
                <div className="px-3 py-1 bg-orange-600/20 border border-orange-600/50 rounded-full text-orange-400">
                  {data.info.status}
                </div>
              )}
              {data.info.type && (
                <div className="px-3 py-1 bg-blue-600/20 border border-blue-600/50 rounded-full text-blue-400">
                  {data.info.type}
                </div>
              )}
              {data.info.studio && (
                <div className="px-3 py-1 bg-purple-600/20 border border-purple-600/50 rounded-full text-purple-400">
                  {data.info.studio}
                </div>
              )}
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
              {data.info.rating && (
                <div>
                  <p className="text-gray-400 text-sm">Rating</p>
                  <p className="text-lg font-semibold text-yellow-400">{data.info.rating}</p>
                </div>
              )}
              {data.info.episode && (
                <div>
                  <p className="text-gray-400 text-sm">Episode</p>
                  <p className="text-lg font-semibold text-white">{data.info.episode}</p>
                </div>
              )}
              {data.info.rilis && (
                <div>
                  <p className="text-gray-400 text-sm">Rilis</p>
                  <p className="text-lg font-semibold text-white">{data.info.rilis}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Synopsis */}
      {data.synopsis && (
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-white">Sinopsis</h2>
          <p className="text-gray-300 leading-relaxed">{data.synopsis}</p>
        </section>
      )}

      {/* Episodes */}
      {data.episodes.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Episode ({data.episodes.length})</h2>

          <div className="grid gap-2 max-h-96 overflow-y-auto bg-neutral-800/30 rounded-lg p-4">
            {data.episodes.map((ep) => (
              <Link
                key={ep.slug}
                href={`/episode/${ep.slug}`}
                className="flex items-center justify-between p-4 rounded-lg bg-neutral-800/50 hover:bg-neutral-700 border border-neutral-700 transition-colors group"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <PlayCircle size={18} className="text-orange-500 flex-shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-white group-hover:text-orange-400 transition-colors truncate">
                      {ep.title}
                    </h3>
                    {ep.releaseDate && (
                      <p className="text-xs text-gray-400">{ep.releaseDate}</p>
                    )}
                  </div>
                </div>
                <ChevronRight className="text-gray-400 group-hover:text-orange-400 transition-colors flex-shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Recommendations */}
      {data.recommendations.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Rekomendasi</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {data.recommendations.map((anime) => (
              <Link
                key={anime.slug}
                href={`/anime/${anime.slug}`}
                className="group relative flex flex-col gap-2"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-neutral-800">
                  {anime.poster && (
                    <Image
                      src={anime.poster}
                      alt={anime.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  )}
                </div>
                <h3 className="text-sm font-semibold text-white line-clamp-2 group-hover:text-orange-400">
                  {anime.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
