import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Dimensions,
    Platform,
} from 'react-native';
import Animated, {
    FadeInUp,
    FadeInDown,
    ZoomIn,
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withRepeat,
    withSequence,
    withTiming,
    withDelay,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import {
    Shield,
    Stethoscope,
    Heart,
    BookOpen,
    ChevronRight,
    Sparkles,
    ArrowRight,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import type { LucideIcon } from 'lucide-react-native';
import VideoLibrary from '@/components/features/Video/VideoLibrary';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ─── Types ──────────────────────────────────────────────────────────
interface MenuCardData {
    titleKey: string;
    descKey: string;
    route: string;
    icon: LucideIcon;
    iconColor: string;
    gradientStart: string;
    gradientEnd: string;
    emoji3d: string;
}

const menuCards: MenuCardData[] = [
    {
        titleKey: 'home.prevention_card',
        descKey: 'home.prevention_desc',
        route: '/prevention',
        icon: Shield,
        iconColor: '#3b82f6',
        gradientStart: '#eff6ff',
        gradientEnd: '#dbeafe',
        emoji3d: '🛡️',
    },
    {
        titleKey: 'home.screening_card',
        descKey: 'home.screening_desc',
        route: '/screening',
        icon: Stethoscope,
        iconColor: '#059669',
        gradientStart: '#ecfdf5',
        gradientEnd: '#d1fae5',
        emoji3d: '🔬',
    },
    {
        titleKey: 'home.healthy_card',
        descKey: 'home.healthy_desc',
        route: '/prevention',
        icon: Heart,
        iconColor: '#f59e0b',
        gradientStart: '#fffbeb',
        gradientEnd: '#fef3c7',
        emoji3d: '🥗',
    },
    {
        titleKey: 'home.resources_card',
        descKey: 'home.resources_desc',
        route: '/resources',
        icon: BookOpen,
        iconColor: '#8b5cf6',
        gradientStart: '#faf5ff',
        gradientEnd: '#ede9fe',
        emoji3d: '📚',
    },
];

// ─── Animated 3D Emoji Float ────────────────────────────────────────
function FloatingEmoji({ emoji, delay, style }: { emoji: string; delay: number; style: object }) {
    const translateY = useSharedValue(0);

    React.useEffect(() => {
        translateY.value = withDelay(
            delay,
            withRepeat(
                withSequence(
                    withTiming(-8, { duration: 2000 }),
                    withTiming(0, { duration: 2000 })
                ),
                -1,
                true
            )
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
    }));

    return (
        <Animated.View style={[style, animatedStyle]}>
            <Text style={styles.floatingEmojiText}>{emoji}</Text>
        </Animated.View>
    );
}

// ─── Menu Card ──────────────────────────────────────────────────────
function MenuCard({ card, index }: { card: MenuCardData; index: number }) {
    const router = useRouter();
    const { t } = useTranslation();
    const scale = useSharedValue(1);
    const IconComponent = card.icon;

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handlePress = () => {
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        router.push(card.route as any);
    };

    return (
        <Animated.View
            entering={FadeInDown.delay(500 + index * 120).springify()}
            style={[styles.cardWrapper, animatedStyle]}
        >
            <TouchableOpacity
                style={[styles.menuCard, { backgroundColor: card.gradientStart }]}
                onPressIn={() => {
                    scale.value = withSpring(0.93, { damping: 12, stiffness: 200 });
                }}
                onPressOut={() => {
                    scale.value = withSpring(1, { damping: 12, stiffness: 200 });
                }}
                onPress={handlePress}
                activeOpacity={0.95}
            >
                {/* 3D Emoji decoration */}
                <View style={styles.emoji3dContainer}>
                    <Text style={styles.emoji3d}>{card.emoji3d}</Text>
                </View>
                {/* Glassmorphic overlay */}
                <View style={[styles.cardGlassOverlay, { backgroundColor: `${card.gradientEnd}80` }]} />
                <View style={[styles.iconCircle, { backgroundColor: `${card.iconColor}18` }]}>
                    <IconComponent size={28} color={card.iconColor} strokeWidth={2.2} />
                </View>
                <Text style={styles.cardTitle}>{t(card.titleKey)}</Text>
                <Text style={styles.cardDesc}>{t(card.descKey)}</Text>
                <View style={styles.cardArrow}>
                    <ChevronRight size={14} color="#94a3b8" strokeWidth={3} />
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
}

// ─── Main Screen ────────────────────────────────────────────────────
export default function HomeScreen() {
    const { t } = useTranslation();

    return (
        <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
            {/* Hero Section with floating 3D emojis */}
            <Animated.View entering={FadeInUp.duration(700)} style={styles.hero}>
                {/* Floating 3D emojis */}
                <FloatingEmoji emoji="🧬" delay={0} style={styles.heroEmoji1} />
                <FloatingEmoji emoji="💊" delay={400} style={styles.heroEmoji2} />
                <FloatingEmoji emoji="🩺" delay={800} style={styles.heroEmoji3} />
                <FloatingEmoji emoji="🥦" delay={200} style={styles.heroEmoji4} />

                {/* Decorative circles */}
                <View style={styles.heroCircle1} />
                <View style={styles.heroCircle2} />

                <View style={styles.heroContent}>
                    <Animated.View entering={FadeInDown.delay(300)}>
                        <Text style={styles.heroBadge}>🏥 CRC Prevention App</Text>
                    </Animated.View>
                    <Animated.View entering={FadeInDown.delay(400)}>
                        <Text style={styles.heroTitle}>{t('common.title')}</Text>
                    </Animated.View>
                    <Animated.View entering={FadeInDown.delay(500)}>
                        <Text style={styles.heroSubtitle}>{t('common.subtitle')}</Text>
                    </Animated.View>
                </View>
            </Animated.View>

            <View style={styles.content}>
                {/* Welcome */}
                <Animated.View entering={FadeInDown.delay(350)} style={styles.welcomeCard}>
                    <View style={styles.welcomeGlow} />
                    <View style={styles.welcomeRow}>
                        <Sparkles size={22} color="#f59e0b" />
                        <Text style={styles.welcomeTitle}>{t('common.welcome')}</Text>
                    </View>
                    <Text style={styles.welcomeDesc}>{t('common.welcome_message')}</Text>
                </Animated.View>

                {/* Menu Grid */}
                <View style={styles.menuGrid}>
                    {menuCards.map((card, index) => (
                        <MenuCard key={card.route} card={card} index={index} />
                    ))}
                </View>

                {/* Video Library */}
                <Animated.View entering={FadeInDown.delay(900).springify()}>
                    <VideoLibrary />
                </Animated.View>

                {/* Journey CTA */}
                <Animated.View entering={FadeInDown.delay(1100).springify()} style={styles.journeyCard}>
                    <View style={styles.journeyDecor1} />
                    <View style={styles.journeyDecor2} />
                    <Text style={styles.journeyEmoji}>🚀</Text>
                    <Text style={styles.journeyTitle}>{t('common.journey_title')}</Text>
                    <Text style={styles.journeyMessage}>{t('common.journey_message')}</Text>
                    <View style={styles.journeyBtn}>
                        <Text style={styles.journeyBtnText}>{t('common.get_started')}</Text>
                        <ArrowRight size={16} color="#ffffff" />
                    </View>
                </Animated.View>

                {/* Footer */}
                <Animated.View entering={FadeInDown.delay(1100)} style={styles.footer}>
                    <Text style={styles.footerText}>
                        © 2025 Rural & Urban Network For Cancer Prevention
                    </Text>
                </Animated.View>
            </View>
        </ScrollView>
    );
}

// ─── Styles ─────────────────────────────────────────────────────────
const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    // Hero
    hero: {
        height: 300,
        backgroundColor: '#003366',
        justifyContent: 'flex-end',
        borderBottomLeftRadius: 36,
        borderBottomRightRadius: 36,
        overflow: 'hidden',
        position: 'relative',
    },
    heroCircle1: {
        position: 'absolute',
        top: -50,
        right: -30,
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: 'rgba(59,130,246,0.12)',
    },
    heroCircle2: {
        position: 'absolute',
        bottom: 40,
        left: -40,
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: 'rgba(16,185,129,0.1)',
    },
    heroEmoji1: { position: 'absolute', top: 45, right: 25 },
    heroEmoji2: { position: 'absolute', top: 80, right: 80 },
    heroEmoji3: { position: 'absolute', top: 50, left: 20 },
    heroEmoji4: { position: 'absolute', top: 90, left: 70 },
    floatingEmojiText: {
        fontSize: 28,
        opacity: 0.35,
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 4,
    },
    heroContent: {
        padding: 24,
        paddingBottom: 32,
    },
    heroBadge: {
        fontSize: 12,
        fontWeight: '700',
        color: 'rgba(255,255,255,0.6)',
        marginBottom: 10,
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    heroTitle: {
        fontSize: 28,
        fontWeight: '900',
        color: '#ffffff',
        lineHeight: 34,
        letterSpacing: -0.8,
        marginBottom: 8,
    },
    heroSubtitle: {
        fontSize: 15,
        fontWeight: '500',
        color: 'rgba(255,255,255,0.75)',
        lineHeight: 22,
    },
    // Content
    content: {
        paddingHorizontal: 20,
        paddingTop: 24,
    },
    // Welcome Card
    welcomeCard: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 20,
        marginBottom: 24,
        position: 'relative',
        overflow: 'hidden',
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    welcomeGlow: {
        position: 'absolute',
        top: -30,
        right: -30,
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(245,158,11,0.08)',
    },
    welcomeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8,
    },
    welcomeTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0f172a',
        letterSpacing: -0.5,
    },
    welcomeDesc: {
        fontSize: 14,
        color: '#64748b',
        lineHeight: 22,
    },
    // Menu Grid
    menuGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -6,
        marginBottom: 20,
    },
    cardWrapper: {
        width: '50%',
        padding: 6,
    },
    menuCard: {
        borderRadius: 24,
        padding: 18,
        minHeight: 190,
        overflow: 'hidden',
        position: 'relative',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.04)',
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 6,
    },
    cardGlassOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '50%',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    emoji3dContainer: {
        position: 'absolute',
        top: 10,
        right: 10,
        opacity: 0.2,
    },
    emoji3d: {
        fontSize: 36,
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 4,
    },
    iconCircle: {
        width: 56,
        height: 56,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 14,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: 4,
        letterSpacing: -0.3,
    },
    cardDesc: {
        fontSize: 12,
        color: '#64748b',
        lineHeight: 17,
        flex: 1,
    },
    cardArrow: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'flex-end',
        marginTop: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    // Journey Card
    journeyCard: {
        backgroundColor: '#059669',
        borderRadius: 28,
        padding: 28,
        marginBottom: 24,
        position: 'relative',
        overflow: 'hidden',
        shadowColor: '#059669',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    journeyDecor1: {
        position: 'absolute',
        top: -40,
        right: -40,
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: 'rgba(255,255,255,0.08)',
    },
    journeyDecor2: {
        position: 'absolute',
        bottom: -20,
        left: -20,
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    journeyEmoji: {
        fontSize: 32,
        marginBottom: 12,
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 4,
    },
    journeyTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#ffffff',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    journeyMessage: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.85)',
        lineHeight: 22,
        marginBottom: 20,
    },
    journeyBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 16,
        alignSelf: 'flex-start',
    },
    journeyBtnText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#ffffff',
    },
    // Footer
    footer: {
        paddingVertical: 28,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: '#94a3b8',
        textAlign: 'center',
    },
});
