import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, Platform } from 'react-native';
import Animated, {
    FadeInDown,
    FadeInRight,
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import { Beaker, ChevronRight, Clock, AlertCircle, Droplets, CheckCircle2 } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import * as Haptics from 'expo-haptics';
import VoiceOver from '@/components/features/VoiceOver/VoiceOver';

// ─── Prep images ────────────────────────────────────────────────────
const prepImages: Record<string, any> = {
    golytely: require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Golytely/Golytelybutton.png'),
    sutab: require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/SuTab/SuTab.png'),
    suprep: require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Suprep/Suprepbutton.png'),
    clenpiq: require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Clenpiq/Clenpiq.png'),
    plenvu: require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Plenvu/Plenvu.png'),
};

// Step-by-step instruction images
const stepImages: Record<string, any[]> = {
    golytely: [
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Golytely/Step_1.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Golytely/Step_2.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Golytely/Step_3.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Golytely/Step_4.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Golytely/Step_5.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Golytely/Step_6.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Golytely/Step_7.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Golytely/Step_8.png'),
    ],
    sutab: [
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/SuTab/sutab_1.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/SuTab/sutab_2.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/SuTab/sutab_3.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/SuTab/sutab_4.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/SuTab/sutab_5.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/SuTab/sutab_6.png'),
    ],
    suprep: [
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Suprep/Step_1.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Suprep/Step_2.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Suprep/Step_3.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Suprep/Step_4.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Suprep/Step_5.png'),
    ],
    clenpiq: [
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Clenpiq/clenpiq_1.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Clenpiq/clenpiq_2.png'),
    ],
    plenvu: [
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Plenvu/plenvu_1.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Plenvu/plenvu_2.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Plenvu/plenvu_3.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Plenvu/plenvu_4.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Plenvu/plenvu_5.png'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Plenvu/plenvu_6.png'),
    ],
};

// Voice-over audio files for prep instructions
const voiceFiles: Record<string, any[]> = {
    overview: [
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Voice/tab2_prep1_en.mp3'),
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Voice/tab2_prep2_en.mp3'),
    ],
    evening: [
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Voice/tab2_prep3_en.mp3'),
    ],
    morning: [
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Voice/tab2_prep4_en.mp3'),
    ],
    tips: [
        require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Voice/tab2_gs5_en.mp3'),
    ],
};

const prepKeys = ['golytely', 'sutab', 'suprep', 'clenpiq', 'plenvu'] as const;

const prepMeta: Record<string, {
    color: string;
    bgColor: string;
    borderColor: string;
    eveningSteps: string[];
    morningSteps: string[];
}> = {
    golytely: {
        color: '#2563eb',
        bgColor: '#eff6ff',
        borderColor: '#bfdbfe',
        eveningSteps: [
            'Fill the gallon container with water up to the FILL LINE at the top',
            'Add Crystal Light for flavor — avoid red/purple colors',
            'Drink half the container (2 liters) over 2 hours',
            'Refrigerate the remaining solution',
        ],
        morningSteps: [
            '4 hours before leaving: drink the remaining half (2 liters)',
            'Finish over 90 minutes',
            'Your stool should be clear or light yellow',
        ],
    },
    sutab: {
        color: '#7c3aed',
        bgColor: '#faf5ff',
        borderColor: '#ddd6fe',
        eveningSteps: [
            'Open the first bottle (12 tablets)',
            'Fill the container with 16 oz of water',
            'Swallow all 12 tablets with sips of water over 15–20 minutes',
            'Over the next 2 hours, drink two more full containers of water (32 oz total)',
        ],
        morningSteps: [
            '4 hours before leaving: open the second bottle (12 tablets)',
            'Drink 16 oz of water over 15–20 minutes',
            'Over the next 90 minutes, drink two more full containers of water (32 oz total)',
        ],
    },
    suprep: {
        color: '#059669',
        bgColor: '#ecfdf5',
        borderColor: '#a7f3d0',
        eveningSteps: [
            'Mix the first 6-oz bottle with 10 oz of water in the provided container',
            'Drink the entire solution',
            'Then drink two full containers of water (32 oz total) over the next 1 hour',
        ],
        morningSteps: [
            '4 hours before leaving: mix the second 6-oz bottle with 10 oz of water',
            'Drink the entire solution',
            'Then drink two full containers of water (32 oz total) over the next 1 hour',
        ],
    },
    clenpiq: {
        color: '#e11d48',
        bgColor: '#fff1f2',
        borderColor: '#fecdd3',
        eveningSteps: [
            'Drink one bottle of Clenpiq solution',
            'Over the next 2 hours, drink 5 cups (40 oz) of water',
        ],
        morningSteps: [
            '4 hours before leaving: drink the second bottle of Clenpiq',
            'Over the next 2 hours, drink 4 cups (32 oz) of water',
        ],
    },
    plenvu: {
        color: '#d97706',
        bgColor: '#fffbeb',
        borderColor: '#fcd34d',
        eveningSteps: [
            'Mix Dose 1 pouch with 16 oz of water',
            'Drink within 30 minutes',
            'Refill the container with another 16 oz of water and drink within 30 minutes',
        ],
        morningSteps: [
            '4 hours before leaving: mix Dose 2 pouch with 16 oz of water',
            'Drink within 30 minutes',
            'Refill the container with another 16 oz of water and drink within 30 minutes',
        ],
    },
};

