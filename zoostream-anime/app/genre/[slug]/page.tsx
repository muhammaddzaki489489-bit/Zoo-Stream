import { getGenreAnime } from '@/lib/scraper';
import { AnimeCard } from '@/components/AnimeCard';
import { Pagination } from '@/components/Pagination';

interface SearchParams {
  page?: string;
}

export default async function GenreDetailPage(props: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<SearchParams>;
}) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const page = searchParams?.page ? parseInt(searchParams.page) : 1;

  const data = await getGenreAnime(params.slug, page);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold text-white capitalize">
          Genre: {params.slug.replace('-', ' ')}
        </h1>
        <p className="text-gray-400">Anime dalam genre ini</p>
      </div>

      {data.items.length > 0 ? (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {data.items.map((anime, i) => (
              <AnimeCard key={`anime-${anime.slug}-${i}`} anime={anime} />
            ))}
          </div>

          <Pagination pagination={data.pagination} basePath={`/genre/${params.slug}`} />
        </>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">Tidak ada anime ditemukan</p>
        </div>
      )}
    </div>
  );
}
