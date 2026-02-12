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
    TestTube2,
    Microscope,
    Scan,
    Droplets,
    ChevronDown,
    ChevronUp,
    CheckCircle2,
    AlertTriangle,
    Clock,
    Shield,
    Stethoscope,
    type LucideIcon,
} from 'lucide-react-native';

// ─── Evidence-Based Screening Modalities ────────────────────────────
interface Modality {
    id: string;
    name: string;
    shortName: string;
    brand?: string;
    icon: LucideIcon;
    color: string;
    bgColor: string;
    borderColor: string;
    interval: string;
    sensitivity: string;
    description: string;
    howItWorks: string;
    pros: string[];
    cons: string[];
    source: string;
    fdaApproved: boolean;
    guideline: string;
}

const modalities: Modality[] = [
    {
        id: 'fit_dna',
        name: 'Multi-target Stool DNA Test',
        shortName: 'FIT-DNA',
        brand: 'Cologuard®',
        icon: TestTube2,
        color: '#7c3aed',
        bgColor: '#faf5ff',
        borderColor: '#d8b4fe',
        interval: 'Every 3 years',
        sensitivity: '92% for CRC',
        description: 'A stool test that checks for both blood (FIT) and DNA mutations associated with colorectal cancer and advanced precancerous polyps.',
        howItWorks: 'A at-home kit is shipped to you. You collect a stool sample and mail it to a lab. The test analyzes DNA biomarkers and hemoglobin in the stool.',
        pros: [
            'Non-invasive, done at home',
            'Higher sensitivity than FIT alone (92% vs 74% for CRC)',
            'Detects both cancer and advanced adenomas',
            'FDA-approved since 2014',
        ],
        cons: [
            'Lower specificity (may have more false positives)',
            'More expensive than FIT alone',
            'Positive result still requires follow-up colonoscopy',
            'Cannot remove polyps — only detects them',
        ],
        source: 'USPSTF Grade A Recommendation',
        fdaApproved: true,
        guideline: 'ACS, USPSTF, ACG recommend for average-risk adults 45-75',
    },
    {
        id: 'flex_sig',
        name: 'Flexible Sigmoidoscopy',
        shortName: 'Flex Sig',
        icon: Stethoscope,
        color: '#0891b2',
        bgColor: '#ecfeff',
        borderColor: '#a5f3fc',
        interval: 'Every 5 years (or every 10 with annual FIT)',
        sensitivity: '~70% for CRC (lower colon only)',
        description: 'A procedure similar to colonoscopy but examines only the lower third of the colon (sigmoid colon and rectum). Can detect and remove polyps in the left colon.',
        howItWorks: 'A flexible tube with a camera is inserted through the rectum to examine the sigmoid colon. No sedation usually needed. Prep is limited to an enema.',
        pros: [
            'Less invasive prep than colonoscopy',
            'Usually no sedation required',
            'Can remove polyps during procedure',
            'Shorter procedure time (~10-20 min)',
        ],
        cons: [
            'Only views lower 1/3 of colon — misses right-sided cancers',
            'If polyps found, full colonoscopy still needed',
            'Less commonly available in the US',
            'Not recommended as a standalone test by most current guidelines',
        ],
        source: 'USPSTF Grade A (with FIT)',
        fdaApproved: true,
        guideline: 'USPSTF: every 10 years with annual FIT, or every 5 years alone',
    },
    {
        id: 'ct_colonography',
        name: 'CT Colonography',
        shortName: 'Virtual Colonoscopy',
        icon: Scan,
        color: '#2563eb',
        bgColor: '#eff6ff',
        borderColor: '#bfdbfe',
        interval: 'Every 5 years',
        sensitivity: '~90% for polyps ≥10mm',
        description: 'A CT scan that creates detailed 2D and 3D images of the colon. Also called "virtual colonoscopy." Can detect polyps and masses without inserting a scope.',
        howItWorks: 'Same bowel prep as colonoscopy is needed. Air is gently pumped into the colon, then CT scans are taken while you lie on a table. The whole process takes about 15 minutes.',
        pros: [
            'Non-invasive — no scope inserted',
            'No sedation needed',
            'High sensitivity for large polyps (≥10mm)',
            'Can detect extra-colonic findings',
        ],
        cons: [
            'Still requires full bowel prep',
            'Radiation exposure (low dose)',
            'Cannot remove polyps — requires colonoscopy if found',
            'Small polyps may be missed',
            'May detect incidental findings requiring additional workup',
        ],
        source: 'USPSTF Grade A Recommendation',
        fdaApproved: true,
        guideline: 'ACS, USPSTF: every 5 years for average-risk adults',
    },
    {
        id: 'blood_test',
        name: 'Blood-Based CRC Screening',
        shortName: 'Blood Test',
        brand: 'Shield™ (Guardant Health)',
        icon: Droplets,
        color: '#e11d48',
        bgColor: '#fff1f2',
        borderColor: '#fecdd3',
        interval: 'Every 3 years',
        sensitivity: '83% for CRC',
        description: 'A blood test that detects cell-free DNA (cfDNA) shed by colorectal tumors. The Shield test by Guardant Health became the first FDA-approved blood-based CRC screening test in 2024.',
        howItWorks: 'A simple blood draw at your doctor\'s office. The lab analyzes the blood for tumor-derived DNA methylation patterns that indicate colorectal cancer.',
        pros: [
            'Easiest test — simple blood draw',
            'No prep, no diet changes',
            'FDA-approved (July 2024)',
            'May improve screening compliance',
        ],
        cons: [
            'Lower sensitivity for advanced adenomas (~13%)',
            'Higher false positive rate than colonoscopy',
            'Positive result requires follow-up colonoscopy',
            'Relatively new — long-term data still being collected',
            'Does not detect most precancerous polyps',
        ],
        source: 'FDA Approved July 2024',
        fdaApproved: true,
        guideline: 'ACS: included as option; USPSTF still evaluating; best for patients who decline other tests',
    },
];

