import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../constants/theme.dart';
import '../data/cards_data.dart';
import '../data/categories_data.dart';
import '../models/card_model.dart';
import '../store/user_store.dart';
import '../widgets/category_badge.dart';

class SavedScreen extends StatefulWidget {
  const SavedScreen({super.key});

  @override
  State<SavedScreen> createState() => _SavedScreenState();
}

class _SavedScreenState extends State<SavedScreen> {
  String? _activeFilter;

  @override
  Widget build(BuildContext context) {
    final bookmarks = context.watch<UserStore>().bookmarks;
    final savedCards = allCards.where((c) => bookmarks.contains(c.id)).toList();
    final filteredCards = _activeFilter != null
        ? savedCards.where((c) => c.category == _activeFilter).toList()
        : savedCards;
    final categories = savedCards.map((c) => c.category).toSet().toList();

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header
            Padding(
              padding: const EdgeInsets.fromLTRB(
                AppSpacing.xl,
                AppSpacing.xl,
                AppSpacing.xl,
                AppSpacing.md,
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                crossAxisAlignment: CrossAxisAlignment.baseline,
                textBaseline: TextBaseline.alphabetic,
                children: [
                  Text(
                    'Saved',
                    style: AppTextStyles.display(
                      fontSize: AppFontSize.xl2,
                      color: AppColors.textPrimary,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  Text(
                    '${savedCards.length} cards',
                    style: AppTextStyles.mono(
                      fontSize: AppFontSize.sm,
                      color: AppColors.textMuted,
                    ),
                  ),
                ],
              ),
            ),

            if (savedCards.isEmpty)
              Expanded(
                child: Center(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Icon(
                        Icons.bookmark_border,
                        size: 48,
                        color: AppColors.textMuted,
                      ),
                      const SizedBox(height: AppSpacing.md),
                      Text(
                        'Nothing saved yet',
                        style: AppTextStyles.display(
                          fontSize: AppFontSize.xl,
                          color: AppColors.textPrimary,
                        ),
                      ),
                      const SizedBox(height: AppSpacing.sm),
                      Padding(
                        padding: const EdgeInsets.symmetric(
                          horizontal: AppSpacing.xxl,
                        ),
                        child: Text(
                          'Tap the heart on any card to save it here',
                          style: AppTextStyles.body(
                            fontSize: AppFontSize.base,
                            color: AppColors.textMuted,
                          ),
                          textAlign: TextAlign.center,
                        ),
                      ),
                    ],
                  ),
                ),
              )
            else ...[
              // Category filters
              if (categories.length > 1)
                SizedBox(
                  height: 40,
                  child: ListView(
                    scrollDirection: Axis.horizontal,
                    padding: const EdgeInsets.symmetric(
                      horizontal: AppSpacing.xl,
                    ),
                    children: [
                      _FilterChip(
                        label: 'All',
                        isActive: _activeFilter == null,
                        onTap: () => setState(() => _activeFilter = null),
                      ),
                      ...categories.map((catId) {
                        final cat = categoryFor(catId);
                        return _FilterChip(
                          label: cat?.label ?? catId,
                          isActive: _activeFilter == catId,
                          activeColor: cat?.accent,
                          onTap: () => setState(() {
                            _activeFilter =
                                _activeFilter == catId ? null : catId;
                          }),
                        );
                      }),
                    ],
                  ),
                ),
              const SizedBox(height: AppSpacing.md),

              // Grid
              Expanded(
                child: GridView.builder(
                  padding: const EdgeInsets.symmetric(
                    horizontal: AppSpacing.xl,
                  ),
                  gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                    crossAxisCount: 2,
                    crossAxisSpacing: AppSpacing.sm,
                    mainAxisSpacing: AppSpacing.sm,
                    childAspectRatio: 0.83,
                  ),
                  itemCount: filteredCards.length,
                  itemBuilder: (context, index) {
                    return _GridCard(
                      card: filteredCards[index],
                      onTap: () => _showCardDetail(context, filteredCards[index]),
                    );
                  },
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  void _showCardDetail(BuildContext context, CardModel card) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => _CardDetailSheet(card: card),
    );
  }
}

class _FilterChip extends StatelessWidget {
  final String label;
  final bool isActive;
  final Color? activeColor;
  final VoidCallback onTap;

