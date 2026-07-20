"use client";

import { useEffect, useState } from "react";
import { LangContext, type Lang } from "@/lib/i18n";

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ko");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("dotlens.lang");
      if (saved === "en" || saved === "ko") setLangState(saved);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("dotlens.lang", next);
    } catch {
      /* storage unavailable */
    }
  };

  // Keep <html lang> in sync so screen readers announce in the right language.
  useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.lang = lang === "ko" ? "ko" : "en";
  }, [lang]);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}