// Standard comparison
const comparisonHeader = ['Test', 'Interval', 'Sensitivity', 'Prep?'];
const comparisonRows = [
    ['Colonoscopy', '10 yrs', '95%+', 'Yes'],
    ['FIT', '1 yr', '74%', 'No'],
    ['FIT-DNA', '3 yrs', '92%', 'No'],
    ['Flex Sig', '5 yrs', '~70%*', 'Enema'],
    ['CT Colon', '5 yrs', '~90%†', 'Yes'],
    ['Blood Test', '3 yrs', '83%‡', 'No'],
];

// ─── Modality Detail Card ───────────────────────────────────────────
function ModalityCard({ item, index }: { item: Modality; index: number }) {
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
                style={[styles.modalityCard, { borderLeftColor: item.color }]}
                onPress={() => setExpanded(!expanded)}
                onPressIn={() => { scale.value = withSpring(0.97, { damping: 15 }); }}
                onPressOut={() => { scale.value = withSpring(1, { damping: 15 }); }}
                activeOpacity={0.95}
            >
                <View style={styles.modalityHeader}>
                    <View style={[styles.modalityIconBox, { backgroundColor: item.bgColor, borderColor: item.borderColor }]}>
                        <Icon size={22} color={item.color} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.modalityName}>{item.name}</Text>
                        <View style={styles.modalityMeta}>
                            {item.brand && (
                                <View style={[styles.brandBadge, { backgroundColor: `${item.color}12`, borderColor: `${item.color}30` }]}>
                                    <Text style={[styles.brandText, { color: item.color }]}>{item.brand}</Text>
                                </View>
                            )}
                            <View style={styles.intervalBadge}>
                                <Clock size={10} color="#64748b" />
                                <Text style={styles.intervalText}>{item.interval}</Text>
                            </View>
                        </View>
                    </View>
                    {expanded ? <ChevronUp size={18} color="#94a3b8" /> : <ChevronDown size={18} color="#94a3b8" />}
                </View>

                {/* Sensitivity strip */}
                <View style={[styles.sensitivityStrip, { backgroundColor: item.bgColor }]}>
                    <Microscope size={12} color={item.color} />
                    <Text style={[styles.sensitivityText, { color: item.color }]}>
                        Sensitivity: {item.sensitivity}
                    </Text>
                    {item.fdaApproved && (
                        <View style={styles.fdaBadge}>
                            <Text style={styles.fdaText}>FDA ✓</Text>
                        </View>
                    )}
                </View>

                {expanded && (
                    <Animated.View entering={FadeInDown.duration(250)} style={{ marginTop: 12 }}>
                        <Text style={styles.modalityDesc}>{item.description}</Text>

                        {/* How it works */}
                        <View style={styles.howItWorksBox}>
                            <Text style={styles.howTitle}>How It Works</Text>
                            <Text style={styles.howText}>{item.howItWorks}</Text>
                        </View>

                        {/* Pros */}
                        <Text style={[styles.prosConsTitle, { color: '#059669' }]}>✅ Advantages</Text>
                        {item.pros.map((pro, idx) => (
                            <View key={idx} style={styles.proConRow}>
                                <CheckCircle2 size={14} color="#059669" />
                                <Text style={styles.proConText}>{pro}</Text>
                            </View>
                        ))}

                        {/* Cons */}
                        <Text style={[styles.prosConsTitle, { color: '#dc2626', marginTop: 10 }]}>⚠️ Limitations</Text>
                        {item.cons.map((con, idx) => (
                            <View key={idx} style={styles.proConRow}>
                                <AlertTriangle size={14} color="#dc2626" />
                                <Text style={styles.proConText}>{con}</Text>
                            </View>
                        ))}

                        {/* Guideline */}
                        <View style={styles.guidelineBadge}>
                            <Text style={styles.guidelineText}>📎 {item.guideline}</Text>
                        </View>
                    </Animated.View>
                )}
            </TouchableOpacity>
        </Animated.View>
    );
}

