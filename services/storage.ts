import { Platform } from 'react-native';

let storageBackend: {
    setItem: (key: string, value: string) => void;
    getItem: (key: string) => string | undefined;
    removeItem: (key: string) => void;
};

if (Platform.OS === 'web') {
    // Web fallback using localStorage
    storageBackend = {
        setItem: (key: string, value: string) => {
            try {
                localStorage.setItem(key, value);
            } catch (e) { }
        },
        getItem: (key: string) => {
            try {
                return localStorage.getItem(key) ?? undefined;
            } catch (e) {
                return undefined;
            }
        },
        removeItem: (key: string) => {
            try {
                localStorage.removeItem(key);
            } catch (e) { }
        },
    };
} else {
    // Native: use MMKV
    const { MMKV } = require('react-native-mmkv');
    const mmkv = new MMKV();
    storageBackend = {
        setItem: (key: string, value: string) => {
            mmkv.set(key, value);
        },
        getItem: (key: string) => {
            return mmkv.getString(key);
        },
        removeItem: (key: string) => {
            mmkv.delete(key);
        },
    };
}

export default storageBackend;
