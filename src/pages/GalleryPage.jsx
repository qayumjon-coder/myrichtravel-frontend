import { useEffect, useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { api } from "../api/client";
import { useLanguage } from "../context/LanguageContext";
import { SafeImage } from "../components/SafeImage";

export function GalleryPage() {
  const { t } = useLanguage();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    api
      .getGallery(true)
      .then((res) => setItems(res.gallery || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    else if (!selected && dialog.open) dialog.close();
  }, [selected]);

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="hero-dots-bg border-b border-slate-100 py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
            Travel Moments
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0b5d46] mt-2">
            {t.sections.galleryTitle}
          </h1>
          <p className="mt-3 text-slate-600 max-w-2xl">{t.sections.gallerySub}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 rounded-3xl bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[230px] gap-5">
            {items.map((item, idx) => {
              const isTall = idx % 5 === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item.image)}
                  className={`group relative rounded-3xl overflow-hidden border border-slate-200/80 bg-slate-100 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0b5d46] ${
                    isTall ? "sm:row-span-2" : ""
                  }`}
                >
                  <SafeImage
                    src={item.image}
                    alt="MyRich Travel Gallery"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#074231]/0 group-hover:bg-[#074231]/30 transition-colors flex items-center justify-center">
                    <span className="h-11 w-11 rounded-full bg-white/90 text-[#0b5d46] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                      <ZoomIn className="h-5 w-5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        onClose={() => setSelected(null)}
        aria-label={t.sections.galleryTitle}
        className="m-auto max-w-4xl w-full bg-transparent p-2 border-0"
      >
        <div className="relative bg-slate-950 rounded-3xl overflow-hidden shadow-2xl">
          <button
            type="button"
            autoFocus
            onClick={() => setSelected(null)}
            aria-label={t.booking.close}
            className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/15 backdrop-blur-md text-white hover:bg-white hover:text-[#0b5d46] cursor-pointer transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          {selected && (
            <SafeImage
              src={selected}
              alt="Preview"
              className="w-full max-h-[82dvh] object-contain mx-auto"
            />
          )}
        </div>
      </dialog>
    </div>
  );
}
