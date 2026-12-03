import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Plane, Send, Camera, Crown } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#074231] text-emerald-50 border-t border-[#0b5d46]">
      {/* Pre-Footer Luxury CTA Strip */}
      <div className="bg-[#0b5d46] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              MyRich Travel Concierge
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              {t.hero.title}
            </h2>
          </div>
          <Link
            to="/contact"
            className="px-7 py-3.5 rounded-full bg-white text-[#0b5d46] font-semibold text-sm hover:bg-[#f7f5f0] transition-colors shadow-lg shrink-0"
          >
            {t.nav.contact} →
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
            <div className="relative h-10 w-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
              <Crown className="h-3.5 w-3.5 text-[#d4af37] absolute -top-2" />
              <Plane className="h-5 w-5" />
            </div>
            <span className="font-display text-xl font-bold text-white">
              MyRich <span className="text-[#d4af37]">Travel</span>
            </span>
          </Link>
          <p className="text-sm text-emerald-100/80 leading-relaxed max-w-sm">
            {t.footer.desc}
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a
              href="https://t.me/myrichtravel"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="h-9 w-9 rounded-lg bg-white/10 hover:bg-white hover:text-[#0b5d46] flex items-center justify-center transition-colors"
            >
              <Send className="h-4 w-4" />
            </a>
            <a
              href="https://instagram.com/myrichtravel"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="h-9 w-9 rounded-lg bg-white/10 hover:bg-white hover:text-[#0b5d46] flex items-center justify-center transition-colors"
            >
              <Camera className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-base mb-4">
            {t.footer.quickLinks}
          </h3>
          <ul className="space-y-2.5 text-sm text-emerald-100/85">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                {t.nav.home}
              </Link>
            </li>
            <li>
              <Link to="/tours" className="hover:text-white transition-colors">
                {t.nav.tours}
              </Link>
            </li>
            <li>
              <Link to="/uztours" className="hover:text-white transition-colors">
                {t.nav.uztours}
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-white transition-colors">
                {t.nav.gallery}
              </Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-white transition-colors">
                {t.nav.news}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        {/* Contacts */}
        <div>
          <h3 className="text-white font-semibold text-base mb-4">
            {t.footer.contacts}
          </h3>
          <ul className="space-y-3 text-sm text-emerald-100/85">
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-emerald-300 mt-0.5 shrink-0" />
              <span>{t.contact.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-emerald-300 shrink-0" />
              <a href="tel:+998907379343" className="hover:text-white transition-colors">
                +998 (90) 737 93 43
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-emerald-300 shrink-0" />
              <a href="mailto:info@myrichtravel.com" className="hover:text-white transition-colors">
                info@myrichtravel.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-[#053325] py-4 text-center text-xs text-emerald-200/70">
        © {new Date().getFullYear()} MyRich Travel. {t.footer.rights}
      </div>
    </footer>
  );
}
