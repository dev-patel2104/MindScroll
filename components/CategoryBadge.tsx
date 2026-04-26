import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES, CategoryId } from '../data/categories';
import { Typography, Spacing, Radius } from '../constants/theme';

interface Props {
  categoryId: CategoryId;
}

export default function CategoryBadge({ categoryId }: Props) {
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(300),
      Animated.timing(shimmer, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const category = CATEGORIES[categoryId];
  if (!category) return null;

  return (
    <Animated.View
      style={[
        styles.badge,
        { backgroundColor: category.accent + '25', borderColor: category.accent + '60' },
        { opacity: shimmer },
      ]}
    >
      <Ionicons
        name={category.icon as any}
        size={10}
        color={category.accent}
        style={styles.icon}
      />
      <Text style={[styles.label, { color: category.accent }]}>
        {category.label.toUpperCase()}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  icon: {
    marginRight: 4,
  },
  label: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    letterSpacing: 1.2,
  },
});