const prepTips = [
    'Chill the solution for better taste',
    'Drink slowly and steadily',
    'Tart candies or lemon may help with taste',
    'If nausea occurs, stop for 45–60 minutes, then resume slowly',
    'If vomiting persists, call your doctor',
    'Stay near a bathroom once you start',
    'Use petroleum jelly to prevent irritation',
    'The goal is clear or light yellow liquid stool',
];

// ─── Prep Selection Button ─────────────────────────────────────────
function PrepButton({
    prepKey,
    isSelected,
    onPress,
    index,
}: {
    prepKey: string;
    isSelected: boolean;
    onPress: () => void;
    index: number;
}) {
    const { t } = useTranslation();
    const meta = prepMeta[prepKey];
    const scale = useSharedValue(1);
    const animScale = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

    return (
        <Animated.View entering={FadeInDown.delay(200 + index * 80).springify()} style={animScale}>
            <TouchableOpacity
                style={[
                    styles.prepBtn,
                    isSelected && {
                        backgroundColor: meta.color,
                        borderColor: meta.color,
                        shadowColor: meta.color,
                        shadowOpacity: 0.3,
                        elevation: 8,
                    },
                ]}
                onPressIn={() => { scale.value = withSpring(0.93, { damping: 14 }); }}
                onPressOut={() => { scale.value = withSpring(1, { damping: 14 }); }}
                onPress={onPress}
                activeOpacity={0.85}
            >
                <Image
                    source={prepImages[prepKey]}
                    style={styles.prepBtnImage}
                    resizeMode="contain"
                />
                <Text
                    style={[
                        styles.prepBtnText,
                        isSelected && { color: '#ffffff' },
                    ]}
                >
                    {t(`bowel_prep.types.${prepKey}.name`)}
                </Text>
                {isSelected && (
                    <ChevronRight size={16} color="#ffffff" />
                )}
            </TouchableOpacity>
        </Animated.View>
    );
}

