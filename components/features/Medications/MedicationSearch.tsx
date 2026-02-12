import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SectionList,
    Platform,
} from 'react-native';
import Animated, { FadeInDown, Layout, FadeIn } from 'react-native-reanimated';
import {
    Droplets,
    Scale,
    Activity,
    FlaskConical,
    Pill,
    Search,
    ChevronDown,
    ChevronUp,
    ShieldAlert,
    X,
    FileSearch,
    type LucideIcon,
} from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import * as Haptics from 'expo-haptics';

const categoryConfig: Record<
    string,
    { icon: LucideIcon; color: string; bgColor: string }
> = {
    blood_thinner: { icon: Droplets, color: '#e11d48', bgColor: '#fff1f2' },
    weight_loss: { icon: Scale, color: '#7c3aed', bgColor: '#f5f3ff' },
    diabetes: { icon: Activity, color: '#0284c7', bgColor: '#f0f9ff' },
    supplement: { icon: FlaskConical, color: '#059669', bgColor: '#ecfdf5' },
};

interface MedItem {
    name: string;
    instruction: string;
}

interface MedSection {
    title: string;
    category: string;
    data: MedItem[];
}

export default function MedicationSearch() {
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState('');
    const [expandedMed, setExpandedMed] = useState<string | null>(null);

    const sections = t('medications.sections', {
        returnObjects: true,
    }) as MedSection[];

    const filteredSections = useMemo(() => {
        if (!searchQuery.trim()) return sections;
        const q = searchQuery.toLowerCase();
        return sections
            .map((section) => ({
                ...section,
                data: section.data.filter(
                    (med) =>
                        med.name.toLowerCase().includes(q) ||
                        med.instruction.toLowerCase().includes(q)
                ),
            }))
            .filter((section) => section.data.length > 0);
    }, [searchQuery, sections]);

    const toggleExpand = (name: string) => {
        if (Platform.OS !== 'web') {
            Haptics.selectionAsync();
        }
        setExpandedMed((prev) => (prev === name ? null : name));
    };

    const clearSearch = () => {
        setSearchQuery('');
        if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
    };

    const renderMedItem = ({
        item,
        section,
    }: {
        item: MedItem;
        section: MedSection;
    }) => {
        const config = categoryConfig[section.category] || {
            icon: Pill,
            color: '#64748b',
            bgColor: '#f8fafc',
        };
        const IconComponent = config.icon;
        const isExpanded = expandedMed === item.name;

        return (
            <Animated.View layout={Layout.springify()}>
                <TouchableOpacity
                    style={[styles.medCard, { borderLeftColor: config.color }]}
                    onPress={() => toggleExpand(item.name)}
                    activeOpacity={0.8}
                >
                    <View style={styles.medCardRow}>
                        <View
                            style={[
                                styles.medIconBox,
                                { backgroundColor: config.bgColor },
                            ]}
                        >
                            <IconComponent
                                size={20}
                                color={config.color}
                                strokeWidth={2.5}
                            />
                        </View>
                        <Text style={styles.medName}>{item.name}</Text>
                        <View style={styles.chevronBox}>
                            {isExpanded ? (
                                <ChevronUp size={16} color="#94a3b8" />
                            ) : (
                                <ChevronDown size={16} color="#94a3b8" />
                            )}
                        </View>
                    </View>
                    {isExpanded && (
                        <Animated.View
                            entering={FadeInDown.duration(200)}
                            style={styles.instructionBox}
                        >
                            <Text style={styles.holdLabel}>
                                {t('medications.hold_label')}
                            </Text>
                            <Text style={styles.instructionText}>{item.instruction}</Text>
                        </Animated.View>
                    )}
                </TouchableOpacity>
            </Animated.View>
        );
    };

    const renderSectionHeader = ({ section }: { section: MedSection }) => {
        const config = categoryConfig[section.category] || {
            icon: Pill,
            color: '#64748b',
            bgColor: '#f8fafc',
        };
        return (
            <View
                style={[styles.sectionHeader, { backgroundColor: config.bgColor }]}
            >
                <Text style={[styles.sectionTitle, { color: config.color }]}>
                    {section.title}
                </Text>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <Animated.View entering={FadeInDown.delay(100)}>
                <Text style={styles.title}>{t('medications.title')}</Text>
                <Text style={styles.subtitle}>{t('medications.subtitle')}</Text>
            </Animated.View>

            {/* Evidence Alert */}
            <Animated.View
                entering={FadeInDown.delay(200)}
                style={styles.evidenceCard}
            >
                <View style={styles.evidenceHeader}>
                    <ShieldAlert size={20} color="#d97706" />
                    <Text style={styles.evidenceTitle}>
                        {t('medications.evidence_title')}
                    </Text>
                </View>
                <Text style={styles.evidenceText}>
                    {t('medications.evidence_description')}
                </Text>
            </Animated.View>

            {/* Search Bar */}
            <Animated.View
                entering={FadeInDown.delay(300)}
                style={styles.searchContainerShadow}
            >
                <View style={styles.searchContainer}>
                    <Search size={20} color="#64748b" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder={t('common.search_placeholder')}
                        placeholderTextColor="#94a3b8"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        autoCorrect={false}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={clearSearch} hitSlop={10}>
                            <X size={20} color="#94a3b8" />
                        </TouchableOpacity>
                    )}
                </View>
            </Animated.View>

            {/* Medication List */}
            <Animated.View entering={FadeInDown.delay(400)} style={{ flex: 1 }}>
                {filteredSections.length === 0 ? (
                    <Animated.View entering={FadeIn} style={styles.emptyState}>
                        <View style={styles.emptyIconCircle}>
                            <FileSearch size={32} color="#cbd5e1" />
                        </View>
                        <Text style={styles.emptyText}>{t('common.no_results')}</Text>
                        <Text style={styles.emptySubtext}>
                            Try checking spelling or searching for the generic name.
                        </Text>
                    </Animated.View>
                ) : (
                    <SectionList
                        sections={filteredSections}
                        keyExtractor={(item, index) => item.name + index}
                        renderItem={renderMedItem}
                        renderSectionHeader={renderSectionHeader}
                        scrollEnabled={false}
                        stickySectionHeadersEnabled={false}
                        contentContainerStyle={{ paddingBottom: 20 }}
                    />
                )}
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 8,
        flex: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#0f172a',
        marginBottom: 6,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 15,
        color: '#64748b',
        marginBottom: 20,
        lineHeight: 22,
    },
    evidenceCard: {
        backgroundColor: '#fffbeb',
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#fde68a',
    },
    evidenceHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 6,
    },
    evidenceTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#92400e',
    },
    evidenceText: {
        fontSize: 14,
        color: '#78350f',
        lineHeight: 20,
    },
    searchContainerShadow: {
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 4,
        backgroundColor: 'white',
        borderRadius: 16,
        marginBottom: 20,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 12,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#0f172a',
        height: 24, // Fix for text input height issue
    },
    sectionHeader: {
        paddingHorizontal: 4,
        paddingVertical: 10,
        marginTop: 8,
        marginBottom: 4,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '800',
        textTransform: 'uppercase',
        letterSpacing: 1.0,
    },
    medCard: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 10,
        borderLeftWidth: 4,
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    medCardRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    medIconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    medName: {
        flex: 1,
        fontSize: 15,
        fontWeight: '600',
        color: '#1e293b',
        marginLeft: 12,
    },
    chevronBox: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#f8fafc',
        justifyContent: 'center',
        alignItems: 'center',
    },
    instructionBox: {
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#f1f5f9',
        gap: 4,
    },
    holdLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: '#64748b',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    instructionText: {
        fontSize: 15,
        color: '#0f172a',
        fontWeight: '600',
    },
    emptyState: {
        padding: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyIconCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#f1f5f9',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    emptyText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: 6,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#64748b',
        textAlign: 'center',
    },
});
