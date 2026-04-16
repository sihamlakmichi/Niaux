"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import { translations, languages, type Language, type TranslationType } from "./translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationType;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    // Check localStorage for saved language preference
    const savedLang = localStorage.getItem("nevux-lang") as Language | null;
    if (savedLang && savedLang in languages) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("nevux-lang", lang);
    // Update document direction
    document.documentElement.dir = languages[lang].dir;
    document.documentElement.lang = lang;
  }, []);

  useEffect(() => {
    document.documentElement.dir = languages[language].dir;
    document.documentElement.lang = language;
  }, [language]);

  const t = translations[language];
  const dir = languages[language].dir as "ltr" | "rtl";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
