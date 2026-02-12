import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import {
    HeartPulse,
    AlertTriangle,
    CheckCircle2,
    Phone,
} from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import VoiceOver from '@/components/features/VoiceOver/VoiceOver';

// ─── After Test illustration images ─────────────────────────────────
const afterImages = {
    afterTest: require('@/assets/images/Preparing_for_colonoscopy/After the test/AfterTest.png'),
    noDriving: require('@/assets/images/Preparing_for_colonoscopy/After the test/NoDriving.png'),
    pain: require('@/assets/images/Preparing_for_colonoscopy/After the test/Pain.png'),
    nausea: require('@/assets/images/Preparing_for_colonoscopy/After the test/Naseua.png'),
    diabetesMeds: require('@/assets/images/Preparing_for_colonoscopy/After the test/DiabetesMeds.png'),
};

// Voice-over
const afterVoice = require('@/assets/images/Preparing_for_colonoscopy/After the test/Voice/tab2_gs7_en.mp3');

export default function AfterTest() {
    const { t } = useTranslation();
    const recoveryItems = t('after_test.recovery_items', { returnObjects: true }) as string[];
    const warningItems = t('after_test.warning_items', { returnObjects: true }) as string[];
    const normalItems = t('after_test.normal_items', { returnObjects: true }) as string[];

    return (
        <View style={styles.container}>
            <Animated.View entering={FadeInDown.delay(100)}>
                <Text style={styles.title}>{t('after_test.title')}</Text>
                <Text style={styles.subtitle}>{t('after_test.subtitle')}</Text>
            </Animated.View>

            {/* Voice-over */}
            <Animated.View entering={FadeInDown.delay(150)} style={{ marginBottom: 14 }}>
                <VoiceOver
                    source={afterVoice}
                    label="🔊 Listen to Aftercare Instructions"
                    color="#0284c7"
                />
            </Animated.View>

            {/* Illustration strip */}
            <Animated.View entering={FadeInDown.delay(180)}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.illustrationScroll}
                >
                    {[
                        { img: afterImages.afterTest, label: 'Recovery', color: '#059669' },
                        { img: afterImages.noDriving, label: 'No Driving', color: '#dc2626' },
                        { img: afterImages.diabetesMeds, label: 'Resume Meds', color: '#2563eb' },
                        { img: afterImages.pain, label: 'Call Doctor', color: '#e11d48' },
                        { img: afterImages.nausea, label: 'Nausea', color: '#d97706' },
                    ].map((item, idx) => (
                        <Animated.View
                            key={idx}
                            entering={FadeInRight.delay(200 + idx * 80).springify()}
                            style={styles.illustrationCard}
                        >
                            <Image source={item.img} style={styles.illustrationImg} resizeMode="contain" />
                            <Text style={[styles.illustrationLabel, { color: item.color }]}>{item.label}</Text>
                        </Animated.View>
                    ))}
                </ScrollView>
            </Animated.View>

            {/* Recovery Tips */}
            <Animated.View entering={FadeInDown.delay(300)} style={styles.recoveryCard}>
                <View style={styles.cardHeader}>
                    <HeartPulse size={20} color="#059669" />
                    <Text style={styles.recoveryTitle}>
                        {t('after_test.recovery_title')}
                    </Text>
                </View>
                {recoveryItems.map((item, index) => (
                    <View key={index} style={styles.listItem}>
                        <CheckCircle2 size={16} color="#059669" />
                        <Text style={styles.listText}>{item}</Text>
                    </View>
                ))}
            </Animated.View>

            {/* Warning Signs */}
            <Animated.View entering={FadeInDown.delay(400)} style={styles.warningCard}>
                <View style={styles.cardHeader}>
                    <AlertTriangle size={20} color="#dc2626" />
                    <Text style={styles.warningTitle}>
                        {t('after_test.warning_title')}
                    </Text>
                </View>
                {warningItems.map((item, index) => (
                    <View key={index} style={styles.listItem}>
                        <View style={styles.redDot} />
                        <Text style={styles.listText}>{item}</Text>
                    </View>
                ))}
                {/* Emergency call-out */}
                <View style={styles.emergencyRow}>
                    <Phone size={16} color="#dc2626" />
                    <Text style={styles.emergencyText}>Call your doctor immediately or go to the ER</Text>
                </View>
            </Animated.View>

            {/* What's Normal */}
            <Animated.View entering={FadeInDown.delay(500)} style={styles.normalCard}>
                <View style={styles.cardHeader}>
                    <CheckCircle2 size={20} color="#2563eb" />
                    <Text style={styles.normalTitle}>
                        {t('after_test.normal_title')}
                    </Text>
                </View>
                {normalItems.map((item, index) => (
                    <View key={index} style={styles.listItem}>
                        <View style={styles.blueDot} />
                        <Text style={styles.listText}>{item}</Text>
                    </View>
                ))}
            </Animated.View>

            {/* Polyp Results Info */}
            <Animated.View entering={FadeInDown.delay(600)} style={styles.polypCard}>
                <Text style={styles.polypTitle}>🔬 If a Polyp Is Found</Text>
                <Text style={styles.polypText}>
                    Polyps are usually removed during the procedure. Pathology results will be available in MyChart within 7 business days.
                </Text>
                <Text style={styles.polypTitle}>📋 Results</Text>
                <Text style={styles.polypText}>
                    You'll receive your report in your discharge packet the same day.
                </Text>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 8,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#0f172a',
        marginBottom: 6,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 14,
        color: '#64748b',
        marginBottom: 16,
        lineHeight: 20,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    // Illustration strip
    illustrationScroll: {
        gap: 10,
        paddingRight: 20,
        marginBottom: 14,
    },
    illustrationCard: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 12,
        alignItems: 'center',
        width: 100,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    illustrationImg: {
        width: 60,
        height: 60,
        marginBottom: 6,
    },
    illustrationLabel: {
        fontSize: 11,
        fontWeight: '700',
        textAlign: 'center',
    },
    // Recovery
    recoveryCard: {
        backgroundColor: '#ecfdf5',
        borderRadius: 18,
        padding: 18,
        marginBottom: 14,
        borderWidth: 1.5,
        borderColor: '#a7f3d0',
    },
    recoveryTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#065f46',
    },
    // Warning
    warningCard: {
        backgroundColor: '#fef2f2',
        borderRadius: 18,
        padding: 18,
        marginBottom: 14,
        borderWidth: 1.5,
        borderColor: '#fecaca',
    },
    warningTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#991b1b',
    },
    emergencyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#fee2e2',
        padding: 10,
        borderRadius: 12,
        marginTop: 10,
    },
    emergencyText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#991b1b',
    },
    // Normal
    normalCard: {
        backgroundColor: '#eff6ff',
        borderRadius: 18,
        padding: 18,
        marginBottom: 14,
        borderWidth: 1.5,
        borderColor: '#93c5fd',
    },
    normalTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1e40af',
    },
    // Polyp
    polypCard: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 18,
        marginBottom: 14,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    polypTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: 6,
    },
    polypText: {
        fontSize: 13,
        color: '#475569',
        lineHeight: 20,
        marginBottom: 14,
    },
    // List
    listItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
        paddingVertical: 4,
    },
    redDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#dc2626',
        marginTop: 6,
    },
    blueDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#2563eb',
        marginTop: 6,
    },
    listText: {
        flex: 1,
        fontSize: 14,
        color: '#1e293b',
        lineHeight: 22,
    },
});
