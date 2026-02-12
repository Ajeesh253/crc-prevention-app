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
    TrendingUp,
    Shield,
    Activity,
    Utensils,
    Cigarette,
    Wine,
    Scale,
    Clock,
    Users,
    Dna,
    Heart,
    Leaf,
    Apple,
    Wheat,
    Fish,
    Droplets,
    Timer,
    Footprints,
    Dumbbell,
    Bike,
    PersonStanding,
    CheckCircle2,
    TrendingDown,
    BarChart3,
    Flame,
    Brain,
} from 'lucide-react-native';
import DietGuidelines from '@/components/features/Diet/DietGuidelines';
import PlateGame from '@/components/features/PlateGame/PlateGame';
import { VideoCard } from '@/components/features/Video/VideoPlayer';
import { getVideosByCategory, VIDEO_CATALOG } from '@/constants/videos';

type ActiveTab = 'risk' | 'protective' | 'healthy';
type FactorKey = 'alcohol' | 'smoking' | 'obesity' | 'age' | 'race' | 'history';
type ProtectiveKey = 'screening' | 'activity' | 'diet';

const modifiableKeys: FactorKey[] = ['alcohol', 'smoking', 'obesity'];
const nonModifiableKeys: FactorKey[] = ['age', 'race', 'history'];
const protectiveKeys: ProtectiveKey[] = ['screening', 'activity', 'diet'];

// ─── Evidence-Based Statistics ──────────────────────────────────────
const evidenceStats = [
    { stat: '~53,000', label: 'Deaths per year (US)', source: 'ACS 2024', color: '#dc2626', icon: TrendingUp },
    { stat: '68%', label: 'Preventable through screening', source: 'NEJM 2022', color: '#059669', icon: Shield },
    { stat: '43%', label: 'Risk reduction with healthy diet', source: 'WHO/WCRF', color: '#16a34a', icon: Utensils },
    { stat: '24%', label: 'Risk reduction with exercise', source: 'JAMA 2019', color: '#2563eb', icon: Activity },
];

// ─── Risk Infographics ──────────────────────────────────────────────
const riskInfographics = [
    { title: 'Alcohol & CRC Risk', stat: '1.5x', desc: 'People who consume 3+ drinks daily have 1.5x higher risk of colorectal cancer.', source: 'World Cancer Research Fund', color: '#be123c', bgColor: '#fff1f2', icon: Wine },
    { title: 'Smoking Impact', stat: '2x', desc: 'Long-term smokers are twice as likely to develop colorectal polyps that can become cancer.', source: 'National Cancer Institute', color: '#b91c1c', bgColor: '#fef2f2', icon: Cigarette },
    { title: 'Obesity Connection', stat: '30%', desc: 'Obesity increases CRC risk by approximately 30%, particularly in men.', source: 'Lancet Oncology 2021', color: '#c2410c', bgColor: '#fff7ed', icon: Scale },
];

const protectiveInfographics = [
    { title: 'Screening Saves Lives', stat: '68%', desc: 'Regular screening starting at age 45 detects cancer early when it\'s most treatable. 5-year survival rate: 90% when found early.', source: 'American Cancer Society', color: '#059669', bgColor: '#ecfdf5', icon: Shield },
    { title: 'Move Your Body', stat: '150 min/week', desc: 'Just 150 minutes of moderate exercise per week reduces CRC risk by 24%. Walking, cycling, swimming all count.', source: 'JAMA Internal Medicine', color: '#0891b2', bgColor: '#ecfeff', icon: Activity },
    { title: 'Eat a Rainbow', stat: '25g fiber/day', desc: 'A diet rich in fruits, vegetables, and whole grains (25g+ fiber daily) reduces risk by up to 43%.', source: 'WHO / WCRF', color: '#16a34a', bgColor: '#f0fdf4', icon: Utensils },
];

const factorConfig: Record<string, { emoji: string; color: string; bgColor: string; icon: any }> = {
    alcohol: { emoji: '🍷', color: '#be123c', bgColor: '#fff1f2', icon: Wine },
    smoking: { emoji: '🚬', color: '#b91c1c', bgColor: '#fef2f2', icon: Cigarette },
    obesity: { emoji: '⚖️', color: '#c2410c', bgColor: '#fff7ed', icon: Scale },
    age: { emoji: '📅', color: '#64748b', bgColor: '#f1f5f9', icon: Clock },
    race: { emoji: '🌍', color: '#475569', bgColor: '#f8fafc', icon: Users },
    history: { emoji: '🧬', color: '#6366f1', bgColor: '#eef2ff', icon: Dna },
    screening: { emoji: '🔬', color: '#059669', bgColor: '#ecfdf5', icon: Shield },
    activity: { emoji: '🏃', color: '#0891b2', bgColor: '#ecfeff', icon: Activity },
    diet: { emoji: '🥗', color: '#16a34a', bgColor: '#f0fdf4', icon: Utensils },
};

// ─── Healthy Living Data ────────────────────────────────────────────
const dietStats = [
    { stat: '43%', label: 'Lower CRC risk with high-fiber diet', source: 'WHO / WCRF 2018', color: '#16a34a', icon: Leaf },
    { stat: '18%', label: 'Risk reduction per 90g/day fruit & veg', source: 'BMJ Meta-analysis 2017', color: '#059669', icon: Apple },
    { stat: '12%', label: 'Higher risk per 100g/day red meat', source: 'Lancet Oncology 2015', color: '#dc2626', icon: TrendingDown },
    { stat: '16%', label: 'Higher risk per 50g/day processed meat', source: 'IARC / WHO 2015', color: '#b91c1c', icon: TrendingDown },
];

