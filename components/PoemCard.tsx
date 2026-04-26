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
}

export default function PoemCard({ card }: Props) {
  const category = CATEGORIES[card.category];
  const gradient = category?.gradient ?? ['#2D0A1F', '#1F0A1A'];
  const accent = category?.accent ?? '#D47FA0';

  return (
    <LinearGradient colors={gradient} style={styles.container}>
      {/* Decorative flourish */}
      <Text style={[styles.flourish, { color: accent + '15' }]}>✦</Text>

      <View style={styles.inner}>
        <CategoryBadge categoryId={card.category} />

        {/* Poem title */}
        {card.poetryTitle && (
          <View style={styles.titleBlock}>
            <Text style={[styles.poemTitle, { color: accent }]}>
              {card.poetryTitle}
            </Text>
            {card.author && (
              <Text style={styles.poet}>{card.author}</Text>
            )}
          </View>
        )}

        {/* Stanzas */}
        <View style={styles.stanzaContainer}>
          {(card.stanzas ?? [card.content]).map((stanza, i) => (
            <Text key={i} style={styles.stanza}>
              {stanza}
            </Text>
          ))}
        </View>

        {/* Description */}
        {card.content && !card.stanzas && (
          <Text style={styles.description}>{card.content}</Text>
        )}
        {card.content && card.stanzas && (
          <Text style={styles.description}>{card.content}</Text>
        )}

        {/* Source */}
        {card.source && (
          <Text style={[styles.source, { color: accent + '80' }]}>
            {card.source}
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
  flourish: {
    position: 'absolute',
    bottom: 80,
    right: 40,
    fontSize: 200,
    lineHeight: 200,
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing['3xl'],
    gap: Spacing.lg,
  },
  titleBlock: {
    gap: Spacing.xs,
    marginTop: Spacing.lg,
  },
  poemTitle: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.bold,
    fontStyle: 'italic',
  },
  poet: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.sm,
    color: Colors.text.secondary,
    letterSpacing: 0.5,
  },
  stanzaContainer: {
    gap: Spacing.lg,
  },
  stanza: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes.lg,
    color: Colors.text.primary,
    fontStyle: 'italic',
    lineHeight: Typography.sizes.lg * 1.8,
  },
  description: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.secondary,
    lineHeight: Typography.sizes.base * 1.6,
    fontStyle: 'italic',
  },
  source: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    marginTop: Spacing.sm,
  },
});
