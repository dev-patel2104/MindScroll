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

export default function LessonCard({ card }: Props) {
  const category = CATEGORIES[card.category];
  const gradient = category?.gradient ?? ['#1A1A1A', '#2A2520'];
  const accent = category?.accent ?? '#C4B5A0';

  return (
    <LinearGradient colors={gradient} style={styles.container}>
      <View style={styles.inner}>
        <CategoryBadge categoryId={card.category} />

        {card.title && (
          <Text style={styles.title}>{card.title}</Text>
        )}

        <Text style={styles.content}>{card.content}</Text>

        {card.points && card.points.length > 0 && (
          <View style={styles.pointsList}>
            {card.points.map((point, i) => (
              <View key={i} style={styles.pointRow}>
                <View style={[styles.dot, { backgroundColor: accent }]} />
                <Text style={styles.pointText}>{point}</Text>
              </View>
            ))}
          </View>
        )}

        {card.takeaway && (
          <View style={[styles.takeawayBox, { borderColor: accent + '40', backgroundColor: accent + '10' }]}>
            <Text style={[styles.takeawayLabel, { color: accent }]}>TAKEAWAY</Text>
            <Text style={styles.takeawayText}>{card.takeaway}</Text>
          </View>
        )}

        <View style={styles.footer}>
          {card.author && (
            <Text style={[styles.author, { color: accent }]}>{card.author}</Text>
          )}
          {card.source && (
            <Text style={styles.source}>{card.source}</Text>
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
    gap: Spacing.lg,
  },
  title: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.bold,
    color: Colors.text.primary,
    lineHeight: Typography.sizes['2xl'] * Typography.lineHeights.tight,
  },
  content: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.md,
    color: Colors.text.accent,
    lineHeight: Typography.sizes.md * Typography.lineHeights.relaxed,
  },
  pointsList: {
    gap: Spacing.sm,
  },
  pointRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 999,
    marginTop: 7,
    flexShrink: 0,
  },
  pointText: {
    flex: 1,
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.secondary,
    lineHeight: Typography.sizes.base * Typography.lineHeights.relaxed,
  },
  takeawayBox: {
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  takeawayLabel: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    letterSpacing: 1.5,
  },
  takeawayText: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.primary,
    lineHeight: Typography.sizes.base * Typography.lineHeights.relaxed,
    fontStyle: 'italic',
  },
  footer: {
    gap: 4,
  },
  author: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
  },
  source: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
  },
});
