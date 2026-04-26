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

export default function BookExcerptCard({ card }: Props) {
  const category = CATEGORIES[card.category];
  const gradient = category?.gradient ?? ['#1A1A1A', '#2A2520'];
  const accent = category?.accent ?? '#C4B5A0';

  return (
    <LinearGradient colors={gradient} style={styles.container}>
      <View style={styles.inner}>
        <View style={styles.bookMeta}>
          <CategoryBadge categoryId={card.category} />
          {card.bookTitle && (
            <Text style={[styles.bookTitle, { color: accent }]}>{card.bookTitle}</Text>
          )}
          {card.author && (
            <Text style={styles.bookAuthor}>{card.author}</Text>
          )}
        </View>

        {card.title && (
          <Text style={styles.chapterTitle}>{card.title}</Text>
        )}

        <Text style={styles.content}>{card.content}</Text>

        {card.excerpt && (
          <View style={[styles.excerptBlock, { borderLeftColor: accent }]}>
            <Text style={styles.excerptText}>{card.excerpt}</Text>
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
  bookMeta: {
    gap: Spacing.xs,
  },
  bookTitle: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.bold,
    lineHeight: Typography.sizes['2xl'] * Typography.lineHeights.tight,
    marginTop: Spacing.sm,
  },
  bookAuthor: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.sm,
    color: Colors.text.secondary,
    letterSpacing: 0.5,
  },
  chapterTitle: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.semibold,
    color: Colors.text.primary,
  },
  content: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.md,
    color: Colors.text.accent,
    lineHeight: Typography.sizes.md * Typography.lineHeights.relaxed,
  },
  excerptBlock: {
    borderLeftWidth: 2,
    paddingLeft: Spacing.md,
  },
  excerptText: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes.base,
    color: Colors.text.secondary,
    lineHeight: Typography.sizes.base * Typography.lineHeights.relaxed,
    fontStyle: 'italic',
  },
  source: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
  },
});
