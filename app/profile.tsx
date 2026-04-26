import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useUserStore } from '../store/userStore';
import { useFeedStore } from '../store/feedStore';
import { ONBOARDING_TOPICS, CATEGORIES, CategoryId } from '../data/categories';
import { useReadProgress } from '../hooks/useReadProgress';
import ProgressRing from '../components/ProgressRing';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';

const DAILY_GOAL_OPTIONS = [5, 10, 15, 20, 30];

export default function ProfileScreen() {
  const interests = useUserStore((s) => s.interests);
  const setInterests = useUserStore((s) => s.setInterests);
  const darkMode = useUserStore((s) => s.darkMode);
  const setDarkMode = useUserStore((s) => s.setDarkMode);
  const bookmarks = useUserStore((s) => s.bookmarks);
  const initFeed = useFeedStore((s) => s.initFeed);

  const {
    dailyRead,
    dailyGoal,
    setDailyGoal,
    progress,
    streakDays,
    totalRead,
    goalReached,
  } = useReadProgress();

  const [showGoalPicker, setShowGoalPicker] = useState(false);

  const toggleInterest = (id: CategoryId) => {
    const next = interests.includes(id)
      ? interests.filter((i) => i !== id)
      : [...interests, id];
    setInterests(next);
    initFeed(next);
  };

  // Top category from readHistory (simple approximation)
  const topCategory = interests[0]
    ? CATEGORIES[interests[0]]?.label ?? '—'
    : '—';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>You</Text>
        </View>

        {/* Stats row */}
        <View style={styles.statsGrid}>
          <StatCard label="Total Read" value={totalRead.toString()} icon="library" />
          <StatCard label="Day Streak" value={`${streakDays}🔥`} icon="flame" />
          <StatCard label="Saved" value={bookmarks.length.toString()} icon="bookmark" />
        </View>

        {/* Daily goal ring */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Daily Goal</Text>
            <TouchableOpacity onPress={() => setShowGoalPicker(!showGoalPicker)}>
              <Text style={styles.editLink}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.goalRow}>
            <ProgressRing
              progress={progress}
              size={90}
              color={goalReached ? Colors.accents.finance : Colors.accents.motivation}
              label={`${dailyRead}`}
              sublabel={`/ ${dailyGoal}`}
            />
            <View style={styles.goalText}>
              <Text style={styles.goalStatus}>
                {goalReached
                  ? '✓ Goal reached today!'
                  : `${dailyGoal - dailyRead} more to hit your goal`}
              </Text>
              <Text style={styles.goalSub}>
                {Math.round(progress * 100)}% complete
              </Text>
            </View>
          </View>

          {showGoalPicker && (
            <View style={styles.goalPicker}>
              {DAILY_GOAL_OPTIONS.map((g) => (
                <TouchableOpacity
                  key={g}
                  style={[
                    styles.goalOption,
                    dailyGoal === g && styles.goalOptionActive,
                  ]}
                  onPress={() => {
                    setDailyGoal(g);
                    setShowGoalPicker(false);
                  }}
                >
                  <Text
                    style={[
                      styles.goalOptionText,
                      dailyGoal === g && styles.goalOptionTextActive,
                    ]}
                  >
                    {g}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Interests */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Topics</Text>
          <Text style={styles.sectionSubtitle}>Toggle topics to personalise your feed</Text>
          <View style={styles.topicGrid}>
            {ONBOARDING_TOPICS.map((topic) => {
              const isActive = interests.includes(topic.id);
              const cat = CATEGORIES[topic.id];
              return (
                <TouchableOpacity
                  key={topic.id}
                  style={[
                    styles.topicChip,
                    isActive && { borderColor: cat.accent, backgroundColor: cat.accent + '15' },
                  ]}
                  onPress={() => toggleInterest(topic.id)}
                  activeOpacity={0.75}
                >
                  <Text style={styles.topicEmoji}>{topic.emoji}</Text>
                  <Text style={[styles.topicLabel, isActive && { color: cat.accent }]}>
                    {topic.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="moon" size={18} color={Colors.text.secondary} />
              <Text style={styles.settingLabel}>Dark Mode</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: Colors.border, true: Colors.text.muted }}
              thumbColor={Colors.text.primary}
            />
          </View>
        </View>

        {/* About */}
        <View style={[styles.section, styles.aboutSection]}>
          <Text style={styles.aboutText}>MindScroll v1.0</Text>
          <Text style={styles.aboutSubtext}>
            Replace doomscrolling with knowledge.
          </Text>
        </View>

        <View style={{ height: Spacing['2xl'] }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <View style={styles.statCard}>
      <Ionicons name={icon as any} size={18} color={Colors.text.secondary} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    color: Colors.text.primary,
    fontWeight: Typography.weights.bold,
  },

  // Stats
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statValue: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xl,
    color: Colors.text.primary,
    fontWeight: Typography.weights.bold,
  },
  statLabel: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
    textAlign: 'center',
  },

  // Section
  section: {
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.base,
    color: Colors.text.primary,
    fontWeight: Typography.weights.bold,
    letterSpacing: 0.5,
  },
  sectionSubtitle: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.sm,
    color: Colors.text.muted,
    marginTop: -Spacing.sm,
  },
  editLink: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.sm,
    color: Colors.text.secondary,
    letterSpacing: 0.3,
  },

  // Daily goal
  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xl,
  },
  goalText: {
    flex: 1,
    gap: Spacing.xs,
  },
  goalStatus: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.primary,
    lineHeight: 22,
  },
  goalSub: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
  },
  goalPicker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  goalOption: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  goalOptionActive: {
    backgroundColor: Colors.text.muted + '30',
    borderColor: Colors.text.secondary,
  },
  goalOptionText: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.base,
    color: Colors.text.muted,
  },
  goalOptionTextActive: {
    color: Colors.text.primary,
  },

  // Topics
  topicGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  topicChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 4,
  },
  topicEmoji: {
    fontSize: 14,
  },
  topicLabel: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
    letterSpacing: 0.3,
  },

  // Settings
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  settingLabel: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.secondary,
  },

  // About
  aboutSection: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  aboutText: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.sm,
    color: Colors.text.muted,
    letterSpacing: 0.5,
  },
  aboutSubtext: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.sm,
    color: Colors.text.muted,
    fontStyle: 'italic',
  },
});
