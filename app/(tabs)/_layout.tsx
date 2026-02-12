import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';
import { Home, Shield, Stethoscope, BookOpen } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
    const { t } = useTranslation();
    const activeColor = '#003366';
    const inactiveColor = '#94a3b8';

    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: activeColor,
                tabBarInactiveTintColor: inactiveColor,
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#ffffff',
                    borderTopWidth: 0,
                    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
                    paddingTop: 8,
                    height: Platform.OS === 'ios' ? 88 : 64,
                    shadowColor: '#0f172a',
                    shadowOffset: { width: 0, height: -4 },
                    shadowOpacity: 0.08,
                    shadowRadius: 12,
                    elevation: 12,
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '700',
                    letterSpacing: 0.3,
                },
                tabBarIconStyle: {
                    marginBottom: -2,
                },
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: t('tabs.home'),
                    tabBarIcon: ({ color }) => <Home size={22} color={color} strokeWidth={2.2} />,
                }}
            />
            <Tabs.Screen
                name="prevention"
                options={{
                    title: t('tabs.prevention'),
                    tabBarIcon: ({ color }) => <Shield size={22} color={color} strokeWidth={2.2} />,
                }}
            />
            <Tabs.Screen
                name="screening"
                options={{
                    title: t('tabs.screening'),
                    tabBarIcon: ({ color }) => <Stethoscope size={22} color={color} strokeWidth={2.2} />,
                }}
            />
            <Tabs.Screen
                name="resources"
                options={{
                    title: t('tabs.resources'),
                    tabBarIcon: ({ color }) => <BookOpen size={22} color={color} strokeWidth={2.2} />,
                }}
            />
            {/* Hide healthy.tsx from tab bar — content merged into Prevention */}
            <Tabs.Screen
                name="healthy"
                options={{
                    href: null,
                }}
            />
        </Tabs>
    );
}
