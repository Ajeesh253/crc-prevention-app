import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Linking,
    Platform,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
    ChevronDown,
    ChevronUp,
    Phone,
    Mail,
    Globe,
    MapPin,
    CheckSquare,
    Square,
    HelpCircle,
} from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import * as Haptics from 'expo-haptics';

interface FAQ {
    question: string;
    answer: string;
}

interface ChecklistSection {
    title: string;
    items: string[];
}

export default function ResourcesScreen() {
    const { t } = useTranslation();
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
    const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

    const faqs = t('resources.faqs', { returnObjects: true }) as FAQ[];
    const checklist = t('resources.checklist', { returnObjects: true }) as Record<
        string,
        ChecklistSection
    >;

    const toggleFaq = (index: number) => {
        setExpandedFaq((prev) => (prev === index ? null : index));
        if (Platform.OS !== 'web') Haptics.selectionAsync();
    };

    const toggleCheck = (key: string) => {
        setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    const checklistSections = ['seven_days', 'three_days', 'one_day', 'procedure_day'];

    const sectionEmojis: Record<string, string> = {
        seven_days: '📅',
        three_days: '🍽️',
        one_day: '💧',
        procedure_day: '🏥',
    };

    return (
        <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
            <View style={styles.content}>
                {/* Header */}
                <Animated.View entering={FadeInDown.delay(100)} style={styles.headerRow}>
                    <Text style={styles.headerEmoji}>📚</Text>
                    <Text style={styles.title}>{t('resources.title')}</Text>
                </Animated.View>

                {/* FAQs */}
                <Animated.View entering={FadeInDown.delay(200)} style={styles.sectionHeader}>
                    <HelpCircle size={20} color="#003366" />
                    <Text style={styles.sectionTitle}>{t('resources.faq_title')}</Text>
                </Animated.View>

                {faqs.map((faq, index) => (
                    <Animated.View
                        key={index}
                        entering={FadeInDown.delay(300 + index * 60).springify()}
                    >
                        <TouchableOpacity
                            style={[
                                styles.faqCard,
                                expandedFaq === index && styles.faqCardExpanded,
                            ]}
                            onPress={() => toggleFaq(index)}
                            activeOpacity={0.8}
                        >
                            <View style={styles.faqRow}>
                                <Text style={styles.faqNumber}>{index + 1}</Text>
                                <Text style={styles.faqQuestion}>{faq.question}</Text>
                                <View style={[
                                    styles.faqChevron,
                                    expandedFaq === index && { backgroundColor: '#003366' },
                                ]}>
                                    {expandedFaq === index ? (
                                        <ChevronUp size={16} color="#ffffff" />
                                    ) : (
                                        <ChevronDown size={16} color="#94a3b8" />
                                    )}
                                </View>
                            </View>
                            {expandedFaq === index && (
                                <Animated.View entering={FadeInDown.duration(200)}>
                                    <Text style={styles.faqAnswer}>{faq.answer}</Text>
                                </Animated.View>
                            )}
                        </TouchableOpacity>
                    </Animated.View>
                ))}

                {/* Checklist */}
                <Animated.View entering={FadeInDown.delay(600)} style={styles.sectionHeader}>
                    <CheckSquare size={20} color="#059669" />
                    <Text style={styles.sectionTitle}>{t('resources.checklist_title')}</Text>
                </Animated.View>

                {checklistSections.map((sectionKey, sIdx) => {
                    const section = checklist[sectionKey];
                    if (!section) return null;
                    return (
                        <Animated.View
                            key={sectionKey}
                            entering={FadeInDown.delay(700 + sIdx * 80).springify()}
                            style={styles.checklistCard}
                        >
                            <View style={styles.checklistTitleRow}>
                                <Text style={styles.checklistEmoji}>
                                    {sectionEmojis[sectionKey] || '📋'}
                                </Text>
                                <Text style={styles.checklistSectionTitle}>
                                    {section.title}
                                </Text>
                            </View>
                            {section.items.map((item, idx) => {
                                const itemKey = `${sectionKey}-${idx}`;
                                const isChecked = checkedItems[itemKey] || false;
                                return (
                                    <TouchableOpacity
                                        key={itemKey}
                                        style={styles.checkItem}
                                        onPress={() => toggleCheck(itemKey)}
                                        activeOpacity={0.7}
                                    >
                                        {isChecked ? (
                                            <CheckSquare size={20} color="#059669" />
                                        ) : (
                                            <Square size={20} color="#cbd5e1" />
                                        )}
                                        <Text
                                            style={[
                                                styles.checkText,
                                                isChecked && styles.checkTextDone,
                                            ]}
                                        >
                                            {item}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </Animated.View>
                    );
                })}

                {/* Contact Card */}
                <Animated.View
                    entering={FadeInDown.delay(900).springify()}
                    style={styles.contactCard}
                >
                    {/* Decorative circles */}
                    <View style={styles.contactDecor1} />
                    <View style={styles.contactDecor2} />
                    <Text style={styles.contactTitle}>{t('resources.contact_title')}</Text>
                    <Text style={styles.contactName}>{t('resources.contact.name')}</Text>

                    <TouchableOpacity
                        style={styles.contactRow}
                        onPress={() => Linking.openURL(`tel:${t('resources.contact.phone')}`)}
                    >
                        <View style={[styles.contactIconBox, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
                            <Phone size={16} color="#ffffff" />
                        </View>
                        <Text style={styles.contactText}>{t('resources.contact.phone')}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.contactRow}
                        onPress={() => Linking.openURL(`mailto:${t('resources.contact.email')}`)}
                    >
                        <View style={[styles.contactIconBox, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
                            <Mail size={16} color="#ffffff" />
                        </View>
                        <Text style={styles.contactText}>{t('resources.contact.email')}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.contactRow}
                        onPress={() => Linking.openURL(`https://${t('resources.contact.website')}`)}
                    >
                        <View style={[styles.contactIconBox, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
                            <Globe size={16} color="#ffffff" />
                        </View>
                        <Text style={styles.contactText}>{t('resources.contact.website')}</Text>
                    </TouchableOpacity>

                    <View style={styles.contactRow}>
                        <View style={[styles.contactIconBox, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
                            <MapPin size={16} color="#ffffff" />
                        </View>
                        <Text style={styles.contactText}>{t('resources.contact.address')}</Text>
                    </View>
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
        paddingBottom: 40,
    },
    // Header
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 20,
    },
    headerEmoji: {
        fontSize: 28,
        textShadowColor: 'rgba(0,0,0,0.15)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 4,
    },
    title: {
        fontSize: 26,
        fontWeight: '900',
        color: '#0f172a',
        letterSpacing: -0.5,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 14,
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0f172a',
    },
    // FAQ
    faqCard: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 16,
        marginBottom: 10,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#f8fafc',
    },
    faqCardExpanded: {
        borderColor: '#e0f2fe',
        backgroundColor: '#fafeff',
    },
    faqRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    faqNumber: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#f1f5f9',
        textAlign: 'center',
        lineHeight: 28,
        fontSize: 12,
        fontWeight: '800',
        color: '#64748b',
        marginRight: 10,
        overflow: 'hidden',
    },
    faqQuestion: {
        flex: 1,
        fontSize: 15,
        fontWeight: '600',
        color: '#0f172a',
        paddingRight: 8,
    },
    faqChevron: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#f8fafc',
        justifyContent: 'center',
        alignItems: 'center',
    },
    faqAnswer: {
        fontSize: 14,
        color: '#475569',
        lineHeight: 22,
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#f1f5f9',
    },
    // Checklist
    checklistCard: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#f8fafc',
    },
    checklistTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    checklistEmoji: {
        fontSize: 18,
    },
    checklistSectionTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: '#003366',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    checkItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 6,
    },
    checkText: {
        flex: 1,
        fontSize: 14,
        color: '#1e293b',
        lineHeight: 20,
    },
    checkTextDone: {
        textDecorationLine: 'line-through',
        color: '#94a3b8',
    },
    // Contact
    contactCard: {
        backgroundColor: '#003366',
        borderRadius: 24,
        padding: 24,
        marginTop: 24,
        position: 'relative',
        overflow: 'hidden',
        shadowColor: '#003366',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 10,
    },
    contactDecor1: {
        position: 'absolute',
        top: -40,
        right: -30,
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: 'rgba(255,255,255,0.06)',
    },
    contactDecor2: {
        position: 'absolute',
        bottom: -30,
        left: -20,
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255,255,255,0.04)',
    },
    contactTitle: {
        fontSize: 13,
        fontWeight: '800',
        color: 'rgba(255,255,255,0.6)',
        textTransform: 'uppercase',
        letterSpacing: 1.0,
        marginBottom: 6,
    },
    contactName: {
        fontSize: 18,
        fontWeight: '900',
        color: '#ffffff',
        marginBottom: 18,
        lineHeight: 24,
    },
    contactRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 8,
    },
    contactIconBox: {
        width: 38,
        height: 38,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    contactText: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        flex: 1,
    },
});
