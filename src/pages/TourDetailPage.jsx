import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Users,
  Plane,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ChevronDown,
} from "lucide-react";
import { api } from "../api/client";
import { useLanguage } from "../context/LanguageContext";
import { SafeImage } from "../components/SafeImage";
import { TourCard } from "../components/TourCard";

export function TourDetailPage({ onOpenBooking }) {
  const { id } = useParams();
  const { lang, t, getLoc } = useLanguage();
  const [tour, setTour] = useState(null);
  const [relatedTours, setRelatedTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");
  const [openDay, setOpenDay] = useState(1);

  useEffect(() => {
    setLoading(true);
    api
      .getTourById(id)
      .then((res) => {
        const fetched = res.tour;
        setTour(fetched);
        setActiveImage(fetched?.mainImage || fetched?.images?.[0] || "");
        if (fetched) {
          api
            .getTours({ isUzTour: fetched.isUzTour, limit: 4 })
            .then((rel) => {
              setRelatedTours((rel.tours || []).filter((x) => x.id !== fetched.id).slice(0, 3));
            })
            .catch(() => {});
        }
      })
      .catch(() => setTour(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="h-[460px] rounded-3xl bg-slate-100 animate-pulse" />
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-slate-600 mb-4">{t.tours.empty}</p>
        <Link to="/tours" className="text-[#0b5d46] font-semibold hover:underline">
          ← {t.nav.tours}
        </Link>
      </div>
    );
  }

  const title = getLoc(tour, "name");
  const description = getLoc(tour, "description");
  const included = tour[lang]?.included || tour.uz?.included || [];
  const excluded = tour[lang]?.excluded || tour.uz?.excluded || [];
  const allImages = tour.images?.length ? tour.images : tour.mainImage ? [tour.mainImage] : [];

  return (
    <div className="bg-white pb-20">
      <div className="bg-[#f7f5f0] border-b border-[#0b5d46]/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <Link
            to={tour.isUzTour ? "/uztours" : "/tours"}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b5d46] hover:text-[#074231]"
          >
            <ArrowLeft className="h-4 w-4" />
            {tour.isUzTour ? t.nav.uztours : t.nav.tours}
          </Link>
          {tour.destination && (
            <span className="px-3.5 py-1 rounded-full bg-white border border-[#0b5d46]/15 text-[#0b5d46] text-xs font-bold">
              {getLoc(tour.destination, "name")}
            </span>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Gallery, Description, Included/Excluded, Itinerary */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <div className="h-80 sm:h-[460px] rounded-3xl overflow-hidden border border-slate-200/80 shadow-lg bg-slate-100">
                <SafeImage
                  src={activeImage}
                  alt={title}
                  fallbackText={title}
                  className="w-full h-full object-cover"
                />
              </div>
              {allImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(img)}
                      className={`h-20 w-28 rounded-2xl overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                        activeImage === img
                          ? "border-[#0b5d46] scale-[1.02]"
                          : "border-transparent opacity-65 hover:opacity-100"
                      }`}
                    >
                      <SafeImage src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Overview */}
            <div className="p-7 sm:p-8 rounded-3xl bg-[#f7f5f0] border border-[#0b5d46]/10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
                Overview
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0b5d46] mt-2">
                {title}
              </h1>
              <p className="mt-4 text-slate-600 leading-relaxed text-base">
                {description}
              </p>
            </div>

            {/* Included / Excluded */}
            {(included.length > 0 || excluded.length > 0) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {included.length > 0 && (
                  <div className="p-6 rounded-3xl bg-emerald-50/50 border border-[#0b5d46]/15">
                    <h2 className="font-bold text-[#0b5d46] text-base mb-4">
                      Narx ichiga kiradi
                    </h2>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {included.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#10b981] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {excluded.length > 0 && (
                  <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200">
                    <h2 className="font-bold text-slate-800 text-base mb-4">
                      Narxga kirmaydi
                    </h2>
                    <ul className="space-y-2.5 text-sm text-slate-600">
                      {excluded.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <XCircle className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Day-by-day Itinerary Accordion */}
            {tour.itineraries && tour.itineraries.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#0b5d46]">
                  Sayohat dasturi (Kunma-kun)
                </h2>
                <div className="space-y-3">
                  {tour.itineraries.map((day) => {
                    const isOpen = openDay === day.dayNumber;
                    const dayTitle = day[lang]?.title || day.uz?.title;
                    const dayDesc = day[lang]?.description || day.uz?.description;
                    return (
                      <div
                        key={day.id}
                        className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenDay(isOpen ? null : day.dayNumber)}
                          aria-expanded={isOpen}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#f7f5f0] transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="px-3 py-1 rounded-full bg-[#0b5d46] text-white text-xs font-bold shrink-0">
                              {day.dayNumber}-kun
                            </span>
                            <span className="font-bold text-slate-900 text-sm sm:text-base">
                              {dayTitle}
                            </span>
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 text-slate-400 transition-transform ${
                              isOpen ? "rotate-180 text-[#0b5d46]" : ""
                            }`}
                          />
                        </button>
                        {isOpen && dayDesc && (
                          <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                            {dayDesc}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Sticky Booking Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-8 shadow-xl shadow-emerald-950/5 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  MyRich Package
                </span>
                <div className="mt-1 flex items-baseline gap-3">
                  {tour.price ? (
                    <div className="font-display text-3xl font-bold text-[#0b5d46]">
                      {tour.price}
                    </div>
                  ) : (
                    <div className="font-display text-2xl font-bold text-[#0b5d46]">
                      {title}
                    </div>
                  )}
                  {tour.oldPrice && (
                    <span className="text-base line-through text-slate-400">
                      {tour.oldPrice}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-3.5 pt-5 border-t border-slate-100 text-sm">
                {tour.duration && (
                  <div className="flex items-center justify-between py-1">
                    <span className="text-slate-500 inline-flex items-center gap-2.5">
                      <span className="h-8 w-8 rounded-lg bg-emerald-50 text-[#0b5d46] flex items-center justify-center">
                        <Clock className="h-4 w-4" />
                      </span>
                      {t.tours.duration}
                    </span>
                    <span className="font-semibold text-slate-900">{tour.duration}</span>
                  </div>
                )}
                {tour.season && (
                  <div className="flex items-center justify-between py-1">
                    <span className="text-slate-500 inline-flex items-center gap-2.5">
                      <span className="h-8 w-8 rounded-lg bg-emerald-50 text-[#0b5d46] flex items-center justify-center">
                        <Calendar className="h-4 w-4" />
                      </span>
                      {t.tours.season}
                    </span>
                    <span className="font-semibold text-slate-900">{tour.season}</span>
                  </div>
                )}
                {tour.maxPeople && (
                  <div className="flex items-center justify-between py-1">
                    <span className="text-slate-500 inline-flex items-center gap-2.5">
                      <span className="h-8 w-8 rounded-lg bg-emerald-50 text-[#0b5d46] flex items-center justify-center">
                        <Users className="h-4 w-4" />
                      </span>
                      {t.tours.maxPeople}
                    </span>
                    <span className="font-semibold text-slate-900">{tour.maxPeople}</span>
                  </div>
                )}
                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-500 inline-flex items-center gap-2.5">
                    <span className="h-8 w-8 rounded-lg bg-amber-50 text-[#d4af37] flex items-center justify-center">
                      <Plane className="h-4 w-4" />
                    </span>
                    Aviachipta
                  </span>
                  <span className="font-semibold text-slate-900">
                    {tour.hasTicket ? t.tours.ticketIncluded : t.tours.ticketNotIncluded}
                  </span>
                </div>
                {tour.location && (
                  <div className="pt-2">
                    <a
                      href={tour.location}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[#0b5d46] font-semibold hover:underline"
                    >
                      <MapPin className="h-4 w-4" />
                      Google Maps
                    </a>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onOpenBooking(tour.id)}
                className="w-full py-4 rounded-2xl bg-[#0b5d46] hover:bg-[#074231] text-white font-semibold text-sm shadow-lg shadow-emerald-950/15 transition-all cursor-pointer"
              >
                {t.tours.bookThisTour}
              </button>

              <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                  <span>24/7 MyRich Travel Concierge</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#10b981]" />
                  <span>Transparent pricing & instant confirmation</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Tours */}
        {relatedTours.length > 0 && (
          <div className="mt-20 pt-14 border-t border-slate-100">
            <h2 className="font-display text-3xl font-bold text-[#0b5d46] mb-8">
              O'xshash turlar
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {relatedTours.map((rel) => (
                <TourCard key={rel.id} tour={rel} onBook={onOpenBooking} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
