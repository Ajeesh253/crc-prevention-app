import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, ScrollView } from 'react-native';
import Animated, {
    FadeInDown,
    FadeInRight,
    ZoomIn,
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import {
    Heart,
    Salad,
    Droplet,
    Stethoscope,
    CheckCircle2,
    Circle,
    ChevronDown,
    ChevronUp,
    type LucideIcon,
} from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import VoiceOver from '@/components/features/VoiceOver/VoiceOver';

const iconMap: Record<string, LucideIcon> = {
    heart: Heart,
    salad: Salad,
    droplet: Droplet,
    stethoscope: Stethoscope,
};

// Day of the test illustrations
const dayOfTestImages = {
    dayOfTest: require('@/assets/images/Preparing_for_colonoscopy/Day of the test/DayOfTest.png'),
    dontEat: require('@/assets/images/Preparing_for_colonoscopy/Day of the test/DontEatIcon.png'),
    leaveHome: require('@/assets/images/Preparing_for_colonoscopy/Day of the test/LeaveHome.png'),
    takeMeds: require('@/assets/images/Preparing_for_colonoscopy/Day of the test/TakeMeds.png'),
    waiting: require('@/assets/images/Preparing_for_colonoscopy/Day of the test/Waiting.png'),
};

// Voice-overs
const timelineVoice = {
    overview: require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Voice/tab2_prep1_en.mp3'),
    dayOf: require('@/assets/images/Preparing_for_colonoscopy/Prep Solution/Voice/tab2_prep2_en.mp3'),
};

interface TimelineStep {
    id: string;
    day: string;
    title: string;
    description: string;
    icon: string;
    color: string;
    bgColor: string;
}

export default function Timeline() {
    const { t } = useTranslation();
    const steps = t('timeline.steps', { returnObjects: true }) as TimelineStep[];
    const [expandedId, setExpandedId] = useState<string>('1');
    const [completedSteps, setCompletedSteps] = useState<string[]>([]);

    const toggleExpand = useCallback((id: string) => {
        setExpandedId((prev) => (prev === id ? '' : id));
    }, []);

    const toggleComplete = useCallback((id: string) => {
        setCompletedSteps((prev) =>
            prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
        );
    }, []);

    const progressPercent = Math.round((completedSteps.length / steps.length) * 100);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{t('timeline.title')}</Text>

            {/* Voice-over: overview */}
            <Animated.View entering={FadeInDown.delay(100)} style={{ marginBottom: 14 }}>
                <VoiceOver
                    source={timelineVoice.overview}
                    label="🔊 Listen to Preparation Overview"
                    color="#2563eb"
                />
            </Animated.View>

            {/* Progress Card */}
            <Animated.View entering={FadeInDown.delay(200)} style={styles.progressCard}>
                <Text style={styles.progressLabel}>{t('timeline.progress')}</Text>
                <Text style={styles.progressPercent}>{progressPercent}%</Text>
                <View style={styles.progressBarBg}>
                    <Animated.View
                        entering={FadeInRight.delay(800).duration(800)}
                        style={[styles.progressBarFill, { width: `${progressPercent}%` }]}
                    />
                </View>
            </Animated.View>

            {/* Timeline Steps */}
            {steps.map((step, index) => {
                const IconComponent = iconMap[step.icon] || Stethoscope;
                const isExpanded = expandedId === step.id;
                const isCompleted = completedSteps.includes(step.id);
                const isLastStep = index === steps.length - 1;
                const isProcedureDay = step.id === '4';

                return (
                    <Animated.View
                        key={step.id}
                        entering={FadeInDown.delay(300 + index * 100).springify()}
                        style={styles.stepRow}
                    >
                        {/* Left side: check circles + vertical line */}
                        <View style={styles.leftColumn}>
                            <TouchableOpacity
                                onPress={() => toggleComplete(step.id)}
                                activeOpacity={0.7}
                            >
                                {isCompleted ? (
                                    <Animated.View entering={ZoomIn}>
                                        <CheckCircle2
                                            size={28}
                                            color="#059669"
                                            fill="#ecfdf5"
                                        />
                                    </Animated.View>
                                ) : (
                                    <Circle size={28} color="#d1d5db" />
                                )}
                            </TouchableOpacity>
                            {!isLastStep && (
                                <View
                                    style={[
                                        styles.verticalLine,
                                        isCompleted && styles.verticalLineCompleted,
                                    ]}
                                />
                            )}
                        </View>

                        {/* Right side: expandable card */}
                        <TouchableOpacity
                            style={[
                                styles.card,
                                {
                                    borderLeftColor: step.color,
                                    backgroundColor: isExpanded ? step.bgColor : '#ffffff',
                                },
                            ]}
                            onPress={() => toggleExpand(step.id)}
                            activeOpacity={0.9}
                        >
                            <View style={styles.cardHeader}>
                                <View
                                    style={[
                                        styles.iconBox,
                                        {
                                            backgroundColor: step.bgColor,
                                            borderColor: `${step.color}40`,
                                        },
                                    ]}
                                >
                                    <IconComponent
                                        size={22}
                                        color={step.color}
                                        strokeWidth={2.5}
                                    />
                                </View>
                                <View style={styles.cardTitleArea}>
                                    <Text style={styles.dayLabel}>{step.day}</Text>
                                    <Text style={styles.stepTitle}>{step.title}</Text>
                                </View>
                                <View style={styles.chevronWrap}>
                                    {isExpanded ? (
                                        <ChevronUp size={18} color="#94a3b8" />
                                    ) : (
                                        <ChevronDown size={18} color="#94a3b8" />
                                    )}
                                </View>
                            </View>
                            {isExpanded && (
                                <Animated.View entering={FadeInDown.duration(300)}>
                                    <Text style={styles.description}>{step.description}</Text>

                                    {/* Show Day-of-Test illustrations for procedure day */}
                                    {isProcedureDay && (
                                        <View style={styles.dayOfSection}>
                                            <Text style={styles.dayOfLabel}>📋 DAY OF PROCEDURE</Text>
                                            <VoiceOver
                                                source={timelineVoice.dayOf}
                                                label="🔊 Listen to Day-of Instructions"
                                                color="#059669"
                                            />
                                            <ScrollView
                                                horizontal
                                                showsHorizontalScrollIndicator={false}
                                                contentContainerStyle={styles.dayOfScroll}
                                            >
                                                {[
                                                    { img: dayOfTestImages.leaveHome, label: 'Leave Home', caption: 'Arrive 90 min early' },
                                                    { img: dayOfTestImages.dontEat, label: 'No Food', caption: 'Stop all liquids 4hrs before' },
                                                    { img: dayOfTestImages.takeMeds, label: 'Take Meds', caption: 'With small sips only' },
                                                    { img: dayOfTestImages.dayOfTest, label: 'Day of Test', caption: 'Wear comfy clothes' },
                                                    { img: dayOfTestImages.waiting, label: 'Recovery', caption: 'Rest 30-60 min' },
                                                ].map((item, idx) => (
                                                    <Animated.View
                                                        key={idx}
                                                        entering={FadeInRight.delay(idx * 80).springify()}
                                                        style={styles.dayOfCard}
                                                    >
                                                        <View style={styles.dayOfBadge}>
                                                            <Text style={styles.dayOfBadgeText}>{idx + 1}</Text>
                                                        </View>
                                                        <Image source={item.img} style={styles.dayOfImage} resizeMode="contain" />
                                                        <Text style={styles.dayOfImageLabel}>{item.label}</Text>
                                                        <Text style={styles.dayOfImageCaption}>{item.caption}</Text>
                                                    </Animated.View>
                                                ))}
                                            </ScrollView>

                                            {/* Quick reminders */}
                                            <View style={styles.reminderBox}>
                                                <Text style={styles.reminderTitle}>📝 Quick Reminders</Text>
                                                {[
                                                    'Wear comfortable clothes — you\'ll change into a gown',
                                                    'Bring: ID, insurance card, and payment method',
                                                    'Leave valuables at home',
                                                    'Take regular meds with small sips of water only',
                                                    'Expect to be at the facility for 3–4 hours total',
                                                    'You must have a driver — ride shares are not permitted',
                                                ].map((reminder, idx) => (
                                                    <View key={idx} style={styles.reminderRow}>
                                                        <CheckCircle2 size={14} color="#059669" />
                                                        <Text style={styles.reminderText}>{reminder}</Text>
                                                    </View>
                                                ))}
                                            </View>
                                        </View>
                                    )}
                                </Animated.View>
                            )}
                        </TouchableOpacity>
                    </Animated.View>
                );
            })}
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
    progressCard: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 5,
    },
    progressLabel: {
        fontSize: 12,
        fontWeight: '800',
        color: '#64748b',
        textTransform: 'uppercase',
        letterSpacing: 1.0,
        marginBottom: 4,
    },
    progressPercent: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#059669',
        marginBottom: 8,
    },
    progressBarBg: {
        height: 8,
        backgroundColor: '#e2e8f0',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: 8,
        backgroundColor: '#059669',
        borderRadius: 4,
    },
    stepRow: {
        flexDirection: 'row',
        marginBottom: 4,
    },
    leftColumn: {
        alignItems: 'center',
        width: 40,
        paddingTop: 14,
    },
    verticalLine: {
        flex: 1,
        width: 2,
        backgroundColor: '#e2e8f0',
        marginTop: 4,
    },
    verticalLineCompleted: {
        backgroundColor: '#059669',
    },
    card: {
        flex: 1,
        borderRadius: 16,
        padding: 14,
        marginLeft: 8,
        marginBottom: 8,
        borderLeftWidth: 4,
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
    },
    cardTitleArea: {
        flex: 1,
        marginLeft: 12,
    },
    dayLabel: {
        fontSize: 12,
        fontWeight: '800',
        color: '#64748b',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        marginBottom: 2,
    },
    stepTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#0f172a',
        letterSpacing: -0.3,
    },
    chevronWrap: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#f8fafc',
        justifyContent: 'center',
        alignItems: 'center',
    },
    description: {
        fontSize: 14,
        color: '#475569',
        lineHeight: 22,
        marginTop: 12,
        paddingLeft: 4,
    },
    // Day of Test Section
    dayOfSection: {
        marginTop: 16,
        gap: 10,
    },
    dayOfLabel: {
        fontSize: 12,
        fontWeight: '800',
        color: '#059669',
        letterSpacing: 1.2,
        textTransform: 'uppercase',
    },
    dayOfScroll: {
        gap: 10,
        paddingRight: 20,
        paddingVertical: 4,
    },
    dayOfCard: {
        width: 110,
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 10,
        alignItems: 'center',
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    dayOfBadge: {
        position: 'absolute',
        top: 6,
        left: 6,
        width: 22,
        height: 22,
        borderRadius: 7,
        backgroundColor: '#059669',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2,
    },
    dayOfBadgeText: {
        color: '#ffffff',
        fontSize: 11,
        fontWeight: '800',
    },
    dayOfImage: {
        width: 55,
        height: 55,
        marginBottom: 6,
    },
    dayOfImageLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: '#0f172a',
        textAlign: 'center',
    },
    dayOfImageCaption: {
        fontSize: 10,
        color: '#94a3b8',
        textAlign: 'center',
        marginTop: 2,
    },
    // Reminders
    reminderBox: {
        backgroundColor: '#f0fdf4',
        borderRadius: 16,
        padding: 14,
        borderWidth: 1,
        borderColor: '#a7f3d0',
    },
    reminderTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: '#065f46',
        marginBottom: 10,
        letterSpacing: -0.2,
    },
    reminderRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
        paddingVertical: 3,
    },
    reminderText: {
        flex: 1,
        fontSize: 13,
        color: '#047857',
        lineHeight: 19,
    },
});
