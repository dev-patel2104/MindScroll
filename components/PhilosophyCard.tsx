import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../data/cards';
import { CATEGORIES } from '../data/categories';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';
import CategoryBadge from './CategoryBadge';

const { width, height } = Dimensions.get('window');

interface Props {
  card: Card;
}

export default function PhilosophyCard({ card }: Props) {
  const category = CATEGORIES[card.category];
  const gradient = category?.gradient ?? ['#1A1040', '#0D1B4B'];
  const accent = category?.accent ?? '#6B7FD4';

  return (
    <LinearGradient colors={gradient} style={styles.container}>
      <View style={styles.inner}>
        {/* Thinker header */}
        <View style={styles.header}>
          <CategoryBadge categoryId={card.category} />
          <View style={[styles.portraitPlaceholder, { borderColor: accent + '60' }]}>
            <Ionicons name="person" size={28} color={accent + '80'} />
          </View>
        </View>

        {/* Concept title */}
        <View style={styles.conceptBlock}>
          <Text style={[styles.conceptTitle, { color: accent }]}>
            {card.concept}
          </Text>
          {card.thinker && (
            <Text style={styles.thinker}>— {card.thinker}</Text>
          )}
        </View>

        {/* Content */}
        <Text style={styles.content}>{card.content}</Text>

        {/* Reflection prompt */}
        {card.reflection && (
          <View style={[styles.reflectionBox, { borderLeftColor: accent }]}>
            <Text style={[styles.reflectionLabel, { color: accent }]}>
              REFLECT
            </Text>
            <Text style={styles.reflection}>{card.reflection}</Text>
          </View>
        )}

        {/* Source */}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  portraitPlaceholder: {
    width: 52,
    height: 52,
    borderRadius: Radius.full,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  conceptBlock: {
    gap: Spacing.xs,
  },
  conceptTitle: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['3xl'],
    fontWeight: Typography.weights.bold,
    lineHeight: Typography.sizes['3xl'] * 1.2,
  },
  thinker: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.sm,
    color: Colors.text.secondary,
    letterSpacing: 0.5,
  },
  content: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.md,
    color: Colors.text.accent,
    lineHeight: Typography.sizes.md * 1.7,
  },
  reflectionBox: {
    borderLeftWidth: 2,
    paddingLeft: Spacing.md,
    gap: Spacing.xs,
  },
  reflectionLabel: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    letterSpacing: 1.5,
  },
  reflection: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.secondary,
    fontStyle: 'italic',
    lineHeight: Typography.sizes.base * 1.6,
  },
  source: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
    marginTop: Spacing.sm,
  },
});
