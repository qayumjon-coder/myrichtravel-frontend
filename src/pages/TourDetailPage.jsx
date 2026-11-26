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
} from "lucide-react";
import { api } from "../api/client";
import { useLanguage } from "../context/LanguageContext";
import { SafeImage } from "../components/SafeImage";

export function TourDetailPage({ onOpenBooking }) {
  const { id } = useParams();
  const { t, getLoc } = useLanguage();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    setLoading(true);
    api
      .getTourById(id)
      .then((res) => {
        setTour(res.tour);
        setActiveImage(res.tour?.mainImage || res.tour?.images?.[0] || "");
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
  const allImages = tour.images?.length ? tour.images : tour.mainImage ? [tour.mainImage] : [];

  return (
    <div className="bg-white pb-20">
      {/* Top Breadcrumb Bar */}
      <div className="bg-[#f8faf9] border-b border-slate-100 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <Link
            to={tour.isUzTour ? "/uztours" : "/tours"}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b5d46] hover:text-[#074231]"
          >
            <ArrowLeft className="h-4 w-4" />
            {tour.isUzTour ? t.nav.uztours : t.nav.tours}
          </Link>
          {tour.destination && (
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-[#0b5d46]/15 text-[#0b5d46] text-xs font-bold">
              {getLoc(tour.destination, "name")}
            </span>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Gallery + Description */}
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

            <div className="p-7 sm:p-8 rounded-3xl bg-[#f8faf9] border border-slate-200/70">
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
          </div>

          {/* Right: Sticky Booking Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-8 shadow-xl shadow-emerald-950/5 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  MyRich Package
                </span>
                {tour.price ? (
                  <div className="mt-1 font-display text-3xl font-bold text-[#0b5d46]">
                    {tour.price}
                  </div>
                ) : (
                  <div className="mt-1 font-display text-2xl font-bold text-[#0b5d46]">
                    {title}
                  </div>
                )}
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
      </div>
    </div>
  );
}
