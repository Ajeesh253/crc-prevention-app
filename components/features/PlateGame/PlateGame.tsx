import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    Platform,
    ScrollView,
} from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    runOnJS,
    FadeInDown,
    FadeInUp,
    ZoomIn,
    FadeOut,
    BounceIn,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import * as Haptics from 'expo-haptics';
import {
    Trophy,
    RotateCcw,
    Star,
    Sparkles,
} from 'lucide-react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PLATE_SIZE = Math.min(SCREEN_WIDTH - 48, 320);

// ─── Food Category Definitions ──────────────────────────────────────
type FoodCategory = 'vegetables' | 'fruits' | 'grains' | 'protein' | 'dairy';
type PlateZone = 'vegetables' | 'grains' | 'protein';

interface FoodItem {
    id: string;
    emoji: string;
    labelKey: string;
    category: FoodCategory;
    plateZone: PlateZone;
    color: string;
    bgColor: string;
}

interface CategoryInfo {
    key: FoodCategory;
    emoji: string;
    label: string;
    color: string;
    bgColor: string;
    borderColor: string;
}

const FOOD_DATABASE: FoodItem[] = [
    // Vegetables
    { id: 'broccoli', emoji: '🥦', labelKey: 'broccoli', category: 'vegetables', plateZone: 'vegetables', color: '#15803d', bgColor: '#dcfce7' },
    { id: 'carrots', emoji: '🥕', labelKey: 'carrots', category: 'vegetables', plateZone: 'vegetables', color: '#ea580c', bgColor: '#ffedd5' },
    { id: 'spinach', emoji: '🥬', labelKey: 'spinach', category: 'vegetables', plateZone: 'vegetables', color: '#16a34a', bgColor: '#dcfce7' },
    { id: 'corn', emoji: '🌽', labelKey: 'corn', category: 'vegetables', plateZone: 'vegetables', color: '#ca8a04', bgColor: '#fef9c3' },
    { id: 'tomato', emoji: '🍅', labelKey: 'tomato', category: 'vegetables', plateZone: 'vegetables', color: '#dc2626', bgColor: '#fee2e2' },
    { id: 'pepper', emoji: '🫑', labelKey: 'pepper', category: 'vegetables', plateZone: 'vegetables', color: '#16a34a', bgColor: '#dcfce7' },
    // Fruits
    { id: 'apple', emoji: '🍎', labelKey: 'apple', category: 'fruits', plateZone: 'vegetables', color: '#dc2626', bgColor: '#fee2e2' },
    { id: 'banana', emoji: '🍌', labelKey: 'banana', category: 'fruits', plateZone: 'vegetables', color: '#eab308', bgColor: '#fef9c3' },
    { id: 'grapes', emoji: '🍇', labelKey: 'grapes', category: 'fruits', plateZone: 'vegetables', color: '#7c3aed', bgColor: '#f5f3ff' },
    { id: 'orange', emoji: '🍊', labelKey: 'orange', category: 'fruits', plateZone: 'vegetables', color: '#ea580c', bgColor: '#ffedd5' },
    { id: 'strawberry', emoji: '🍓', labelKey: 'strawberry', category: 'fruits', plateZone: 'vegetables', color: '#e11d48', bgColor: '#ffe4e6' },
    { id: 'blueberry', emoji: '🫐', labelKey: 'blueberry', category: 'fruits', plateZone: 'vegetables', color: '#4338ca', bgColor: '#e0e7ff' },
    // Grains
    { id: 'rice', emoji: '🍚', labelKey: 'rice', category: 'grains', plateZone: 'grains', color: '#a16207', bgColor: '#fef3c7' },
    { id: 'bread', emoji: '🍞', labelKey: 'bread', category: 'grains', plateZone: 'grains', color: '#b45309', bgColor: '#fef3c7' },
    { id: 'pasta', emoji: '🍝', labelKey: 'pasta', category: 'grains', plateZone: 'grains', color: '#d97706', bgColor: '#fffbeb' },
    { id: 'oatmeal', emoji: '🥣', labelKey: 'oatmeal', category: 'grains', plateZone: 'grains', color: '#92400e', bgColor: '#fef3c7' },
    { id: 'tortilla', emoji: '🫓', labelKey: 'tortilla', category: 'grains', plateZone: 'grains', color: '#a16207', bgColor: '#fefce8' },
    // Protein
    { id: 'chicken', emoji: '🍗', labelKey: 'chicken', category: 'protein', plateZone: 'protein', color: '#b91c1c', bgColor: '#fee2e2' },
    { id: 'fish', emoji: '🐟', labelKey: 'fish', category: 'protein', plateZone: 'protein', color: '#0369a1', bgColor: '#e0f2fe' },
    { id: 'tofu', emoji: '🧊', labelKey: 'tofu', category: 'protein', plateZone: 'protein', color: '#be185d', bgColor: '#fce7f3' },
    { id: 'egg', emoji: '🥚', labelKey: 'egg', category: 'protein', plateZone: 'protein', color: '#d97706', bgColor: '#fffbeb' },
    { id: 'beans', emoji: '🫘', labelKey: 'beans', category: 'protein', plateZone: 'protein', color: '#92400e', bgColor: '#fef3c7' },
    { id: 'shrimp', emoji: '🦐', labelKey: 'shrimp', category: 'protein', plateZone: 'protein', color: '#e11d48', bgColor: '#ffe4e6' },
    // Dairy
    { id: 'milk', emoji: '🥛', labelKey: 'milk', category: 'dairy', plateZone: 'protein', color: '#0284c7', bgColor: '#e0f2fe' },
    { id: 'cheese', emoji: '🧀', labelKey: 'cheese', category: 'dairy', plateZone: 'protein', color: '#d97706', bgColor: '#fef3c7' },
    { id: 'yogurt', emoji: '🫙', labelKey: 'yogurt', category: 'dairy', plateZone: 'protein', color: '#be185d', bgColor: '#fce7f3' },
];

