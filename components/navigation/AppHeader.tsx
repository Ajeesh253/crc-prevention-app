import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppStore } from '@/store/useAppStore';
import { Globe } from 'lucide-react-native';

export default function AppHeader() {
    const { language, toggleLanguage } = useAppStore();

    return (
        <View style={styles.container}>
            <View style={styles.titleRow}>
                <Text style={styles.title}>CRC Prevention</Text>
            </View>
            <TouchableOpacity
                style={styles.langButton}
                onPress={toggleLanguage}
                activeOpacity={0.7}
            >
                <Globe size={16} color="#ffffff" />
                <Text style={styles.langText}>
                    {language === 'en' ? 'ES' : 'EN'}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 12,
        backgroundColor: '#003366',
        paddingTop: 54,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    title: {
        color: '#ffffff',
        fontSize: 20,
        fontWeight: 'bold',
        letterSpacing: -0.3,
    },
    langButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 14,
        paddingVertical: 8,
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    langText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 14,
    },
});
