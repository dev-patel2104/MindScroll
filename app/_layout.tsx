import React, { useEffect } from 'react';
import { Tabs } from 'expo-router';
import { Platform, StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { useUserStore } from '../store/userStore';
import { useFeedStore } from '../store/feedStore';
import { Colors, Typography } from '../constants/theme';

export default function RootLayout() {
  const hydrate = useUserStore((s) => s.hydrate);
  const interests = useUserStore((s) => s.interests);
  const initFeed = useFeedStore((s) => s.initFeed);

  useEffect(() => {
    hydrate().then(() => {
      const { interests: loadedInterests } = useUserStore.getState();
      initFeed(loadedInterests);
    });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: Colors.background }}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: Colors.surface,
            borderTopColor: Colors.border,
            borderTopWidth: 1,
            height: Platform.OS === 'ios' ? 84 : 64,
            paddingBottom: Platform.OS === 'ios' ? 24 : 8,
            paddingTop: 8,
          },
          tabBarActiveTintColor: Colors.text.primary,
          tabBarInactiveTintColor: Colors.text.muted,
          tabBarLabelStyle: {
            fontFamily: Typography.fonts.mono,
            fontSize: 10,
            letterSpacing: 0.5,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Feed',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="saved"
          options={{
            title: 'Saved',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="bookmark" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'You',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="onboarding"
          options={{
            href: null, // hide from tab bar
          }}
        />
      </Tabs>
    </GestureHandlerRootView>
  );
}
