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

export default function LessonCard({ card }: Props) {
  const category = CATEGORIES[card.category];
  const gradient = category?.gradient ?? ['#1A1A1A', '#2A2520'];
  const accent = category?.accent ?? '#C4B5A0';

  return (
    <LinearGradient colors={gradient} style={styles.container}>
      <View style={styles.inner}>
        <CategoryBadge categoryId={card.category} />

        {/* Title */}
        {card.title && (
          <Text style={styles.title}>{card.title}</Text>
        )}

        {/* Intro text */}
        <Text style={styles.content}>{card.content}</Text>

        {/* Points list */}
        {card.points && card.points.length > 0 && (
          <View style={styles.pointsList}>
            {card.points.map((point, i) => (
              <View key={i} style={styles.pointRow}>
                <View style={[styles.bullet, { backgroundColor: accent }]}>
                  <Text style={styles.bulletNumber}>{i + 1}</Text>
                </View>
                <Text style={styles.pointText}>{point}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Takeaway */}
        {card.takeaway && (
          <View style={[styles.takeawayBox, { borderColor: accent + '50' }]}>
            <Ionicons name="compass" size={14} color={accent} style={styles.takeawayIcon} />
            <Text style={[styles.takeawayLabel, { color: accent }]}>TAKEAWAY</Text>
            <Text style={styles.takeaway}>{card.takeaway}</Text>
          </View>
        )}

        {/* Author / Source */}
        {(card.author || card.source) && (
          <Text style={styles.attribution}>
            {card.author ? `— ${card.author}` : ''}{card.source ? `, ${card.source}` : ''}
          </Text>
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
    gap: Spacing.md,
  },
  title: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    color: Colors.text.primary,
    fontWeight: Typography.weights.bold,
    lineHeight: Typography.sizes['2xl'] * 1.2,
    marginTop: Spacing.sm,
  },
  content: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.md,
    color: Colors.text.accent,
    lineHeight: Typography.sizes.md * 1.6,
  },
  pointsList: {
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  pointRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  bullet: {
    width: 22,
    height: 22,
    borderRadius: Radius.full,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
    marginTop: 2,
  },
  bulletNumber: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.black,
    fontWeight: Typography.weights.bold,
  },
  pointText: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.secondary,
    lineHeight: Typography.sizes.base * 1.5,
    flex: 1,
  },
  takeawayBox: {
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  takeawayIcon: {
    marginBottom: 2,
  },
  takeawayLabel: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    letterSpacing: 1.5,
  },
  takeaway: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.accent,
    lineHeight: Typography.sizes.base * 1.5,
    fontStyle: 'italic',
  },
  attribution: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
    marginTop: Spacing.xs,
  },
});
