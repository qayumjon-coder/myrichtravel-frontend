import { useState } from "react";
import { MapPin, Phone, Mail, CheckCircle2, Briefcase, Upload, Send, Camera, ChevronDown } from "lucide-react";
import { api } from "../api/client";
import { useLanguage } from "../context/LanguageContext";

const faqs = [
  {
    q: "Viza olishda yordam berasizlarmi?",
    a: "Ha, MyRich Travel jamoasi Dubay, Turkiya, Gruziya kabi vizasiz yo'nalishlardan tashqari, Shengen, Misr, Malayziya va boshqa davlatlar uchun hujjatlarni tayyorlash va elchixona jarayonlarida to'liq ko'maklashadi.",
  },
  {
    q: "To'lovni bo'lib to'lash yoki karta orqali amalga oshirish mumkinmi?",
    a: "Ha, to'lovlarni naqd, bank kartalari (Uzcard, Humo, Visa/Mastercard) hamda bank o'tkazmasi orqali qabul qilamiz.",
  },
  {
    q: "Oila yoki guruh bo'lib sayohat qilsak chegirmalar bormi?",
    a: "Albatta! 4 kishidan ortiq oilaviy yoki korporativ guruhlar uchun maxsus chegirmalar va individual transfer xizmatlari taqdim etiladi.",
  },
];

