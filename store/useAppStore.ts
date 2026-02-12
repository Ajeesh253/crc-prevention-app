import { create } from 'zustand';
import storage from '../services/storage';
import i18n, { STORAGE_KEY } from '../locales/i18n';

interface AppState {
    language: string;
    setLanguage: (lang: string) => void;
    toggleLanguage: () => void;
}

export const useAppStore = create<AppState>((set) => ({
    language: storage.getItem(STORAGE_KEY) || 'en',

    setLanguage: (lang) => {
        i18n.changeLanguage(lang);
        storage.setItem(STORAGE_KEY, lang);
        set({ language: lang });
    },

    toggleLanguage: () => {
        set((state) => {
            const newLang = state.language === 'en' ? 'es' : 'en';
            i18n.changeLanguage(newLang);
            storage.setItem(STORAGE_KEY, newLang);
            return { language: newLang };
        });
    },
}));
