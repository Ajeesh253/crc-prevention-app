import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Animated, {
    FadeInDown,
    FadeInRight,
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import {
    AlertTriangle,
    CheckCircle2,
    Clock,
    Microscope,
    Stethoscope,
    HeartPulse,
    ChevronDown,
    ChevronUp,
    Calendar,
    Pill,
    Users,
    Phone,
    Shield,
    Activity,
} from 'lucide-react-native';

// ─── Polyp Types Data ───────────────────────────────────────────────
const polypTypes = [
    {
        name: 'Hyperplastic Polyps',
        risk: 'Low',
        riskColor: '#059669',
        bgColor: '#ecfdf5',
        borderColor: '#a7f3d0',
        icon: Shield,
        desc: 'Usually small and found in the lower colon. They are generally not precancerous and rarely develop into cancer.',
        followUp: 'Routine screening in 10 years (same as no polyps)',
        prevalence: 'Most common type',
    },
    {
        name: 'Adenomatous Polyps (Adenomas)',
        risk: 'Moderate',
        riskColor: '#d97706',
        bgColor: '#fffbeb',
        borderColor: '#fde68a',
        icon: AlertTriangle,
        desc: 'These are the most common precancerous polyps. About 2/3 of all polyps are adenomas. If left untreated, they can slowly develop into cancer over 10-15 years.',
        followUp: '1-2 adenomas <10mm → 7-10 years\n3-4 adenomas <10mm → 3-5 years\n5-10 adenomas → 3 years\nAdenoma ≥10mm → 3 years',
        prevalence: '~70% of all polyps found',
    },
    {
        name: 'Sessile Serrated Polyps (SSPs)',
        risk: 'Moderate-High',
        riskColor: '#e11d48',
        bgColor: '#fff1f2',
        borderColor: '#fecdd3',
        icon: AlertTriangle,
        desc: 'Flat polyps that can be harder to detect. They follow the "serrated pathway" to cancer, which can progress faster than the adenoma pathway.',
        followUp: 'SSP <10mm without dysplasia → 5-10 years\nSSP ≥10mm or with dysplasia → 3 years',
        prevalence: '~15-20% of polyps',
    },
    {
        name: 'Advanced Adenomas',
        risk: 'High',
        riskColor: '#dc2626',
        bgColor: '#fef2f2',
        borderColor: '#fecaca',
        icon: AlertTriangle,
        desc: 'Adenomas that are ≥10mm, have villous features, or contain high-grade dysplasia. These require close surveillance as they have the highest risk of becoming cancerous.',
        followUp: 'Repeat colonoscopy in 3 years\nIf clear → extend to 5 years',
        prevalence: '~5-10% of polyps',
    },
];

// ─── Cancer Stage Data ──────────────────────────────────────────────
const cancerStages = [
    {
        stage: 'Stage 0',
        title: 'Carcinoma in Situ',
        desc: 'Abnormal cells found only in the innermost lining (mucosa) of the colon. Not yet cancer.',
        survival: '>95%',
        treatment: 'Polypectomy during colonoscopy — may be the only treatment needed.',
        color: '#059669',
    },
    {
        stage: 'Stage I',
        title: 'Localized',
        desc: 'Cancer has grown into the submucosa or muscle layer but has not spread beyond the colon wall.',
        survival: '~92%',
        treatment: 'Surgery (partial colectomy) to remove the affected section. Usually no chemotherapy needed.',
        color: '#16a34a',
    },
    {
        stage: 'Stage II',
        title: 'Through Wall',
        desc: 'Cancer has grown through the wall of the colon but has not reached nearby lymph nodes.',
        survival: '~72-87%',
        treatment: 'Surgery + possible adjuvant chemotherapy. Your oncologist will discuss options based on specific risk factors.',
        color: '#d97706',
    },
    {
        stage: 'Stage III',
        title: 'Lymph Nodes',
        desc: 'Cancer has spread to nearby lymph nodes but not to other parts of the body.',
        survival: '~53-71%',
        treatment: 'Surgery + adjuvant chemotherapy (typically FOLFOX for 3-6 months). Close follow-up with your oncology team.',
        color: '#e11d48',
    },
    {
        stage: 'Stage IV',
        title: 'Distant Spread',
        desc: 'Cancer has spread (metastasized) to other organs, most commonly the liver or lungs.',
        survival: '~14%',
        treatment: 'Systemic chemotherapy ± targeted therapy ± immunotherapy. Surgery may still be an option in selected cases.',
        color: '#dc2626',
    },
];

// ─── Expandable Card ────────────────────────────────────────────────
function ExpandableCard({ item, index }: { item: typeof polypTypes[0]; index: number }) {
    const [expanded, setExpanded] = useState(false);
    const scale = useSharedValue(1);
    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));
    const Icon = item.icon;

    return (
        <Animated.View
            entering={FadeInDown.delay(200 + index * 80).springify()}
            style={animatedStyle}
        >
            <TouchableOpacity
                style={[styles.polypCard, { borderLeftColor: item.riskColor, backgroundColor: item.bgColor, borderColor: item.borderColor }]}
                onPress={() => setExpanded(!expanded)}
                onPressIn={() => { scale.value = withSpring(0.97, { damping: 15 }); }}
                onPressOut={() => { scale.value = withSpring(1, { damping: 15 }); }}
                activeOpacity={0.95}
            >
                <View style={styles.polypHeader}>
                    <View style={[styles.polypIconBox, { backgroundColor: `${item.riskColor}18` }]}>
                        <Icon size={20} color={item.riskColor} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.polypName}>{item.name}</Text>
                        <View style={styles.riskBadgeRow}>
                            <View style={[styles.riskBadge, { backgroundColor: `${item.riskColor}18`, borderColor: `${item.riskColor}40` }]}>
                                <Text style={[styles.riskBadgeText, { color: item.riskColor }]}>
                                    Risk: {item.risk}
                                </Text>
                            </View>
                            <Text style={styles.prevalenceText}>{item.prevalence}</Text>
                        </View>
                    </View>
                    {expanded ? (
                        <ChevronUp size={18} color="#94a3b8" />
                    ) : (
                        <ChevronDown size={18} color="#94a3b8" />
                    )}
                </View>

                {expanded && (
                    <Animated.View entering={FadeInDown.duration(250)}>
                        <Text style={styles.polypDesc}>{item.desc}</Text>
                        <View style={styles.followUpBox}>
                            <Calendar size={14} color={item.riskColor} />
                            <View style={{ flex: 1 }}>
                                <Text style={[styles.followUpLabel, { color: item.riskColor }]}>Follow-Up Schedule</Text>
                                <Text style={styles.followUpText}>{item.followUp}</Text>
                            </View>
                        </View>
                    </Animated.View>
                )}
            </TouchableOpacity>
        </Animated.View>
    );
}

