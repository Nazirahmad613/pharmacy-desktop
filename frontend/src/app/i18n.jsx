import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import translationEN from "./Locales/en/translation.json";
import translationFA from "./Locales/fa/translation.json";

const resources = {
  en: { translation: translationEN },
  fa: { translation: translationFA },
};

// ✅ زبان پیش‌فرض صریح — قبل از init در localStorage ست می‌شود
const DEFAULT_LANGUAGE = "fa";
const SUPPORTED_LANGUAGES = ["fa", "en"];

// اگر localStorage خالی است یا زبان ذخیره‌شده پشتیبانی نمی‌شود، "fa" ست کن
const storedLang = localStorage.getItem("i18nextLng");
if (!storedLang || !SUPPORTED_LANGUAGES.includes(storedLang)) {
  localStorage.setItem("i18nextLng", DEFAULT_LANGUAGE);
}

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources,
    lng: localStorage.getItem("i18nextLng") || DEFAULT_LANGUAGE, // ✅ زبان اولیه صریح
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: SUPPORTED_LANGUAGES,
    interpolation: { escapeValue: false },
    detection: {
      // ✅ فقط localStorage — navigator را حذف کن تا زبان مرورگر غالب نشود
      order: ["localStorage"],
      caches: ["localStorage"],
      lookupLocalStorage: "i18nextLng",
    },
  });

export default i18n;