import React, { useState, useRef, useCallback } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    Platform,
    Modal,
    ActivityIndicator,
} from 'react-native';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import { Play, Pause, X, Volume2, VolumeX } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface VideoData {
    id: string;
    titleKey: string;
    descKey: string;
    emoji: string;
    color: string;
    bgColor: string;
    borderColor: string;
    durationLabel: string;
    sourceEn: any;
    sourceEs: any;
    category: 'prevention' | 'screening' | 'healthy' | 'general';
}

interface VideoPlayerProps {
    video: VideoData;
    locale: string;
    compact?: boolean;
}

// ─── Inline Video Card (Compact or Full) ────────────────────────────
export function VideoCard({ video, locale, compact = false }: VideoPlayerProps) {
    const [showModal, setShowModal] = useState(false);
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handlePress = () => {
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setShowModal(true);
    };

    if (compact) {
        return (
            <>
                <Animated.View style={animatedStyle}>
                    <TouchableOpacity
                        style={[styles.compactCard, { backgroundColor: video.bgColor, borderColor: video.borderColor }]}
                        onPressIn={() => { scale.value = withSpring(0.95, { damping: 14 }); }}
                        onPressOut={() => { scale.value = withSpring(1, { damping: 14 }); }}
                        onPress={handlePress}
                        activeOpacity={0.95}
                    >
                        <View style={[styles.compactPlayCircle, { backgroundColor: video.color }]}>
                            <Play size={14} color="#ffffff" fill="#ffffff" />
                        </View>
                        <View style={styles.compactTextCol}>
                            <Text style={styles.compactTitle} numberOfLines={1}>{video.titleKey}</Text>
                            <Text style={[styles.compactDuration, { color: video.color }]}>
                                {video.durationLabel}
                            </Text>
                        </View>
                        <Text style={styles.compactEmoji}>{video.emoji}</Text>
                    </TouchableOpacity>
                </Animated.View>
                {showModal && (
                    <VideoModal video={video} locale={locale} onClose={() => setShowModal(false)} />
                )}
            </>
        );
    }

    return (
        <>
            <Animated.View style={animatedStyle}>
                <TouchableOpacity
                    style={[styles.videoCard, { borderColor: video.borderColor }]}
                    onPressIn={() => { scale.value = withSpring(0.96, { damping: 14 }); }}
                    onPressOut={() => { scale.value = withSpring(1, { damping: 14 }); }}
                    onPress={handlePress}
                    activeOpacity={0.95}
                >
                    {/* Thumbnail area */}
                    <View style={[styles.thumbnail, { backgroundColor: video.bgColor }]}>
                        <Text style={styles.thumbnailEmoji}>{video.emoji}</Text>
                        <View style={[styles.playCircle, { backgroundColor: video.color }]}>
                            <Play size={22} color="#ffffff" fill="#ffffff" />
                        </View>
                        <View style={styles.durationBadge}>
                            <Text style={styles.durationText}>{video.durationLabel}</Text>
                        </View>
                    </View>
                    {/* Info */}
                    <View style={styles.videoInfo}>
                        <Text style={styles.videoTitle}>{video.titleKey}</Text>
                        <Text style={styles.videoDesc} numberOfLines={2}>{video.descKey}</Text>
                    </View>
                </TouchableOpacity>
            </Animated.View>
            {showModal && (
                <VideoModal video={video} locale={locale} onClose={() => setShowModal(false)} />
            )}
        </>
    );
}

