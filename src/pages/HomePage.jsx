import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Headphones,
  FileCheck2,
  Building2,
  ArrowRight,
  ArrowUpRight,
  Star,
  MapPin,
  Search,
  Sparkles,
  Compass,
  Quote,
} from "lucide-react";
import { api } from "../api/client";
import { useLanguage } from "../context/LanguageContext";
import { SafeImage } from "../components/SafeImage";
import { TourCard } from "../components/TourCard";
import { CustomSelect } from "../components/CustomSelect";
import { TripToolsSection } from "../components/TripToolsSection";

export function HomePage({ onOpenBooking }) {
  const { t, getLoc } = useLanguage();
  const navigate = useNavigate();

  const [destinations, setDestinations] = useState([]);
  const [featuredTours, setFeaturedTours] = useState([]);
  const [uzTours, setUzTours] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [team, setTeam] = useState([]);
  const [partners, setPartners] = useState([]);
  const [settings, setSettings] = useState(null);

  // Quick Trip Finder state
  const [searchDestId, setSearchDestId] = useState("");
  const [searchType, setSearchType] = useState("foreign");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    Promise.allSettled([
      api.getDestinations(),
      api.getTours({ isFeatured: true, limit: 6 }),
      api.getUzTours(6),
      api.getHotels(),
      api.getGallery(true),
      api.getTestimonials(),
      api.getTeam(),
      api.getPartners(),
      api.getSettings(),
    ]).then(([d, f, u, h, g, ts, tm, p, s]) => {
      if (d.status === "fulfilled") setDestinations(d.value.destinations || []);
      if (f.status === "fulfilled") setFeaturedTours(f.value.tours || []);
      if (u.status === "fulfilled") setUzTours(u.value.tours || []);
      if (h.status === "fulfilled") setHotels(h.value.hotels || []);
      if (g.status === "fulfilled") setGallery((g.value.gallery || []).slice(0, 6));
      if (ts.status === "fulfilled") setTestimonials(ts.value.testimonials || []);
      if (tm.status === "fulfilled") setTeam(tm.value.team || []);
      if (p.status === "fulfilled") setPartners(p.value.partners || []);
      if (s.status === "fulfilled") setSettings(s.value.settings || null);
    });
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    if (searchType === "domestic") {
      const qs = params.toString();
      navigate(`/uztours${qs ? `?${qs}` : ""}`);
      return;
    }
    if (searchDestId) params.set("destinationId", searchDestId);
    const qs = params.toString();
    navigate(`/tours${qs ? `?${qs}` : ""}`);
  };

  const whyIcons = [ShieldCheck, Headphones, FileCheck2, Building2];

  return (
    <div className="bg-white">
      {/* HERO SECTION — Dribbble Editorial Luxury Travel */}
      <section className="relative hero-dots-bg pt-10 pb-20 lg:pt-16 lg:pb-24 border-b border-slate-100 overflow-hidden">
        {/* Soft Emerald Ambient Glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-emerald-200/35 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-amber-100/40 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Copy + Floating Search Widget */}
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-[#0b5d46]/15 text-[#0b5d46] text-xs font-semibold tracking-wide">
                <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.1] text-[#0b5d46]">
                {t.hero.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {t.hero.subtitle}
              </p>

              {/* Floating Pill Trip Finder with Custom Dropdowns & Search Input */}
              <form
                onSubmit={handleHeroSearch}
                className="bg-white p-2 rounded-2xl lg:rounded-full shadow-xl shadow-emerald-950/10 border border-slate-200/90 flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 max-w-2xl"
              >
                <div className="px-3 py-1.5 sm:border-r border-slate-200 shrink-0 min-w-[155px]">
                  <CustomSelect
                    value={searchType}
                    onChange={setSearchType}
                    icon={Compass}
                    ariaLabel={t.hero.searchType}
                    options={[
                      { value: "foreign", label: t.tours.foreign },
                      { value: "domestic", label: t.tours.domestic },
                    ]}
                  />
                </div>

                {searchType === "foreign" ? (
                  <div className="px-3 py-1.5 sm:border-r border-slate-200 shrink-0 min-w-[165px]">
                    <CustomSelect
                      value={searchDestId}
                      onChange={setSearchDestId}
                      icon={MapPin}
                      placeholder={t.hero.searchAllDest}
                      ariaLabel={t.hero.searchDest}
                      options={[
                        { value: "", label: t.hero.searchAllDest },
                        ...destinations.map((d) => ({ value: d.id, label: getLoc(d, "name") })),
                      ]}
                    />
                  </div>
                ) : null}

                <div className="flex-1 min-w-0 px-3 py-1.5 flex items-center gap-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.hero.searchPlaceholder}
                    className="w-full min-w-0 bg-transparent text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl sm:rounded-full bg-[#0b5d46] hover:bg-[#074231] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer shrink-0"
                >
                  <Search className="h-4 w-4" />
                  <span>{t.hero.searchBtn}</span>
                </button>
              </form>

              {/* Subtle Trust Row */}
              <div className="flex flex-wrap items-center gap-6 pt-1 text-xs sm:text-sm text-slate-500">
                <div className="flex items-center gap-1.5">
                  <div className="flex text-[#d4af37]">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-semibold text-slate-800">4.9</span>
                  <span>• {t.hero.ratingLabel}</span>
                </div>
              </div>
            </div>

            {/* Right Editorial Layered Photo Collage */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Main Hero Photo */}
                <div className="relative h-[380px] sm:h-[460px] rounded-3xl overflow-hidden shadow-2xl shadow-emerald-950/15 border-4 border-white">
                  <img
                    src="/images/hero-resort.jpg"
                    alt="Luxury Emerald Lagoon Resort"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#074231]/55 via-transparent to-transparent" />
                </div>

                {/* Overlapping Secondary Photo (Khiva Heritage) */}
                <div className="hidden sm:block absolute -bottom-8 -left-6 w-52 h-40 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                  <img
                    src="/images/hero-khiva.jpg"
                    alt="Ancient Khiva Ichan Kala"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-xs font-semibold text-white">
                    Khiva • Uzbekistan
                  </span>
                </div>

                {/* Floating Glass Badge (Top Right) */}
                <div className="absolute top-5 -right-2 sm:right-5 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-white/60">
                  <div className="text-xs text-slate-500 font-medium">MyRich Concierge</div>
                  <div className="text-lg font-bold text-[#0b5d46]">180+ {t.sections.toursLabel}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL STATEMENT STRIP (Inspired by Kaleo Luxury Editorial) */}
      <section className="bg-[#f7f5f0] py-14 border-b border-[#0b5d46]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#0b5d46]/70 mb-3">
            ✦ MyRich Philosophy ✦
          </span>
          <p className="font-display text-2xl sm:text-3xl text-[#0b5d46] leading-snug">
            {t.sections.aboutDesc}
          </p>
        </div>
      </section>

      {/* WHY US — Minimalist Numbered Editorial Philosophy */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
                MyRich Standard
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b5d46] mt-2">
                {t.whyUs.title}
              </h2>
            </div>
            <p className="text-slate-600 max-w-md text-sm sm:text-base">{t.whyUs.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.whyUs.items.map((item, idx) => {
              const Icon = whyIcons[idx] || ShieldCheck;
              return (
                <div
                  key={idx}
                  className="group p-7 rounded-3xl bg-slate-50/80 border border-slate-200/70 hover:bg-white hover:border-[#0b5d46]/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-[#0b5d46]/10 text-[#0b5d46] group-hover:bg-[#0b5d46] group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-2xl font-bold text-slate-300 group-hover:text-[#d4af37] transition-colors">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DESTINATIONS — Asymmetric Bento Grid */}
      <section className="py-20 bg-[#f7f5f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
                Curated Escapes
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b5d46] mt-2">
                {t.sections.destinationsTitle}
              </h2>
              <p className="mt-2 text-slate-600">{t.sections.destinationsSub}</p>
            </div>
            <Link
              to="/tours"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0b5d46]/25 text-sm font-semibold text-[#0b5d46] hover:bg-[#0b5d46] hover:text-white transition-all"
            >
              {t.sections.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[210px] gap-4 sm:gap-5">
            {destinations.slice(0, 7).map((dest, idx) => {
              const name = getLoc(dest, "name");
              const isFeatured = idx === 0;
              return (
                <Link
                  key={dest.id}
                  to={`/tours?destinationId=${dest.id}`}
                  className={`group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 ${
                    isFeatured ? "col-span-2 row-span-2" : ""
                  }`}
                >
                  <SafeImage
                    src={dest.mainImage}
                    alt={name}
                    fallbackText={name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#074231]/90 via-[#074231]/20 to-transparent" />

                  {/* Top Right Arrow Pill */}
                  <div className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-white group-hover:text-[#0b5d46] transition-all">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <h3 className={`font-display font-bold leading-tight ${isFeatured ? "text-3xl" : "text-xl"}`}>
                      {name}
                    </h3>
                    <p className="text-xs text-emerald-200 font-medium mt-1.5">
                      {dest.tourCount || dest.actualTourCount || 0}+ {t.sections.toursLabel}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT & STATS — Deep Emerald Showcase */}
      <section id="about" className="py-20 bg-[#0b5d46] text-white relative overflow-hidden">
        <div className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
              MyRich Travel
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 mb-5 text-white">
              {t.sections.aboutTitle}
            </h2>
            <p className="text-emerald-50/90 leading-relaxed text-base sm:text-lg">
              {t.sections.aboutDesc}
            </p>
            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0b5d46] font-semibold text-sm hover:bg-emerald-50 transition-colors shadow-lg"
              >
                {t.nav.contact}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              { value: settings?.yearsExp || t.sections.stats[0].value, label: t.sections.stats[0].label },
              { value: settings?.toursCount || t.sections.stats[1].value, label: t.sections.stats[1].label },
              { value: settings?.clientsCount || t.sections.stats[2].value, label: t.sections.stats[2].label },
              { value: settings?.partnersCount || t.sections.stats[3].value, label: t.sections.stats[3].label },
            ].map((st, idx) => (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm hover:bg-white/15 transition-colors"
              >
                <div className="font-display text-3xl sm:text-4xl font-bold text-[#d4af37]">
                  {st.value}
                </div>
                <div className="mt-2 text-sm text-emerald-50 font-medium">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED / HOT TOURS */}
      {featuredTours.length > 0 && (
        <section className="py-20 bg-[#f7f5f0] border-b border-[#0b5d46]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
                  Best Sellers
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b5d46] mt-2">
                  {t.tours.foreign}
                </h2>
                <p className="mt-2 text-slate-600">{t.sections.destinationsSub}</p>
              </div>
              <Link
                to="/tours"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0b5d46]/25 text-sm font-semibold text-[#0b5d46] hover:bg-[#0b5d46] hover:text-white transition-all"
              >
                {t.sections.viewAll}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {featuredTours.map((tour) => (
                <TourCard key={tour.id} tour={tour} onBook={onOpenBooking} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* UZBEKISTAN TOURS */}
      {uzTours.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
                  Silk Road Heritage
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b5d46] mt-2">
                  {t.sections.uzToursTitle}
                </h2>
                <p className="mt-2 text-slate-600">{t.sections.uzToursSub}</p>
              </div>
              <Link
                to="/uztours"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0b5d46]/25 text-sm font-semibold text-[#0b5d46] hover:bg-[#0b5d46] hover:text-white transition-all"
              >
                {t.sections.viewAll}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {uzTours.map((tour) => (
                <TourCard key={tour.id} tour={tour} onBook={onOpenBooking} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* MID-PAGE CUSTOM ITINERARY CTA SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl bg-gradient-to-r from-[#074231] via-[#0b5d46] to-[#10b981] p-8 sm:p-12 text-white overflow-hidden shadow-2xl shadow-emerald-950/15 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="max-w-2xl relative z-10">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-[#d4af37] text-[11px] font-bold uppercase tracking-widest mb-3">
                {t.hero.ctaBadge}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                {t.hero.ctaTitle}
              </h2>
              <p className="mt-3 text-emerald-50/90 text-sm sm:text-base">
                {t.hero.ctaSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 relative z-10 shrink-0">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="px-7 py-3.5 rounded-full bg-white text-[#0b5d46] font-semibold text-sm hover:bg-[#f7f5f0] shadow-lg transition-all cursor-pointer"
              >
                {t.hero.ctaButton}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CALCULATOR & VISA GUIDE */}
      {destinations.length > 0 && (
        <TripToolsSection destinations={destinations} onOpenBooking={onOpenBooking} />
      )}

      {/* HOTELS */}
      {hotels.length > 0 && (
        <section className="py-20 bg-[#f7f5f0] border-t border-[#0b5d46]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
                Handpicked Stays
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b5d46] mt-2">
                {t.sections.hotelsTitle}
              </h2>
              <p className="mt-2 text-slate-600">{t.sections.hotelsSub}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {hotels.map((hotel) => {
                const name = getLoc(hotel, "name");
                return (
                  <div
                    key={hotel.id}
                    className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="h-48 overflow-hidden">
                      <SafeImage
                        src={hotel.image}
                        alt={name}
                        fallbackText={name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-0.5 text-[#d4af37] mb-2">
                        {Array.from({ length: hotel.stars || 4 }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <h3 className="font-bold text-slate-900 text-base">{name}</h3>
                      {hotel.location && (
                        <p className="text-xs text-slate-500 mt-1.5 inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#0b5d46]" />
                          {hotel.location}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS & TEAM */}
      {(testimonials.length > 0 || team.length > 0) && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-24">
            {testimonials.length > 0 && (
              <div>
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
                    Traveler Stories
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b5d46] mt-2">
                    {t.sections.testimonialsTitle}
                  </h2>
                  <p className="mt-2 text-slate-600">{t.sections.testimonialsSub}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {testimonials.map((item) => (
                    <div
                      key={item.id}
                      className="p-8 rounded-3xl bg-[#f8faf9] border border-slate-200/80 flex flex-col justify-between relative"
                    >
                      <Quote className="h-10 w-10 text-[#0b5d46]/10 absolute top-6 right-6" />
                      <div>
                        <div className="flex items-center gap-1 text-[#d4af37] mb-4">
                          {Array.from({ length: item.rating || 5 }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <p className="text-slate-700 text-base leading-relaxed">
                          “{getLoc(item, "content")}”
                        </p>
                      </div>
                      <div className="mt-6 flex items-center gap-3.5 pt-5 border-t border-slate-200/70">
                        <div className="h-11 w-11 rounded-full overflow-hidden shrink-0 ring-2 ring-[#0b5d46]/20">
                          <SafeImage
                            src={item.image}
                            alt={getLoc(item, "author")}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span className="font-bold text-slate-900 text-sm">
                          {getLoc(item, "author")}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {team.length > 0 && (
              <div>
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
                    Travel Experts
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0b5d46] mt-2">
                    {t.sections.teamTitle}
                  </h2>
                  <p className="mt-2 text-slate-600">{t.sections.teamSub}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {team.map((member) => (
                    <div
                      key={member.id}
                      className="group bg-[#f8faf9] rounded-3xl border border-slate-200/80 overflow-hidden text-center hover:shadow-lg transition-all"
                    >
                      <div className="h-60 overflow-hidden">
                        <SafeImage
                          src={member.image}
                          alt={member.fullName}
                          fallbackText={member.fullName}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-slate-900">{member.fullName}</h3>
                        <p className="text-xs text-[#0b5d46] font-semibold mt-1">
                          {getLoc(member, "position")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* GALLERY PREVIEW & PARTNERS */}
      {(gallery.length > 0 || partners.length > 0) && (
        <section className="py-16 bg-[#f7f5f0] border-t border-[#0b5d46]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
            {gallery.length > 0 && (
              <div>
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0b5d46]">
                      {t.sections.galleryTitle}
                    </h2>
                    <p className="mt-1 text-slate-600 text-sm">{t.sections.gallerySub}</p>
                  </div>
                  <Link
                    to="/gallery"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b5d46] hover:text-[#074231]"
                  >
                    {t.sections.viewAll}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {gallery.map((g) => (
                    <Link
                      key={g.id}
                      to="/gallery"
                      className="h-36 rounded-2xl overflow-hidden shadow-xs hover:opacity-90 transition-opacity"
                    >
                      <SafeImage
                        src={g.image}
                        alt="Gallery"
                        className="w-full h-full object-cover"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {partners.length > 0 && (
              <div>
                <h2 className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
                  {t.sections.partnersTitle}
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
                  {partners.map((p) => (
                    <div
                      key={p.id}
                      className="px-6 py-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-sm font-semibold text-[#0b5d46]"
                    >
                      {p.name}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
