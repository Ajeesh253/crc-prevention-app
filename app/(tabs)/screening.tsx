import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Platform,
} from 'react-native';
import Animated, {
    FadeInDown,
    FadeInRight,
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import * as Haptics from 'expo-haptics';
import {
    Clock,
    Pill,
    Salad,
    ClipboardList,
    HeartPulse,
    Stethoscope,
    Microscope,
    TestTube2,
    Info,
    Phone,
    ChevronRight,
    AlertTriangle,
} from 'lucide-react-native';
import Timeline from '@/components/features/Timeline/Timeline';
import MedicationSearch from '@/components/features/Medications/MedicationSearch';
import DietGuidelines from '@/components/features/Diet/DietGuidelines';
import BowelPrep from '@/components/features/BowelPrep/BowelPrep';
import FITTest from '@/components/features/FITTest/FITTest';
import AfterTest from '@/components/features/AfterTest/AfterTest';
import NextSteps from '@/components/features/NextSteps/NextSteps';
import OtherModalities from '@/components/features/OtherModalities/OtherModalities';
import { VideoCard } from '@/components/features/Video/VideoPlayer';
import { getVideosByCategory } from '@/constants/videos';

// ─── Top-level screening mode ───────────────────────────────────────
type ScreeningMode = 'colonoscopy' | 'other_tests';

// ─── Colonoscopy sub-sections ───────────────────────────────────────
type ColonoscopySection = 'timeline' | 'medications' | 'diet' | 'bowel_prep' | 'after_test' | 'next_steps';

// ─── Other Tests sub-sections ───────────────────────────────────────
type OtherTestsSection = 'fit_test' | 'other_modalities';

interface SubTab {
    key: string;
    label: string;
    emoji: string;
    icon: React.ReactNode;
    color: string;
}

export default function ScreeningScreen() {
    const { t, i18n } = useTranslation();
    const [mode, setMode] = useState<ScreeningMode>('colonoscopy');
    const [colonoscopySection, setColonoscopySection] = useState<ColonoscopySection>('timeline');
    const [otherSection, setOtherSection] = useState<OtherTestsSection>('fit_test');
    const locale = i18n.language;
    const screeningVideos = getVideosByCategory('screening');

    const colonoscopyTabs: SubTab[] = [
        { key: 'timeline', label: 'Timeline', emoji: '📋', icon: <Clock size={14} color="#ffffff" />, color: '#2563eb' },
        { key: 'medications', label: 'Meds', emoji: '💊', icon: <Pill size={14} color="#ffffff" />, color: '#e11d48' },
        { key: 'diet', label: 'Diet', emoji: '🥗', icon: <Salad size={14} color="#ffffff" />, color: '#d97706' },
        { key: 'bowel_prep', label: 'Prep', emoji: '📝', icon: <ClipboardList size={14} color="#ffffff" />, color: '#7c3aed' },
        { key: 'after_test', label: 'After', emoji: '❤️‍🩹', icon: <HeartPulse size={14} color="#ffffff" />, color: '#0284c7' },
        { key: 'next_steps', label: 'Results', emoji: '🔬', icon: <Microscope size={14} color="#ffffff" />, color: '#059669' },
    ];

    const otherTabs: SubTab[] = [
        { key: 'fit_test', label: 'FIT Test', emoji: '🧪', icon: <TestTube2 size={14} color="#ffffff" />, color: '#059669' },
        { key: 'other_modalities', label: 'Other Options', emoji: '📊', icon: <Microscope size={14} color="#ffffff" />, color: '#7c3aed' },
    ];

    const handleModeSwitch = (newMode: ScreeningMode) => {
        setMode(newMode);
        if (Platform.OS !== 'web') Haptics.selectionAsync();
    };

    const handleSubTabPress = (key: string) => {
        if (mode === 'colonoscopy') {
            setColonoscopySection(key as ColonoscopySection);
        } else {
            setOtherSection(key as OtherTestsSection);
        }
        if (Platform.OS !== 'web') Haptics.selectionAsync();
    };

    const renderContent = () => {
        if (mode === 'colonoscopy') {
            switch (colonoscopySection) {
                case 'timeline': return <Timeline />;
                case 'medications': return <MedicationSearch />;
                case 'diet': return <DietGuidelines type="prep" />;
                case 'bowel_prep': return <BowelPrep />;
                case 'after_test': return <AfterTest />;
                case 'next_steps': return <NextSteps />;
                default: return <Timeline />;
            }
        } else {
            switch (otherSection) {
                case 'fit_test': return <FITTest />;
                case 'other_modalities': return <OtherModalities />;
                default: return <FITTest />;
            }
        }
    };

    const activeTabs = mode === 'colonoscopy' ? colonoscopyTabs : otherTabs;
    const activeKey = mode === 'colonoscopy' ? colonoscopySection : otherSection;

    return (
        <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
            <View style={styles.content}>
                {/* Premium Header */}
                <Animated.View entering={FadeInDown.delay(100)} style={styles.headerCard}>
                    <View style={styles.headerDecorCircle} />
                    <View style={styles.headerRow}>
                        <View style={styles.headerIconCircle}>
                            <Stethoscope size={24} color="#ffffff" />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.title}>{t('tabs.screening')}</Text>
                            <Text style={styles.headerSubtitle}>
                                Colonoscopy Instructions 2026
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.headerDesc}>
                        Complete guide to colorectal cancer screening — from colonoscopy preparation to alternative screening options.
                    </Text>

                    {/* Quick Info Strip */}
                    <View style={styles.quickInfoRow}>
                        <View style={styles.quickInfoItem}>
                            <Info size={14} color="#2563eb" />
                            <Text style={styles.quickInfoText}>Start at age 45</Text>
                        </View>
                        <View style={styles.quickInfoDivider} />
                        <View style={styles.quickInfoItem}>
                            <Phone size={14} color="#2563eb" />
                            <Text style={styles.quickInfoText}>713-798-0960</Text>
                        </View>
                    </View>
                </Animated.View>

                {/* Screening Videos */}
                {screeningVideos.length > 0 && (
                    <Animated.View entering={FadeInDown.delay(150)}>
                        <View style={styles.videoHeader}>
                            <View style={[styles.videoDot, { backgroundColor: '#059669' }]} />
                            <Text style={[styles.videoLabel, { color: '#059669' }]}>
                                SCREENING VIDEOS
                            </Text>
                        </View>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.videoScroll}
                        >
                            {screeningVideos.map((video, idx) => (
                                <Animated.View
                                    key={video.id}
                                    entering={FadeInRight.delay(200 + idx * 100).springify()}
                                    style={styles.videoWrapper}
                                >
                                    <VideoCard video={video} locale={locale} />
                                </Animated.View>
                            ))}
                        </ScrollView>
                    </Animated.View>
                )}

                {/* ═══ MODE SWITCHER: Colonoscopy vs Other Tests ═══ */}
                <Animated.View entering={FadeInDown.delay(200)} style={styles.modeWrapper}>
                    <View style={styles.modeContainer}>
                        <TouchableOpacity
                            style={[
                                styles.modeBtn,
                                mode === 'colonoscopy' && styles.modeBtnActiveBlue,
                            ]}
                            onPress={() => handleModeSwitch('colonoscopy')}
                            activeOpacity={0.8}
                        >
                            <Stethoscope size={16} color={mode === 'colonoscopy' ? '#ffffff' : '#64748b'} />
                            <Text style={[styles.modeBtnText, mode === 'colonoscopy' && styles.modeBtnTextActive]}>
                                Colonoscopy
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.modeBtn,
                                mode === 'other_tests' && styles.modeBtnActiveGreen,
                            ]}
                            onPress={() => handleModeSwitch('other_tests')}
                            activeOpacity={0.8}
                        >
                            <TestTube2 size={16} color={mode === 'other_tests' ? '#ffffff' : '#64748b'} />
                            <Text style={[styles.modeBtnText, mode === 'other_tests' && styles.modeBtnTextActive]}>
                                FIT & Other Tests
                            </Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>

                {/* Sub-Section Tabs */}
                <Animated.View entering={FadeInDown.delay(250)}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.tabScroll}
                        contentContainerStyle={styles.tabRow}
                    >
                        {activeTabs.map((tab) => {
                            const isActive = activeKey === tab.key;
                            return (
                                <TouchableOpacity
                                    key={tab.key}
                                    style={[
                                        styles.sectionTab,
                                        isActive && {
                                            backgroundColor: tab.color,
                                            borderColor: tab.color,
                                        },
                                    ]}
                                    onPress={() => handleSubTabPress(tab.key)}
                                    activeOpacity={0.7}
                                >
                                    {isActive ? (
                                        tab.icon
                                    ) : (
                                        <Text style={styles.tabEmoji}>{tab.emoji}</Text>
                                    )}
                                    <Text
                                        style={[
                                            styles.tabLabel,
                                            isActive && { color: '#ffffff' },
                                        ]}
                                    >
                                        {tab.label}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>
                </Animated.View>

                {/* Active Content */}
                <Animated.View entering={FadeInDown.delay(300)}>
                    {renderContent()}
                </Animated.View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    content: {
        padding: 20,
    },
    // Header
    headerCard: {
        backgroundColor: '#ffffff',
        borderRadius: 24,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#1e40af',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 8,
        borderWidth: 1,
        borderColor: '#e0e7ff',
        position: 'relative',
        overflow: 'hidden',
    },
    headerDecorCircle: {
        position: 'absolute',
        top: -30,
        right: -30,
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(37,99,235,0.06)',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        marginBottom: 10,
    },
    headerIconCircle: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#2563eb',
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 26,
        fontWeight: '900',
        color: '#0f172a',
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 12,
        fontWeight: '700',
        color: '#6366f1',
        letterSpacing: 0.3,
        marginTop: 2,
    },
    headerDesc: {
        fontSize: 13,
        color: '#64748b',
        lineHeight: 20,
        marginBottom: 14,
    },
    quickInfoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#eff6ff',
        borderRadius: 14,
        padding: 10,
    },
    quickInfoItem: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },
    quickInfoDivider: {
        width: 1,
        height: 20,
        backgroundColor: '#bfdbfe',
    },
    quickInfoText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#1e40af',
    },
    // Mode Switcher
    modeWrapper: {
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 14,
        elevation: 6,
        marginBottom: 16,
    },
    modeContainer: {
        flexDirection: 'row',
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 5,
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
    },
    modeBtn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
    },
    modeBtnActiveBlue: {
        backgroundColor: '#003366',
    },
    modeBtnActiveGreen: {
        backgroundColor: '#059669',
    },
    modeBtnText: {
        fontSize: 14,
        fontWeight: '800',
        color: '#64748b',
    },
    modeBtnTextActive: {
        color: '#ffffff',
    },
    // Sub-tabs
    tabScroll: {
        marginBottom: 20,
        marginHorizontal: -20,
    },
    tabRow: {
        paddingHorizontal: 20,
        gap: 8,
    },
    sectionTab: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 14,
        backgroundColor: '#ffffff',
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    tabEmoji: {
        fontSize: 14,
    },
    tabLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: '#475569',
    },
    // Video Section
    videoHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 14,
    },
    videoDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    videoLabel: {
        fontSize: 13,
        fontWeight: '800',
        textTransform: 'uppercase',
        letterSpacing: 1.0,
    },
    videoScroll: {
        paddingRight: 20,
        gap: 12,
        marginBottom: 24,
    },
    videoWrapper: {
        width: 260,
    },
});
