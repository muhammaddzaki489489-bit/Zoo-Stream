import Link from 'next/link';
import { getEpisode } from '@/lib/scraper';
import { Download, ChevronLeft, ChevronRight } from 'lucide-react';

export default async function EpisodePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const data = await getEpisode(params.slug);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl md:text-4xl font-bold text-white">{data.title}</h1>
        <p className="text-gray-400">Episode Streaming</p>
      </div>

      {/* Navigation */}
      <div className="flex gap-2 flex-wrap">
        {data.nav.prev && (
          <Link
            href={data.nav.prev}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors text-white"
          >
            <ChevronLeft size={18} />
            Previous
          </Link>
        )}
        {data.nav.all && (
          <Link
            href={data.nav.all}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors text-white"
          >
            All Episodes
          </Link>
        )}
        {data.nav.next && (
          <Link
            href={data.nav.next}
            className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors text-white"
          >
            Next
            <ChevronRight size={18} />
          </Link>
        )}
      </div>

      {/* Download Section */}
      {data.downloads.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Download size={24} />
            Download
          </h2>

          <div className="space-y-4">
            {data.downloads.map((group, i) => (
              <div key={i} className="space-y-3 bg-neutral-800/30 rounded-lg p-6 border border-neutral-700">
                <h3 className="font-semibold text-lg text-white">{group.group}</h3>

                <div className="space-y-2">
                  {group.items.map((item, j) => (
                    <div key={j} className="bg-neutral-900/50 rounded-lg p-4 space-y-2">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-white font-medium">
                          {item.resolution && <span>{item.resolution}</span>}
                        </div>
                        {item.size && <span className="text-sm text-gray-400">{item.size}</span>}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {item.links.map((link, k) => (
                          <a
                            key={k}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 bg-blue-600/20 hover:bg-blue-600/40 border border-blue-600/50 rounded text-sm text-blue-300 transition-colors"
                          >
                            {link.host}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Info Box */}
      {data.downloads.length === 0 && (
        <div className="bg-yellow-600/20 border border-yellow-600/50 rounded-lg p-6 text-yellow-300">
          <p className="font-semibold mb-2">⚠️ Download Tidak Tersedia</p>
          <p className="text-sm">
            Link download untuk episode ini mungkin belum tersedia atau telah dihapus.
          </p>
        </div>
      )}
    </div>
  );
}