// ─── Main Component ─────────────────────────────────────────────────
export default function PlateGame() {
    const { t } = useTranslation();
    const [placedItems, setPlacedItems] = useState<string[]>([]);
    const [feedback, setFeedback] = useState<{ text: string; isError: boolean } | null>(null);
    const [activeCategory, setActiveCategory] = useState<FoodCategory>('vegetables');
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [gameWon, setGameWon] = useState(false);
    const [totalTarget] = useState(12); // Place 12 items to win

    const categories: CategoryInfo[] = [
        { key: 'vegetables', emoji: '🥦', label: t('plate_game.vegetables'), color: '#15803d', bgColor: '#dcfce7', borderColor: '#86efac' },
        { key: 'fruits', emoji: '🍎', label: t('plate_game.fruits'), color: '#dc2626', bgColor: '#fee2e2', borderColor: '#fca5a5' },
        { key: 'grains', emoji: '🌾', label: t('plate_game.grains'), color: '#b45309', bgColor: '#fef3c7', borderColor: '#fcd34d' },
        { key: 'protein', emoji: '🍗', label: t('plate_game.protein'), color: '#b91c1c', bgColor: '#fee2e2', borderColor: '#fca5a5' },
        { key: 'dairy', emoji: '🥛', label: t('plate_game.dairy'), color: '#0284c7', bgColor: '#e0f2fe', borderColor: '#7dd3fc' },
    ];

    const foodsInCategory = FOOD_DATABASE.filter(
        (f) => f.category === activeCategory && !placedItems.includes(f.id)
    );

    useEffect(() => {
        if (placedItems.length >= totalTarget && !gameWon) {
            setGameWon(true);
            if (Platform.OS !== 'web') {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
        }
    }, [placedItems]);

    const showFeedback = useCallback((text: string, isError: boolean) => {
        setFeedback({ text, isError });
        setTimeout(() => setFeedback(null), 1800);
    }, []);

    const handleCorrectPlace = useCallback((id: string) => {
        setPlacedItems((prev) => [...prev, id]);
        setScore((s) => s + 10 + streak * 5);
        setStreak((s) => s + 1);
        showFeedback(t('plate_game.correct'), false);
        if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }
    }, [streak, showFeedback, t]);

    const handleWrongPlace = useCallback(() => {
        setStreak(0);
        showFeedback(t('plate_game.wrong_section'), true);
        if (Platform.OS !== 'web') {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }
    }, [showFeedback, t]);

    const handleReset = () => {
        setPlacedItems([]);
        setScore(0);
        setStreak(0);
        setGameWon(false);
        setActiveCategory('vegetables');
        if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        }
    };

    // Group placed items by zone for rendering on plate
    const placedByZone = {
        vegetables: FOOD_DATABASE.filter((f) => placedItems.includes(f.id) && f.plateZone === 'vegetables'),
        grains: FOOD_DATABASE.filter((f) => placedItems.includes(f.id) && f.plateZone === 'grains'),
        protein: FOOD_DATABASE.filter((f) => placedItems.includes(f.id) && f.plateZone === 'protein'),
    };

    return (
        <View style={styles.container}>
            {/* Header Row */}
            <View style={styles.headerRow}>
                <View>
                    <Text style={styles.title}>{t('plate_game.title')}</Text>
                    <Text style={styles.subtitle}>{t('plate_game.instructions')}</Text>
                </View>
                <TouchableOpacity onPress={handleReset} style={styles.resetBtn} activeOpacity={0.7}>
                    <RotateCcw size={14} color="#64748b" />
                </TouchableOpacity>
            </View>

            {/* Score & Progress Bar */}
            <Animated.View entering={FadeInDown.delay(100)} style={styles.scoreRow}>
                <View style={styles.scoreChip}>
                    <Star size={14} color="#eab308" />
                    <Text style={styles.scoreText}>{score}</Text>
                </View>
                {streak > 1 && (
                    <Animated.View entering={ZoomIn} style={styles.streakChip}>
                        <Sparkles size={12} color="#f97316" />
                        <Text style={styles.streakText}>{streak}x {t('plate_game.streak')}</Text>
                    </Animated.View>
                )}
                <View style={styles.progressBarWrapper}>
                    <Text style={styles.progressLabel}>{placedItems.length}/{totalTarget}</Text>
                    <View style={styles.progressBg}>
                        <Animated.View
                            style={[
                                styles.progressFill,
                                { width: `${Math.min((placedItems.length / totalTarget) * 100, 100)}%` },
                            ]}
                        />
                    </View>
                </View>
            </Animated.View>

            {/* Plate Visualization */}
            <Animated.View entering={FadeInDown.delay(200)} style={styles.plateWrapper}>
                <View style={styles.plateShadow}>
                    <View style={styles.plate}>
                        {/* Vegetables Section (left half) */}
                        <View style={styles.vegZone}>
                            <Text style={styles.zoneIcon}>🥬</Text>
                            <Text style={styles.zoneLabel}>{t('plate_game.vegetables')}</Text>
                            <Text style={styles.zonePct}>{t('plate_game.half_plate')}</Text>
                            <View style={styles.placedRow}>
                                {placedByZone.vegetables.map((f) => (
                                    <Animated.View key={f.id} entering={BounceIn} style={styles.placedItem}>
                                        <Text style={styles.placedEmoji}>{f.emoji}</Text>
                                    </Animated.View>
                                ))}
                            </View>
                        </View>

                        {/* Right half */}
                        <View style={styles.rightCol}>
                            {/* Grains Section (top right) */}
                            <View style={styles.grainZone}>
                                <Text style={styles.zoneIcon}>🌾</Text>
                                <Text style={styles.zoneLabel}>{t('plate_game.grains')}</Text>
                                <View style={styles.placedRow}>
                                    {placedByZone.grains.map((f) => (
                                        <Animated.View key={f.id} entering={BounceIn} style={styles.placedItem}>
                                            <Text style={styles.placedEmoji}>{f.emoji}</Text>
                                        </Animated.View>
                                    ))}
                                </View>
                            </View>
                            {/* Protein Section (bottom right) */}
                            <View style={styles.proteinZone}>
                                <Text style={styles.zoneIcon}>🥩</Text>
                                <Text style={styles.zoneLabel}>{t('plate_game.protein')}</Text>
                                <View style={styles.placedRow}>
                                    {placedByZone.protein.map((f) => (
                                        <Animated.View key={f.id} entering={BounceIn} style={styles.placedItem}>
                                            <Text style={styles.placedEmoji}>{f.emoji}</Text>
                                        </Animated.View>
                                    ))}
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </Animated.View>

            {/* Feedback Toast */}
            {feedback && (
                <Animated.View
                    entering={FadeInUp.duration(200)}
                    exiting={FadeOut}
                    style={[styles.toast, feedback.isError ? styles.toastError : styles.toastSuccess]}
                >
                    <Text style={[styles.toastText, { color: feedback.isError ? '#991b1b' : '#065f46' }]}>
                        {feedback.text}
                    </Text>
                </Animated.View>
            )}

            {/* Category Tabs */}
            <Animated.View entering={FadeInDown.delay(300)}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.catScroll}
                    contentContainerStyle={styles.catRow}
                >
                    {categories.map((cat) => {
                        const isActive = activeCategory === cat.key;
                        const itemsInCat = FOOD_DATABASE.filter((f) => f.category === cat.key);
                        const placedCount = itemsInCat.filter((f) => placedItems.includes(f.id)).length;
                        return (
                            <TouchableOpacity
                                key={cat.key}
                                style={[
                                    styles.catTab,
                                    isActive && { backgroundColor: cat.color, borderColor: cat.color },
                                ]}
                                onPress={() => {
                                    setActiveCategory(cat.key);
                                    if (Platform.OS !== 'web') Haptics.selectionAsync();
                                }}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.catEmoji}>{cat.emoji}</Text>
                                <Text style={[styles.catLabel, isActive && { color: '#fff' }]}>{cat.label}</Text>
                                <View style={[styles.catBadge, isActive && { backgroundColor: 'rgba(255,255,255,0.3)' }]}>
                                    <Text style={[styles.catBadgeText, isActive && { color: '#fff' }]}>
                                        {placedCount}/{itemsInCat.length}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </Animated.View>

            {/* Food Items Tray */}
            <Animated.View entering={FadeInDown.delay(400)} style={styles.tray}>
                {foodsInCategory.length === 0 ? (
                    <View style={styles.allPlaced}>
                        <Text style={styles.allPlacedEmoji}>✅</Text>
                        <Text style={styles.allPlacedText}>{t('plate_game.all_placed')}</Text>
                    </View>
                ) : (
                    <View style={styles.foodGrid}>
                        {foodsInCategory.slice(0, 6).map((food, idx) => (
                            <DraggableFoodCard
                                key={food.id}
                                food={food}
                                index={idx}
                                onCorrect={() => handleCorrectPlace(food.id)}
                                onWrong={handleWrongPlace}
                            />
                        ))}
                    </View>
                )}
            </Animated.View>

            {/* Win Overlay */}
            {gameWon && (
                <Animated.View entering={ZoomIn.springify()} style={styles.winOverlay}>
                    <View style={styles.winCard}>
                        <View style={styles.trophyCircle}>
                            <Trophy size={40} color="#eab308" />
                        </View>
                        <Text style={styles.winTitle}>{t('plate_game.complete_title')}</Text>
                        <Text style={styles.winDesc}>{t('plate_game.complete_desc')}</Text>
                        <View style={styles.winScoreRow}>
                            <Star size={18} color="#eab308" />
                            <Text style={styles.winScore}>{score} {t('plate_game.points')}</Text>
                        </View>
                        <TouchableOpacity onPress={handleReset} style={styles.playAgainBtn} activeOpacity={0.8}>
                            <Text style={styles.playAgainText}>{t('plate_game.play_again')}</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            )}
        </View>
    );
}

// ─── Draggable Food Card ────────────────────────────────────────────
function DraggableFoodCard({
    food,
    index,
    onCorrect,
    onWrong,
}: {
    food: FoodItem;
    index: number;
    onCorrect: () => void;
    onWrong: () => void;
}) {
    const { t } = useTranslation();
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const scale = useSharedValue(1);
    const isDragging = useSharedValue(false);
    const rotate = useSharedValue(0);

    const gesture = Gesture.Pan()
        .onStart(() => {
            isDragging.value = true;
            scale.value = withSpring(1.15, { damping: 12, stiffness: 200 });
            rotate.value = withSpring(0.05);
            if (Platform.OS !== 'web') {
                runOnJS(Haptics.selectionAsync)();
            }
        })
        .onUpdate((e) => {
            translateX.value = e.translationX;
            translateY.value = e.translationY;
        })
        .onEnd(() => {
            isDragging.value = false;
            rotate.value = withSpring(0);

            if (translateY.value < -60) {
                let targetZone: PlateZone | '' = '';
                if (translateX.value < -20) {
                    targetZone = 'vegetables';
                } else if (translateX.value > 20) {
                    if (translateY.value < -180) {
                        targetZone = 'grains';
                    } else {
                        targetZone = 'protein';
                    }
                } else {
                    // Center-ish drag — try to infer
                    if (translateY.value < -180) {
                        targetZone = 'vegetables';
                    } else {
                        targetZone = 'protein';
                    }
                }

                if (targetZone === food.plateZone) {
                    runOnJS(onCorrect)();
                } else {
                    runOnJS(onWrong)();
                    translateX.value = withSpring(0, { damping: 15 });
                    translateY.value = withSpring(0, { damping: 15 });
                }
            } else {
                translateX.value = withSpring(0, { damping: 15 });
                translateY.value = withSpring(0, { damping: 15 });
            }
            scale.value = withSpring(1, { damping: 15 });
        });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
            { scale: scale.value },
            { rotate: `${rotate.value}rad` },
        ],
        zIndex: isDragging.value ? 100 : 1,
        opacity: isDragging.value ? 0.9 : 1,
    }));

    return (
        <GestureDetector gesture={gesture}>
            <Animated.View
                entering={FadeInDown.delay(index * 60).springify()}
                style={[styles.foodCard, animatedStyle]}
            >
                <View style={[styles.foodCardInner, { backgroundColor: food.bgColor, borderColor: `${food.color}40` }]}>
                    {/* 3D-style shadow layer */}
                    <View style={[styles.food3dShadow, { backgroundColor: `${food.color}15` }]} />
                    <Text style={styles.foodEmoji}>{food.emoji}</Text>
                    <Text style={[styles.foodName, { color: food.color }]}>
                        {t(`plate_game.${food.labelKey}`)}
                    </Text>
                </View>
            </Animated.View>
        </GestureDetector>
    );
}

