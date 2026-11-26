import { createContext, useContext, useState } from "react";
import { translations } from "../i18n/translations";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem("mrt_lang") || "uz");

  const changeLang = (newLang) => {
    setLang(newLang);
    localStorage.setItem("mrt_lang", newLang);
  };

  const t = translations[lang] || translations.uz;

  // API dan kelgan ko'p tilli obyektlardan kerakli tilni olish helperi
  const getLoc = (item, field = "name") => {
    if (!item) return "";
    return item[lang]?.[field] || item.uz?.[field] || item.ru?.[field] || item.en?.[field] || "";
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t, getLoc }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