const activityStats = [
    { stat: '24%', label: 'Lower CRC risk with regular exercise', source: 'JAMA Internal Med 2016', color: '#2563eb', icon: Activity },
    { stat: '150 min', label: 'Weekly moderate exercise recommended', source: 'ACS Guidelines 2024', color: '#7c3aed', icon: Timer },
    { stat: '13%', label: 'Lower cancer mortality per 15 min/day activity', source: 'Lancet 2011', color: '#059669', icon: Heart },
    { stat: '2x', label: 'Risk for sedentary vs. active individuals', source: 'Cancer Epidemiol 2022', color: '#dc2626', icon: TrendingDown },
];

const dietPrinciples = [
    { title: 'Fill Half with Fruits & Vegetables', desc: 'Aim for 5+ servings daily. Cruciferous vegetables (broccoli, cauliflower) contain sulforaphane which has anti-cancer properties.', icon: Leaf, color: '#16a34a', bgColor: '#f0fdf4', borderColor: '#86efac', evidence: 'WCRF: Strong evidence for protective effect' },
    { title: 'Choose Whole Grains', desc: 'Whole grains provide fiber (25-30g/day goal) that promotes healthy gut bacteria and reduces transit time.', icon: Wheat, color: '#d97706', bgColor: '#fffbeb', borderColor: '#fcd34d', evidence: 'AICR: Convincing evidence, 17% risk reduction per 90g/day' },
    { title: 'Prioritize Lean Protein', desc: 'Replace red and processed meats with fish, poultry, legumes, and tofu. Omega-3 fatty acids in fish have anti-inflammatory effects.', icon: Fish, color: '#0891b2', bgColor: '#ecfeff', borderColor: '#a5f3fc', evidence: 'ACS: Limit red meat to 18 oz/week' },
    { title: 'Stay Hydrated', desc: 'Drink 8+ glasses of water daily. Adequate hydration supports digestion and helps fiber work effectively.', icon: Droplets, color: '#2563eb', bgColor: '#eff6ff', borderColor: '#bfdbfe', evidence: 'NIDDK: Essential for digestive health' },
];

const exerciseTypes = [
    { title: 'Walking / Jogging', desc: '30 min, 5 days/week. A brisk walk counts as moderate activity.', icon: Footprints, color: '#059669', bgColor: '#ecfdf5', borderColor: '#a7f3d0', intensity: 'Moderate', calsPerHour: '300-400' },
    { title: 'Cycling', desc: 'Outdoor or stationary, 150 min/week. Excellent cardio that\'s easy on joints.', icon: Bike, color: '#2563eb', bgColor: '#eff6ff', borderColor: '#bfdbfe', intensity: 'Moderate-Vigorous', calsPerHour: '400-600' },
    { title: 'Strength Training', desc: '2+ days/week. Resistance exercise builds muscle, boosts metabolism and insulin sensitivity.', icon: Dumbbell, color: '#7c3aed', bgColor: '#faf5ff', borderColor: '#d8b4fe', intensity: 'Moderate-High', calsPerHour: '250-450' },
    { title: 'Yoga / Stretching', desc: 'Reduces stress hormones (cortisol) linked to inflammation. Improves flexibility.', icon: PersonStanding, color: '#e11d48', bgColor: '#fff1f2', borderColor: '#fecdd3', intensity: 'Low-Moderate', calsPerHour: '150-300' },
];

// ─── Shared Sub-components ──────────────────────────────────────────
function StatCard({ stat, label, source, color, icon: Icon, index }: any) {
    return (
        <Animated.View entering={FadeInRight.delay(200 + index * 100).springify()} style={styles.statCard}>
            <View style={[styles.statIconCircle, { backgroundColor: `${color}15` }]}>
                <Icon size={16} color={color} />
            </View>
            <Text style={[styles.statNumber, { color }]}>{stat}</Text>
            <Text style={styles.statLabel}>{label}</Text>
            <Text style={styles.statSource}>{source}</Text>
        </Animated.View>
    );
}

