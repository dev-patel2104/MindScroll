import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '../data/cards';
import { CATEGORIES } from '../data/categories';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';
import CategoryBadge from './CategoryBadge';

const { width, height } = Dimensions.get('window');

interface Props {
  card: Card;
}

export default function FactCard({ card }: Props) {
  const category = CATEGORIES[card.category];
  const gradient = category?.gradient ?? ['#1A1A1A', '#0D0D0D'];
  const accent = category?.accent ?? '#888';

  return (
    <LinearGradient colors={gradient} style={styles.container}>
      <View style={styles.inner}>
        <CategoryBadge categoryId={card.category} />

        {/* Statistic */}
        {card.statistic && (
          <View style={[styles.statContainer, { borderColor: accent + '40' }]}>
            <Text style={[styles.statistic, { color: accent }]}>
              {card.statistic}
            </Text>
          </View>
        )}

        {/* Headline */}
        <Text style={styles.headline}>{card.headline ?? card.title}</Text>

        {/* Body */}
        <Text style={styles.body}>{card.content}</Text>

        {/* Explanation callout */}
        {card.explanation && (
          <View style={[styles.explanationBox, { backgroundColor: accent + '12' }]}>
            <Text style={[styles.explanationText, { color: Colors.text.accent }]}>
              {card.explanation}
            </Text>
          </View>
        )}

        {/* Source tag */}
        {card.source && (
          <View style={styles.sourceRow}>
            <View style={[styles.sourceDot, { backgroundColor: accent }]} />
            <Text style={styles.sourceText}>{card.source}</Text>
          </View>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    height,
    justifyContent: 'center',
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing['3xl'],
    gap: Spacing.lg,
  },
  statContainer: {
    borderWidth: 1,
    borderRadius: Radius.md,
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  statistic: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes['3xl'],
    fontWeight: Typography.weights.extrabold,
    letterSpacing: -1,
  },
  headline: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    color: Colors.text.primary,
    fontWeight: Typography.weights.bold,
    lineHeight: Typography.sizes['2xl'] * 1.25,
  },
  body: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.md,
    color: Colors.text.accent,
    lineHeight: Typography.sizes.md * 1.7,
  },
  explanationBox: {
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  explanationText: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    lineHeight: Typography.sizes.base * 1.6,
    fontStyle: 'italic',
  },
  sourceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  sourceDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  sourceText: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
  },
});
