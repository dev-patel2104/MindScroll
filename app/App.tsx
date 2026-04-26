import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CardRenderer from '../components/CardRenderer';
import { Colors, Radius, Spacing, Typography } from '../constants/theme';
import { CARDS, getCardsByCategory } from '../data/cards';
import { CategoryId, ONBOARDING_TOPICS } from '../data/categories';

const { height } = Dimensions.get('window');


type Screen = 'home' | 'feed';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const openCategory = (id: CategoryId) => {
    setActiveCategory(id);
    setCurrentIndex(0);
    setScreen('feed');
  };

  const feedCards = activeCategory ? getCardsByCategory(activeCategory) : [];
  const activeMeta = activeCategory ? ONBOARDING_TOPICS.find((t) => t.id === activeCategory) : null;

  if (screen === 'feed') {
    return (
      <View style={styles.root}>
        <StatusBar style="light" />

        <TouchableOpacity style={styles.backBtn} onPress={() => setScreen('home')}>
          <Text style={styles.backBtnText}>← Back</Text>
        </TouchableOpacity>

        {feedCards.length > 0 && (
          <View style={styles.counter}>
            <Text style={styles.counterText}>
              {currentIndex + 1} / {feedCards.length}
            </Text>
          </View>
        )}

        {feedCards.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>{activeMeta?.emoji ?? '📚'}</Text>
            <Text style={styles.emptyTitle}>Coming soon</Text>
            <Text style={styles.emptyBody}>
              No cards yet for {activeMeta?.label}. Check back later.
            </Text>
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            data={feedCards}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <CardRenderer card={item} />}
            pagingEnabled
            showsVerticalScrollIndicator={false}
            snapToInterval={height}
            decelerationRate="fast"
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.y / height);
              setCurrentIndex(index);
            }}
          />
        )}
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.logo}>MindScroll</Text>
          <Text style={styles.tagline}>A daily feed of ideas worth knowing.</Text>
          <Text style={styles.description}>
            Scroll through bite-sized knowledge — quotes, philosophy, science, poetry, and more —
            curated to expand how you think, one card at a time.
          </Text>
        </View>

        {/* Category browser */}
        <Text style={styles.sectionLabel}>Browse by topic</Text>
        <View style={styles.categoryGrid}>
          {ONBOARDING_TOPICS.map((topic) => {
            const count = CARDS.filter((c) => c.category === topic.id).length;
            return (
              <TouchableOpacity
                key={topic.id}
                style={styles.categoryTile}
                onPress={() => openCategory(topic.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.tileEmoji}>{topic.emoji}</Text>
                <Text style={styles.tileLabel}>{topic.label}</Text>
                {count > 0 ? (
                  <Text style={styles.tileCount}>{count} cards</Text>
                ) : (
                  <Text style={styles.tileSoon}>soon</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Value props */}
        <View style={styles.pillarsRow}>
          {[
            { emoji: '📖', title: 'Read', body: 'Short-form knowledge you can finish in seconds' },
            { emoji: '🧠', title: 'Learn', body: 'Ideas from philosophy, science, history & more' },
            { emoji: '✨', title: 'Grow', body: 'Build a mental library one scroll at a time' },
          ].map((p) => (
            <View key={p.title} style={styles.pillar}>
              <Text style={styles.pillarEmoji}>{p.emoji}</Text>
              <Text style={styles.pillarTitle}>{p.title}</Text>
              <Text style={styles.pillarBody}>{p.body}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    padding: Spacing.lg,
    paddingTop: 72,
    paddingBottom: Spacing['3xl'],
  },

  // Hero
  hero: {
    marginBottom: Spacing['2xl'],
  },
  logo: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['4xl'],
    fontWeight: Typography.weights.extrabold,
    color: Colors.text.primary,
    letterSpacing: -1,
    marginBottom: Spacing.sm,
  },
  tagline: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.semibold,
    color: Colors.text.accent,
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: Typography.sizes.md,
    color: Colors.text.secondary,
    lineHeight: Typography.sizes.md * Typography.lineHeights.relaxed,
  },

  // Category grid
  sectionLabel: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.text.muted,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: Spacing.md,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing['2xl'],
  },
  categoryTile: {
    width: '30%',
    flexGrow: 1,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: 4,
  },
  tileEmoji: {
    fontSize: 22,
    marginBottom: 2,
  },
  tileLabel: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.text.primary,
  },
  tileCount: {
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
  },
  tileSoon: {
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
    fontStyle: 'italic',
  },

  // Value props
  pillarsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  pillar: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  pillarEmoji: {
    fontSize: Typography.sizes.xl,
    marginBottom: Spacing.xs,
  },
  pillarTitle: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    color: Colors.text.primary,
    marginBottom: 4,
  },
  pillarBody: {
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
    textAlign: 'center',
    lineHeight: Typography.sizes.xs * Typography.lineHeights.relaxed,
  },

  // Feed overlay
  backBtn: {
    position: 'absolute',
    top: 52,
    left: Spacing.lg,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
  },
  backBtnText: {
    color: Colors.text.primary,
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
  },
  counter: {
    position: 'absolute',
    top: 52,
    right: Spacing.lg,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
  },
  counterText: {
    color: Colors.text.muted,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.medium,
  },

  // Empty state
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.xl,
  },
  emptyEmoji: {
    fontSize: 48,
  },
  emptyTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.semibold,
    color: Colors.text.primary,
  },
  emptyBody: {
    fontSize: Typography.sizes.md,
    color: Colors.text.muted,
    textAlign: 'center',
    lineHeight: Typography.sizes.md * Typography.lineHeights.relaxed,
  },
});
