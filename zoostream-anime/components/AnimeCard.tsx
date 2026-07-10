'use client';

import Link from 'next/link';
import Image from 'next/image';
import { PlayCircle, Star } from 'lucide-react';
import type { AnimeCard as AnimeCardType } from '@/lib/scraper';

interface Props {
  anime: AnimeCardType;
}

export function AnimeCard({ anime }: Props) {
  return (
    <Link
      href={`/anime/${anime.slug}`}
      className="group relative flex flex-col gap-2 cursor-pointer"
    >
      {/* Card Image */}
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-neutral-800 transition-all group-hover:shadow-2xl group-hover:shadow-orange-500/20">
        {anime.poster ? (
          <Image
            src={anime.poster}
            alt={anime.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            priority={false}
            onError={(e) => {
              const img = e.target as HTMLImageElement;
              img.style.display = 'none';
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-white/30 bg-neutral-900">
            No Image
          </div>
        )}

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center pointer-events-none">
          <PlayCircle className="w-14 h-14 text-white drop-shadow-lg scale-75 group-hover:scale-100 transition-transform duration-300" />
        </div>

        {/* Episode Badge */}
        {anime.episode && (
          <div className="absolute top-2 right-2">
            <div className="flex items-center gap-1 px-2 py-1 bg-orange-600/90 backdrop-blur text-[10px] text-white font-bold rounded-md border border-orange-400/50 shadow-lg">
              <Star className="w-3 h-3 fill-yellow-300 text-yellow-300" />
              {anime.episode}
            </div>
          </div>
        )}

        {/* Date Badge */}
        {anime.date && (
          <div className="absolute top-2 left-2">
            <div className="px-2 py-1 bg-black/60 backdrop-blur text-[10px] text-white/80 font-medium rounded-md border border-white/10">
              {anime.date}
            </div>
          </div>
        )}
      </div>

      {/* Title & Info */}
      <div className="px-0.5">
        <h3 className="line-clamp-2 text-sm font-semibold text-gray-100 group-hover:text-orange-400 transition-colors">
          {anime.title}
        </h3>
        {anime.day && (
          <p className="text-xs text-gray-400 mt-1 font-medium">
            {anime.day}
          </p>
        )}
      </div>
    </Link>
  );
}