  const _FilterChip({
    required this.label,
    required this.isActive,
    required this.onTap,
    this.activeColor,
  });

  @override
  Widget build(BuildContext context) {
    final color = activeColor ?? AppColors.textPrimary;
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 150),
        margin: const EdgeInsets.only(right: AppSpacing.sm),
        padding: const EdgeInsets.symmetric(
          horizontal: AppSpacing.md,
          vertical: AppSpacing.xs,
        ),
        decoration: BoxDecoration(
          color: isActive ? Colors.white.withOpacity(0.06) : Colors.transparent,
          border: Border.all(
            color: isActive ? color : AppColors.border,
          ),
          borderRadius: BorderRadius.circular(AppRadius.full),
        ),
        child: Text(
          label,
          style: AppTextStyles.mono(
            fontSize: AppFontSize.xs,
            color: isActive ? color : AppColors.textMuted,
            letterSpacing: 0.5,
          ),
        ),
      ),
    );
  }
}

class _GridCard extends StatelessWidget {
  final CardModel card;
  final VoidCallback onTap;

  const _GridCard({required this.card, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final category = categoryFor(card.category);
    final gradient = category?.gradient ?? AppColors.gradientFor(card.category);
    final accent = category?.accent ?? AppColors.accentFor(card.category);
    final title = card.title ??
        card.concept ??
        card.headline ??
        card.poetryTitle ??
        card.content;

    return GestureDetector(
      onTap: onTap,
      child: ClipRRect(
        borderRadius: BorderRadius.circular(AppRadius.md),
        child: Container(
          decoration: BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topCenter,
              end: Alignment.bottomCenter,
              colors: gradient,
            ),
          ),
          padding: const EdgeInsets.all(AppSpacing.md),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              CategoryBadge(categoryId: card.category),
              const SizedBox(height: AppSpacing.sm),
              Expanded(
                child: Text(
                  title,
                  style: AppTextStyles.body(
                    fontSize: AppFontSize.sm,
                    color: AppColors.textSecondary,
                    height: 1.4,
                  ),
                  maxLines: 5,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              if (card.author != null || card.thinker != null)
                Text(
                  '— ${card.author ?? card.thinker}',
                  style: AppTextStyles.mono(
                    fontSize: AppFontSize.xs,
                    color: accent,
                  ),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
            ],
          ),
        ),
      ),
    );
  }
}

class _CardDetailSheet extends StatelessWidget {
  final CardModel card;
  const _CardDetailSheet({required this.card});

