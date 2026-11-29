import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { LANGUAGES, translate } from "@/lib/i18n";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("js_lang");
      if (stored && LANGUAGES.some((l) => l.code === stored)) setLangState(stored);
    } catch {
      /* storage unavailable — keep the default */
    }
  }, []);

  const setLang = useCallback((code) => {
    setLangState(code);
    try {
      window.localStorage.setItem("js_lang", code);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: (key) => translate(lang, key),
      speechLang: (LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0]).speech,
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return { lang: "en", setLang: () => {}, t: (key) => translate("en", key), speechLang: "en-IN" };
  }
  return ctx;
}