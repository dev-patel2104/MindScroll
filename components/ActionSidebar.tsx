import React, { useRef, useCallback } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Share,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useBookmark } from '../hooks/useBookmark';
import { useFeedStore } from '../store/feedStore';
import { Card } from '../data/cards';
import { CATEGORIES } from '../data/categories';
import { Colors, Spacing, Radius } from '../constants/theme';

interface Props {
  card: Card;
}

export default function ActionSidebar({ card }: Props) {
  const { isBookmarked, toggle } = useBookmark(card.id);
  const hideCategory = useFeedStore((s) => s.hideCategory);

  const heartScale = useRef(new Animated.Value(1)).current;
  const heartOpacity = useRef(new Animated.Value(1)).current;

  const category = CATEGORIES[card.category];
  const accent = category?.accent ?? Colors.text.secondary;

  const animateHeart = useCallback(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(heartScale, {
          toValue: 1.5,
          useNativeDriver: true,
          tension: 200,
          friction: 4,
        }),
        Animated.timing(heartOpacity, {
          toValue: 0.7,
          duration: 100,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.spring(heartScale, {
          toValue: 1,
          useNativeDriver: true,
          tension: 200,
          friction: 5,
        }),
        Animated.timing(heartOpacity, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [heartScale, heartOpacity]);

  const handleBookmark = useCallback(() => {
    toggle();
    animateHeart();
  }, [toggle, animateHeart]);

  const handleShare = useCallback(async () => {
    try {
      const text = card.content.length > 200
        ? card.content.slice(0, 200) + '...'
        : card.content;
      await Share.share({
        message: `"${text}"\n\n${card.author ? `— ${card.author}` : ''}\n\nShared from MindScroll`,
        title: 'MindScroll — Knowledge Card',
      });
    } catch (_) {}
  }, [card]);

  const handleFilter = useCallback(() => {
    Alert.alert(
      'Hide Category?',
      `Hide all "${category?.label}" cards for this session?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Hide',
          style: 'destructive',
          onPress: () => hideCategory(card.category),
        },
      ]
    );
  }, [card.category, category, hideCategory]);

  return (
    <View style={styles.container}>
      {/* Bookmark / Heart */}
      <TouchableOpacity onPress={handleBookmark} style={styles.button} activeOpacity={0.7}>
        <Animated.View style={{ transform: [{ scale: heartScale }], opacity: heartOpacity }}>
          <Ionicons
            name={isBookmarked ? 'heart' : 'heart-outline'}
            size={28}
            color={isBookmarked ? '#FF4D6D' : Colors.text.secondary}
          />
        </Animated.View>
      </TouchableOpacity>

      {/* Share */}
      <TouchableOpacity onPress={handleShare} style={styles.button} activeOpacity={0.7}>
        <Ionicons name="share-social-outline" size={26} color={Colors.text.secondary} />
      </TouchableOpacity>

      {/* Category filter */}
      <TouchableOpacity onPress={handleFilter} style={styles.button} activeOpacity={0.7}>
        <Ionicons name="funnel-outline" size={24} color={Colors.text.secondary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 16,
    bottom: 120,
    alignItems: 'center',
    gap: Spacing.lg,
  },
  button: {
    width: 48,
    height: 48,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
});
