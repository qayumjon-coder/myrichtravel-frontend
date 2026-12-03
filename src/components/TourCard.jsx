import { Link } from "react-router-dom";
import { Clock, Calendar, Users, Plane, ArrowRight, Heart, Scale, Star, Flame } from "lucide-react";
import { SafeImage } from "./SafeImage";
import { useLanguage } from "../context/LanguageContext";
import { useWishlist } from "../context/WishlistContext";

export function TourCard({ tour, onBook }) {
  const { t, getLoc } = useLanguage();
  const { wishlistIds, toggleWishlist, compareIds, toggleCompare } = useWishlist();

  const title = getLoc(tour, "name");
  const desc = getLoc(tour, "description");
  const isSaved = wishlistIds.includes(tour.id);
  const isCompared = compareIds.includes(tour.id);

  return (
    <article className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative h-56 overflow-hidden">
        <Link to={`/tours/${tour.id}`} className="block w-full h-full">
          <SafeImage
            src={tour.mainImage || tour.images?.[0]}
            alt={title}
            fallbackText={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Top Left: Featured or Destination */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          {tour.isFeatured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#d4af37] text-slate-950 text-[11px] font-bold shadow">
              <Flame className="h-3 w-3" />
              TOP
            </span>
          )}
          {tour.rating && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/90 backdrop-blur-xs text-slate-900 text-[11px] font-bold shadow">
              <Star className="h-3 w-3 text-[#d4af37] fill-current" />
              {tour.rating}
            </span>
          )}
        </div>

        {/* Top Right: Wishlist & Compare */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleCompare(tour.id)}
            title="Taqqoslash"
            aria-label="Taqqoslash"
            className={`p-2 rounded-full backdrop-blur-xs shadow transition-colors cursor-pointer ${
              isCompared
                ? "bg-[#0b5d46] text-white"
                : "bg-white/85 text-slate-700 hover:bg-white"
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(tour.id)}
            title="Sevimlilar"
            aria-label="Sevimlilar"
            className={`p-2 rounded-full backdrop-blur-xs shadow transition-colors cursor-pointer ${
              isSaved
                ? "bg-red-500 text-white"
                : "bg-white/85 text-slate-700 hover:bg-white"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`} />
          </button>
        </div>

        {/* Bottom Price Pill */}
        {tour.price && (
          <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#0b5d46]/95 backdrop-blur-xs text-white text-xs font-bold shadow flex items-center gap-1.5">
            {tour.oldPrice && (
              <span className="line-through text-emerald-200/70 font-normal">
                {tour.oldPrice}
              </span>
            )}
            <span>{tour.price}</span>
          </div>
        )}

        {tour.destination && (
          <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-xs text-slate-900 text-xs font-semibold">
            {getLoc(tour.destination, "name")}
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <Link to={`/tours/${tour.id}`}>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0b5d46] transition-colors line-clamp-1">
            {title}
          </h3>
        </Link>
        <p className="mt-2 text-sm text-slate-600 line-clamp-2 flex-1">
          {desc}
        </p>

        <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-600">
          {tour.duration && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#0b5d46] shrink-0" />
              <span className="truncate">{tour.duration}</span>
            </span>
          )}
          {tour.season && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#0b5d46] shrink-0" />
              <span className="truncate">{tour.season}</span>
            </span>
          )}
          {tour.maxPeople && (
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-[#0b5d46] shrink-0" />
              <span className="truncate">{tour.maxPeople}</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Plane className="h-3.5 w-3.5 text-[#d4af37] shrink-0" />
            <span className="truncate">
              {tour.hasTicket ? t.tours.ticketIncluded : t.tours.ticketNotIncluded}
            </span>
          </span>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onBook?.(tour.id)}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#0b5d46] text-white text-xs font-semibold hover:bg-[#074231] transition-colors cursor-pointer"
          >
            {t.nav.bookNow}
          </button>
          <Link
            to={`/tours/${tour.id}`}
            className="p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label={t.sections.details}
          >
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