// ─── Main Component ─────────────────────────────────────────────────
export default function BowelPrep() {
    const { t } = useTranslation();
    const [selectedPrep, setSelectedPrep] = useState<string | null>(null);

    const togglePrep = (key: string) => {
        if (Platform.OS !== 'web') Haptics.selectionAsync();
        setSelectedPrep(selectedPrep === key ? null : key);
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <Animated.View entering={FadeInDown.delay(100)}>
                <Text style={styles.title}>Bowel Preparation</Text>
                <Text style={styles.subtitle}>
                    Select your prescribed prep solution for step-by-step instructions with illustrations.
                </Text>
            </Animated.View>

            {/* Voice-over: overview */}
            <Animated.View entering={FadeInDown.delay(150)} style={{ marginBottom: 16 }}>
                <VoiceOver
                    source={voiceFiles.overview[0]}
                    label="🔊 Listen to Prep Overview"
                    color="#2563eb"
                />
            </Animated.View>

            {/* Prep Selection */}
            <Animated.View entering={FadeInDown.delay(200)}>
                <Text style={styles.selectLabel}>{t('bowel_prep.select_prep')}</Text>
            </Animated.View>

            <View style={styles.buttonGrid}>
                {prepKeys.map((key, index) => (
                    <PrepButton
                        key={key}
                        prepKey={key}
                        isSelected={selectedPrep === key}
                        onPress={() => togglePrep(key)}
                        index={index}
                    />
                ))}
            </View>

            {/* Prep Details */}
            {selectedPrep && (
                <Animated.View entering={FadeInDown.duration(400).springify()}>
                    {/* Prep Product Card */}
                    <View style={[styles.prepHeaderCard, { backgroundColor: prepMeta[selectedPrep].bgColor, borderColor: prepMeta[selectedPrep].borderColor }]}>
                        <View style={[styles.prepIconCircle, { backgroundColor: prepMeta[selectedPrep].color }]}>
                            <Beaker size={24} color="#ffffff" />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={[styles.prepHeaderTitle, { color: prepMeta[selectedPrep].color }]}>
                                {t(`bowel_prep.types.${selectedPrep}.name`)}
                            </Text>
                            <Text style={styles.prepHeaderDesc}>
                                {t(`bowel_prep.types.${selectedPrep}.description`)}
                            </Text>
                        </View>
                    </View>

                    {/* Step Images — horizontal scroll */}
                    {stepImages[selectedPrep] && (
                        <View style={styles.stepsSection}>
                            <Text style={[styles.sectionLabel, { color: prepMeta[selectedPrep].color }]}>
                                📖 VISUAL GUIDE
                            </Text>
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.imageScroll}
                            >
                                {stepImages[selectedPrep].map((img: any, idx: number) => (
                                    <Animated.View
                                        key={idx}
                                        entering={FadeInRight.delay(idx * 100).springify()}
                                        style={[styles.stepImageCard, { borderColor: prepMeta[selectedPrep].borderColor }]}
                                    >
                                        <View style={[styles.stepImageBadge, { backgroundColor: prepMeta[selectedPrep].color }]}>
                                            <Text style={styles.stepImageBadgeText}>{idx + 1}</Text>
                                        </View>
                                        <Image source={img} style={styles.stepImage} resizeMode="contain" />
                                    </Animated.View>
                                ))}
                            </ScrollView>
                        </View>
                    )}

                    {/* Evening Dose */}
                    <View style={styles.doseCard}>
                        <View style={styles.doseHeader}>
                            <View style={[styles.doseIconCircle, { backgroundColor: '#6366f1' }]}>
                                <Clock size={18} color="#ffffff" />
                            </View>
                            <View>
                                <Text style={styles.doseTitle}>Evening Before (6:00 PM)</Text>
                                <Text style={styles.doseSubtitle}>Night before your procedure</Text>
                            </View>
                        </View>
                        <VoiceOver
                            source={voiceFiles.evening[0]}
                            label="🔊 Listen to Evening Instructions"
                            color="#6366f1"
                        />
                        {prepMeta[selectedPrep].eveningSteps.map((step, idx) => (
                            <View key={idx} style={styles.stepRow}>
                                <View style={[styles.stepDot, { backgroundColor: '#6366f1' }]}>
                                    <Text style={styles.stepDotText}>{idx + 1}</Text>
                                </View>
                                <Text style={styles.stepText}>{step}</Text>
                            </View>
                        ))}
                    </View>

                    {/* Morning Dose */}
                    <View style={styles.doseCard}>
                        <View style={styles.doseHeader}>
                            <View style={[styles.doseIconCircle, { backgroundColor: '#059669' }]}>
                                <Clock size={18} color="#ffffff" />
                            </View>
                            <View>
                                <Text style={styles.doseTitle}>Morning of Procedure</Text>
                                <Text style={styles.doseSubtitle}>4 hours before leaving</Text>
                            </View>
                        </View>
                        <VoiceOver
                            source={voiceFiles.morning[0]}
                            label="🔊 Listen to Morning Instructions"
                            color="#059669"
                        />
                        {prepMeta[selectedPrep].morningSteps.map((step, idx) => (
                            <View key={idx} style={styles.stepRow}>
                                <View style={[styles.stepDot, { backgroundColor: '#059669' }]}>
                                    <Text style={styles.stepDotText}>{idx + 1}</Text>
                                </View>
                                <Text style={styles.stepText}>{step}</Text>
                            </View>
                        ))}
                    </View>

                    {/* Tips Banner */}
                    <View style={styles.tipsBanner}>
                        <View style={styles.tipsBannerDecor} />
                        <View style={styles.tipsHeader}>
                            <AlertCircle size={18} color="#d97706" />
                            <Text style={styles.tipsTitle}>💡 Bowel Prep Tips</Text>
                        </View>
                        <VoiceOver
                            source={voiceFiles.tips[0]}
                            label="🔊 Listen to Prep Tips"
                            color="#d97706"
                        />
                        {prepTips.map((tip, idx) => (
                            <View key={idx} style={styles.tipRow}>
                                <CheckCircle2 size={14} color="#059669" />
                                <Text style={styles.tipText}>{tip}</Text>
                            </View>
                        ))}
                    </View>
                </Animated.View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 8,
    },
    title: {
        fontSize: 24,
        fontWeight: '900',
        color: '#0f172a',
        marginBottom: 6,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 14,
        color: '#64748b',
        marginBottom: 16,
        lineHeight: 22,
    },
    selectLabel: {
        fontSize: 12,
        fontWeight: '800',
        color: '#64748b',
        textTransform: 'uppercase',
        letterSpacing: 1.2,
        marginBottom: 12,
    },
    buttonGrid: {
        gap: 8,
        marginBottom: 20,
    },
    prepBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 18,
        backgroundColor: '#ffffff',
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
    },
    prepBtnImage: {
        width: 44,
        height: 44,
        borderRadius: 10,
    },
    prepBtnText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '700',
        color: '#1e293b',
    },
    // Prep Header
    prepHeaderCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        padding: 18,
        borderRadius: 22,
        borderWidth: 1.5,
        marginBottom: 16,
    },
    prepIconCircle: {
        width: 52,
        height: 52,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    prepHeaderTitle: {
        fontSize: 19,
        fontWeight: '900',
        letterSpacing: -0.3,
    },
    prepHeaderDesc: {
        fontSize: 13,
        color: '#64748b',
        marginTop: 2,
        lineHeight: 18,
    },
    // Steps Image Section
    stepsSection: {
        marginBottom: 16,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 1.2,
        textTransform: 'uppercase',
        marginBottom: 12,
    },
    imageScroll: {
        paddingRight: 20,
        gap: 10,
    },
    stepImageCard: {
        width: 200,
        backgroundColor: '#ffffff',
        borderRadius: 18,
        borderWidth: 1.5,
        overflow: 'hidden',
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
    },
    stepImageBadge: {
        position: 'absolute',
        top: 8,
        left: 8,
        width: 26,
        height: 26,
        borderRadius: 9,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2,
    },
    stepImageBadgeText: {
        color: '#ffffff',
        fontSize: 13,
        fontWeight: '800',
    },
    stepImage: {
        width: '100%',
        height: 160,
        margin: 8,
    },
    // Dose Cards
    doseCard: {
        backgroundColor: '#ffffff',
        borderRadius: 22,
        padding: 18,
        marginBottom: 14,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 14,
        elevation: 4,
        borderWidth: 1,
        borderColor: '#f1f5f9',
        gap: 10,
    },
    doseHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 6,
    },
    doseIconCircle: {
        width: 40,
        height: 40,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    doseTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: '#0f172a',
        letterSpacing: -0.3,
    },
    doseSubtitle: {
        fontSize: 12,
        color: '#94a3b8',
        fontWeight: '600',
        marginTop: 1,
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
    },
    stepDot: {
        width: 24,
        height: 24,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 1,
    },
    stepDotText: {
        color: '#ffffff',
        fontSize: 12,
        fontWeight: '800',
    },
    stepText: {
        flex: 1,
        fontSize: 14,
        color: '#334155',
        lineHeight: 22,
    },
    // Tips Banner
    tipsBanner: {
        backgroundColor: '#fffbeb',
        borderRadius: 22,
        padding: 20,
        marginTop: 4,
        borderWidth: 1.5,
        borderColor: '#fcd34d',
        position: 'relative',
        overflow: 'hidden',
        gap: 6,
    },
    tipsBannerDecor: {
        position: 'absolute',
        top: -20,
        right: -20,
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(217,119,6,0.06)',
    },
    tipsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8,
    },
    tipsTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#92400e',
        letterSpacing: -0.2,
    },
    tipRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 3,
    },
    tipText: {
        flex: 1,
        fontSize: 13,
        color: '#78350f',
        lineHeight: 20,
    },
});
