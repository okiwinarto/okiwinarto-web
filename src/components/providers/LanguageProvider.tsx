"use client";

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

export type Lang = "id" | "en";

export interface BiText {
  id: string;
  en: string;
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (bi: BiText) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "id",
  setLang: () => {},
  toggleLang: () => {},
  t: (bi) => bi.id,
});

function subscribeLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("ow:lang-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("ow:lang-change", callback);
  };
}

function getClientLang(): Lang {
  return window.localStorage.getItem("ow-lang") === "en" ? "en" : "id";
}

function getServerLang(): Lang {
  return "id";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, getClientLang, getServerLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    window.localStorage.setItem("ow-lang", next);
    document.documentElement.lang = next;
    window.dispatchEvent(new CustomEvent("ow:lang-change"));
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "id" ? "en" : "id");
  }, [lang, setLang]);

  const t = useCallback((bi: BiText) => bi[lang], [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
