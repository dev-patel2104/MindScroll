import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useUserStore } from '../store/userStore';
import { useFeedStore } from '../store/feedStore';
import { ONBOARDING_TOPICS } from '../data/categories';
import { CategoryId } from '../data/categories';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';

const { width, height } = Dimensions.get('window');
const MIN_SELECTIONS = 3;

export default function OnboardingScreen() {
  const router = useRouter();
  const setInterests = useUserStore((s) => s.setInterests);
  const completeOnboarding = useUserStore((s) => s.completeOnboarding);
  const initFeed = useFeedStore((s) => s.initFeed);

  const [selected, setSelected] = useState<Set<CategoryId>>(new Set());
  const [step, setStep] = useState(0); // 0 = welcome, 1 = picker, 2 = done
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const fadeTransition = (toStep: number) => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      setStep(toStep);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });
  };

  const toggleTopic = (id: CategoryId) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleFinish = () => {
    const interests = Array.from(selected) as CategoryId[];
    setInterests(interests);
    completeOnboarding();
    initFeed(interests);
    router.replace('/');
  };

  const canContinue = selected.size >= MIN_SELECTIONS;

  return (
    <LinearGradient colors={['#0D0D1A', '#0D0D0D']} style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {step === 0 && <WelcomeStep onNext={() => fadeTransition(1)} />}
          {step === 1 && (
            <PickerStep
              selected={selected}
              onToggle={toggleTopic}
              canContinue={canContinue}
              onNext={() => fadeTransition(2)}
            />
          )}
          {step === 2 && (
            <DoneStep selected={selected} onFinish={handleFinish} />
          )}
        </Animated.View>
      </SafeAreaView>
    </LinearGradient>
  );
}

function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <View style={styles.stepContainer}>
      <View style={styles.logoArea}>
        <Text style={styles.logoMark}>M</Text>
        <Text style={styles.appName}>MindScroll</Text>
        <Text style={styles.tagline}>Replace doomscrolling with wisdom</Text>
      </View>

      <View style={styles.featureList}>
        {[
          { emoji: '📚', text: 'Curated knowledge cards' },
          { emoji: '🔖', text: 'Save what resonates' },
          { emoji: '📈', text: 'Track your reading streak' },
          { emoji: '🎯', text: 'Personalised to your interests' },
        ].map((f, i) => (
          <View key={i} style={styles.featureRow}>
            <Text style={styles.featureEmoji}>{f.emoji}</Text>
            <Text style={styles.featureText}>{f.text}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={onNext} activeOpacity={0.85}>
        <Text style={styles.primaryButtonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

function PickerStep({
  selected,
  onToggle,
  canContinue,
  onNext,
}: {
  selected: Set<CategoryId>;
  onToggle: (id: CategoryId) => void;
  canContinue: boolean;
  onNext: () => void;
}) {
  return (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>What do you want to learn?</Text>
      <Text style={styles.stepSubtitle}>
        Pick at least {MIN_SELECTIONS} topics · Your feed will be tailored to these
      </Text>

      <ScrollView
        contentContainerStyle={styles.topicGrid}
        showsVerticalScrollIndicator={false}
      >
        {ONBOARDING_TOPICS.map((topic) => {
          const isSelected = selected.has(topic.id);
          return (
            <TouchableOpacity
              key={topic.id}
              style={[
                styles.topicCard,
                isSelected && styles.topicCardSelected,
              ]}
              onPress={() => onToggle(topic.id)}
              activeOpacity={0.75}
            >
              <Text style={styles.topicEmoji}>{topic.emoji}</Text>
              <Text style={[styles.topicLabel, isSelected && styles.topicLabelSelected]}>
                {topic.label}
              </Text>
              {isSelected && <View style={styles.checkDot} />}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.bottomBar}>
        <Text style={styles.selectionCount}>
          {selected.size} selected{canContinue ? ' ✓' : ` (need ${MIN_SELECTIONS - selected.size} more)`}
        </Text>
        <TouchableOpacity
          style={[styles.primaryButton, !canContinue && styles.disabledButton]}
          onPress={onNext}
          disabled={!canContinue}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>Continue →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function DoneStep({
  selected,
  onFinish,
}: {
  selected: Set<CategoryId>;
  onFinish: () => void;
}) {
  return (
    <View style={[styles.stepContainer, styles.centeredStep]}>
      <Text style={styles.doneEmoji}>🎉</Text>
      <Text style={styles.doneTitle}>You're all set!</Text>
      <Text style={styles.doneSubtitle}>
        Your feed is ready with{' '}
        <Text style={styles.doneHighlight}>{selected.size} topics</Text>. Swipe up to explore knowledge.
      </Text>
      <TouchableOpacity style={styles.primaryButton} onPress={onFinish} activeOpacity={0.85}>
        <Text style={styles.primaryButtonText}>Start Reading</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  stepContainer: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing['2xl'],
    paddingBottom: Spacing.xl,
  },
  centeredStep: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.lg,
  },

  // Welcome
  logoArea: {
    alignItems: 'center',
    marginTop: Spacing['2xl'],
    marginBottom: Spacing['3xl'],
  },
  logoMark: {
    fontFamily: Typography.fonts.display,
    fontSize: 72,
    color: Colors.text.primary,
    lineHeight: 80,
    fontWeight: Typography.weights.bold,
  },
  appName: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    color: Colors.text.primary,
    fontWeight: Typography.weights.bold,
    letterSpacing: 2,
  },
  tagline: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.secondary,
    marginTop: Spacing.sm,
  },
  featureList: {
    gap: Spacing.md,
    marginBottom: Spacing['3xl'],
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  featureEmoji: {
    fontSize: 22,
    width: 32,
    textAlign: 'center',
  },
  featureText: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.md,
    color: Colors.text.secondary,
  },

  // Picker
  stepTitle: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    color: Colors.text.primary,
    fontWeight: Typography.weights.bold,
    marginBottom: Spacing.sm,
  },
  stepSubtitle: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.secondary,
    marginBottom: Spacing.xl,
    lineHeight: 22,
  },
  topicGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    paddingBottom: 140,
  },
  topicCard: {
    width: (width - Spacing.xl * 2 - Spacing.sm * 2) / 3,
    aspectRatio: 1,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.xs,
    position: 'relative',
  },
  topicCardSelected: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderColor: Colors.text.secondary,
  },
  topicEmoji: {
    fontSize: 28,
  },
  topicLabel: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  topicLabelSelected: {
    color: Colors.text.primary,
  },
  checkDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.text.primary,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.md,
    backgroundColor: 'rgba(13,13,13,0.95)',
    gap: Spacing.sm,
  },
  selectionCount: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.sm,
    color: Colors.text.muted,
    textAlign: 'center',
  },

  // Done
  doneEmoji: {
    fontSize: 64,
  },
  doneTitle: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    color: Colors.text.primary,
    fontWeight: Typography.weights.bold,
  },
  doneSubtitle: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.md,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 26,
    paddingHorizontal: Spacing.md,
  },
  doneHighlight: {
    color: Colors.text.primary,
    fontWeight: Typography.weights.bold,
  },

  // Shared
  primaryButton: {
    backgroundColor: Colors.text.primary,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  primaryButtonText: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.base,
    color: Colors.black,
    fontWeight: Typography.weights.bold,
    letterSpacing: 0.5,
  },
  disabledButton: {
    opacity: 0.35,
  },
});