// ─── Fullscreen Video Modal ─────────────────────────────────────────
function VideoModal({
    video,
    locale,
    onClose,
}: {
    video: VideoData;
    locale: string;
    onClose: () => void;
}) {
    const videoRef = useRef<Video>(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    const source = locale === 'es' ? video.sourceEs : video.sourceEn;

    const onPlaybackStatusUpdate = useCallback((status: AVPlaybackStatus) => {
        if (!status.isLoaded) return;
        setIsLoading(false);
        setIsPlaying(status.isPlaying);
        if (status.durationMillis) {
            setProgress(status.positionMillis / status.durationMillis);
        }
    }, []);

    const togglePlay = async () => {
        if (videoRef.current) {
            const status = await videoRef.current.getStatusAsync();
            if (status.isLoaded) {
                if (status.isPlaying) {
                    await videoRef.current.pauseAsync();
                } else {
                    await videoRef.current.playAsync();
                }
            }
        }
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    const toggleMute = async () => {
        if (videoRef.current) {
            setIsMuted(!isMuted);
            await videoRef.current.setIsMutedAsync(!isMuted);
        }
    };

    const handleClose = () => {
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        onClose();
    };

    return (
        <Modal
            visible={true}
            animationType="slide"
            presentationStyle="fullScreen"
            supportedOrientations={['portrait', 'landscape']}
        >
            <View style={styles.modalContainer}>
                {/* Top Bar */}
                <View style={styles.modalHeaderBar}>
                    <View style={styles.modalTitleRow}>
                        <Text style={styles.modalEmoji}>{video.emoji}</Text>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.modalTitle}>{video.titleKey}</Text>
                        </View>
                    </View>
                    <TouchableOpacity onPress={handleClose} style={styles.modalCloseBtn}>
                        <X size={20} color="#ffffff" />
                    </TouchableOpacity>
                </View>

                {/* Video */}
                <View style={styles.videoContainer}>
                    {isLoading && (
                        <View style={styles.loadingOverlay}>
                            <ActivityIndicator size="large" color={video.color} />
                            <Text style={styles.loadingText}>Loading video...</Text>
                        </View>
                    )}
                    <Video
                        ref={videoRef}
                        source={source}
                        style={styles.video}
                        resizeMode={ResizeMode.CONTAIN}
                        shouldPlay={true}
                        isLooping={false}
                        isMuted={isMuted}
                        onPlaybackStatusUpdate={onPlaybackStatusUpdate}
                        useNativeControls={Platform.OS !== 'web'}
                    />
                </View>

                {/* Controls (shown on web / as fallback) */}
                {Platform.OS === 'web' && (
                    <View style={styles.controlsBar}>
                        {/* Progress */}
                        <View style={styles.progressBarBg}>
                            <View style={[styles.progressBarFill, { width: `${progress * 100}%`, backgroundColor: video.color }]} />
                        </View>
                        <View style={styles.controlsRow}>
                            <TouchableOpacity onPress={togglePlay} style={[styles.controlBtn, { backgroundColor: video.color }]}>
                                {isPlaying ? <Pause size={18} color="#fff" /> : <Play size={18} color="#fff" fill="#fff" />}
                            </TouchableOpacity>
                            <TouchableOpacity onPress={toggleMute} style={styles.controlBtnOutline}>
                                {isMuted ? <VolumeX size={18} color="#94a3b8" /> : <Volume2 size={18} color="#64748b" />}
                            </TouchableOpacity>
                            <View style={{ flex: 1 }} />
                            <Text style={styles.controlDuration}>{video.durationLabel}</Text>
                        </View>
                    </View>
                )}

                {/* Description */}
                <View style={styles.modalDescSection}>
                    <Text style={styles.modalDesc}>{video.descKey}</Text>
                </View>
            </View>
        </Modal>
    );
}

// ─── Styles ─────────────────────────────────────────────────────────
const styles = StyleSheet.create({
    // Full Video Card
    videoCard: {
        backgroundColor: '#ffffff',
        borderRadius: 22,
        overflow: 'hidden',
        borderWidth: 1,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 6,
        marginBottom: 14,
    },
    thumbnail: {
        height: 160,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    thumbnailEmoji: {
        fontSize: 52,
        opacity: 0.25,
        textShadowColor: 'rgba(0,0,0,0.1)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 4,
    },
    playCircle: {
        position: 'absolute',
        width: 54,
        height: 54,
        borderRadius: 27,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 8,
    },
    durationBadge: {
        position: 'absolute',
        bottom: 10,
        right: 12,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
    },
    durationText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#ffffff',
    },
    videoInfo: {
        padding: 16,
    },
    videoTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: 4,
        letterSpacing: -0.3,
    },
    videoDesc: {
        fontSize: 13,
        color: '#64748b',
        lineHeight: 19,
    },
    // Compact Card
    compactCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 16,
        borderWidth: 1.5,
        gap: 12,
        marginBottom: 8,
    },
    compactPlayCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    },
    compactTextCol: {
        flex: 1,
    },
    compactTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#0f172a',
    },
    compactDuration: {
        fontSize: 11,
        fontWeight: '600',
        marginTop: 2,
    },
    compactEmoji: {
        fontSize: 24,
    },
    // Modal
    modalContainer: {
        flex: 1,
        backgroundColor: '#0f172a',
    },
    modalHeaderBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        paddingTop: Platform.OS === 'ios' ? 56 : 44,
        backgroundColor: '#0f172a',
    },
    modalTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        flex: 1,
    },
    modalEmoji: {
        fontSize: 24,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#ffffff',
        letterSpacing: -0.3,
    },
    modalCloseBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    // Video
    videoContainer: {
        width: '100%',
        aspectRatio: 16 / 9,
        backgroundColor: '#000',
        position: 'relative',
    },
    video: {
        width: '100%',
        height: '100%',
    },
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.7)',
        zIndex: 10,
    },
    loadingText: {
        color: '#94a3b8',
        fontSize: 13,
        marginTop: 8,
    },
    // Controls (web)
    controlsBar: {
        padding: 16,
        backgroundColor: '#1e293b',
    },
    progressBarBg: {
        height: 4,
        backgroundColor: '#334155',
        borderRadius: 2,
        marginBottom: 12,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 2,
    },
    controlsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    controlBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    controlBtnOutline: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#334155',
        justifyContent: 'center',
        alignItems: 'center',
    },
    controlDuration: {
        fontSize: 12,
        fontWeight: '700',
        color: '#94a3b8',
    },
    // Description
    modalDescSection: {
        padding: 20,
    },
    modalDesc: {
        fontSize: 15,
        color: '#94a3b8',
        lineHeight: 24,
    },
});

export default VideoCard;
