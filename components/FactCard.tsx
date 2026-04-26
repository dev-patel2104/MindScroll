import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '../data/cards';
import { CATEGORIES } from '../data/categories';
import { Colors, Typography, Spacing } from '../constants/theme';
import CategoryBadge from './CategoryBadge';

const { width, height } = Dimensions.get('window');

interface Props {
  card: Card;
}

export default function FactCard({ card }: Props) {
  const category = CATEGORIES[card.category];
  const gradient = category?.gradient ?? ['#0A1628', '#0D1F3C'];
  const accent = category?.accent ?? '#4A9EFF';

  return (
    <LinearGradient colors={gradient} style={styles.container}>
      <View style={styles.inner}>
        <CategoryBadge categoryId={card.category} />

        {card.headline && (
          <Text style={styles.headline}>{card.headline}</Text>
        )}

        {card.statistic && (
          <View style={[styles.statisticBlock, { borderLeftColor: accent }]}>
            <Text style={[styles.statistic, { color: accent }]}>{card.statistic}</Text>
          </View>
        )}

        <Text style={styles.content}>{card.content}</Text>

        {card.explanation && (
          <View style={[styles.explanationBox, { backgroundColor: accent + '12', borderColor: accent + '30' }]}>
            <Text style={[styles.explanationLabel, { color: accent }]}>CONTEXT</Text>
            <Text style={styles.explanation}>{card.explanation}</Text>
          </View>
        )}

        {card.source && (
          <Text style={styles.source}>{card.source}</Text>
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
  headline: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.bold,
    color: Colors.text.primary,
    lineHeight: Typography.sizes['2xl'] * Typography.lineHeights.tight,
  },
  statisticBlock: {
    borderLeftWidth: 3,
    paddingLeft: Spacing.md,
  },
  statistic: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes['3xl'],
    fontWeight: Typography.weights.extrabold,
    letterSpacing: -1,
  },
  content: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.md,
    color: Colors.text.accent,
    lineHeight: Typography.sizes.md * Typography.lineHeights.relaxed,
  },
  explanationBox: {
    borderWidth: 1,
    borderRadius: 10,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  explanationLabel: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    letterSpacing: 1.5,
  },
  explanation: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.secondary,
    lineHeight: Typography.sizes.base * Typography.lineHeights.relaxed,
  },
  source: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
  },
});