  @override
  Widget build(BuildContext context) {
    final category = categoryFor(card.category);
    final gradient = category?.gradient ?? AppColors.gradientFor(card.category);
    final accent = category?.accent ?? AppColors.accentFor(card.category);
    final title =
        card.title ?? card.concept ?? card.headline ?? card.poetryTitle;

    return DraggableScrollableSheet(
      initialChildSize: 0.9,
      maxChildSize: 0.95,
      minChildSize: 0.5,
      builder: (_, scrollController) => ClipRRect(
        borderRadius:
            const BorderRadius.vertical(top: Radius.circular(AppRadius.lg)),
        child: Container(
          decoration: BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topCenter,
              end: Alignment.bottomCenter,
              colors: gradient,
            ),
          ),
          child: SafeArea(
            top: false,
            child: Column(
              children: [
                // Close handle
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: AppSpacing.md),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.end,
                    children: [
                      Padding(
                        padding: const EdgeInsets.only(right: AppSpacing.md),
                        child: GestureDetector(
                          onTap: () => Navigator.pop(context),
                          child: const Icon(
                            Icons.close,
                            size: 22,
                            color: AppColors.textSecondary,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                Expanded(
                  child: ListView(
                    controller: scrollController,
                    padding: const EdgeInsets.fromLTRB(
                      AppSpacing.xl,
                      0,
                      AppSpacing.xl,
                      AppSpacing.xxxl,
                    ),
                    children: [
                      CategoryBadge(categoryId: card.category),
                      if (title != null) ...[
                        const SizedBox(height: AppSpacing.lg),
                        Text(
                          title,
                          style: AppTextStyles.display(
                            fontSize: AppFontSize.xl2,
                            color: AppColors.textPrimary,
                            fontWeight: FontWeight.bold,
                            height: 1.25,
                          ),
                        ),
                      ],
                      if (card.author != null || card.thinker != null) ...[
                        const SizedBox(height: AppSpacing.sm),
                        Text(
                          '— ${card.author ?? card.thinker}',
                          style: AppTextStyles.mono(
                            fontSize: AppFontSize.base,
                            color: accent,
                          ),
                        ),
                      ],
                      const SizedBox(height: AppSpacing.lg),
                      Text(
                        card.content,
                        style: AppTextStyles.body(
                          fontSize: AppFontSize.md,
                          color: AppColors.textAccent,
                          height: 1.7,
                        ),
                      ),
                      if (card.points != null) ...[
                        const SizedBox(height: AppSpacing.md),
                        ...card.points!.asMap().entries.map(
                              (e) => Padding(
                                padding:
                                    const EdgeInsets.only(bottom: AppSpacing.sm),
                                child: Text(
                                  '${e.key + 1}. ${e.value}',
                                  style: AppTextStyles.body(
                                    fontSize: AppFontSize.base,
                                    color: AppColors.textSecondary,
                                    height: 1.5,
                                  ),
                                ),
                              ),
                            ),
                      ],
                      if (card.stanzas != null) ...[
                        const SizedBox(height: AppSpacing.md),
                        ...card.stanzas!.map(
                          (s) => Padding(
                            padding:
                                const EdgeInsets.only(bottom: AppSpacing.lg),
                            child: Text(
                              s,
                              style: AppTextStyles.display(
                                fontSize: AppFontSize.lg,
                                color: AppColors.textPrimary,
                                fontStyle: FontStyle.italic,
                                height: 1.8,
                              ),
                            ),
                          ),
                        ),
                      ],
                      if (card.takeaway != null) ...[
                        const SizedBox(height: AppSpacing.lg),
                        Container(
                          padding: const EdgeInsets.only(left: AppSpacing.md),
                          decoration: BoxDecoration(
                            border: Border(
                              left: BorderSide(color: accent, width: 2),
                            ),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'TAKEAWAY',
                                style: AppTextStyles.mono(
                                  fontSize: AppFontSize.xs,
                                  fontWeight: FontWeight.bold,
                                  color: accent,
                                  letterSpacing: 1.5,
                                ),
                              ),
                              const SizedBox(height: AppSpacing.xs),
                              Text(
                                card.takeaway!,
                                style: AppTextStyles.body(
                                  fontSize: AppFontSize.base,
                                  color: AppColors.textSecondary,
                                  fontStyle: FontStyle.italic,
                                  height: 1.6,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                      if (card.reflection != null) ...[
                        const SizedBox(height: AppSpacing.lg),
                        Container(
                          padding: const EdgeInsets.only(left: AppSpacing.md),
                          decoration: BoxDecoration(
                            border: Border(
                              left: BorderSide(color: accent, width: 2),
                            ),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'REFLECT',
                                style: AppTextStyles.mono(
                                  fontSize: AppFontSize.xs,
                                  fontWeight: FontWeight.bold,
                                  color: accent,
                                  letterSpacing: 1.5,
                                ),
                              ),
                              const SizedBox(height: AppSpacing.xs),
                              Text(
                                card.reflection!,
                                style: AppTextStyles.body(
                                  fontSize: AppFontSize.base,
                                  color: AppColors.textSecondary,
                                  fontStyle: FontStyle.italic,
                                  height: 1.6,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                      if (card.source != null) ...[
                        const SizedBox(height: AppSpacing.lg),
                        Text(
                          card.source!,
                          style: AppTextStyles.mono(
                            fontSize: AppFontSize.xs,
                            color: AppColors.textMuted,
                          ),
                        ),
                      ],
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
