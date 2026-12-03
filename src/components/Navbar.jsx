import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  MapPin,
  Calendar,
  Clock,
  Send,
  Camera,
  Mail,
  Menu,
  X,
  ChevronDown,
  Plane,
  Crown,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function Navbar({ onOpenBooking }) {
  const { lang, changeLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const uzMonths = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"];
  const uzDays = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
  const dateStr =
    lang === "uz"
      ? `${uzDays[now.getDay()]}, ${now.getDate()}-${uzMonths[now.getMonth()]} ${now.getFullYear()}`
      : now.toLocaleDateString(lang === "ru" ? "ru-RU" : "en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        });
  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const linkClass = ({ isActive }) =>
    `px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
      isActive
        ? "text-[#0b5d46] border-b-2 border-[#0b5d46]"
        : "text-slate-600 hover:text-[#0b5d46]"
    }`;

  const flags = [
    { code: "uz", label: "UZ", flag: "🇺🇿" },
    { code: "en", label: "EN", flag: "🇬🇧" },
    { code: "ru", label: "RU", flag: "🇷🇺" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs">
      {/* Top Emerald Info Bar */}
      <div className="bg-[#0b5d46] text-white text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 capitalize">
              <Calendar className="h-3.5 w-3.5 text-emerald-200" />
              {dateStr}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-emerald-200" />
              Urgench
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-emerald-200" />
              {timeStr}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://t.me/myrichtravel"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="hover:text-emerald-200 transition-colors"
            >
              <Send className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://instagram.com/myrichtravel"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="hover:text-emerald-200 transition-colors"
            >
              <Camera className="h-3.5 w-3.5" />
            </a>
            <a
              href="mailto:info@myrichtravel.com"
              aria-label="Email"
              className="hover:text-emerald-200 transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 border-b border-slate-100">
        <div className="flex items-center justify-between h-18">
          {/* Logo matching MyRich Travel */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative h-10 w-10 rounded-xl bg-[#0b5d46] flex items-center justify-center text-white shadow-xs">
              <Crown className="h-3.5 w-3.5 text-[#d4af37] absolute -top-2" />
              <Plane className="h-5 w-5" />
            </div>
            <div className="leading-none">
              <span className="block text-[10px] font-bold tracking-widest text-[#d4af37] uppercase">
                MY
              </span>
              <span className="block text-sm font-extrabold tracking-tight text-[#0b5d46] uppercase">
                RICH
              </span>
              <span className="block text-[11px] font-bold tracking-wider text-[#0b5d46] uppercase">
                TRAVEL
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            <NavLink to="/" end className={linkClass}>
              {t.nav.home}
            </NavLink>
            <a
              href="/#about"
              className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-600 hover:text-[#0b5d46] transition-colors"
            >
              {t.nav.about}
            </a>
            <NavLink to="/gallery" className={linkClass}>
              {t.nav.gallery}
            </NavLink>

            {/* Travel Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-600 hover:text-[#0b5d46] inline-flex items-center gap-1 cursor-pointer"
              >
                {t.nav.tours}
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {dropdownOpen && (
                <div className="absolute left-0 top-full pt-1 w-52 z-50">
                  <div className="bg-white rounded-xl shadow-lg border border-slate-100 py-2">
                    <Link
                      to="/tours"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-[#0b5d46]"
                    >
                      {t.tours.foreign}
                    </Link>
                    <Link
                      to="/uztours"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-[#0b5d46]"
                    >
                      {t.nav.uztours}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/news" className={linkClass}>
              {t.nav.news}
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              {t.nav.contact}
            </NavLink>
          </nav>

          {/* Language Switcher & Booking Button */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="inline-flex items-center bg-slate-100 rounded-full p-1 border border-slate-200/80">
              {flags.map((f) => (
                <button
                  key={f.code}
                  type="button"
                  onClick={() => changeLang(f.code)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    lang === f.code
                      ? "bg-white text-[#0b5d46] shadow-xs"
                      : "text-slate-500 hover:text-[#0b5d46]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="px-5 py-2.5 rounded-full bg-[#0b5d46] hover:bg-[#074231] text-white font-semibold text-xs uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
            >
              {t.nav.bookNow}
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg text-[#0b5d46] hover:bg-emerald-50 cursor-pointer"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 py-4 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className={linkClass}>
              {t.nav.home}
            </NavLink>
            <NavLink to="/tours" onClick={() => setMobileOpen(false)} className={linkClass}>
              {t.nav.tours}
            </NavLink>
            <NavLink to="/uztours" onClick={() => setMobileOpen(false)} className={linkClass}>
              {t.nav.uztours}
            </NavLink>
            <NavLink to="/gallery" onClick={() => setMobileOpen(false)} className={linkClass}>
              {t.nav.gallery}
            </NavLink>
            <NavLink to="/news" onClick={() => setMobileOpen(false)} className={linkClass}>
              {t.nav.news}
            </NavLink>
            <NavLink to="/contact" onClick={() => setMobileOpen(false)} className={linkClass}>
              {t.nav.contact}
            </NavLink>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1">
              {flags.map((f) => (
                <button
                  key={f.code}
                  type="button"
                  onClick={() => changeLang(f.code)}
                  className={`px-2.5 py-1 rounded text-xs font-bold ${
                    lang === f.code ? "bg-[#0b5d46] text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="flex-1 py-2.5 px-4 rounded-lg bg-[#0b5d46] text-white font-semibold text-xs uppercase text-center"
            >
              {t.nav.bookNow}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