export function ContactPage() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(0);

  const [cForm, setCForm] = useState({ fullName: "", email: "", phone: "", message: "" });
  const [cLoading, setCLoading] = useState(false);
  const [cSuccess, setCSuccess] = useState(false);
  const [cError, setCError] = useState("");

  const [vForm, setVForm] = useState({
    fullName: "",
    phone: "",
    additionalPhone: "",
    telegramLink: "",
    specialization: "",
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [vLoading, setVLoading] = useState(false);
  const [vSuccess, setVSuccess] = useState(false);
  const [vError, setVError] = useState("");

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setCError("");
    setCLoading(true);
    try {
      await api.createContact(cForm);
      setCSuccess(true);
      setCForm({ fullName: "", email: "", phone: "", message: "" });
    } catch (err) {
      setCError(err.message);
    } finally {
      setCLoading(false);
    }
  };

  const handleVacancySubmit = async (e) => {
    e.preventDefault();
    setVError("");
    if (!resumeFile) {
      setVError("Iltimos, rezyume faylini tanlang!");
      return;
    }
    setVLoading(true);
    try {
      const uploadRes = await api.uploadDocument(resumeFile);
      await api.createVacancy({
        ...vForm,
        additionalPhone: vForm.additionalPhone || null,
        telegramLink: vForm.telegramLink || null,
        resume: uploadRes.url,
      });
      setVSuccess(true);
      setVForm({
        fullName: "",
        phone: "",
        additionalPhone: "",
        telegramLink: "",
        specialization: "",
      });
      setResumeFile(null);
    } catch (err) {
      setVError(err.message);
    } finally {
      setVLoading(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="hero-dots-bg border-b border-slate-100 py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
            Concierge Desk
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0b5d46] mt-2">
            {t.contact.title}
          </h1>
          <p className="mt-3 text-slate-600 max-w-2xl">{t.contact.subtitle}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* Emerald Info Card + Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-[#0b5d46] text-white rounded-3xl p-8 flex flex-col justify-between shadow-xl shadow-emerald-950/10">
            <div className="space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
                  MyRich Office
                </span>
                <h2 className="font-display text-2xl font-bold mt-2">Urgench Headquarters</h2>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-[#d4af37]" />
                  </div>
                  <div>
                    <div className="font-semibold text-emerald-100">{t.contact.addressTitle}</div>
                    <p className="text-white/90 mt-0.5">{t.contact.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-[#d4af37]" />
                  </div>
                  <div>
                    <div className="font-semibold text-emerald-100">{t.contact.phoneTitle}</div>
                    <a href="tel:+998907379343" className="text-white/90 hover:underline mt-0.5 block">
                      +998 (90) 737 93 43
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-[#d4af37]" />
                  </div>
                  <div>
                    <div className="font-semibold text-emerald-100">{t.contact.emailTitle}</div>
                    <a href="mailto:info@myrichtravel.com" className="text-white/90 hover:underline mt-0.5 block">
                      info@myrichtravel.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-white/15 flex items-center gap-3">
              <a
                href="https://t.me/myrichtravel"
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white hover:text-[#0b5d46] flex items-center justify-center transition-colors"
                aria-label="Telegram"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com/myrichtravel"
                target="_blank"
                rel="noreferrer"
                className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white hover:text-[#0b5d46] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Camera className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#f7f5f0] rounded-3xl border border-[#0b5d46]/10 p-8 sm:p-10">
            <h2 className="font-display text-2xl font-bold text-[#0b5d46] mb-6">
              {t.contact.formTitle}
            </h2>
            {cSuccess ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="h-14 w-14 text-[#10b981] mx-auto" />
                <p className="text-slate-800 font-medium">{t.contact.sentSuccess}</p>
                <button
                  type="button"
                  onClick={() => setCSuccess(false)}
                  className="text-sm text-[#0b5d46] font-semibold hover:underline cursor-pointer"
                >
                  + {t.contact.formTitle}
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                {cError && (
                  <div className="p-3.5 rounded-xl bg-red-50 text-red-700 text-sm border border-red-200">
                    {cError}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder={t.contact.fullName}
                    value={cForm.fullName}
                    onChange={(e) => setCForm({ ...cForm, fullName: e.target.value })}
                    className="px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b5d46]/30"
                  />
                  <input
                    type="email"
                    required
                    placeholder={t.contact.email}
                    value={cForm.email}
                    onChange={(e) => setCForm({ ...cForm, email: e.target.value })}
                    className="px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b5d46]/30"
                  />
                </div>
                <input
                  type="tel"
                  required
                  placeholder={t.contact.phone}
                  value={cForm.phone}
                  onChange={(e) => setCForm({ ...cForm, phone: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b5d46]/30"
                />
                <textarea
                  rows={4}
                  required
                  placeholder={t.contact.message}
                  value={cForm.message}
                  onChange={(e) => setCForm({ ...cForm, message: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b5d46]/30"
                />
                <button
                  type="submit"
                  disabled={cLoading}
                  className="px-8 py-3.5 rounded-full bg-[#0b5d46] text-white font-semibold text-sm hover:bg-[#074231] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {t.contact.send}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ + Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0b5d46]">
              Ko'p beriladigan savollar (FAQ)
            </h2>
            <div className="space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-bold text-slate-900 text-sm cursor-pointer hover:bg-[#f7f5f0]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-[#0b5d46]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-2">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 h-80 rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
            <iframe
              title="MyRich Travel Urgench Office"
              src="https://www.google.com/maps?q=Urgench,Uzbekistan&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        {/* Vacancy Section */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-10 shadow-sm">
          <div className="flex items-center gap-3.5 mb-2">
            <div className="h-11 w-11 rounded-2xl bg-emerald-50 text-[#0b5d46] flex items-center justify-center">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0b5d46]">
                {t.contact.vacancyTitle}
              </h2>
              <p className="text-sm text-slate-600">{t.contact.vacancySub}</p>
            </div>
          </div>

          {vSuccess ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="h-14 w-14 text-[#10b981] mx-auto" />
              <p className="text-slate-800 font-medium">{t.contact.applySuccess}</p>
            </div>
          ) : (
            <form onSubmit={handleVacancySubmit} className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {vError && (
                <div className="sm:col-span-2 p-3.5 rounded-xl bg-red-50 text-red-700 text-sm border border-red-200">
                  {vError}
                </div>
              )}
              <input
                type="text"
                required
                placeholder={t.contact.fullName}
                value={vForm.fullName}
                onChange={(e) => setVForm({ ...vForm, fullName: e.target.value })}
                className="px-4 py-3.5 rounded-xl bg-[#f7f5f0] border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b5d46]/30"
              />
              <input
                type="text"
                required
                placeholder={t.contact.specialization}
                value={vForm.specialization}
                onChange={(e) => setVForm({ ...vForm, specialization: e.target.value })}
                className="px-4 py-3.5 rounded-xl bg-[#f7f5f0] border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b5d46]/30"
              />
              <input
                type="tel"
                required
                placeholder={t.contact.phone}
                value={vForm.phone}
                onChange={(e) => setVForm({ ...vForm, phone: e.target.value })}
                className="px-4 py-3.5 rounded-xl bg-[#f7f5f0] border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b5d46]/30"
              />
              <input
                type="tel"
                placeholder={t.contact.additionalPhone}
                value={vForm.additionalPhone}
                onChange={(e) => setVForm({ ...vForm, additionalPhone: e.target.value })}
                className="px-4 py-3.5 rounded-xl bg-[#f7f5f0] border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b5d46]/30"
              />
              <input
                type="url"
                placeholder={t.contact.telegramLink}
                value={vForm.telegramLink}
                onChange={(e) => setVForm({ ...vForm, telegramLink: e.target.value })}
                className="px-4 py-3.5 rounded-xl bg-[#f7f5f0] border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b5d46]/30"
              />
              <label className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#f7f5f0] border border-dashed border-[#0b5d46]/40 text-sm text-slate-600 cursor-pointer hover:bg-emerald-50/40 transition-colors">
                <Upload className="h-4 w-4 text-[#0b5d46] shrink-0" />
                <span className="truncate">
                  {resumeFile ? resumeFile.name : t.contact.resumeFile}
                </span>
                <input
                  type="file"
                  required
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                  className="hidden"
                />
              </label>
              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={vLoading}
                  className="px-8 py-3.5 rounded-full bg-[#0b5d46] text-white font-semibold text-sm hover:bg-[#074231] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {t.contact.applyBtn}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
