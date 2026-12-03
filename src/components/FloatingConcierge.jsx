import { useState } from "react";
import { MessageCircle, X, Phone, Send, CalendarCheck, Camera } from "lucide-react";

export function FloatingConcierge({ onOpenBooking }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-2 w-56 space-y-1">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenBooking();
            }}
            className="w-full px-3.5 py-2.5 rounded-xl text-left text-sm font-semibold text-[#0b5d46] hover:bg-emerald-50 flex items-center gap-2.5 cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" />
            Tezkor bron qilish
          </button>
          <a
            href="tel:+998907379343"
            className="w-full px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#f7f5f0] flex items-center gap-2.5"
          >
            <Phone className="h-4 w-4 text-[#0b5d46]" />
            +998 (90) 737 93 43
          </a>
          <a
            href="https://t.me/myrichtravel"
            target="_blank"
            rel="noreferrer"
            className="w-full px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#f7f5f0] flex items-center gap-2.5"
          >
            <Send className="h-4 w-4 text-sky-600" />
            Telegram
          </a>
          <a
            href="https://instagram.com/myrichtravel"
            target="_blank"
            rel="noreferrer"
            className="w-full px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#f7f5f0] flex items-center gap-2.5"
          >
            <Camera className="h-4 w-4 text-pink-600" />
            Instagram
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Tezkor aloqa"
        className="h-14 w-14 rounded-full bg-[#0b5d46] hover:bg-[#074231] text-white shadow-xl shadow-emerald-950/25 flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
