import React, { useCallback, useEffect, useRef } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Dimensions,
  Text,
  RefreshControl,
  ActivityIndicator,
  ViewToken,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue } from 'react-native-reanimated';
import { useFeedStore } from '../store/feedStore';
import { useUserStore } from '../store/userStore';
import { useReadProgress } from '../hooks/useReadProgress';
import CardRenderer from '../components/CardRenderer';
import { Card } from '../data/cards';
import { Colors, Typography } from '../constants/theme';

const { height } = Dimensions.get('window');

export default function FeedScreen() {
  const router = useRouter();
  const cards = useFeedStore((s) => s.cards);
  const setCurrentIndex = useFeedStore((s) => s.setCurrentIndex);
  const currentIndex = useFeedStore((s) => s.currentIndex);
  const shuffleFeed = useFeedStore((s) => s.shuffleFeed);
  const isLoading = useFeedStore((s) => s.isLoading);
  const hasCompletedOnboarding = useUserStore((s) => s.hasCompletedOnboarding);
  const { markRead } = useReadProgress();

  const scrollY = useSharedValue(0);
  const flatListRef = useRef<FlatList>(null);
  const [refreshing, setRefreshing] = React.useState(false);

  // Redirect to onboarding if needed
  useEffect(() => {
    if (!hasCompletedOnboarding) {
      router.replace('/onboarding');
    }
  }, [hasCompletedOnboarding]);

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        const index = viewableItems[0].index ?? 0;
        setCurrentIndex(index);
        const card = viewableItems[0].item as Card;
        if (card?.id) markRead(card.id);
      }
    },
    [setCurrentIndex, markRead]
  );

  const viewabilityConfig = { itemVisiblePercentThreshold: 60 };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    shuffleFeed();
    setTimeout(() => setRefreshing(false), 600);
  }, [shuffleFeed]);

  const renderItem = useCallback(
    ({ item, index }: { item: Card; index: number }) => (
      <CardRenderer
        card={item}
        index={index}
        scrollY={scrollY}
        isFirst={index === 0}
      />
    ),
    [scrollY]
  );

  const keyExtractor = useCallback((item: Card) => item.id, []);

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: height,
      offset: height * index,
      index,
    }),
    []
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.text.secondary} />
      </View>
    );
  }

  if (cards.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No cards yet</Text>
        <Text style={styles.emptySubtext}>Update your interests in Profile</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Card counter */}
      <View style={styles.counterContainer} pointerEvents="none">
        <Text style={styles.counter}>
          {currentIndex + 1} / {cards.length}
        </Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={cards}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        pagingEnabled
        snapToInterval={height}
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        windowSize={5}
        maxToRenderPerBatch={3}
        initialNumToRender={3}
        removeClippedSubviews={true}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors.text.secondary}
            colors={[Colors.text.secondary]}
          />
        }
        onScroll={(e) => {
          scrollY.value = e.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={16}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  emptyText: {
    fontFamily: Typography.fonts.display,
    fontSize: 22,
    color: Colors.text.primary,
  },
  emptySubtext: {
    fontFamily: Typography.fonts.body,
    fontSize: 14,
    color: Colors.text.muted,
  },
  counterContainer: {
    position: 'absolute',
    top: 56,
    right: 16,
    zIndex: 100,
  },
  counter: {
    fontFamily: Typography.fonts.mono,
    fontSize: 11,
    color: Colors.text.muted,
    letterSpacing: 0.5,
  },
});
