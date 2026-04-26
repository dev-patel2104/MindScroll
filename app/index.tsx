import React, { useCallback } from 'react';
import { View, FlatList, StyleSheet, Dimensions } from 'react-native';
import { CARDS, Card } from '../data/cards';
import PhilosophyCard from '../components/PhilosophyCard';
import { Colors } from '../constants/theme';

const { height } = Dimensions.get('window');

const PHILOSOPHY_CARDS = CARDS.filter((c) => c.type === 'PHILOSOPHY');

export default function FeedScreen() {
  const renderItem = useCallback(
    ({ item }: { item: Card }) => <PhilosophyCard card={item} />,
    []
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={PHILOSOPHY_CARDS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        pagingEnabled
        snapToInterval={height}
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        getItemLayout={(_, index) => ({
          length: height,
          offset: height * index,
          index,
        })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
