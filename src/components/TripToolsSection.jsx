import { useState } from "react";
import { Calculator, FileCheck2, Users, Hotel, Plane } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CustomSelect } from "./CustomSelect";

export function TripToolsSection({ destinations = [], onOpenBooking }) {
  const { lang, getLoc } = useLanguage();
  const [selectedDestId, setSelectedDestId] = useState(destinations[0]?.id || "");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [hotelStars, setHotelStars] = useState("4");
  const [withFlight, setWithFlight] = useState(true);

  const activeDest =
    destinations.find((d) => d.id === selectedDestId) || destinations[0] || null;

  // Taxminiy hisob ($)
  const basePerAdult = hotelStars === "5" ? 650 : hotelStars === "4" ? 450 : 320;
  const flightAdd = withFlight ? 380 : 0;
  const totalEstimate =
    Number(adults) * (basePerAdult + flightAdd) +
    Number(children) * Math.round((basePerAdult + flightAdd) * 0.65);

  const visaBadges = {
    VISA_FREE: {
      uz: "Vizasiz rejim",
      ru: "Без визы",
      en: "Visa-Free",
      cls: "bg-emerald-100 text-[#0b5d46]",
    },
    E_VISA: {
      uz: "Elektron / Aeroport vizasi",
      ru: "Электронная виза",
      en: "E-Visa / On Arrival",
      cls: "bg-amber-100 text-amber-800",
    },
    VISA_REQUIRED: {
      uz: "Elchixona vizasi talab etiladi",
      ru: "Требуется виза",
      en: "Visa Required",
      cls: "bg-slate-200 text-slate-800",
    },
  };

  const visaMeta = visaBadges[activeDest?.visaType || "VISA_FREE"] || visaBadges.VISA_FREE;

  return (
    <section className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Cost Calculator */}
        <div className="lg:col-span-7 bg-[#f7f5f0] rounded-3xl border border-[#0b5d46]/10 p-7 sm:p-9">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-11 w-11 rounded-2xl bg-[#0b5d46] text-white flex items-center justify-center">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0b5d46]">
                Sayohat Xarajat Kalkulyatori
              </h2>
              <p className="text-xs text-slate-500">
                Taxminiy byudjetni bir necha soniyada hisoblang
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white px-3.5 py-2.5 rounded-xl border border-slate-200">
              <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">
                Yo'nalish
              </label>
              <CustomSelect
                value={activeDest?.id || ""}
                onChange={setSelectedDestId}
                options={destinations.map((d) => ({
                  value: d.id,
                  label: getLoc(d, "name"),
                }))}
              />
            </div>

            <div className="bg-white px-3.5 py-2.5 rounded-xl border border-slate-200">
              <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">
                Mehmonxona toifasi
              </label>
              <CustomSelect
                value={hotelStars}
                onChange={setHotelStars}
                icon={Hotel}
                options={[
                  { value: "3", label: "3★ Standart" },
                  { value: "4", label: "4★ Komfort" },
                  { value: "5", label: "5★ Lyuks" },
                ]}
              />
            </div>

            <div className="bg-white px-3.5 py-2.5 rounded-xl border border-slate-200 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700 inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-[#0b5d46]" />
                Kattalar
              </span>
              <input
                type="number"
                min={1}
                max={20}
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className="w-16 text-right font-bold text-slate-900 focus:outline-none"
              />
            </div>

            <div className="bg-white px-3.5 py-2.5 rounded-xl border border-slate-200 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">Bolalar</span>
              <input
                type="number"
                min={0}
                max={10}
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className="w-16 text-right font-bold text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-slate-200">
            <span className="text-sm font-medium text-slate-700 inline-flex items-center gap-2">
              <Plane className="h-4 w-4 text-[#d4af37]" />
              Aviachipta (borish-kelish)
            </span>
            <input
              type="checkbox"
              checked={withFlight}
              onChange={(e) => setWithFlight(e.target.checked)}
              className="h-4 w-4 accent-[#0b5d46] cursor-pointer"
            />
          </div>

          <div className="mt-6 pt-5 border-t border-[#0b5d46]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-slate-500 uppercase font-semibold">
                Taxminiy umumiy narx
              </span>
              <div className="font-display text-3xl font-bold text-[#0b5d46]">
                ~${totalEstimate.toLocaleString()}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="px-6 py-3 rounded-full bg-[#0b5d46] hover:bg-[#074231] text-white text-sm font-semibold shadow transition-colors cursor-pointer"
            >
              Aniq narxni bilish →
            </button>
          </div>
        </div>

        {/* Right: Visa Guide */}
        <div className="lg:col-span-5 bg-[#0b5d46] text-white rounded-3xl p-7 sm:p-9 flex flex-col justify-between shadow-xl shadow-emerald-950/10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-11 w-11 rounded-2xl bg-white/15 text-[#d4af37] flex items-center justify-center">
                <FileCheck2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Viza Ma'lumotnomasi
                </h2>
                <p className="text-xs text-emerald-100/80">
                  Tanlangan yo'nalish bo'yicha viza tartibi
                </p>
              </div>
            </div>

            {activeDest && (
              <div className="bg-white/10 border border-white/15 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-xl">{getLoc(activeDest, "name")}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${visaMeta.cls}`}>
                    {visaMeta[lang] || visaMeta.uz}
                  </span>
                </div>
                <p className="text-sm text-emerald-50/90 leading-relaxed">
                  {getLoc(activeDest, "visaInfo") ||
                    "Mutaxassislarimiz sizga hujjatlarni tayyorlashda to'liq yordam beradi."}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-5 border-t border-white/15 text-xs text-emerald-100/80">
            * Viza qoidalari elchixona talablariga ko'ra o'zgarishi mumkin. Aniq ma'lumot uchun menejerlarimiz bilan bog'laning.
          </div>
        </div>
      </div>
    </section>
  );
}
