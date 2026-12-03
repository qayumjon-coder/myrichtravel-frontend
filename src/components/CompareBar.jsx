import { useEffect, useRef, useState } from "react";
import { Scale, X, Check, Minus } from "lucide-react";
import { api } from "../api/client";
import { useWishlist } from "../context/WishlistContext";
import { useLanguage } from "../context/LanguageContext";

export function CompareBar({ onOpenBooking }) {
  const { compareIds, toggleCompare, clearCompare } = useWishlist();
  const { getLoc, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [tours, setTours] = useState([]);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (open && compareIds.length > 0) {
      Promise.all(compareIds.map((id) => api.getTourById(id).then((r) => r.tour)))
        .then(setTours)
        .catch(() => {});
    }
  }, [open, compareIds]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  if (compareIds.length === 0) return null;

  return (
    <>
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 bg-slate-950 text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-4 border border-white/15">
        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold">
          <Scale className="h-4 w-4 text-[#d4af37]" />
          Taqqoslash: {compareIds.length} ta tur
        </span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="px-4 py-1.5 rounded-full bg-[#0b5d46] hover:bg-[#10b981] text-white text-xs font-bold cursor-pointer transition-colors"
        >
          Ko'rish
        </button>
        <button
          type="button"
          onClick={clearCompare}
          aria-label="Tozalash"
          className="text-slate-400 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        onClose={() => setOpen(false)}
        aria-labelledby="compare-title"
        className="m-auto w-full max-w-4xl rounded-3xl bg-white p-0 shadow-2xl border border-slate-200"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h1 id="compare-title" className="font-display text-xl font-bold text-[#0b5d46]">
            Turlarni taqqoslash
          </h1>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-3 pr-4 text-slate-500 font-medium">Parametr</th>
                {tours.map((tour) => (
                  <th key={tour.id} className="py-3 px-4 font-bold text-[#0b5d46] min-w-[180px]">
                    <div className="flex items-center justify-between gap-2">
                      <span>{getLoc(tour, "name")}</span>
                      <button
                        type="button"
                        onClick={() => toggleCompare(tour.id)}
                        className="text-slate-400 hover:text-red-500 cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 pr-4 text-slate-500">Narxi</td>
                {tours.map((tour) => (
                  <td key={tour.id} className="py-3 px-4 font-bold text-slate-900">
                    {tour.price || "—"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 text-slate-500">{t.tours.duration}</td>
                {tours.map((tour) => (
                  <td key={tour.id} className="py-3 px-4 text-slate-700">
                    {tour.duration || "—"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 text-slate-500">{t.tours.season}</td>
                {tours.map((tour) => (
                  <td key={tour.id} className="py-3 px-4 text-slate-700">
                    {tour.season || "—"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 text-slate-500">Aviachipta</td>
                {tours.map((tour) => (
                  <td key={tour.id} className="py-3 px-4">
                    {tour.hasTicket ? (
                      <Check className="h-4 w-4 text-[#10b981]" />
                    ) : (
                      <Minus className="h-4 w-4 text-slate-400" />
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4" />
                {tours.map((tour) => (
                  <td key={tour.id} className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onOpenBooking(tour.id);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#0b5d46] text-white text-xs font-semibold hover:bg-[#074231] cursor-pointer"
                    >
                      {t.nav.bookNow}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </dialog>
    </>
  );
}
