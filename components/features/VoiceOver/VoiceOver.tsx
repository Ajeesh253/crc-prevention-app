import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Platform,
    ActivityIndicator,
} from 'react-native';
import { Audio, AVPlaybackStatus } from 'expo-av';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withRepeat,
    withTiming,
    Easing,
    cancelAnimation,
} from 'react-native-reanimated';
import { Volume2, VolumeX, Pause, Play, RotateCcw } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

interface VoiceOverProps {
    source: any; // require('...mp3')
    label?: string;
    color?: string;
    compact?: boolean;
}

export default function VoiceOver({
    source,
    label = 'Listen',
    color = '#2563eb',
    compact = false,
}: VoiceOverProps) {
    const soundRef = useRef<Audio.Sound | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);

    const pulseAnim = useSharedValue(1);
    const scale = useSharedValue(1);

    const animatedScale = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const pulseStyle = useAnimatedStyle(() => ({
        transform: [{ scale: pulseAnim.value }],
        opacity: 2 - pulseAnim.value,
    }));

    useEffect(() => {
        return () => {
            // cleanup audio on unmount
            if (soundRef.current) {
                soundRef.current.unloadAsync();
            }
        };
    }, []);

    useEffect(() => {
        if (isPlaying) {
            pulseAnim.value = withRepeat(
                withTiming(1.3, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
                -1,
                true
            );
        } else {
            cancelAnimation(pulseAnim);
            pulseAnim.value = withSpring(1);
        }
    }, [isPlaying]);

    const onPlaybackStatusUpdate = useCallback((status: AVPlaybackStatus) => {
        if (!status.isLoaded) return;
        setIsPlaying(status.isPlaying);
        if (status.durationMillis) {
            setDuration(status.durationMillis);
            setProgress(status.positionMillis / status.durationMillis);
        }
        if (status.didJustFinish) {
            setIsPlaying(false);
            setProgress(0);
        }
    }, []);

    const togglePlay = async () => {
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

        try {
            if (!soundRef.current) {
                setIsLoading(true);
                const { sound } = await Audio.Sound.createAsync(
                    source,
                    { shouldPlay: true },
                    onPlaybackStatusUpdate
                );
                soundRef.current = sound;
                setIsLoading(false);
                setIsPlaying(true);
            } else {
                const status = await soundRef.current.getStatusAsync();
                if (status.isLoaded) {
                    if (status.isPlaying) {
                        await soundRef.current.pauseAsync();
                    } else {
                        if (status.didJustFinish || status.positionMillis === status.durationMillis) {
                            await soundRef.current.replayAsync();
                        } else {
                            await soundRef.current.playAsync();
                        }
                    }
                }
            }
        } catch (e) {
            console.warn('VoiceOver error:', e);
            setIsLoading(false);
        }
    };

    const formatTime = (ms: number) => {
        const secs = Math.floor(ms / 1000);
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    if (compact) {
        return (
            <Animated.View style={animatedScale}>
                <TouchableOpacity
                    style={[styles.compactBtn, { backgroundColor: `${color}12`, borderColor: `${color}30` }]}
                    onPressIn={() => { scale.value = withSpring(0.93, { damping: 14 }); }}
                    onPressOut={() => { scale.value = withSpring(1, { damping: 14 }); }}
                    onPress={togglePlay}
                    activeOpacity={0.9}
                >
                    {isLoading ? (
                        <ActivityIndicator size="small" color={color} />
                    ) : (
                        <>
                            <View style={[styles.compactIconCircle, { backgroundColor: color }]}>
                                {isPlaying ? (
                                    <Pause size={10} color="#ffffff" fill="#ffffff" />
                                ) : (
                                    <Play size={10} color="#ffffff" fill="#ffffff" />
                                )}
                            </View>
                            <Volume2 size={14} color={color} />
                        </>
                    )}
                </TouchableOpacity>
            </Animated.View>
        );
    }

    return (
        <Animated.View style={animatedScale}>
            <TouchableOpacity
                style={[styles.voiceBtn, { borderColor: `${color}35` }]}
                onPressIn={() => { scale.value = withSpring(0.96, { damping: 14 }); }}
                onPressOut={() => { scale.value = withSpring(1, { damping: 14 }); }}
                onPress={togglePlay}
                activeOpacity={0.9}
            >
                {/* Pulse ring behind icon when playing */}
                {isPlaying && (
                    <Animated.View
                        style={[
                            styles.pulseRing,
                            { borderColor: color },
                            pulseStyle,
                        ]}
                    />
                )}
                <View style={[styles.iconCircle, { backgroundColor: color }]}>
                    {isLoading ? (
                        <ActivityIndicator size="small" color="#ffffff" />
                    ) : isPlaying ? (
                        <Pause size={14} color="#ffffff" fill="#ffffff" />
                    ) : (
                        <Play size={14} color="#ffffff" fill="#ffffff" />
                    )}
                </View>

                <View style={styles.textCol}>
                    <Text style={[styles.label, { color }]}>{label}</Text>
                    {duration > 0 && (
                        <Text style={styles.time}>
                            {formatTime(progress * duration)} / {formatTime(duration)}
                        </Text>
                    )}
                </View>

                {/* Mini progress bar */}
                {duration > 0 && (
                    <View style={styles.progressTrack}>
                        <View
                            style={[
                                styles.progressFill,
                                {
                                    backgroundColor: color,
                                    width: `${Math.max(progress * 100, 2)}%`,
                                },
                            ]}
                        />
                    </View>
                )}
            </TouchableOpacity>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    voiceBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 12,
        gap: 10,
        borderWidth: 1.5,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
        position: 'relative',
        overflow: 'hidden',
    },
    iconCircle: {
        width: 36,
        height: 36,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2,
    },
    pulseRing: {
        position: 'absolute',
        left: 6,
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 2,
        zIndex: 1,
    },
    textCol: {
        flex: 1,
    },
    label: {
        fontSize: 13,
        fontWeight: '700',
    },
    time: {
        fontSize: 11,
        color: '#94a3b8',
        fontWeight: '600',
        marginTop: 1,
    },
    progressTrack: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 3,
        backgroundColor: '#f1f5f9',
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
    },
    progressFill: {
        height: 3,
        borderBottomLeftRadius: 16,
    },
    // Compact
    compactBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
        borderWidth: 1,
        gap: 6,
    },
    compactIconCircle: {
        width: 20,
        height: 20,
        borderRadius: 7,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
