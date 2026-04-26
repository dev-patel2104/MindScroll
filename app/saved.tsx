import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useUserStore } from '../store/userStore';
import { CARDS, Card } from '../data/cards';
import { CATEGORIES, CategoryId } from '../data/categories';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';
import CategoryBadge from '../components/CategoryBadge';

const { width } = Dimensions.get('window');
const CARD_SIZE = (width - Spacing.xl * 2 - Spacing.sm) / 2;

export default function SavedScreen() {
  const bookmarks = useUserStore((s) => s.bookmarks);
  const [activeFilter, setActiveFilter] = useState<CategoryId | null>(null);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);

  const savedCards = CARDS.filter((c) => bookmarks.includes(c.id));
  const filteredCards = activeFilter
    ? savedCards.filter((c) => c.category === activeFilter)
    : savedCards;

  // Unique categories present in bookmarks
  const categories = Array.from(new Set(savedCards.map((c) => c.category))) as CategoryId[];

  const renderCard = useCallback(({ item }: { item: Card }) => {
    const category = CATEGORIES[item.category];
    const gradient = category?.gradient ?? ['#1A1A1A', '#0D0D0D'];
    const accent = category?.accent ?? '#888';

    return (
      <TouchableOpacity
        style={styles.gridCard}
        onPress={() => setSelectedCard(item)}
        activeOpacity={0.85}
      >
        <LinearGradient colors={gradient} style={styles.gridCardGradient}>
          <CategoryBadge categoryId={item.category} />
          <Text style={styles.gridCardText} numberOfLines={4}>
            {item.title ?? item.concept ?? item.headline ?? item.poetryTitle ?? item.content}
          </Text>
          {(item.author ?? item.thinker) && (
            <Text style={[styles.gridCardAuthor, { color: accent }]} numberOfLines={1}>
              — {item.author ?? item.thinker}
            </Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saved</Text>
        <Text style={styles.headerCount}>{savedCards.length} cards</Text>
      </View>

      {savedCards.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="bookmark-outline" size={48} color={Colors.text.muted} />
          <Text style={styles.emptyTitle}>Nothing saved yet</Text>
          <Text style={styles.emptySubtitle}>
            Tap the heart on any card to save it here
          </Text>
        </View>
      ) : (
        <>
          {/* Category filters */}
          {categories.length > 1 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
            >
              <TouchableOpacity
                style={[styles.filterChip, activeFilter === null && styles.filterChipActive]}
                onPress={() => setActiveFilter(null)}
              >
                <Text style={[styles.filterLabel, activeFilter === null && styles.filterLabelActive]}>
                  All
                </Text>
              </TouchableOpacity>
              {categories.map((catId) => {
                const cat = CATEGORIES[catId];
                return (
                  <TouchableOpacity
                    key={catId}
                    style={[
                      styles.filterChip,
                      activeFilter === catId && styles.filterChipActive,
                      activeFilter === catId && { borderColor: cat.accent },
                    ]}
                    onPress={() => setActiveFilter(activeFilter === catId ? null : catId)}
                  >
                    <Text
                      style={[
                        styles.filterLabel,
                        activeFilter === catId && styles.filterLabelActive,
                        activeFilter === catId && { color: cat.accent },
                      ]}
                    >
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          )}

          {/* Grid */}
          <FlatList
            data={filteredCards}
            renderItem={renderCard}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.grid}
            showsVerticalScrollIndicator={false}
          />
        </>
      )}

      {/* Card detail modal */}
      {selectedCard && (
        <CardDetailModal
          card={selectedCard}
          onClose={() => setSelectedCard(null)}
        />
      )}
    </SafeAreaView>
  );
}

function CardDetailModal({ card, onClose }: { card: Card; onClose: () => void }) {
  const category = CATEGORIES[card.category];
  const gradient = category?.gradient ?? ['#1A1A1A', '#0D0D0D'];
  const accent = category?.accent ?? '#888';

  return (
    <Modal visible animationType="slide" presentationStyle="pageSheet">
      <LinearGradient colors={gradient} style={styles.modal}>
        <SafeAreaView style={{ flex: 1 }}>
          {/* Close button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={22} color={Colors.text.secondary} />
          </TouchableOpacity>

          <ScrollView
            contentContainerStyle={styles.modalContent}
            showsVerticalScrollIndicator={false}
          >
            <CategoryBadge categoryId={card.category} />

            {/* Title / concept */}
            {(card.title ?? card.concept ?? card.headline ?? card.poetryTitle) && (
              <Text style={styles.modalTitle}>
                {card.title ?? card.concept ?? card.headline ?? card.poetryTitle}
              </Text>
            )}

            {/* Author / thinker */}
            {(card.author ?? card.thinker) && (
              <Text style={[styles.modalAuthor, { color: accent }]}>
                — {card.author ?? card.thinker}
              </Text>
            )}

            {/* Content */}
            <Text style={styles.modalContent2}>{card.content}</Text>

            {/* Points */}
            {card.points && card.points.map((p, i) => (
              <Text key={i} style={styles.modalPoint}>
                {i + 1}. {p}
              </Text>
            ))}

            {/* Stanzas */}
            {card.stanzas && card.stanzas.map((s, i) => (
              <Text key={i} style={styles.modalStanza}>{s}</Text>
            ))}

            {/* Takeaway / reflection */}
            {card.takeaway && (
              <View style={[styles.modalCallout, { borderLeftColor: accent }]}>
                <Text style={[styles.modalCalloutLabel, { color: accent }]}>TAKEAWAY</Text>
                <Text style={styles.modalCalloutText}>{card.takeaway}</Text>
              </View>
            )}
            {card.reflection && (
              <View style={[styles.modalCallout, { borderLeftColor: accent }]}>
                <Text style={[styles.modalCalloutLabel, { color: accent }]}>REFLECT</Text>
                <Text style={styles.modalCalloutText}>{card.reflection}</Text>
              </View>
            )}

            {/* Source */}
            {card.source && (
              <Text style={styles.modalSource}>{card.source}</Text>
            )}
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    color: Colors.text.primary,
    fontWeight: Typography.weights.bold,
  },
  headerCount: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.sm,
    color: Colors.text.muted,
  },
  filterRow: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.md,
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  filterLabel: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
    letterSpacing: 0.5,
  },
  filterLabelActive: {
    color: Colors.text.primary,
  },
  grid: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  row: {
    gap: Spacing.sm,
  },
  gridCard: {
    width: CARD_SIZE,
    height: CARD_SIZE * 1.2,
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  gridCardGradient: {
    flex: 1,
    padding: Spacing.md,
    gap: Spacing.sm,
    justifyContent: 'space-between',
  },
  gridCardText: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.sm,
    color: Colors.text.secondary,
    lineHeight: 20,
    flex: 1,
  },
  gridCardAuthor: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
  },

  // Empty state
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.md,
    paddingBottom: 80,
  },
  emptyTitle: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes.xl,
    color: Colors.text.primary,
  },
  emptySubtitle: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.muted,
    textAlign: 'center',
    paddingHorizontal: Spacing['2xl'],
  },

  // Modal
  modal: {
    flex: 1,
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: Spacing.md,
    marginRight: Spacing.md,
  },
  modalContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing['3xl'],
    gap: Spacing.lg,
  },
  modalTitle: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes['2xl'],
    color: Colors.text.primary,
    fontWeight: Typography.weights.bold,
    lineHeight: Typography.sizes['2xl'] * 1.25,
  },
  modalAuthor: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.base,
  },
  modalContent2: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.md,
    color: Colors.text.accent,
    lineHeight: Typography.sizes.md * 1.7,
  },
  modalPoint: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.secondary,
    lineHeight: Typography.sizes.base * 1.5,
  },
  modalStanza: {
    fontFamily: Typography.fonts.display,
    fontSize: Typography.sizes.lg,
    color: Colors.text.primary,
    fontStyle: 'italic',
    lineHeight: Typography.sizes.lg * 1.8,
  },
  modalCallout: {
    borderLeftWidth: 2,
    paddingLeft: Spacing.md,
    gap: Spacing.xs,
  },
  modalCalloutLabel: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    letterSpacing: 1.5,
  },
  modalCalloutText: {
    fontFamily: Typography.fonts.body,
    fontSize: Typography.sizes.base,
    color: Colors.text.secondary,
    fontStyle: 'italic',
    lineHeight: Typography.sizes.base * 1.6,
  },
  modalSource: {
    fontFamily: Typography.fonts.mono,
    fontSize: Typography.sizes.xs,
    color: Colors.text.muted,
    marginTop: Spacing.sm,
  },
});
