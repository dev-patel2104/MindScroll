import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  type SharedValue,
} from 'react-native-reanimated';
import { Card } from '../data/cards';
import QuoteCard from './QuoteCard';
import PhilosophyCard from './PhilosophyCard';
import FactCard from './FactCard';
import PoemCard from './PoemCard';
import LessonCard from './LessonCard';
import BookExcerptCard from './BookExcerptCard';
import ActionSidebar from './ActionSidebar';
import { Colors, Typography } from '../constants/theme';

const { height } = Dimensions.get('window');

interface Props {
  card: Card;
  index: number;
  scrollY: SharedValue<number>;
  isFirst?: boolean;
}

function CardContent({ card, isFirst }: { card: Card; isFirst?: boolean }) {
  switch (card.type) {
    case 'QUOTE':
      return <QuoteCard card={card} isFirst={isFirst} />;
    case 'PHILOSOPHY':
      return <PhilosophyCard card={card} />;
    case 'FACT':
      return <FactCard card={card} />;
    case 'POEM':
      return <PoemCard card={card} />;
    case 'LESSON':
      return <LessonCard card={card} />;
    case 'BOOK_EXCERPT':
      return <BookExcerptCard card={card} />;
    default:
      return <QuoteCard card={card} />;
  }
}

export default function CardRenderer({ card, index, scrollY, isFirst }: Props) {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [(index - 1) * height, index * height, (index + 1) * height];

    const opacity = interpolate(
      scrollY.value,
      inputRange,
      [0.4, 1, 0.4],
      Extrapolation.CLAMP
    );

    const translateY = interpolate(
      scrollY.value,
      inputRange,
      [30, 0, -30],
      Extrapolation.CLAMP
    );

    return { opacity, transform: [{ translateY }] };
  });

  return (
    <View style={styles.slide}>
      <Animated.View style={[styles.cardWrap, animatedStyle]}>
        <CardContent card={card} isFirst={isFirst} />
        {isFirst && (
          <View style={styles.swipeHint}>
            <Text style={styles.swipeHintText}>Swipe up to explore</Text>
          </View>
        )}
        <ActionSidebar card={card} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    height,
    overflow: 'hidden',
  },
  cardWrap: {
    flex: 1,
  },
  swipeHint: {
    position: 'absolute',
    bottom: 36,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  swipeHintText: {
    fontFamily: Typography.fonts.mono,
    fontSize: 11,
    color: Colors.text.muted,
    letterSpacing: 1,
  },
});
