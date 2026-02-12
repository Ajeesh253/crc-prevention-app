import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import {
    Salad,
    Ban,
    Info,
    AlertTriangle,
    CheckCircle2,
    Heart,
} from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import VoiceOver from '@/components/features/VoiceOver/VoiceOver';

// ─── Diet illustration images ───────────────────────────────────────
const canEatImages = {
    combined: require('@/assets/images/Preparing_for_colonoscopy/Diet/Can_Eat/Combined Can eat.png'),
    jello: require('@/assets/images/Preparing_for_colonoscopy/Diet/Can_Eat/jello.png'),
    juice: require('@/assets/images/Preparing_for_colonoscopy/Diet/Can_Eat/juice.png'),
    liquids: require('@/assets/images/Preparing_for_colonoscopy/Diet/Can_Eat/liquids.png'),
};
const cannotEatImages = {
    alcohol: require('@/assets/images/Preparing_for_colonoscopy/Diet/Cannot_Eat/alcohol.png'),
    dairy: require('@/assets/images/Preparing_for_colonoscopy/Diet/Cannot_Eat/dairy.png'),
    purple: require('@/assets/images/Preparing_for_colonoscopy/Diet/Cannot_Eat/purple.png'),
    solids: require('@/assets/images/Preparing_for_colonoscopy/Diet/Cannot_Eat/solids.png'),
};

// Voice-over files for diet section
const dietVoice = {
    overview: require('@/assets/images/Preparing_for_colonoscopy/Diet/Voice/tab2_diet1_en.mp3'),
    detail: require('@/assets/images/Preparing_for_colonoscopy/Diet/Voice/tab2_diet2_en.mp3'),
    reminder: require('@/assets/images/Preparing_for_colonoscopy/Diet/Voice/tab2_gs4_en.mp3'),
};

interface DietGuidelinesProps {
    type: 'prep' | 'healthy';
}

export default function DietGuidelines({ type }: DietGuidelinesProps) {
    if (type === 'healthy') {
        return <HealthyDiet />;
    }
    return <PrepDiet />;
}

function PrepDiet() {
    const { t } = useTranslation();
    const allowedItems = t('diet.allowed_items', { returnObjects: true }) as string[];
    const restrictedItems = t('diet.restricted_items', { returnObjects: true }) as string[];

    return (
        <View style={styles.container}>
            <Animated.View entering={FadeInDown.delay(100)}>
                <Text style={styles.title}>{t('diet.prep_title')}</Text>
            </Animated.View>

            {/* Voice-over: diet overview */}
            <Animated.View entering={FadeInDown.delay(150)} style={{ marginBottom: 14 }}>
                <VoiceOver
                    source={dietVoice.overview}
                    label="🔊 Listen to Diet Instructions"
                    color="#d97706"
                />
            </Animated.View>

            {/* Low Residue Warning */}
            <Animated.View entering={FadeInDown.delay(200)} style={styles.lowResidueCard}>
                <View style={styles.cardHeader}>
                    <AlertTriangle size={20} color="#d97706" />
                    <Text style={styles.lowResidueTitle}>
                        {t('diet.low_residue_title')}
                    </Text>
                </View>
                <Text style={styles.lowResidueText}>{t('diet.low_residue_desc')}</Text>
            </Animated.View>

            {/* Combined "Can Eat" illustration */}
            <Animated.View entering={FadeInDown.delay(250)}>
                <View style={styles.illustrationBanner}>
                    <Image
                        source={canEatImages.combined}
                        style={styles.bannerImage}
                        resizeMode="contain"
                    />
                    <Text style={styles.bannerCaption}>Clear Liquids Allowed ✅</Text>
                </View>
            </Animated.View>

            {/* Allowed Foods with individual icons */}
            <Animated.View entering={FadeInDown.delay(300)} style={styles.allowedCard}>
                <View style={styles.cardHeader}>
                    <CheckCircle2 size={20} color="#059669" />
                    <Text style={styles.allowedTitle}>{t('diet.allowed_title')}</Text>
                </View>
                {/* Illustration row */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.iconRow}
                >
                    {[canEatImages.liquids, canEatImages.juice, canEatImages.jello].map((img, idx) => (
                        <Animated.View
                            key={idx}
                            entering={FadeInRight.delay(350 + idx * 80).springify()}
                        >
                            <Image source={img} style={styles.dietIcon} resizeMode="contain" />
                        </Animated.View>
                    ))}
                </ScrollView>
                {allowedItems.map((item, index) => (
                    <View key={index} style={styles.listItem}>
                        <View style={styles.greenDot} />
                        <Text style={styles.listText}>{item}</Text>
                    </View>
                ))}
            </Animated.View>

            {/* Restricted Foods with illustrations */}
            <Animated.View entering={FadeInDown.delay(400)} style={styles.restrictedCard}>
                <View style={styles.cardHeader}>
                    <Ban size={20} color="#dc2626" />
                    <Text style={styles.restrictedTitle}>{t('diet.restricted_title')}</Text>
                </View>
                {/* Illustration row */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.iconRow}
                >
                    {[cannotEatImages.solids, cannotEatImages.dairy, cannotEatImages.alcohol, cannotEatImages.purple].map((img, idx) => (
                        <Animated.View
                            key={idx}
                            entering={FadeInRight.delay(450 + idx * 80).springify()}
                        >
                            <View style={styles.restrictedIconWrap}>
                                <Image source={img} style={styles.dietIcon} resizeMode="contain" />
                                <View style={styles.restrictedXmark}>
                                    <Ban size={14} color="#dc2626" />
                                </View>
                            </View>
                        </Animated.View>
                    ))}
                </ScrollView>
                {restrictedItems.map((item, index) => (
                    <View key={index} style={styles.listItem}>
                        <View style={styles.redDot} />
                        <Text style={styles.listText}>{item}</Text>
                    </View>
                ))}
            </Animated.View>

            {/* Voice-over: detailed diet explanation */}
            <Animated.View entering={FadeInDown.delay(450)} style={{ marginBottom: 14 }}>
                <VoiceOver
                    source={dietVoice.detail}
                    label="🔊 Listen to Detailed Explanation"
                    color="#059669"
                />
            </Animated.View>

            {/* Info Box */}
            <Animated.View entering={FadeInDown.delay(500)} style={styles.infoCard}>
                <View style={styles.cardHeader}>
                    <Info size={20} color="#dc2626" />
                    <Text style={styles.infoTitle}>{t('diet.info_title')}</Text>
                </View>
                <Text style={styles.infoText}>{t('diet.info_description')}</Text>
                <VoiceOver
                    source={dietVoice.reminder}
                    label="🔊 Listen to Reminder"
                    color="#dc2626"
                    compact
                />
            </Animated.View>
        </View>
    );
}

