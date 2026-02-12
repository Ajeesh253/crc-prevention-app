import type { VideoData } from '../components/features/Video/VideoPlayer';
export type { VideoData };

// ─── Video Catalog ──────────────────────────────────────────────────
// All videos organized by category with bilingual sources.
// Each video maps to files in /videos/english/ and /videos/spanish/

export const VIDEO_CATALOG: VideoData[] = [
    {
        id: 'crc_overview',
        titleKey: 'What is Colorectal Cancer?',
        descKey: 'Learn about colorectal cancer — what it is, how it develops, and why screening matters. Evidence-based overview from the American Cancer Society.',
        emoji: '🧬',
        color: '#6366f1',
        bgColor: '#eef2ff',
        borderColor: '#c7d2fe',
        durationLabel: '2:30',
        sourceEn: require('../videos/english/crc_en.mp4'),
        sourceEs: require('../videos/spanish/crc_es.mp4'),
        category: 'prevention',
    },
    {
        id: 'prevention_overview',
        titleKey: 'CRC Prevention Strategies',
        descKey: 'Evidence-based strategies to reduce your colorectal cancer risk. Covers lifestyle modifications, screening recommendations, and protective factors.',
        emoji: '🛡️',
        color: '#2563eb',
        bgColor: '#eff6ff',
        borderColor: '#bfdbfe',
        durationLabel: '5:45',
        sourceEn: require('../videos/english/prevention_video_en.mp4'),
        sourceEs: require('../videos/spanish/prevention_video_es.mp4'),
        category: 'prevention',
    },
    {
        id: 'colonoscopy',
        titleKey: 'Understanding Colonoscopy',
        descKey: 'A step-by-step guide to the colonoscopy procedure — preparation, what to expect during and after. Backed by ACS guidelines.',
        emoji: '🔬',
        color: '#059669',
        bgColor: '#ecfdf5',
        borderColor: '#a7f3d0',
        durationLabel: '6:15',
        sourceEn: require('../videos/english/colonoscopy_video_en.mp4'),
        sourceEs: require('../videos/spanish/colonoscopy_video_es.mp4'),
        category: 'screening',
    },
    {
        id: 'digestion',
        titleKey: 'How Digestion Works',
        descKey: 'Understand your digestive system and how it relates to colorectal health. Animated walkthrough of the GI tract.',
        emoji: '🫄',
        color: '#d97706',
        bgColor: '#fffbeb',
        borderColor: '#fcd34d',
        durationLabel: '8:20',
        sourceEn: require('../videos/english/digestion_video_en.mp4'),
        sourceEs: require('../videos/spanish/digestion_video_es.mp4'),
        category: 'general',
    },
    {
        id: 'fit_fobt',
        titleKey: 'FIT / FOBT Home Test',
        descKey: 'How to complete a Fecal Immunochemical Test (FIT) at home. Simple, non-invasive screening recommended annually.',
        emoji: '🧪',
        color: '#0891b2',
        bgColor: '#ecfeff',
        borderColor: '#a5f3fc',
        durationLabel: '1:45',
        sourceEn: require('../videos/english/fit_fobt_en.mp4'),
        sourceEs: require('../videos/spanish/fit_fobt_es.mp4'),
        category: 'screening',
    },
    {
        id: 'healthy_diet',
        titleKey: 'Eating for Prevention',
        descKey: 'How a plant-rich, fiber-forward diet can reduce your CRC risk by up to 43%. Based on WHO and WCRF research.',
        emoji: '🥗',
        color: '#16a34a',
        bgColor: '#f0fdf4',
        borderColor: '#86efac',
        durationLabel: '2:10',
        sourceEn: require('../videos/english/healthy_diet_en.mp4'),
        sourceEs: require('../videos/spanish/healthy_diet_es.mp4'),
        category: 'healthy',
    },
    {
        id: 'physical_activity',
        titleKey: 'Physical Activity & Cancer',
        descKey: 'Regular physical activity reduces CRC risk by 24%. Learn the recommended amounts and types of exercise.',
        emoji: '🏃',
        color: '#e11d48',
        bgColor: '#fff1f2',
        borderColor: '#fecdd3',
        durationLabel: '3:30',
        sourceEn: require('../videos/english/physical_activity_en.mp4'),
        sourceEs: require('../videos/spanish/physical_activity_es.mp4'),
        category: 'healthy',
    },
];

// Helper to get videos by category
export function getVideosByCategory(category: VideoData['category']): VideoData[] {
    return VIDEO_CATALOG.filter(v => v.category === category);
}

// Helper to get featured videos (for home page)
export function getFeaturedVideos(): VideoData[] {
    return VIDEO_CATALOG.slice(0, 4);
}