function InfographicCard({ title, stat, desc, source, color, bgColor, icon: Icon, index }: any) {
    const scale = useSharedValue(1);
    const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
    return (
        <Animated.View entering={FadeInDown.delay(300 + index * 100).springify()} style={animatedStyle}>
            <TouchableOpacity
                style={styles.infographicCard}
                onPressIn={() => { scale.value = withSpring(0.97, { damping: 15 }); }}
                onPressOut={() => { scale.value = withSpring(1, { damping: 15 }); }}
                activeOpacity={0.95}
            >
                <View style={[styles.infographicHighlight, { backgroundColor: bgColor }]}>
                    <View style={[styles.infographicIconBadge, { backgroundColor: color }]}>
                        <Icon size={18} color="#ffffff" />
                    </View>
                    <Text style={[styles.infographicStat, { color }]}>{stat}</Text>
                </View>
                <View style={styles.infographicContent}>
                    <Text style={styles.infographicTitle}>{title}</Text>
                    <Text style={styles.infographicDesc}>{desc}</Text>
                    <View style={styles.sourceBadge}>
                        <Text style={styles.sourceText}>📎 {source}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
}

function FactorCard({ factorKey, type, index, borderColor }: { factorKey: string; type: 'risk' | 'protective'; index: number; borderColor: string }) {
    const { t } = useTranslation();
    const scale = useSharedValue(1);
    const config = factorConfig[factorKey];
    const basePath = type === 'risk' ? 'prevention.risk_factors' : 'prevention.protective_factors';
    const Icon = config.icon;
    const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
    return (
        <Animated.View entering={FadeInDown.delay(200 + index * 80).springify()} style={animatedStyle}>
            <TouchableOpacity
                style={[styles.factorCard, { borderLeftColor: borderColor }]}
                onPressIn={() => { scale.value = withSpring(0.97, { damping: 15 }); }}
                onPressOut={() => { scale.value = withSpring(1, { damping: 15 }); }}
                activeOpacity={0.95}
            >
                <View style={[styles.emojiCircle, { backgroundColor: config.bgColor }]}>
                    <Icon size={22} color={config.color} />
                </View>
                <View style={styles.factorContent}>
                    <Text style={styles.factorTitle}>{t(`${basePath}.${factorKey}.title`)}</Text>
                    <Text style={styles.factorDesc}>{t(`${basePath}.${factorKey}.description`)}</Text>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
}

function DietPrincipleCard({ item, index }: { item: typeof dietPrinciples[0]; index: number }) {
    const scale = useSharedValue(1);
    const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
    const Icon = item.icon;
    return (
        <Animated.View entering={FadeInDown.delay(300 + index * 80).springify()} style={animatedStyle}>
            <TouchableOpacity
                style={[styles.principleCard, { borderLeftColor: item.color }]}
                onPressIn={() => { scale.value = withSpring(0.97, { damping: 15 }); }}
                onPressOut={() => { scale.value = withSpring(1, { damping: 15 }); }}
                activeOpacity={0.95}
            >
                <View style={[styles.principleIconBox, { backgroundColor: item.bgColor, borderColor: item.borderColor }]}>
                    <Icon size={22} color={item.color} />
                </View>
                <View style={styles.principleContent}>
                    <Text style={styles.principleTitle}>{item.title}</Text>
                    <Text style={styles.principleDesc}>{item.desc}</Text>
                    <View style={styles.evidenceBadge}>
                        <Text style={styles.evidenceText}>📎 {item.evidence}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
}

function ExerciseCard({ item, index }: { item: typeof exerciseTypes[0]; index: number }) {
    const scale = useSharedValue(1);
    const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
    const Icon = item.icon;
    return (
        <Animated.View entering={FadeInDown.delay(300 + index * 80).springify()} style={animatedStyle}>
            <TouchableOpacity
                style={styles.exerciseCard}
                onPressIn={() => { scale.value = withSpring(0.97, { damping: 15 }); }}
                onPressOut={() => { scale.value = withSpring(1, { damping: 15 }); }}
                activeOpacity={0.95}
            >
                <View style={[styles.exerciseTop, { backgroundColor: item.bgColor }]}>
                    <View style={[styles.exerciseIconCircle, { backgroundColor: item.color }]}>
                        <Icon size={24} color="#ffffff" />
                    </View>
                    <View style={[styles.intensityBadge, { backgroundColor: `${item.color}20`, borderColor: `${item.color}40` }]}>
                        <Text style={[styles.intensityText, { color: item.color }]}>{item.intensity}</Text>
                    </View>
                </View>
                <View style={styles.exerciseBottom}>
                    <Text style={styles.exerciseTitle}>{item.title}</Text>
                    <Text style={styles.exerciseDesc}>{item.desc}</Text>
                    <View style={styles.exerciseMetaRow}>
                        <Flame size={12} color="#f97316" />
                        <Text style={styles.exerciseMeta}>{item.calsPerHour} cal/hr</Text>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
}

// ─── Main Screen ────────────────────────────────────────────────────
export default function PreventionScreen() {
    const { t, i18n } = useTranslation();
    const [activeTab, setActiveTab] = useState<ActiveTab>('risk');
    const [healthySubTab, setHealthySubTab] = useState<'eating' | 'activity'>('eating');
    const locale = i18n.language;
    const preventionVideos = getVideosByCategory('prevention');

    const dietVideo = VIDEO_CATALOG.find(v => v.id === 'healthy_diet');
    const activityVideo = VIDEO_CATALOG.find(v => v.id === 'physical_activity');

    const switchTab = (tab: ActiveTab) => {
        setActiveTab(tab);
        if (Platform.OS !== 'web') Haptics.selectionAsync();
    };

    return (
        <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
            <View style={styles.content}>
                {/* Header */}
                <Animated.View entering={FadeInDown.delay(100)} style={styles.headerRow}>
                    <Text style={styles.headerEmoji}>
                        {activeTab === 'risk' ? '⚠️' : activeTab === 'protective' ? '🛡️' : '🌿'}
                    </Text>
                    <View>
                        <Text style={styles.title}>{t('prevention.title')}</Text>
                        <Text style={styles.headerSubtitle}>
                            {activeTab === 'healthy' ? 'Evidence-based diet & exercise' : 'Risk & protective factors'}
                        </Text>
                    </View>
                </Animated.View>

                {/* ── Evidence-Based Stats Carousel ── */}
                {activeTab !== 'healthy' && (
                    <Animated.View entering={FadeInDown.delay(150)}>
                        <View style={styles.sectionLabelRow}>
                            <View style={[styles.sectionDot, { backgroundColor: '#6366f1' }]} />
                            <Text style={[styles.sectionLabel, { color: '#6366f1' }]}>
                                EVIDENCE AT A GLANCE
                            </Text>
                        </View>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.statsScroll}>
                            {evidenceStats.map((s, i) => <StatCard key={i} {...s} index={i} />)}
                        </ScrollView>
                    </Animated.View>
                )}

                {/* ── Prevention Videos ── */}
                {activeTab !== 'healthy' && (
                    <Animated.View entering={FadeInDown.delay(300)}>
                        <View style={styles.sectionLabelRow}>
                            <View style={[styles.sectionDot, { backgroundColor: '#2563eb' }]} />
                            <Text style={[styles.sectionLabel, { color: '#2563eb' }]}>
                                WATCH & LEARN
                            </Text>
                        </View>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.videoScroll}>
                            {preventionVideos.map((video, idx) => (
                                <Animated.View key={video.id} entering={FadeInRight.delay(400 + idx * 100).springify()} style={styles.videoCardWrapper}>
                                    <VideoCard video={video} locale={locale} />
                                </Animated.View>
                            ))}
                        </ScrollView>
                    </Animated.View>
                )}

                {/* ═══ 3-TAB SWITCHER ═══ */}
                <Animated.View entering={FadeInDown.delay(500)} style={styles.tabWrapper}>
                    <View style={styles.tabContainer}>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'risk' && styles.tabActiveRisk]}
                            onPress={() => switchTab('risk')}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.tabEmoji}>⚡</Text>
                            <Text style={[styles.tabText, activeTab === 'risk' && styles.tabTextActive]}>
                                {t('prevention.risk_tab')}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'protective' && styles.tabActiveGreen]}
                            onPress={() => switchTab('protective')}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.tabEmoji}>✨</Text>
                            <Text style={[styles.tabText, activeTab === 'protective' && styles.tabTextActive]}>
                                {t('prevention.protective_tab')}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'healthy' && styles.tabActiveTeal]}
                            onPress={() => switchTab('healthy')}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.tabEmoji}>🌿</Text>
                            <Text style={[styles.tabText, activeTab === 'healthy' && styles.tabTextActive]}>
                                Healthy
                            </Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>

                {/* ── Risk Factors Tab ── */}
                {activeTab === 'risk' && (
                    <View>
                        <Animated.View entering={FadeInDown.delay(100)} style={styles.sectionLabelRow}>
                            <View style={[styles.sectionDot, { backgroundColor: '#dc2626' }]} />
                            <Text style={[styles.sectionLabel, { color: '#dc2626' }]}>RISK BY THE NUMBERS</Text>
                        </Animated.View>
                        {riskInfographics.map((info, idx) => <InfographicCard key={idx} {...info} index={idx} />)}

                        <Animated.View entering={FadeInDown.delay(700)} style={styles.sectionLabelRow}>
                            <View style={[styles.sectionDot, { backgroundColor: '#b91c1c' }]} />
                            <Text style={[styles.sectionLabel, { color: '#b91c1c' }]}>{t('prevention.modifiable')}</Text>
                        </Animated.View>
                        {modifiableKeys.map((key, index) => <FactorCard key={key} factorKey={key} type="risk" index={index} borderColor="#b91c1c" />)}

                        <Animated.View entering={FadeInDown.delay(900)} style={styles.sectionLabelRow}>
                            <View style={[styles.sectionDot, { backgroundColor: '#64748b' }]} />
                            <Text style={[styles.sectionLabel, { color: '#64748b' }]}>{t('prevention.non_modifiable')}</Text>
                        </Animated.View>
                        {nonModifiableKeys.map((key, index) => <FactorCard key={key} factorKey={key} type="risk" index={index + 3} borderColor="#64748b" />)}
                    </View>
                )}

                {/* ── Protective Factors Tab ── */}
                {activeTab === 'protective' && (
                    <View>
                        <Animated.View entering={FadeInDown.delay(100)} style={styles.sectionLabelRow}>
                            <View style={[styles.sectionDot, { backgroundColor: '#059669' }]} />
                            <Text style={[styles.sectionLabel, { color: '#059669' }]}>PROTECTION BY THE NUMBERS</Text>
                        </Animated.View>
                        {protectiveInfographics.map((info, idx) => <InfographicCard key={idx} {...info} index={idx} />)}

                        <Animated.View entering={FadeInDown.delay(700)} style={styles.sectionLabelRow}>
                            <View style={[styles.sectionDot, { backgroundColor: '#059669' }]} />
                            <Text style={[styles.sectionLabel, { color: '#059669' }]}>{t('prevention.established')}</Text>
                        </Animated.View>
                        {protectiveKeys.map((key, index) => <FactorCard key={key} factorKey={key} type="protective" index={index} borderColor="#059669" />)}
                    </View>
                )}

                {/* ── Healthy Living Tab (merged from "Healthy" tab) ── */}
                {activeTab === 'healthy' && (
                    <View>
                        {/* Sub-tab: Eating vs Activity */}
                        <Animated.View entering={FadeInDown.delay(100)} style={styles.subTabWrapper}>
                            <View style={styles.subTabContainer}>
                                <TouchableOpacity
                                    style={[styles.subTab, healthySubTab === 'eating' && styles.subTabActiveGreen]}
                                    onPress={() => { setHealthySubTab('eating'); if (Platform.OS !== 'web') Haptics.selectionAsync(); }}
                                    activeOpacity={0.8}
                                >
                                    <Utensils size={15} color={healthySubTab === 'eating' ? '#ffffff' : '#64748b'} />
                                    <Text style={[styles.subTabText, healthySubTab === 'eating' && styles.tabTextActive]}>
                                        Healthy Eating
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.subTab, healthySubTab === 'activity' && styles.subTabActiveBlue]}
                                    onPress={() => { setHealthySubTab('activity'); if (Platform.OS !== 'web') Haptics.selectionAsync(); }}
                                    activeOpacity={0.8}
                                >
                                    <Activity size={15} color={healthySubTab === 'activity' ? '#ffffff' : '#64748b'} />
                                    <Text style={[styles.subTabText, healthySubTab === 'activity' && styles.tabTextActive]}>
                                        Physical Activity
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </Animated.View>

                        {/* ═══ HEALTHY EATING ═══ */}
                        {healthySubTab === 'eating' && (
                            <View>
                                <Animated.View entering={FadeInDown.delay(100)}>
                                    <View style={styles.sectionLabelRow}>
                                        <View style={[styles.sectionDot, { backgroundColor: '#16a34a' }]} />
                                        <Text style={[styles.sectionLabel, { color: '#16a34a' }]}>DIET & CRC EVIDENCE</Text>
                                    </View>
                                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.statsScroll}>
                                        {dietStats.map((s, i) => <StatCard key={i} {...s} index={i} />)}
                                    </ScrollView>
                                </Animated.View>

                                {dietVideo && (
                                    <Animated.View entering={FadeInDown.delay(300)}>
                                        <View style={styles.sectionLabelRow}>
                                            <View style={[styles.sectionDot, { backgroundColor: '#059669' }]} />
                                            <Text style={[styles.sectionLabel, { color: '#059669' }]}>WATCH & LEARN</Text>
                                        </View>
                                        <VideoCard video={dietVideo} locale={locale} />
                                    </Animated.View>
                                )}

                                <Animated.View entering={FadeInDown.delay(400)}>
                                    <View style={styles.sectionLabelRow}>
                                        <View style={[styles.sectionDot, { backgroundColor: '#16a34a' }]} />
                                        <Text style={[styles.sectionLabel, { color: '#16a34a' }]}>EVIDENCE-BASED EATING PRINCIPLES</Text>
                                    </View>
                                </Animated.View>
                                {dietPrinciples.map((item, idx) => <DietPrincipleCard key={idx} item={item} index={idx} />)}

                                {/* Daily Targets */}
                                <Animated.View entering={FadeInDown.delay(700)} style={styles.infographicBanner}>
                                    <View style={styles.bannerDecor1} />
                                    <View style={styles.bannerDecor2} />
                                    <Text style={styles.bannerTitle}>🍽️ Daily Targets</Text>
                                    <View style={styles.targetGrid}>
                                        <View style={styles.targetItem}>
                                            <Text style={styles.targetNumber}>5+</Text>
                                            <Text style={styles.targetLabel}>Fruit & Veg{'\n'}Servings</Text>
                                        </View>
                                        <View style={styles.targetDivider} />
                                        <View style={styles.targetItem}>
                                            <Text style={styles.targetNumber}>25g</Text>
                                            <Text style={styles.targetLabel}>Dietary{'\n'}Fiber</Text>
                                        </View>
                                        <View style={styles.targetDivider} />
                                        <View style={styles.targetItem}>
                                            <Text style={styles.targetNumber}>≤18oz</Text>
                                            <Text style={styles.targetLabel}>Red Meat{'\n'}per Week</Text>
                                        </View>
                                        <View style={styles.targetDivider} />
                                        <View style={styles.targetItem}>
                                            <Text style={styles.targetNumber}>8+</Text>
                                            <Text style={styles.targetLabel}>Glasses of{'\n'}Water</Text>
                                        </View>
                                    </View>
                                    <View style={styles.bannerSourceBadge}>
                                        <Text style={styles.bannerSourceText}>Sources: ACS, WHO, WCRF, AICR</Text>
                                    </View>
                                </Animated.View>

                                <Animated.View entering={FadeInDown.delay(800)}>
                                    <DietGuidelines type="healthy" />
                                </Animated.View>

                                <View style={styles.dividerRow}>
                                    <View style={styles.dividerLine} />
                                    <Text style={styles.dividerEmoji}>🍽️</Text>
                                    <View style={styles.dividerLine} />
                                </View>

                                <PlateGame />
                            </View>
                        )}

                        {/* ═══ PHYSICAL ACTIVITY ═══ */}
                        {healthySubTab === 'activity' && (
                            <View>
                                <Animated.View entering={FadeInDown.delay(100)}>
                                    <View style={styles.sectionLabelRow}>
                                        <View style={[styles.sectionDot, { backgroundColor: '#2563eb' }]} />
                                        <Text style={[styles.sectionLabel, { color: '#2563eb' }]}>EXERCISE & CRC EVIDENCE</Text>
                                    </View>
                                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.statsScroll}>
                                        {activityStats.map((s, i) => <StatCard key={i} {...s} index={i} />)}
                                    </ScrollView>
                                </Animated.View>

                                {activityVideo && (
                                    <Animated.View entering={FadeInDown.delay(300)}>
                                        <View style={styles.sectionLabelRow}>
                                            <View style={[styles.sectionDot, { backgroundColor: '#e11d48' }]} />
                                            <Text style={[styles.sectionLabel, { color: '#e11d48' }]}>WATCH & LEARN</Text>
                                        </View>
                                        <VideoCard video={activityVideo} locale={locale} />
                                    </Animated.View>
                                )}

                                {/* Weekly Recommendation */}
                                <Animated.View entering={FadeInDown.delay(400)} style={styles.weeklyBanner}>
                                    <View style={styles.bannerDecor1} />
                                    <View style={styles.bannerDecor2} />
                                    <Text style={styles.weeklyBannerLabel}>ACS WEEKLY RECOMMENDATION</Text>
                                    <View style={styles.weeklyMainRow}>
                                        <View style={styles.weeklyStatBlock}>
                                            <Text style={styles.weeklyBigStat}>150–300</Text>
                                            <Text style={styles.weeklyUnit}>min/week</Text>
                                            <Text style={styles.weeklyType}>Moderate Activity</Text>
                                        </View>
                                        <View style={styles.weeklyOrDivider}>
                                            <Text style={styles.weeklyOrText}>OR</Text>
                                        </View>
                                        <View style={styles.weeklyStatBlock}>
                                            <Text style={styles.weeklyBigStat}>75–150</Text>
                                            <Text style={styles.weeklyUnit}>min/week</Text>
                                            <Text style={styles.weeklyType}>Vigorous Activity</Text>
                                        </View>
                                    </View>
                                    <View style={styles.weeklyExtraRow}>
                                        <Dumbbell size={14} color="rgba(255,255,255,0.7)" />
                                        <Text style={styles.weeklyExtraText}>+ Strength training 2+ days/week</Text>
                                    </View>
                                </Animated.View>

                                {/* Exercise Types */}
                                <Animated.View entering={FadeInDown.delay(600)}>
                                    <View style={styles.sectionLabelRow}>
                                        <View style={[styles.sectionDot, { backgroundColor: '#7c3aed' }]} />
                                        <Text style={[styles.sectionLabel, { color: '#7c3aed' }]}>RECOMMENDED ACTIVITIES</Text>
                                    </View>
                                </Animated.View>
                                {exerciseTypes.map((item, idx) => <ExerciseCard key={idx} item={item} index={idx} />)}

                                {/* How Exercise Protects */}
                                <Animated.View entering={FadeInDown.delay(900)}>
                                    <View style={styles.sectionLabelRow}>
                                        <View style={[styles.sectionDot, { backgroundColor: '#059669' }]} />
                                        <Text style={[styles.sectionLabel, { color: '#059669' }]}>HOW EXERCISE PROTECTS YOU</Text>
                                    </View>
                                </Animated.View>
                                {[
                                    { icon: TrendingDown, color: '#059669', title: 'Reduces Inflammation', desc: 'Regular exercise decreases chronic inflammation markers (IL-6, CRP) associated with cancer development.' },
                                    { icon: BarChart3, color: '#2563eb', title: 'Improves Insulin Sensitivity', desc: 'Physical activity improves insulin function, reducing insulin-like growth factors linked to tumor growth.' },
                                    { icon: Brain, color: '#7c3aed', title: 'Enhances Immune Function', desc: 'Exercise boosts natural killer (NK) cell activity, improving the body\'s ability to detect and destroy abnormal cells.' },
                                    { icon: Shield, color: '#d97706', title: 'Promotes Healthy Weight', desc: 'Maintaining a healthy BMI through exercise reduces CRC risk by up to 30%, especially in men.' },
                                ].map((item, idx) => (
                                    <Animated.View key={idx} entering={FadeInDown.delay(950 + idx * 80).springify()}>
                                        <View style={styles.mechanismCard}>
                                            <View style={[styles.mechanismIcon, { backgroundColor: `${item.color}15` }]}>
                                                <item.icon size={20} color={item.color} />
                                            </View>
                                            <View style={styles.mechanismContent}>
                                                <Text style={styles.mechanismTitle}>{item.title}</Text>
                                                <Text style={styles.mechanismDesc}>{item.desc}</Text>
                                            </View>
                                        </View>
                                    </Animated.View>
                                ))}

                                {/* Tips */}
                                <Animated.View entering={FadeInDown.delay(1200)} style={styles.tipsBanner}>
                                    <Text style={styles.tipsBannerTitle}>💡 Getting Started Tips</Text>
                                    {['Start with 10-minute walks and gradually increase', 'Find an exercise buddy for accountability', 'Any movement is better than no movement', 'Mix cardio and strength training for best results', 'Consistency matters more than intensity'].map((tip, idx) => (
                                        <View key={idx} style={styles.tipRow}>
                                            <CheckCircle2 size={16} color="#059669" />
                                            <Text style={styles.tipText}>{tip}</Text>
                                        </View>
                                    ))}
                                </Animated.View>
                            </View>
                        )}
                    </View>
                )}

                <View style={{ height: 40 }} />
            </View>
        </ScrollView>
    );
}

