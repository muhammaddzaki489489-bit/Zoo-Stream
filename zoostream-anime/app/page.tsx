import { getHome } from '@/lib/scraper';
import { AnimeCard } from '@/components/AnimeCard';
import { Pagination } from '@/components/Pagination';
import { HorizontalScroller } from '@/components/HorizontalScroller';

interface SearchParams {
  page?: string;
}

export default async function HomePage(props: {
  searchParams?: Promise<SearchParams>;
}) {
  const searchParams = await props.searchParams;
  const page = searchParams?.page ? parseInt(searchParams.page) : 1;

  const data = await getHome(page);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative rounded-xl overflow-hidden bg-gradient-to-r from-orange-600/30 via-red-600/20 to-transparent border border-orange-600/40 p-8">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            <span className="text-gradient">ZooStream</span> - Streaming Anime Premium
          </h1>
          <p className="text-gray-300 max-w-xl">
            Ribuan anime berkualitas HD dengan subtitle Indonesia. Streaming tanpa batas, update setiap hari!
          </p>
        </div>
      </section>

      {/* Anime Grid */}
      <section>
        <div className="flex items-center justify-between mb-6 px-1">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Anime Terbaru (Page {page})
          </h2>
        </div>

        {data.items.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {data.items.map((anime, i) => (
                <AnimeCard key={`anime-${anime.slug}-${i}`} anime={anime} />
              ))}
            </div>

            <div className="mt-8">
              <Pagination pagination={data.pagination} basePath="/" />
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">Tidak ada anime ditemukan</p>
          </div>
        )}
      </section>
    </div>
  );
}