// ─── Styles ─────────────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: {
        width: '100%',
        position: 'relative',
    },
    // Header
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#0f172a',
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 13,
        color: '#64748b',
        marginTop: 2,
    },
    resetBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#f1f5f9',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    // Score Row
    scoreRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    scoreChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: '#fffbeb',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#fde68a',
    },
    scoreText: {
        fontSize: 14,
        fontWeight: '800',
        color: '#92400e',
    },
    streakChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: '#fff7ed',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#fed7aa',
    },
    streakText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#c2410c',
    },
    progressBarWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    progressLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: '#64748b',
    },
    progressBg: {
        flex: 1,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#e2e8f0',
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 3,
        backgroundColor: '#059669',
    },
    // Plate
    plateWrapper: {
        alignItems: 'center',
        marginBottom: 16,
    },
    plateShadow: {
        shadowColor: '#003366',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 12,
    },
    plate: {
        width: PLATE_SIZE,
        height: PLATE_SIZE,
        borderRadius: PLATE_SIZE / 2,
        backgroundColor: '#ffffff',
        borderWidth: 5,
        borderColor: '#e2e8f0',
        flexDirection: 'row',
        overflow: 'hidden',
    },
    vegZone: {
        flex: 1,
        backgroundColor: '#f0fdf4',
        justifyContent: 'center',
        alignItems: 'center',
        borderRightWidth: 2.5,
        borderRightColor: '#d1d5db',
    },
    rightCol: {
        flex: 1,
    },
    grainZone: {
        flex: 1,
        backgroundColor: '#fffbeb',
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 2.5,
        borderBottomColor: '#d1d5db',
    },
    proteinZone: {
        flex: 1,
        backgroundColor: '#fff1f2',
        justifyContent: 'center',
        alignItems: 'center',
    },
    zoneIcon: {
        fontSize: 20,
        opacity: 0.25,
    },
    zoneLabel: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94a3b8',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        marginTop: 2,
    },
    zonePct: {
        fontSize: 9,
        fontWeight: '600',
        color: '#cbd5e1',
        marginTop: 1,
    },
    placedRow: {
        position: 'absolute',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 2,
        width: '85%',
    },
    placedItem: {
        width: 26,
        height: 26,
        justifyContent: 'center',
        alignItems: 'center',
    },
    placedEmoji: {
        fontSize: 20,
    },
    // Toast
    toast: {
        position: 'absolute',
        top: 80,
        alignSelf: 'center',
        zIndex: 50,
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 24,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 6,
    },
    toastSuccess: {
        backgroundColor: '#ecfdf5',
        borderColor: '#a7f3d0',
    },
    toastError: {
        backgroundColor: '#fef2f2',
        borderColor: '#fecaca',
    },
    toastText: {
        fontSize: 14,
        fontWeight: '700',
    },
    // Category Tabs
    catScroll: {
        marginBottom: 12,
        marginHorizontal: -20,
    },
    catRow: {
        paddingHorizontal: 20,
        gap: 8,
    },
    catTab: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#ffffff',
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
        elevation: 1,
    },
    catEmoji: {
        fontSize: 16,
    },
    catLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: '#475569',
    },
    catBadge: {
        backgroundColor: '#f1f5f9',
        borderRadius: 10,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    catBadgeText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#64748b',
    },
    // Food Tray
    tray: {
        minHeight: 110,
        zIndex: 20,
    },
    foodGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        justifyContent: 'center',
    },
    foodCard: {
        width: (SCREEN_WIDTH - 48 - 30) / 3,
        height: 90,
    },
    foodCardInner: {
        flex: 1,
        borderRadius: 20,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        position: 'relative',
    },
    food3dShadow: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '40%',
        borderBottomLeftRadius: 18,
        borderBottomRightRadius: 18,
    },
    foodEmoji: {
        fontSize: 32,
        marginBottom: 2,
        // 3D-style text shadow simulated by layering
        textShadowColor: 'rgba(0,0,0,0.15)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 4,
    },
    foodName: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 0.3,
    },
    // All placed
    allPlaced: {
        alignItems: 'center',
        padding: 20,
    },
    allPlacedEmoji: {
        fontSize: 28,
        marginBottom: 6,
    },
    allPlacedText: {
        fontSize: 14,
        color: '#059669',
        fontWeight: '600',
    },
    // Win
    winOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.92)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 200,
        borderRadius: 24,
    },
    winCard: {
        backgroundColor: '#ffffff',
        borderRadius: 28,
        padding: 32,
        alignItems: 'center',
        width: '85%',
        shadowColor: '#003366',
        shadowOffset: { width: 0, height: 16 },
        shadowOpacity: 0.12,
        shadowRadius: 24,
        elevation: 16,
        borderWidth: 1,
        borderColor: '#f0fdf4',
    },
    trophyCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#fef9c3',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 3,
        borderColor: '#fde68a',
    },
    winTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#0f172a',
        marginBottom: 8,
    },
    winDesc: {
        fontSize: 14,
        color: '#64748b',
        textAlign: 'center',
        marginBottom: 16,
        lineHeight: 22,
    },
    winScoreRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 24,
        backgroundColor: '#fffbeb',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#fde68a',
    },
    winScore: {
        fontSize: 18,
        fontWeight: '800',
        color: '#92400e',
    },
    playAgainBtn: {
        backgroundColor: '#059669',
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: 16,
        shadowColor: '#059669',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    playAgainText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