// ─── Styles ─────────────────────────────────────────────────────────
const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#f8fafc' },
    content: { padding: 20 },
    // Header
    headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
    headerEmoji: { fontSize: 28, textShadowColor: 'rgba(0,0,0,0.15)', textShadowOffset: { width: 1, height: 2 }, textShadowRadius: 4 },
    title: { fontSize: 26, fontWeight: '900', color: '#0f172a', letterSpacing: -0.5 },
    headerSubtitle: { fontSize: 12, color: '#64748b', fontWeight: '600', marginTop: 2 },
    // Stats
    statsScroll: { paddingRight: 20, gap: 10, marginBottom: 24 },
    statCard: { width: 150, backgroundColor: '#ffffff', borderRadius: 18, padding: 16, shadowColor: '#64748b', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 3, borderWidth: 1, borderColor: '#f1f5f9' },
    statIconCircle: { width: 32, height: 32, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
    statNumber: { fontSize: 22, fontWeight: '900', letterSpacing: -0.5, marginBottom: 4 },
    statLabel: { fontSize: 11, fontWeight: '600', color: '#475569', lineHeight: 15, marginBottom: 6 },
    statSource: { fontSize: 9, fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 0.5 },
    // Videos
    videoScroll: { paddingRight: 20, gap: 12, marginBottom: 24 },
    videoCardWrapper: { width: 260 },
    // Tabs
    tabWrapper: { shadowColor: '#64748b', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 4, marginBottom: 24 },
    tabContainer: { flexDirection: 'row', backgroundColor: '#ffffff', borderRadius: 18, padding: 5, borderWidth: 1, borderColor: '#f1f5f9' },
    tab: { flex: 1, paddingVertical: 11, borderRadius: 14, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 5 },
    tabActiveRisk: { backgroundColor: '#b91c1c' },
    tabActiveGreen: { backgroundColor: '#059669' },
    tabActiveTeal: { backgroundColor: '#0d9488' },
    tabEmoji: { fontSize: 13 },
    tabText: { fontSize: 13, fontWeight: '700', color: '#64748b' },
    tabTextActive: { color: '#ffffff' },
    // Sub-tabs (Healthy)
    subTabWrapper: { marginBottom: 20 },
    subTabContainer: { flexDirection: 'row', backgroundColor: '#ffffff', borderRadius: 16, padding: 4, borderWidth: 1, borderColor: '#e2e8f0' },
    subTab: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 6 },
    subTabActiveGreen: { backgroundColor: '#16a34a' },
    subTabActiveBlue: { backgroundColor: '#2563eb' },
    subTabText: { fontSize: 13, fontWeight: '700', color: '#64748b' },
    // Section Labels
    sectionLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14, marginTop: 8 },
    sectionDot: { width: 8, height: 8, borderRadius: 4 },
    sectionLabel: { fontSize: 13, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.0 },
    // Infographic Cards
    infographicCard: { backgroundColor: '#ffffff', borderRadius: 22, overflow: 'hidden', marginBottom: 14, shadowColor: '#64748b', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 14, elevation: 4, borderWidth: 1, borderColor: '#f1f5f9' },
    infographicHighlight: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 14, gap: 14 },
    infographicIconBadge: { width: 40, height: 40, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
    infographicStat: { fontSize: 32, fontWeight: '900', letterSpacing: -1 },
    infographicContent: { padding: 18, paddingTop: 0 },
    infographicTitle: { fontSize: 17, fontWeight: '800', color: '#0f172a', marginBottom: 6, letterSpacing: -0.3 },
    infographicDesc: { fontSize: 13, color: '#475569', lineHeight: 20, marginBottom: 10 },
    sourceBadge: { backgroundColor: '#f8fafc', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, alignSelf: 'flex-start' },
    sourceText: { fontSize: 10, fontWeight: '700', color: '#94a3b8' },
    // Factor Cards
    factorCard: { flexDirection: 'row', backgroundColor: '#ffffff', borderRadius: 20, padding: 16, marginBottom: 12, borderLeftWidth: 4, shadowColor: '#64748b', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 3, alignItems: 'flex-start', gap: 14, borderWidth: 1, borderColor: '#f8fafc' },
    emojiCircle: { width: 52, height: 52, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
    factorContent: { flex: 1 },
    factorTitle: { fontSize: 16, fontWeight: '700', color: '#0f172a', marginBottom: 4 },
    factorDesc: { fontSize: 13, color: '#64748b', lineHeight: 20 },
    // Diet Principle Cards
    principleCard: { flexDirection: 'row', backgroundColor: '#ffffff', borderRadius: 20, padding: 16, marginBottom: 12, borderLeftWidth: 4, shadowColor: '#64748b', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 3, alignItems: 'flex-start', gap: 14, borderWidth: 1, borderColor: '#f8fafc' },
    principleIconBox: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 1.5 },
    principleContent: { flex: 1 },
    principleTitle: { fontSize: 15, fontWeight: '800', color: '#0f172a', marginBottom: 4, letterSpacing: -0.3 },
    principleDesc: { fontSize: 13, color: '#475569', lineHeight: 19, marginBottom: 8 },
    evidenceBadge: { backgroundColor: '#f8fafc', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, alignSelf: 'flex-start' },
    evidenceText: { fontSize: 10, fontWeight: '700', color: '#94a3b8' },
    // Infographic Banner
    infographicBanner: { backgroundColor: '#059669', borderRadius: 24, padding: 24, marginBottom: 24, marginTop: 8, position: 'relative', overflow: 'hidden', shadowColor: '#059669', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.25, shadowRadius: 16, elevation: 10 },
    bannerDecor1: { position: 'absolute', top: -40, right: -30, width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(255,255,255,0.06)' },
    bannerDecor2: { position: 'absolute', bottom: -20, left: -20, width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.04)' },
    bannerTitle: { fontSize: 18, fontWeight: '900', color: '#ffffff', marginBottom: 18, letterSpacing: -0.3 },
    targetGrid: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
    targetItem: { flex: 1, alignItems: 'center' },
    targetNumber: { fontSize: 24, fontWeight: '900', color: '#ffffff', letterSpacing: -0.5 },
    targetLabel: { fontSize: 10, fontWeight: '600', color: 'rgba(255,255,255,0.7)', textAlign: 'center', lineHeight: 14, marginTop: 4 },
    targetDivider: { width: 1, height: 36, backgroundColor: 'rgba(255,255,255,0.15)' },
    bannerSourceBadge: { backgroundColor: 'rgba(255,255,255,0.12)', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10, alignSelf: 'flex-start' },
    bannerSourceText: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.7)' },
    // Divider
    dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 28 },
    dividerLine: { flex: 1, height: 1, backgroundColor: '#e2e8f0' },
    dividerEmoji: { fontSize: 24 },
    // Weekly Banner
    weeklyBanner: { backgroundColor: '#2563eb', borderRadius: 24, padding: 24, marginBottom: 24, marginTop: 8, position: 'relative', overflow: 'hidden', shadowColor: '#2563eb', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.25, shadowRadius: 16, elevation: 10 },
    weeklyBannerLabel: { fontSize: 11, fontWeight: '800', color: 'rgba(255,255,255,0.5)', letterSpacing: 1.2, marginBottom: 16 },
    weeklyMainRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
    weeklyStatBlock: { flex: 1, alignItems: 'center' },
    weeklyBigStat: { fontSize: 30, fontWeight: '900', color: '#ffffff', letterSpacing: -1 },
    weeklyUnit: { fontSize: 12, fontWeight: '700', color: 'rgba(255,255,255,0.7)', marginTop: 2 },
    weeklyType: { fontSize: 11, fontWeight: '600', color: 'rgba(255,255,255,0.5)', marginTop: 4, textAlign: 'center' },
    weeklyOrDivider: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.12)', justifyContent: 'center', alignItems: 'center' },
    weeklyOrText: { fontSize: 12, fontWeight: '800', color: 'rgba(255,255,255,0.6)' },
    weeklyExtraRow: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, alignSelf: 'flex-start' },
    weeklyExtraText: { fontSize: 12, fontWeight: '600', color: 'rgba(255,255,255,0.8)' },
    // Exercise Cards
    exerciseCard: { backgroundColor: '#ffffff', borderRadius: 22, overflow: 'hidden', marginBottom: 14, shadowColor: '#64748b', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 14, elevation: 4, borderWidth: 1, borderColor: '#f1f5f9' },
    exerciseTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingVertical: 14 },
    exerciseIconCircle: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
    intensityBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, borderWidth: 1 },
    intensityText: { fontSize: 11, fontWeight: '700' },
    exerciseBottom: { padding: 18, paddingTop: 0 },
    exerciseTitle: { fontSize: 17, fontWeight: '800', color: '#0f172a', marginBottom: 4, letterSpacing: -0.3 },
    exerciseDesc: { fontSize: 13, color: '#475569', lineHeight: 19, marginBottom: 8 },
    exerciseMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    exerciseMeta: { fontSize: 12, fontWeight: '700', color: '#f97316' },
    // Mechanism Cards
    mechanismCard: { flexDirection: 'row', backgroundColor: '#ffffff', borderRadius: 18, padding: 16, marginBottom: 10, gap: 14, alignItems: 'flex-start', shadowColor: '#64748b', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2, borderWidth: 1, borderColor: '#f8fafc' },
    mechanismIcon: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
    mechanismContent: { flex: 1 },
    mechanismTitle: { fontSize: 14, fontWeight: '800', color: '#0f172a', marginBottom: 4 },
    mechanismDesc: { fontSize: 12, color: '#64748b', lineHeight: 18 },
    // Tips
    tipsBanner: { backgroundColor: '#ffffff', borderRadius: 22, padding: 22, marginTop: 12, shadowColor: '#64748b', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 14, elevation: 4, borderWidth: 1, borderColor: '#f0fdf4' },
    tipsBannerTitle: { fontSize: 18, fontWeight: '900', color: '#0f172a', marginBottom: 16, letterSpacing: -0.3 },
    tipRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6 },
    tipText: { fontSize: 14, color: '#334155', flex: 1, lineHeight: 20 },
});
