import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '../data/cards';
import { CATEGORIES } from '../data/categories';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';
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
      <View style={styles.inner}>
        <View style={styles.header}>
          <CategoryBadge categoryId={card.category} />
        </View>

        {card.poetryTitle && (
          <Text style={[styles.poemTitle, { color: accent }]}>{card.poetryTitle}</Text>
        )}
        {card.author && (
          <Text style={styles.author}>{card.author}</Text>
        )}

        <ScrollView
          style={styles.stanzasScroll}
          showsVerticalScrollIndicator={false}
          scrollEnabled={(card.stanzas?.join('').length ?? 0) > 300}
        >
          {card.stanzas?.map((stanza, i) => (
            <View key={i} style={styles.stanza}>
              <Text style={styles.stanzaText}>{stanza}</Text>
            </View>
          ))}
        </ScrollView>

        {card.content && (
          <View style={[styles.contextBox, { borderTopColor: accent + '30' }]}>
            <Text style={styles.contextText}>{card.content}</Text>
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
    gap: Spacing.md,
  },
  header: {
    marginBottom: Spacing.xs,
  },
  poemTitle: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['3xl'],
    fontWeight: Typography.weights.bold,
    lineHeight: Typography.sizes['3xl'] * Typography.lineHeights.tight,
  },
  author: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.sm,
    color: Colors.text.secondary,
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
  },
  stanzasScroll: {
    flexShrink: 1,
  },
  stanza: {
    marginBottom: Spacing.lg,
  },
  stanzaText: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes.md,
    color: Colors.text.accent,
    lineHeight: Typography.sizes.md * Typography.lineHeights.loose,
    fontStyle: 'italic',
  },
  contextBox: {
    borderTopWidth: 1,
    paddingTop: Spacing.md,
  },
  contextText: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.sm,
    color: Colors.text.muted,
    lineHeight: Typography.sizes.sm * Typography.lineHeights.relaxed,
  },
  source: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
  },
});
