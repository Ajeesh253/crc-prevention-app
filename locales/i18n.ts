import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';
import storage from '../services/storage';
import en from './en.json';
import es from './es.json';

export const STORAGE_KEY = 'user-language';

const resources = {
    en: { translation: en },
    es: { translation: es },
};

const initI18n = async () => {
    let savedLanguage = storage.getItem(STORAGE_KEY);
    if (!savedLanguage) {
        savedLanguage = getLocales()[0]?.languageCode ?? 'en';
    }

    await i18n.use(initReactI18next).init({
        resources,
        lng: savedLanguage,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
    });
};

initI18n();

export default i18n;
