import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import translationES from './locales/es.json';
import translationEN from './locales/en.json';
import translationCA from './locales/ca.json';
import translationFR from './locales/fr.json';

const resources = {
  es: { translation: translationES },
  en: { translation: translationEN },
  ca: { translation: translationCA },
  fr: { translation: translationFR }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'es',
    supportedLngs: ['es', 'en', 'ca', 'fr'],
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