function HealthyDiet() {
    const { t } = useTranslation();

    return (
        <View style={styles.container}>
            <Animated.View entering={FadeInDown.delay(100)}>
                <Text style={styles.title}>{t('diet.healthy_title')}</Text>
            </Animated.View>

            {/* Healthy Plate Card */}
            <Animated.View entering={FadeInDown.delay(200)} style={styles.healthyPlateCard}>
                <Salad size={28} color="#059669" />
                <Text style={styles.healthyPlateTitle}>
                    {t('diet.healthy_plate_title')}
                </Text>
                <Text style={styles.healthyPlateDesc}>
                    {t('diet.healthy_plate_desc')}
                </Text>
            </Animated.View>

            {/* Sarah's Story */}
            <Animated.View entering={FadeInDown.delay(300)} style={styles.sarahCard}>
                <View style={styles.cardHeader}>
                    <Heart size={20} color="#059669" fill="#dcfce7" />
                    <Text style={styles.sarahTitle}>{t('diet.sarah_title')}</Text>
                </View>
                <Text style={styles.sarahText}>{t('diet.sarah_description')}</Text>
            </Animated.View>

            {/* Why Plate Method */}
            <Animated.View entering={FadeInDown.delay(400)} style={styles.whyPlateCard}>
                <Text style={styles.whyPlateTitle}>{t('diet.why_plate_title')}</Text>
                <Text style={styles.whyPlateDesc}>{t('diet.why_plate_desc')}</Text>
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
        marginBottom: 16,
        letterSpacing: -0.5,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 10,
    },
    // Illustration banner
    illustrationBanner: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 16,
        marginBottom: 14,
        alignItems: 'center',
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    bannerImage: {
        width: '100%',
        height: 80,
        marginBottom: 8,
    },
    bannerCaption: {
        fontSize: 13,
        fontWeight: '700',
        color: '#059669',
    },
    // Icon row
    iconRow: {
        gap: 10,
        marginBottom: 14,
        paddingVertical: 4,
    },
    dietIcon: {
        width: 60,
        height: 60,
        borderRadius: 14,
    },
    restrictedIconWrap: {
        position: 'relative',
    },
    restrictedXmark: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: '#ffffff',
        borderRadius: 10,
        padding: 2,
    },
    // Low Residue
    lowResidueCard: {
        backgroundColor: '#fffbeb',
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#fde68a',
    },
    lowResidueTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#92400e',
    },
    lowResidueText: {
        fontSize: 14,
        color: '#78350f',
        lineHeight: 22,
    },
    // Allowed
    allowedCard: {
        backgroundColor: '#f0fdf4',
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#a7f3d0',
    },
    allowedTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#065f46',
    },
    // Restricted
    restrictedCard: {
        backgroundColor: '#fef2f2',
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#fecaca',
    },
    restrictedTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#991b1b',
    },
    // Info
    infoCard: {
        backgroundColor: '#fff1f2',
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1.5,
        borderColor: '#fca5a5',
    },
    infoTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#991b1b',
    },
    infoText: {
        fontSize: 14,
        color: '#7f1d1d',
        lineHeight: 22,
        marginBottom: 10,
    },
    // List
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 5,
    },
    greenDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#059669',
    },
    redDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#dc2626',
    },
    listText: {
        fontSize: 14,
        color: '#1e293b',
        flex: 1,
        lineHeight: 20,
    },
    // Healthy Diet
    healthyPlateCard: {
        backgroundColor: '#ecfdf5',
        borderRadius: 20,
        padding: 24,
        marginBottom: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#a7f3d0',
    },
    healthyPlateTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#065f46',
        marginTop: 12,
        marginBottom: 8,
        textAlign: 'center',
    },
    healthyPlateDesc: {
        fontSize: 14,
        color: '#047857',
        lineHeight: 22,
        textAlign: 'center',
    },
    // Sarah's Story
    sarahCard: {
        backgroundColor: '#f0fdf4',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#86efac',
    },
    sarahTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#065f46',
    },
    sarahText: {
        fontSize: 14,
        color: '#047857',
        lineHeight: 22,
        fontStyle: 'italic',
    },
    // Why Plate
    whyPlateCard: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    whyPlateTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: 8,
    },
    whyPlateDesc: {
        fontSize: 14,
        color: '#475569',
        lineHeight: 22,
    },
});
