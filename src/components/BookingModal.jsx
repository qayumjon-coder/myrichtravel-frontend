import { useEffect, useRef, useState } from "react";
import { X, CheckCircle2, CalendarCheck, MapPin } from "lucide-react";
import { api } from "../api/client";
import { useLanguage } from "../context/LanguageContext";
import { CustomSelect } from "./CustomSelect";

export function BookingModal({ isOpen, onClose, initialTourId = "" }) {
  const dialogRef = useRef(null);
  const { t, getLoc } = useLanguage();
  const [tours, setTours] = useState([]);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [tourId, setTourId] = useState(initialTourId);
  const [ticketCount, setTicketCount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (initialTourId) setTourId(initialTourId);
  }, [initialTourId]);

  useEffect(() => {
    if (isOpen && tours.length === 0) {
      api.getTours({ limit: 50 }).then((res) => {
        setTours(res.tours || []);
      }).catch(() => {});
    }
  }, [isOpen, tours.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setSuccess(false);
      setError("");
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Safari fallback for light-dismiss (pointerdown + pointerup outside dialog)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) onClose();
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!tourId) {
      setError(t.booking.selectTour);
      return;
    }
    setLoading(true);
    try {
      await api.createBooking({
        fullName,
        phone,
        tourId,
        ticketCount: Number(ticketCount),
      });
      setSuccess(true);
      setFullName("");
      setPhone("");
      setTicketCount(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={onClose}
      aria-labelledby="booking-modal-title"
      className="m-auto w-full max-w-md rounded-3xl bg-white p-0 shadow-2xl border border-slate-200 text-slate-900"
    >
      <div className="p-7 sm:p-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-emerald-50 text-[#0b5d46] flex items-center justify-center">
              <CalendarCheck className="h-5 w-5" />
            </div>
            <h1 id="booking-modal-title" className="text-xl font-bold text-[#0b5d46]">
              {t.booking.title}
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.booking.close}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {success ? (
          <div className="py-6 text-center space-y-4">
            <CheckCircle2 className="h-14 w-14 text-emerald-500 mx-auto" />
            <p className="text-slate-700 font-medium">{t.booking.success}</p>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
            >
              {t.booking.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-sm border border-red-200">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {t.booking.fullName}
              </label>
              <input
                type="text"
                required
                autoFocus
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Alisher Valiyev"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {t.booking.phone}
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+998 90 123 45 67"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {t.booking.selectTour}
              </label>
              <div className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-[#0b5d46]/30">
                <CustomSelect
                  value={tourId}
                  onChange={setTourId}
                  icon={MapPin}
                  placeholder={`-- ${t.booking.selectTour} --`}
                  options={tours.map((tour) => ({
                    value: tour.id,
                    label: `${getLoc(tour, "name")}${tour.price ? ` (${tour.price})` : ""}`,
                  }))}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {t.booking.ticketCount}
              </label>
              <input
                type="number"
                min={1}
                required
                value={ticketCount}
                onChange={(e) => setTicketCount(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-[#0b5d46] text-white font-semibold text-sm hover:bg-[#074231] disabled:opacity-60 transition-all cursor-pointer"
            >
              {loading ? t.booking.submitting : t.booking.submit}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
