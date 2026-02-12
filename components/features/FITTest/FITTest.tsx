import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { ClipboardList, CheckCircle2 } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';

// ─── FIT Test illustration images ───────────────────────────────────
const fitImages = [
    require('@/assets/images/Preparing_for_colonoscopy/FIT/FIT_1.png'),
    require('@/assets/images/Preparing_for_colonoscopy/FIT/FIT_2.png'),
    require('@/assets/images/Preparing_for_colonoscopy/FIT/FIT_3.png'),
    require('@/assets/images/Preparing_for_colonoscopy/FIT/FIT_4.png'),
    require('@/assets/images/Preparing_for_colonoscopy/FIT/FIT_5.png'),
    require('@/assets/images/Preparing_for_colonoscopy/FIT/FIT_6.png'),
    require('@/assets/images/Preparing_for_colonoscopy/FIT/FIT_7.png'),
    require('@/assets/images/Preparing_for_colonoscopy/FIT/FIT_8.png'),
    require('@/assets/images/Preparing_for_colonoscopy/FIT/FIT_9.png'),
];

const testKitImage = require('@/assets/images/Preparing_for_colonoscopy/FIT/Test kit.png');

interface FITStep {
    step: number;
    title: string;
    description: string;
}

export default function FITTest() {
    const { t } = useTranslation();
    const steps = t('fit_test.steps', { returnObjects: true }) as FITStep[];

    return (
        <View style={styles.container}>
            <Animated.View entering={FadeInDown.delay(100)}>
                <Text style={styles.title}>{t('fit_test.title')}</Text>
                <Text style={styles.subtitle}>{t('fit_test.subtitle')}</Text>
            </Animated.View>

            {/* Test Kit Hero */}
            <Animated.View entering={FadeInDown.delay(150)} style={styles.heroCard}>
                <Image source={testKitImage} style={styles.heroImage} resizeMode="contain" />
                <View>
                    <Text style={styles.heroTitle}>FIT Test Kit</Text>
                    <Text style={styles.heroSubtitle}>Simple at-home screening</Text>
                </View>
            </Animated.View>

            {/* Visual Guide - Horizontal Scroll */}
            <Animated.View entering={FadeInDown.delay(200)}>
                <Text style={styles.sectionLabel}>📖 VISUAL STEP-BY-STEP GUIDE</Text>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.imageScroll}
                >
                    {fitImages.map((img, idx) => (
                        <Animated.View
                            key={idx}
                            entering={FadeInRight.delay(250 + idx * 80).springify()}
                            style={styles.fitImageCard}
                        >
                            <View style={styles.fitImageBadge}>
                                <Text style={styles.fitImageBadgeText}>{idx + 1}</Text>
                            </View>
                            <Image source={img} style={styles.fitImage} resizeMode="contain" />
                        </Animated.View>
                    ))}
                </ScrollView>
            </Animated.View>

            {/* Steps */}
            {steps.map((step, index) => (
                <Animated.View
                    key={step.step}
                    entering={FadeInDown.delay(300 + index * 80).springify()}
                    style={styles.stepCard}
                >
                    <View style={styles.stepNumberBox}>
                        <Text style={styles.stepNumber}>{step.step}</Text>
                    </View>
                    <View style={styles.stepContent}>
                        <Text style={styles.stepTitle}>{step.title}</Text>
                        <Text style={styles.stepDesc}>{step.description}</Text>
                    </View>
                    {index < fitImages.length && (
                        <Image source={fitImages[index]} style={styles.stepThumb} resizeMode="contain" />
                    )}
                </Animated.View>
            ))}

            {/* Important Notes */}
            <Animated.View entering={FadeInDown.delay(900)} style={styles.notesCard}>
                <Text style={styles.notesTitle}>📌 Important Notes</Text>
                <View style={styles.noteRow}>
                    <CheckCircle2 size={14} color="#059669" />
                    <Text style={styles.noteText}>FIT test should be done annually if not getting a colonoscopy</Text>
                </View>
                <View style={styles.noteRow}>
                    <CheckCircle2 size={14} color="#059669" />
                    <Text style={styles.noteText}>A positive result does not always mean cancer — further testing is needed</Text>
                </View>
                <View style={styles.noteRow}>
                    <CheckCircle2 size={14} color="#059669" />
                    <Text style={styles.noteText}>No special diet or prep is needed before the test</Text>
                </View>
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
    // Hero
    heroCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        backgroundColor: '#ecfdf5',
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1.5,
        borderColor: '#a7f3d0',
    },
    heroImage: {
        width: 60,
        height: 60,
    },
    heroTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#065f46',
        letterSpacing: -0.3,
    },
    heroSubtitle: {
        fontSize: 13,
        color: '#047857',
        marginTop: 2,
    },
    // Section Label
    sectionLabel: {
        fontSize: 12,
        fontWeight: '800',
        color: '#059669',
        letterSpacing: 1.2,
        textTransform: 'uppercase',
        marginBottom: 12,
    },
    // Image scroll
    imageScroll: {
        paddingRight: 20,
        gap: 10,
        marginBottom: 20,
    },
    fitImageCard: {
        width: 160,
        backgroundColor: '#ffffff',
        borderRadius: 18,
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
        overflow: 'hidden',
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
    },
    fitImageBadge: {
        position: 'absolute',
        top: 8,
        left: 8,
        width: 24,
        height: 24,
        borderRadius: 8,
        backgroundColor: '#003366',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2,
    },
    fitImageBadgeText: {
        color: '#ffffff',
        fontSize: 12,
        fontWeight: '800',
    },
    fitImage: {
        width: '100%',
        height: 120,
        margin: 8,
    },
    // Steps
    stepCard: {
        flexDirection: 'row',
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 14,
        marginBottom: 10,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
        alignItems: 'flex-start',
        gap: 12,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    stepNumberBox: {
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: '#003366',
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepNumber: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    stepContent: {
        flex: 1,
    },
    stepTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: 4,
    },
    stepDesc: {
        fontSize: 13,
        color: '#64748b',
        lineHeight: 20,
    },
    stepThumb: {
        width: 40,
        height: 40,
        borderRadius: 10,
    },
    // Notes
    notesCard: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 18,
        marginTop: 4,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    notesTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: 12,
        letterSpacing: -0.2,
    },
    noteRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
        paddingVertical: 4,
    },
    noteText: {
        flex: 1,
        fontSize: 13,
        color: '#475569',
        lineHeight: 20,
    },
});
