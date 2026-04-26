import 'package:flutter/material.dart';
import '../constants/theme.dart';
import '../data/categories_data.dart';
import '../models/card_model.dart';
import 'category_badge.dart';

class PoemCard extends StatelessWidget {
  final CardModel card;
  const PoemCard({super.key, required this.card});

  @override
  Widget build(BuildContext context) {
    final category = categoryFor(card.category);
    final gradient = category?.gradient ?? AppColors.gradientFor(card.category);
    final accent = category?.accent ?? AppColors.accentFor(card.category);
    final stanzas = card.stanzas ?? [card.content];

    return Container(
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: gradient,
        ),
      ),
      child: Stack(
        children: [
          // Decorative flourish
          Positioned(
            bottom: 80,
            right: 40,
            child: Text(
              '✦',
              style: TextStyle(
                fontSize: 200,
                color: accent.withAlpha(21),
                height: 1,
              ),
            ),
          ),
          SingleChildScrollView(
            padding: const EdgeInsets.symmetric(
              horizontal: AppSpacing.xl,
              vertical: AppSpacing.xxxl,
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                CategoryBadge(categoryId: card.category),
                const SizedBox(height: AppSpacing.lg),

                // Poem title & author
                if (card.poetryTitle != null) ...[
                  Text(
                    card.poetryTitle!,
                    style: AppTextStyles.display(
                      fontSize: AppFontSize.xl2,
                      fontWeight: FontWeight.bold,
                      color: accent,
                      fontStyle: FontStyle.italic,
                    ),
                  ),
                  if (card.author != null) ...[
                    const SizedBox(height: AppSpacing.xs),
                    Text(
                      card.author!,
                      style: AppTextStyles.mono(
                        fontSize: AppFontSize.sm,
                        color: AppColors.textSecondary,
                        letterSpacing: 0.5,
                      ),
                    ),
                  ],
                  const SizedBox(height: AppSpacing.lg),
                ],

                // Stanzas
                ...stanzas.asMap().entries.map((entry) => Padding(
                      padding: EdgeInsets.only(
                        bottom: entry.key < stanzas.length - 1 ? AppSpacing.lg : 0,
                      ),
                      child: Text(
                        entry.value,
                        style: AppTextStyles.display(
                          fontSize: AppFontSize.lg,
                          color: AppColors.textPrimary,
                          fontStyle: FontStyle.italic,
                          height: 1.8,
                        ),
                      ),
                    )),

                // Description
                const SizedBox(height: AppSpacing.lg),
                Text(
                  card.content,
                  style: AppTextStyles.body(
                    fontSize: AppFontSize.base,
                    color: AppColors.textSecondary,
                    fontStyle: FontStyle.italic,
                    height: 1.6,
                  ),
                ),

                if (card.source != null) ...[
                  const SizedBox(height: AppSpacing.lg),
                  Text(
                    card.source!,
                    style: AppTextStyles.mono(
                      fontSize: AppFontSize.xs,
                      color: accent.withAlpha(128),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ],
      ),
    );
  }
}
