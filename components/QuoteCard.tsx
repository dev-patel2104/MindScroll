import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '../data/cards';
import { CATEGORIES } from '../data/categories';
import { Colors, Typography, Spacing } from '../constants/theme';
import CategoryBadge from './CategoryBadge';

const { width, height } = Dimensions.get('window');

interface Props {
  card: Card;
  isFirst?: boolean;
}

export default function QuoteCard({ card }: Props) {
  const category = CATEGORIES[card.category];
  const gradient = category?.gradient ?? ['#1A1A1A', '#0D0D0D'];
  const accent = category?.accent ?? '#888';

  return (
    <LinearGradient colors={gradient} style={styles.container}>
      {/* Decorative quotation mark */}
      <Text style={[styles.bigQuote, { color: accent + '20' }]}>"</Text>

      <View style={styles.content}>
        <CategoryBadge categoryId={card.category} />

        <View style={styles.quoteBlock}>
          <Text style={styles.quoteText}>"{card.content}"</Text>
        </View>

        <View style={styles.attribution}>
          <View style={[styles.divider, { backgroundColor: accent }]} />
          <Text style={[styles.author, { color: accent }]}>
            {card.author ?? 'Unknown'}
          </Text>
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
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing['3xl'],
  },
  bigQuote: {
    position: 'absolute',
    top: 60,
    left: 24,
    fontSize: 180,
    fontFamily: Typography.fonts.display,
    lineHeight: 180,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: Spacing.lg,
  },
  quoteBlock: {
    marginTop: Spacing.lg,
  },
  quoteText: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    color: Colors.text.primary,
    lineHeight: Typography.sizes['2xl'] * 1.5,
    fontStyle: 'italic',
  },
  attribution: {
    marginTop: Spacing.xl,
    gap: Spacing.xs,
  },
  divider: {
    width: 32,
    height: 2,
    marginBottom: Spacing.sm,
    borderRadius: 1,
  },
  author: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.bold,
    letterSpacing: 0.8,
  },
  source: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.sm,
    color: Colors.text.secondary,
    fontStyle: 'italic',
  },
  year: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
  },
});