// ─── Main Component ─────────────────────────────────────────────────
export default function NextSteps() {
    const [activeTab, setActiveTab] = useState<'polyps' | 'cancer'>('polyps');

    return (
        <View style={styles.container}>
            <Animated.View entering={FadeInDown.delay(100)}>
                <Text style={styles.title}>After Your Colonoscopy</Text>
                <Text style={styles.subtitle}>
                    Understanding your results and what comes next
                </Text>
            </Animated.View>

            {/* Good News Banner */}
            <Animated.View entering={FadeInDown.delay(150)} style={styles.goodNewsBanner}>
                <View style={styles.goodNewsDecor} />
                <CheckCircle2 size={24} color="#059669" />
                <View style={{ flex: 1 }}>
                    <Text style={styles.goodNewsTitle}>Most Results Are Normal</Text>
                    <Text style={styles.goodNewsText}>
                        Over 60% of colonoscopies find no polyps. If polyps are found, most are benign and easily removed during the procedure.
                    </Text>
                </View>
            </Animated.View>

            {/* Tab Switcher */}
            <Animated.View entering={FadeInDown.delay(200)} style={styles.tabWrapper}>
                <View style={styles.tabContainer}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'polyps' && styles.tabActiveAmber]}
                        onPress={() => setActiveTab('polyps')}
                        activeOpacity={0.8}
                    >
                        <Microscope size={16} color={activeTab === 'polyps' ? '#ffffff' : '#64748b'} />
                        <Text style={[styles.tabText, activeTab === 'polyps' && styles.tabTextActive]}>
                            Polyps Found
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'cancer' && styles.tabActiveRed]}
                        onPress={() => setActiveTab('cancer')}
                        activeOpacity={0.8}
                    >
                        <Stethoscope size={16} color={activeTab === 'cancer' ? '#ffffff' : '#64748b'} />
                        <Text style={[styles.tabText, activeTab === 'cancer' && styles.tabTextActive]}>
                            Cancer Staging
                        </Text>
                    </TouchableOpacity>
                </View>
            </Animated.View>

            {/* ═══════════ POLYPS TAB ═══════════ */}
            {activeTab === 'polyps' && (
                <View>
                    {/* Pathology Timeline */}
                    <Animated.View entering={FadeInDown.delay(100)} style={styles.pathologyCard}>
                        <View style={styles.pathologyHeader}>
                            <Clock size={18} color="#6366f1" />
                            <Text style={styles.pathologyTitle}>Pathology Results Timeline</Text>
                        </View>
                        <View style={styles.timelineRow}>
                            <View style={styles.timelineDot} />
                            <View style={styles.timelineLine} />
                            <View style={styles.timelineDot} />
                            <View style={styles.timelineLine} />
                            <View style={[styles.timelineDot, { backgroundColor: '#059669' }]} />
                        </View>
                        <View style={styles.timelineLabels}>
                            <Text style={styles.timelineLabel}>Procedure{'\n'}Day</Text>
                            <Text style={styles.timelineLabel}>Lab{'\n'}Analysis</Text>
                            <Text style={[styles.timelineLabel, { color: '#059669' }]}>Results{'\n'}5-7 days</Text>
                        </View>
                        <View style={styles.pathologyNote}>
                            <Text style={styles.pathologyNoteText}>
                                📋 Results will appear in your <Text style={{ fontWeight: '800' }}>MyChart</Text> portal within 7 business days
                            </Text>
                        </View>
                    </Animated.View>

                    {/* Polyp Types */}
                    <Animated.View entering={FadeInDown.delay(200)} style={styles.sectionLabelRow}>
                        <View style={[styles.sectionDot, { backgroundColor: '#d97706' }]} />
                        <Text style={[styles.sectionLabel, { color: '#d97706' }]}>
                            TYPES OF POLYPS
                        </Text>
                    </Animated.View>
                    {polypTypes.map((item, idx) => (
                        <ExpandableCard key={idx} item={item} index={idx} />
                    ))}

                    {/* Surveillance Guidelines */}
                    <Animated.View entering={FadeInDown.delay(600)} style={styles.surveillanceCard}>
                        <Text style={styles.surveillanceTitle}>📋 Surveillance Guidelines</Text>
                        <Text style={styles.surveillanceSource}>Based on USMSTF 2020 & AGA 2020 recommendations</Text>
                        {[
                            { label: 'No polyps found', interval: 'Repeat in 10 years', color: '#059669' },
                            { label: '1-2 small tubular adenomas', interval: 'Repeat in 7-10 years', color: '#16a34a' },
                            { label: '3-4 small adenomas', interval: 'Repeat in 3-5 years', color: '#d97706' },
                            { label: '5+ adenomas or ≥10mm', interval: 'Repeat in 3 years', color: '#e11d48' },
                            { label: 'Piecemeal resection of large polyp', interval: 'Repeat in 6 months', color: '#dc2626' },
                        ].map((item, idx) => (
                            <Animated.View
                                key={idx}
                                entering={FadeInRight.delay(650 + idx * 60).springify()}
                                style={styles.survRow}
                            >
                                <View style={[styles.survDot, { backgroundColor: item.color }]} />
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.survLabel}>{item.label}</Text>
                                    <Text style={[styles.survInterval, { color: item.color }]}>{item.interval}</Text>
                                </View>
                            </Animated.View>
                        ))}
                    </Animated.View>
                </View>
            )}

            {/* ═══════════ CANCER TAB ═══════════ */}
            {activeTab === 'cancer' && (
                <View>
                    {/* Important Note */}
                    <Animated.View entering={FadeInDown.delay(100)} style={styles.importantNote}>
                        <AlertTriangle size={20} color="#d97706" />
                        <View style={{ flex: 1 }}>
                            <Text style={styles.importantNoteTitle}>Important</Text>
                            <Text style={styles.importantNoteText}>
                                A cancer diagnosis during screening is rare. Fewer than 1% of colonoscopies detect cancer. This information is provided for awareness, not alarm.
                            </Text>
                        </View>
                    </Animated.View>

                    {/* Staging Guide */}
                    <Animated.View entering={FadeInDown.delay(200)} style={styles.sectionLabelRow}>
                        <View style={[styles.sectionDot, { backgroundColor: '#dc2626' }]} />
                        <Text style={[styles.sectionLabel, { color: '#dc2626' }]}>
                            UNDERSTANDING STAGES
                        </Text>
                    </Animated.View>

                    {cancerStages.map((item, idx) => (
                        <Animated.View
                            key={idx}
                            entering={FadeInDown.delay(250 + idx * 80).springify()}
                            style={styles.stageCard}
                        >
                            <View style={styles.stageHeader}>
                                <View style={[styles.stageBadge, { backgroundColor: item.color }]}>
                                    <Text style={styles.stageBadgeText}>{item.stage}</Text>
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.stageTitle}>{item.title}</Text>
                                </View>
                                <View style={styles.survivalBadge}>
                                    <Text style={[styles.survivalText, { color: item.color }]}>
                                        {item.survival}
                                    </Text>
                                    <Text style={styles.survivalLabel}>5yr</Text>
                                </View>
                            </View>
                            <Text style={styles.stageDesc}>{item.desc}</Text>
                            <View style={[styles.treatmentBox, { borderLeftColor: item.color }]}>
                                <Pill size={14} color={item.color} />
                                <Text style={styles.treatmentText}>{item.treatment}</Text>
                            </View>
                        </Animated.View>
                    ))}

                    {/* Your Care Team */}
                    <Animated.View entering={FadeInDown.delay(700)} style={styles.careTeamCard}>
                        <Text style={styles.careTeamTitle}>👥 Your Care Team</Text>
                        <Text style={styles.careTeamDesc}>
                            If cancer is found, you'll be referred to a multidisciplinary team:
                        </Text>
                        {[
                            { role: 'Gastroenterologist', desc: 'Performed the colonoscopy and initial diagnosis', icon: Stethoscope, color: '#2563eb' },
                            { role: 'Colorectal Surgeon', desc: 'Specializes in surgical treatment of colon/rectal cancers', icon: Activity, color: '#7c3aed' },
                            { role: 'Medical Oncologist', desc: 'Manages chemotherapy and systemic treatments', icon: Pill, color: '#059669' },
                            { role: 'Radiation Oncologist', desc: 'For rectal cancers requiring radiation therapy', icon: HeartPulse, color: '#e11d48' },
                            { role: 'Patient Navigator', desc: 'Helps coordinate care, appointments, and support services', icon: Users, color: '#d97706' },
                        ].map((member, idx) => (
                            <Animated.View
                                key={idx}
                                entering={FadeInRight.delay(750 + idx * 60).springify()}
                                style={styles.teamMemberRow}
                            >
                                <View style={[styles.teamIcon, { backgroundColor: `${member.color}12` }]}>
                                    <member.icon size={18} color={member.color} />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.teamRole}>{member.role}</Text>
                                    <Text style={styles.teamDesc}>{member.desc}</Text>
                                </View>
                            </Animated.View>
                        ))}
                    </Animated.View>

                    {/* Support Resources */}
                    <Animated.View entering={FadeInDown.delay(900)} style={styles.supportCard}>
                        <Text style={styles.supportTitle}>🤝 Support Resources</Text>
                        {[
                            { text: 'American Cancer Society: 1-800-227-2345', icon: Phone },
                            { text: 'Colorectal Cancer Alliance: ccalliance.org', icon: Users },
                            { text: 'Fight Colorectal Cancer: fightcrc.org', icon: Shield },
                        ].map((item, idx) => (
                            <View key={idx} style={styles.supportRow}>
                                <item.icon size={14} color="#2563eb" />
                                <Text style={styles.supportText}>{item.text}</Text>
                            </View>
                        ))}
                    </Animated.View>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { paddingVertical: 8 },
    title: {
        fontSize: 22,
        fontWeight: '900',
        color: '#0f172a',
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 14,
        color: '#64748b',
        marginBottom: 16,
        lineHeight: 20,
    },
    // Good News
    goodNewsBanner: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        backgroundColor: '#ecfdf5',
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1.5,
        borderColor: '#a7f3d0',
        position: 'relative',
        overflow: 'hidden',
    },
    goodNewsDecor: {
        position: 'absolute',
        top: -20,
        right: -20,
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(5,150,105,0.06)',
    },
    goodNewsTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#065f46',
        marginBottom: 4,
    },
    goodNewsText: {
        fontSize: 13,
        color: '#047857',
        lineHeight: 19,
    },
    // Tabs
    tabWrapper: {
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
        marginBottom: 20,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 5,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 14,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
    },
    tabActiveAmber: { backgroundColor: '#d97706' },
    tabActiveRed: { backgroundColor: '#dc2626' },
    tabText: { fontSize: 13, fontWeight: '700', color: '#64748b' },
    tabTextActive: { color: '#ffffff' },
    // Section Labels
    sectionLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 14,
        marginTop: 4,
    },
    sectionDot: { width: 8, height: 8, borderRadius: 4 },
    sectionLabel: { fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.0 },
    // Pathology
    pathologyCard: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 18,
        marginBottom: 16,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.07,
        shadowRadius: 12,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#e0e7ff',
    },
    pathologyHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    pathologyTitle: { fontSize: 16, fontWeight: '800', color: '#0f172a' },
    timelineRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    timelineDot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: '#6366f1',
    },
    timelineLine: {
        flex: 1,
        height: 3,
        backgroundColor: '#c7d2fe',
    },
    timelineLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    timelineLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: '#64748b',
        textAlign: 'center',
        lineHeight: 15,
    },
    pathologyNote: {
        backgroundColor: '#eff6ff',
        borderRadius: 12,
        padding: 10,
    },
    pathologyNoteText: { fontSize: 12, color: '#1e40af', lineHeight: 18 },
    // Polyp Card
    polypCard: {
        borderRadius: 18,
        padding: 16,
        marginBottom: 10,
        borderLeftWidth: 4,
        borderWidth: 1.5,
    },
    polypHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    polypIconBox: {
        width: 40,
        height: 40,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    polypName: {
        fontSize: 14,
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: 4,
        letterSpacing: -0.2,
    },
    riskBadgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    riskBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
        borderWidth: 1,
    },
    riskBadgeText: { fontSize: 10, fontWeight: '800' },
    prevalenceText: { fontSize: 10, color: '#94a3b8', fontWeight: '600' },
    polypDesc: {
        fontSize: 13,
        color: '#475569',
        lineHeight: 20,
        marginTop: 12,
    },
    followUpBox: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
        backgroundColor: 'rgba(255,255,255,0.6)',
        borderRadius: 12,
        padding: 10,
        marginTop: 10,
    },
    followUpLabel: { fontSize: 11, fontWeight: '800', marginBottom: 2 },
    followUpText: { fontSize: 12, color: '#475569', lineHeight: 18 },
    // Surveillance
    surveillanceCard: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 18,
        marginTop: 4,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.07,
        shadowRadius: 12,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    surveillanceTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: 4,
    },
    surveillanceSource: {
        fontSize: 10,
        fontWeight: '700',
        color: '#94a3b8',
        marginBottom: 14,
        letterSpacing: 0.3,
    },
    survRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
        paddingVertical: 6,
    },
    survDot: { width: 8, height: 8, borderRadius: 4, marginTop: 5 },
    survLabel: { fontSize: 13, color: '#334155', lineHeight: 19 },
    survInterval: { fontSize: 12, fontWeight: '800', marginTop: 2 },
    // Important Note
    importantNote: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        backgroundColor: '#fffbeb',
        borderRadius: 18,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1.5,
        borderColor: '#fde68a',
    },
    importantNoteTitle: { fontSize: 14, fontWeight: '800', color: '#92400e', marginBottom: 4 },
    importantNoteText: { fontSize: 13, color: '#78350f', lineHeight: 19 },
    // Stage Card
    stageCard: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 16,
        marginBottom: 10,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    stageHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 10,
    },
    stageBadge: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 10,
    },
    stageBadgeText: { fontSize: 11, fontWeight: '900', color: '#ffffff' },
    stageTitle: { fontSize: 15, fontWeight: '800', color: '#0f172a' },
    survivalBadge: { alignItems: 'center' },
    survivalText: { fontSize: 18, fontWeight: '900', letterSpacing: -0.5 },
    survivalLabel: { fontSize: 9, fontWeight: '700', color: '#94a3b8', marginTop: -2 },
    stageDesc: { fontSize: 13, color: '#475569', lineHeight: 20, marginBottom: 10 },
    treatmentBox: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
        backgroundColor: '#f8fafc',
        borderRadius: 12,
        padding: 10,
        borderLeftWidth: 3,
    },
    treatmentText: { flex: 1, fontSize: 12, color: '#334155', lineHeight: 18 },
    // Care Team
    careTeamCard: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 18,
        marginTop: 4,
        marginBottom: 12,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.07,
        shadowRadius: 12,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    careTeamTitle: { fontSize: 16, fontWeight: '800', color: '#0f172a', marginBottom: 4 },
    careTeamDesc: { fontSize: 13, color: '#64748b', lineHeight: 19, marginBottom: 14 },
    teamMemberRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        paddingVertical: 6,
    },
    teamIcon: {
        width: 38,
        height: 38,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    teamRole: { fontSize: 14, fontWeight: '700', color: '#0f172a', marginBottom: 2 },
    teamDesc: { fontSize: 12, color: '#64748b', lineHeight: 17 },
    // Support
    supportCard: {
        backgroundColor: '#eff6ff',
        borderRadius: 20,
        padding: 18,
        borderWidth: 1.5,
        borderColor: '#bfdbfe',
    },
    supportTitle: { fontSize: 16, fontWeight: '800', color: '#1e40af', marginBottom: 12 },
    supportRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 5,
    },
    supportText: { flex: 1, fontSize: 13, color: '#1e3a5f', lineHeight: 19 },
});
