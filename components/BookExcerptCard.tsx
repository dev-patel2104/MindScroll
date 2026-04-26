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

export default function BookExcerptCard({ card }: Props) {
  const category = CATEGORIES[card.category];
  const gradient = category?.gradient ?? ['#1A1A1A', '#0D0D0D'];
  const accent = category?.accent ?? '#888';

  return (
    <LinearGradient colors={gradient} style={styles.container}>
      <View style={styles.inner}>
        {/* Book header */}
        <View style={styles.header}>
          <CategoryBadge categoryId={card.category} />
          <View style={[styles.bookSpine, { backgroundColor: accent + '30', borderLeftColor: accent }]}>
            <Text style={[styles.bookTitle, { color: accent }]} numberOfLines={2}>
              {card.bookTitle}
            </Text>
            <Text style={styles.bookAuthor}>{card.author}</Text>
          </View>
        </View>

        {/* Section title */}
        {card.title && (
          <Text style={styles.sectionTitle}>{card.title}</Text>
        )}

        {/* Main content */}
        <Text style={styles.content}>{card.content}</Text>

        {/* Highlighted excerpt */}
        {card.excerpt && (
          <View style={[styles.excerptBox, { borderLeftColor: accent }]}>
            <Text style={[styles.excerptQuote, { color: accent + 'CC' }]}>"</Text>
            <Text style={styles.excerpt}>{card.excerpt.replace(/^"/, '').replace(/"$/, '')}</Text>
          </View>
        )}

        {/* CTA */}
        <View style={[styles.ctaButton, { borderColor: accent + '60' }]}>
          <Text style={[styles.ctaText, { color: accent }]}>READ THE BOOK →</Text>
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
    gap: Spacing.lg,
  },
  header: {
    gap: Spacing.md,
  },
  bookSpine: {
    borderLeftWidth: 3,
    paddingLeft: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.xs,
  },
  bookTitle: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    fontStyle: 'italic',
    lineHeight: Typography.sizes.xl * 1.3,
  },
  bookAuthor: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.sm,
    color: Colors.text.secondary,
    letterSpacing: 0.3,
  },
  sectionTitle: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    color: Colors.text.primary,
    fontWeight: Typography.weights.bold,
    lineHeight: Typography.sizes['2xl'] * 1.2,
  },
  content: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.md,
    color: Colors.text.accent,
    lineHeight: Typography.sizes.md * 1.7,
  },
  excerptBox: {
    borderLeftWidth: 2,
    paddingLeft: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  excerptQuote: {
    fontFamily: Typography.fonts.display,
    fontSize: 48,
    lineHeight: 40,
    marginBottom: -8,
  },
  excerpt: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes.base,
    color: Colors.text.secondary,
    fontStyle: 'italic',
    lineHeight: Typography.sizes.base * 1.7,
  },
  ctaButton: {
    borderWidth: 1,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    alignSelf: 'flex-start',
    marginTop: Spacing.sm,
  },
  ctaText: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    letterSpacing: 1.5,
  },
});
