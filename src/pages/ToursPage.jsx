import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Compass, MapPin, SlidersHorizontal, Search, Heart, ArrowUpDown, Plane } from "lucide-react";
import { api } from "../api/client";
import { useLanguage } from "../context/LanguageContext";
import { useWishlist } from "../context/WishlistContext";
import { TourCard } from "../components/TourCard";
import { CustomSelect } from "../components/CustomSelect";

export function ToursPage({ forceUzTour = false, onOpenBooking }) {
  const { t, getLoc } = useLanguage();
  const { wishlistIds } = useWishlist();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedDest = searchParams.get("destinationId") || "";
  const urlSearch = searchParams.get("search") || "";

  const [destinations, setDestinations] = useState([]);
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState(forceUzTour ? "domestic" : "all");
  const [searchInput, setSearchInput] = useState(urlSearch);
  const [sort, setSort] = useState("newest");
  const [onlyTicket, setOnlyTicket] = useState(false);
  const [onlyWishlist, setOnlyWishlist] = useState(false);

  useEffect(() => {
    setTab(forceUzTour ? "domestic" : "all");
  }, [forceUzTour]);

  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  useEffect(() => {
    api.getDestinations().then((res) => {
      setDestinations(res.destinations || []);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { limit: 50, sort };
    if (selectedDest && tab !== "domestic") params.destinationId = selectedDest;
    if (urlSearch) params.search = urlSearch;
    if (onlyTicket) params.hasTicket = true;
    if (tab === "domestic" || forceUzTour) params.isUzTour = true;
    else if (tab === "foreign") params.isUzTour = false;

    api
      .getTours(params)
      .then((res) => setTours(res.tours || []))
      .catch(() => setTours([]))
      .finally(() => setLoading(false));
  }, [selectedDest, tab, forceUzTour, urlSearch, sort, onlyTicket]);

  const handleDestChange = (id) => {
    const next = new URLSearchParams(searchParams);
    if (id) next.set("destinationId", id);
    else next.delete("destinationId");
    setSearchParams(next);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const next = new URLSearchParams(searchParams);
    if (searchInput.trim()) next.set("search", searchInput.trim());
    else next.delete("search");
    setSearchParams(next);
  };

  const visibleTours = onlyWishlist
    ? tours.filter((tour) => wishlistIds.includes(tour.id))
    : tours;

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="hero-dots-bg border-b border-slate-100 py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
            {forceUzTour ? "Silk Road Collection" : "Curated Journeys"}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0b5d46] mt-2">
            {forceUzTour ? t.nav.uztours : t.nav.tours}
          </h1>
          <p className="mt-3 text-slate-600 max-w-2xl text-base">
            {forceUzTour ? t.sections.uzToursSub : t.sections.destinationsSub}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Filter & Search Bar */}
        <div className="bg-[#f7f5f0] p-4 rounded-2xl border border-[#0b5d46]/10 space-y-3 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {!forceUzTour && (
              <div className="inline-flex bg-white p-1 rounded-xl border border-slate-200/80 shadow-xs self-start">
                {[
                  { id: "all", label: t.tours.all },
                  { id: "foreign", label: t.tours.foreign },
                  { id: "domestic", label: t.tours.domestic },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      tab === item.id
                        ? "bg-[#0b5d46] text-white shadow-xs"
                        : "text-slate-600 hover:text-[#0b5d46]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1 lg:justify-end">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center bg-white rounded-xl border border-slate-200/90 px-3 py-1.5 min-w-[220px]"
              >
                <Search className="h-4 w-4 text-slate-400 mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className="w-full bg-transparent text-sm text-slate-800 focus:outline-none"
                />
                <button
                  type="submit"
                  className="ml-2 px-3 py-1.5 rounded-lg bg-[#0b5d46] text-white text-xs font-semibold hover:bg-[#074231] cursor-pointer"
                >
                  OK
                </button>
              </form>

              {!forceUzTour && tab !== "domestic" && (
                <div className="bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 min-w-[195px]">
                  <CustomSelect
                    value={selectedDest}
                    onChange={handleDestChange}
                    icon={MapPin}
                    placeholder={t.tours.allDestinations}
                    ariaLabel={t.tours.allDestinations}
                    options={[
                      { value: "", label: t.tours.allDestinations },
                      ...destinations.map((d) => ({ value: d.id, label: getLoc(d, "name") })),
                    ]}
                  />
                </div>
              )}

              <div className="bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/90 min-w-[170px]">
                <CustomSelect
                  value={sort}
                  onChange={setSort}
                  icon={ArrowUpDown}
                  options={[
                    { value: "newest", label: "Eng yangi" },
                    { value: "price_asc", label: "Arzonidan" },
                    { value: "price_desc", label: "Qimmatidan" },
                  ]}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#0b5d46]/10">
            <button
              type="button"
              onClick={() => setOnlyTicket((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                onlyTicket
                  ? "bg-[#0b5d46] text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-[#0b5d46]"
              }`}
            >
              <Plane className="h-3.5 w-3.5" />
              {t.tours.ticketIncluded}
            </button>

            <button
              type="button"
              onClick={() => setOnlyWishlist((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                onlyWishlist
                  ? "bg-red-500 text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-red-300"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${onlyWishlist ? "fill-current" : ""}`} />
              Sevimlilar ({wishlistIds.length})
            </button>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-96 rounded-3xl bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : visibleTours.length === 0 ? (
          <div className="py-20 text-center bg-[#f7f5f0] rounded-3xl border border-[#0b5d46]/10 px-6">
            <Compass className="h-12 w-12 text-[#0b5d46]/40 mx-auto mb-3" />
            <p className="text-slate-600 font-medium mb-4">{t.tours.empty}</p>
            <Link
              to="/tours"
              onClick={() => {
                setTab("all");
                setSearchInput("");
                setOnlyTicket(false);
                setOnlyWishlist(false);
                setSearchParams({});
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0b5d46] text-white text-sm font-semibold hover:bg-[#074231]"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {t.tours.all}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} onBook={onOpenBooking} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
