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
import { Play, Film, ChevronRight, Sparkles } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useTranslation } from 'react-i18next';
import { VideoCard } from './VideoPlayer';
import { VIDEO_CATALOG, type VideoData } from '../../../constants/videos';

type TabKey = 'all' | 'prevention' | 'screening' | 'healthy' | 'general';

const tabs: { key: TabKey; label: string; emoji: string; color: string }[] = [
    { key: 'all', label: 'All', emoji: '📺', color: '#6366f1' },
    { key: 'prevention', label: 'Prevention', emoji: '🛡️', color: '#2563eb' },
    { key: 'screening', label: 'Screening', emoji: '🔬', color: '#059669' },
    { key: 'healthy', label: 'Lifestyle', emoji: '🥗', color: '#16a34a' },
    { key: 'general', label: 'Learn', emoji: '📖', color: '#d97706' },
];

export default function VideoLibrary() {
    const { t, i18n } = useTranslation();
    const [activeTab, setActiveTab] = useState<TabKey>('all');
    const locale = i18n.language;

    const filteredVideos =
        activeTab === 'all'
            ? VIDEO_CATALOG
            : VIDEO_CATALOG.filter((v) => v.category === activeTab);

    return (
        <View style={styles.container}>
            {/* Section Header */}
            <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
                <View style={styles.headerLeft}>
                    <View style={styles.filmBadge}>
                        <Film size={16} color="#6366f1" />
                    </View>
                    <View>
                        <Text style={styles.headerTitle}>Video Library</Text>
                        <Text style={styles.headerSub}>{VIDEO_CATALOG.length} educational videos</Text>
                    </View>
                </View>
            </Animated.View>

            {/* Category Tabs */}
            <Animated.View entering={FadeInDown.delay(200)}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.tabScroll}
                    contentContainerStyle={styles.tabRow}
                >
                    {tabs.map((tab) => {
                        const isActive = activeTab === tab.key;
                        return (
                            <TouchableOpacity
                                key={tab.key}
                                style={[
                                    styles.tab,
                                    isActive && { backgroundColor: tab.color, borderColor: tab.color },
                                ]}
                                onPress={() => {
                                    setActiveTab(tab.key);
                                    if (Platform.OS !== 'web') Haptics.selectionAsync();
                                }}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.tabEmoji}>{tab.emoji}</Text>
                                <Text style={[styles.tabLabel, isActive && { color: '#fff' }]}>
                                    {tab.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </Animated.View>

            {/* Featured (horizontal scroll for 'all' tab) */}
            {activeTab === 'all' && (
                <Animated.View entering={FadeInDown.delay(300)}>
                    <View style={styles.featuredHeader}>
                        <Sparkles size={14} color="#f59e0b" />
                        <Text style={styles.featuredLabel}>Featured</Text>
                    </View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.featuredScroll}
                    >
                        {VIDEO_CATALOG.slice(0, 3).map((video, idx) => (
                            <Animated.View
                                key={video.id}
                                entering={FadeInRight.delay(400 + idx * 100).springify()}
                                style={styles.featuredCardWrapper}
                            >
                                <FeaturedVideoCard video={video} locale={locale} />
                            </Animated.View>
                        ))}
                    </ScrollView>
                </Animated.View>
            )}

            {/* Video Grid */}
            <View style={styles.videoList}>
                {filteredVideos.map((video, idx) => (
                    <Animated.View
                        key={video.id}
                        entering={FadeInDown.delay(300 + idx * 80).springify()}
                    >
                        <VideoCard video={video} locale={locale} compact />
                    </Animated.View>
                ))}
            </View>
        </View>
    );
}

// ─── Featured Video Card (larger, horizontal scroll) ────────────────
function FeaturedVideoCard({ video, locale }: { video: VideoData; locale: string }) {
    const [showModal, setShowModal] = useState(false);
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <>
            <Animated.View style={animatedStyle}>
                <TouchableOpacity
                    style={styles.featuredCard}
                    onPressIn={() => { scale.value = withSpring(0.96, { damping: 14 }); }}
                    onPressOut={() => { scale.value = withSpring(1, { damping: 14 }); }}
                    onPress={() => {
                        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        setShowModal(true);
                    }}
                    activeOpacity={0.95}
                >
                    <View style={[styles.featuredThumb, { backgroundColor: video.bgColor }]}>
                        <Text style={styles.featuredEmoji}>{video.emoji}</Text>
                        <View style={[styles.featuredPlay, { backgroundColor: video.color }]}>
                            <Play size={18} color="#ffffff" fill="#ffffff" />
                        </View>
                        <View style={styles.featuredDuration}>
                            <Text style={styles.featuredDurationText}>{video.durationLabel}</Text>
                        </View>
                    </View>
                    <View style={styles.featuredInfo}>
                        <Text style={styles.featuredTitle} numberOfLines={1}>{video.titleKey}</Text>
                        <Text style={styles.featuredDesc} numberOfLines={2}>{video.descKey}</Text>
                    </View>
                </TouchableOpacity>
            </Animated.View>
            {showModal && (
                <VideoCard video={video} locale={locale} />
            )}
        </>
    );
}

// ─── Styles ─────────────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: {
        marginBottom: 8,
    },
    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    filmBadge: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: '#eef2ff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: '#0f172a',
        letterSpacing: -0.5,
    },
    headerSub: {
        fontSize: 12,
        color: '#94a3b8',
        fontWeight: '600',
    },
    // Tabs
    tabScroll: {
        marginBottom: 16,
        marginHorizontal: -20,
    },
    tabRow: {
        paddingHorizontal: 20,
        gap: 8,
    },
    tab: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#ffffff',
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
    },
    tabEmoji: {
        fontSize: 14,
    },
    tabLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: '#64748b',
    },
    // Featured
    featuredHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 12,
    },
    featuredLabel: {
        fontSize: 13,
        fontWeight: '800',
        color: '#92400e',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    featuredScroll: {
        paddingRight: 20,
        gap: 12,
    },
    featuredCardWrapper: {
        width: 240,
    },
    featuredCard: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    featuredThumb: {
        height: 130,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    featuredEmoji: {
        fontSize: 42,
        opacity: 0.2,
    },
    featuredPlay: {
        position: 'absolute',
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 6,
    },
    featuredDuration: {
        position: 'absolute',
        bottom: 8,
        right: 8,
        backgroundColor: 'rgba(0,0,0,0.55)',
        paddingHorizontal: 7,
        paddingVertical: 2,
        borderRadius: 6,
    },
    featuredDurationText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#fff',
    },
    featuredInfo: {
        padding: 12,
    },
    featuredTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: 4,
    },
    featuredDesc: {
        fontSize: 12,
        color: '#64748b',
        lineHeight: 17,
    },
    // Video List
    videoList: {
        marginTop: 8,
    },
});