// ─── Main Component ─────────────────────────────────────────────────
export default function OtherModalities() {
    return (
        <View style={styles.container}>
            <Animated.View entering={FadeInDown.delay(100)}>
                <Text style={styles.title}>Other Screening Methods</Text>
                <Text style={styles.subtitle}>
                    Evidence-based alternatives to colonoscopy for colorectal cancer screening
                </Text>
            </Animated.View>

            {/* Key Message */}
            <Animated.View entering={FadeInDown.delay(150)} style={styles.keyMessageCard}>
                <Shield size={20} color="#2563eb" />
                <View style={{ flex: 1 }}>
                    <Text style={styles.keyMessageTitle}>The Best Test Is The One You Complete</Text>
                    <Text style={styles.keyMessageText}>
                        While colonoscopy remains the gold standard, any screening is better than no screening. Talk to your doctor about which option is right for you.
                    </Text>
                </View>
            </Animated.View>

            {/* Comparison Table */}
            <Animated.View entering={FadeInDown.delay(180)}>
                <Text style={styles.comparisonLabel}>📊 QUICK COMPARISON</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <View style={styles.table}>
                        {/* Header */}
                        <View style={styles.tableHeaderRow}>
                            {comparisonHeader.map((h, i) => (
                                <View key={i} style={[styles.tableCell, i === 0 && styles.tableCellFirst]}>
                                    <Text style={styles.tableHeaderText}>{h}</Text>
                                </View>
                            ))}
                        </View>
                        {/* Rows */}
                        {comparisonRows.map((row, rIdx) => (
                            <Animated.View
                                key={rIdx}
                                entering={FadeInRight.delay(200 + rIdx * 40)}
                                style={[styles.tableRow, rIdx % 2 === 0 && { backgroundColor: '#f8fafc' }]}
                            >
                                {row.map((cell, cIdx) => (
                                    <View key={cIdx} style={[styles.tableCell, cIdx === 0 && styles.tableCellFirst]}>
                                        <Text style={[
                                            styles.tableCellText,
                                            cIdx === 0 && { fontWeight: '700', color: '#0f172a' },
                                        ]}>
                                            {cell}
                                        </Text>
                                    </View>
                                ))}
                            </Animated.View>
                        ))}
                    </View>
                </ScrollView>
                <Text style={styles.tableFootnote}>
                    * Left colon only  † For polyps ≥10mm  ‡ For CRC, lower for adenomas
                </Text>
            </Animated.View>

            {/* Modalities */}
            <View style={styles.sectionLabelRow}>
                <View style={[styles.sectionDot, { backgroundColor: '#7c3aed' }]} />
                <Text style={[styles.sectionLabel, { color: '#7c3aed' }]}>DETAILED INFORMATION</Text>
            </View>
            {modalities.map((item, idx) => (
                <ModalityCard key={item.id} item={item} index={idx} />
            ))}

            {/* ACS Recommendation */}
            <Animated.View entering={FadeInDown.delay(600)} style={styles.acsCard}>
                <Text style={styles.acsTitle}>📋 ACS Screening Recommendations</Text>
                <Text style={styles.acsText}>
                    The American Cancer Society recommends that people at average risk of colorectal cancer start regular screening at <Text style={{ fontWeight: '800' }}>age 45</Text>.
                </Text>
                <Text style={styles.acsText}>
                    People at increased risk (family history, inflammatory bowel disease, certain genetic syndromes) may need to start screening <Text style={{ fontWeight: '800' }}>earlier and more frequently</Text>.
                </Text>
                <View style={styles.acsSource}>
                    <Text style={styles.acsSourceText}>Source: ACS Guidelines 2024, USPSTF 2021</Text>
                </View>
            </Animated.View>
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
    // Key Message
    keyMessageCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        backgroundColor: '#eff6ff',
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1.5,
        borderColor: '#bfdbfe',
    },
    keyMessageTitle: { fontSize: 15, fontWeight: '800', color: '#1e40af', marginBottom: 4 },
    keyMessageText: { fontSize: 13, color: '#1e3a5f', lineHeight: 19 },
    // Comparison Table
    comparisonLabel: {
        fontSize: 12,
        fontWeight: '800',
        color: '#059669',
        letterSpacing: 1.0,
        marginBottom: 10,
    },
    table: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 6,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    tableHeaderRow: {
        flexDirection: 'row',
        backgroundColor: '#003366',
    },
    tableRow: {
        flexDirection: 'row',
        borderTopWidth: 1,
        borderTopColor: '#f1f5f9',
    },
    tableCell: {
        width: 90,
        paddingHorizontal: 10,
        paddingVertical: 9,
        justifyContent: 'center',
    },
    tableCellFirst: { width: 110 },
    tableHeaderText: { fontSize: 11, fontWeight: '800', color: '#ffffff' },
    tableCellText: { fontSize: 12, color: '#475569' },
    tableFootnote: {
        fontSize: 10,
        color: '#94a3b8',
        fontStyle: 'italic',
        marginBottom: 20,
        marginTop: 4,
    },
    // Section Labels
    sectionLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 14,
    },
    sectionDot: { width: 8, height: 8, borderRadius: 4 },
    sectionLabel: { fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.0 },
    // Modality Card
    modalityCard: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 16,
        marginBottom: 12,
        borderLeftWidth: 4,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.07,
        shadowRadius: 12,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    modalityHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    modalityIconBox: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
    },
    modalityName: {
        fontSize: 14,
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: 4,
        letterSpacing: -0.2,
    },
    modalityMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        flexWrap: 'wrap',
    },
    brandBadge: {
        paddingHorizontal: 7,
        paddingVertical: 2,
        borderRadius: 7,
        borderWidth: 1,
    },
    brandText: { fontSize: 10, fontWeight: '800' },
    intervalBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: '#f8fafc',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
    },
    intervalText: { fontSize: 10, color: '#64748b', fontWeight: '600' },
    // Sensitivity
    sensitivityStrip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 10,
        marginTop: 10,
    },
    sensitivityText: { fontSize: 12, fontWeight: '700', flex: 1 },
    fdaBadge: {
        backgroundColor: '#dcfce7',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
    },
    fdaText: { fontSize: 9, fontWeight: '800', color: '#059669' },
    // Expanded content
    modalityDesc: { fontSize: 13, color: '#475569', lineHeight: 20, marginBottom: 12 },
    howItWorksBox: {
        backgroundColor: '#f8fafc',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
    },
    howTitle: { fontSize: 13, fontWeight: '800', color: '#0f172a', marginBottom: 4 },
    howText: { fontSize: 12, color: '#475569', lineHeight: 18 },
    prosConsTitle: { fontSize: 13, fontWeight: '800', marginBottom: 6 },
    proConRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
        paddingVertical: 3,
    },
    proConText: { flex: 1, fontSize: 12, color: '#475569', lineHeight: 18 },
    guidelineBadge: {
        backgroundColor: '#f8fafc',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 10,
        marginTop: 10,
        alignSelf: 'flex-start',
    },
    guidelineText: { fontSize: 10, fontWeight: '700', color: '#94a3b8' },
    // ACS Card
    acsCard: {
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
        borderColor: '#e0e7ff',
    },
    acsTitle: { fontSize: 16, fontWeight: '800', color: '#0f172a', marginBottom: 10 },
    acsText: { fontSize: 13, color: '#475569', lineHeight: 20, marginBottom: 8 },
    acsSource: {
        backgroundColor: '#f8fafc',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
        alignSelf: 'flex-start',
        marginTop: 4,
    },
    acsSourceText: { fontSize: 10, fontWeight: '700', color: '#94a3b8' },
});
