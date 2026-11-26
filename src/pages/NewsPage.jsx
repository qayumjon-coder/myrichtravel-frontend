import { useEffect, useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { api } from "../api/client";
import { useLanguage } from "../context/LanguageContext";
import { SafeImage } from "../components/SafeImage";

export function NewsPage() {
  const { t, getLoc } = useLanguage();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getNews(1, 20)
      .then((res) => setNews(res.news || []))
      .catch(() => setNews([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="hero-dots-bg border-b border-slate-100 py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
            Journal & Reels
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0b5d46] mt-2">
            {t.news.title}
          </h1>
          <p className="mt-3 text-slate-600 max-w-2xl">{t.news.subtitle}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 rounded-3xl bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : news.length === 0 ? (
          <div className="py-20 text-center text-slate-500 bg-[#f8faf9] rounded-3xl border border-slate-200">
            {t.news.empty}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {news.map((item) => {
              const title = getLoc(item, "title");
              return (
                <article
                  key={item.id}
                  className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-56 bg-[#074231] overflow-hidden">
                    <SafeImage
                      src={item.thumbnailUrl}
                      alt={title}
                      fallbackText={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {item.videoUrl && (
                      <a
                        href={item.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={t.news.watchVideo}
                        className="absolute inset-0 flex items-center justify-center bg-[#074231]/30 hover:bg-[#074231]/45 transition-colors"
                      >
                        <span className="h-14 w-14 rounded-full bg-white text-[#0b5d46] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <Play className="h-6 w-6 fill-current ml-0.5" />
                        </span>
                      </a>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <h2 className="font-bold text-slate-900 text-lg leading-snug group-hover:text-[#0b5d46] transition-colors">
                      {title}
                    </h2>
                    {item.videoUrl && (
                      <a
                        href={item.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b5d46] hover:text-[#074231]"
                      >
                        {t.news.watchVideo}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
