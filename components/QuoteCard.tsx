import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '../data/cards';
import { CATEGORIES } from '../data/categories';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';
import CategoryBadge from './CategoryBadge';

const { width, height } = Dimensions.get('window');

interface Props {
  card: Card;
}

export default function QuoteCard({ card }: Props) {
  const category = CATEGORIES[card.category];
  const gradient = category?.gradient ?? ['#1A1015', '#0D0D1A'];
  const accent = category?.accent ?? '#B8A0D4';

  return (
    <LinearGradient colors={gradient} style={styles.container}>
      <View style={styles.inner}>
        <CategoryBadge categoryId={card.category} />

        <View style={styles.quoteBlock}>
          <Text style={[styles.openQuote, { color: accent + '40' }]}>"</Text>
          <Text style={styles.quoteText}>{card.content}</Text>
          <Text style={[styles.closeQuote, { color: accent + '40' }]}>"</Text>
        </View>

        <View style={[styles.attribution, { borderTopColor: accent + '30' }]}>
          {card.author && (
            <Text style={[styles.author, { color: accent }]}>{card.author}</Text>
          )}
          {card.source && (
            <Text style={styles.source}>{card.source}</Text>
          )}
          {card.year && (
            <Text style={styles.year}>{card.year}</Text>
          )}
        </View>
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
    gap: Spacing.xl,
  },
  quoteBlock: {
    gap: Spacing.xs,
  },
  openQuote: {
    fontFamily: Typography.fonts.display,
    fontSize: 80,
    lineHeight: 60,
    fontWeight: Typography.weights.bold,
  },
  quoteText: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.medium,
    color: Colors.text.primary,
    lineHeight: Typography.sizes['2xl'] * Typography.lineHeights.normal,
    fontStyle: 'italic',
  },
  closeQuote: {
    fontFamily: Typography.fonts.display,
    fontSize: 80,
    lineHeight: 40,
    fontWeight: Typography.weights.bold,
    textAlign: 'right',
  },
  attribution: {
    borderTopWidth: 1,
    paddingTop: Spacing.lg,
    gap: 4,
  },
  author: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
    letterSpacing: 0.5,
  },
  source: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.sm,
    color: Colors.text.secondary,
  },
  year: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
  },
});
