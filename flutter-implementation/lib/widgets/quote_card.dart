import 'package:flutter/material.dart';
import '../constants/theme.dart';
import '../data/categories_data.dart';
import '../models/card_model.dart';
import 'category_badge.dart';

class QuoteCard extends StatelessWidget {
  final CardModel card;
  const QuoteCard({super.key, required this.card});

  @override
  Widget build(BuildContext context) {
    final category = categoryFor(card.category);
    final gradient = category?.gradient ?? AppColors.gradientFor(card.category);
    final accent = category?.accent ?? AppColors.accentFor(card.category);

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
          // Decorative large quote mark
          Positioned(
            top: 60,
            left: 24,
            child: Text(
              '\u201C',
              style: AppTextStyles.display(
                fontSize: 180,
                color: accent.withAlpha(32),
                height: 1,
              ),
            ),
          ),
          // Content
          Padding(
            padding: const EdgeInsets.symmetric(
              horizontal: AppSpacing.xl,
              vertical: AppSpacing.xxxl,
            ),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                CategoryBadge(categoryId: card.category),
                const SizedBox(height: AppSpacing.lg),
                Text(
                  '\u201C${card.content}\u201D',
                  style: AppTextStyles.display(
                    fontSize: AppFontSize.xl2,
                    color: AppColors.textPrimary,
                    fontStyle: FontStyle.italic,
                    height: 1.5,
                  ),
                ),
                const SizedBox(height: AppSpacing.xl),
                // Attribution
                Container(
                  width: 32,
                  height: 2,
                  decoration: BoxDecoration(
                    color: accent,
                    borderRadius: BorderRadius.circular(1),
                  ),
                ),
                const SizedBox(height: AppSpacing.sm),
                Text(
                  card.author ?? 'Unknown',
                  style: AppTextStyles.mono(
                    fontSize: AppFontSize.base,
                    fontWeight: FontWeight.bold,
                    color: accent,
                    letterSpacing: 0.8,
                  ),
                ),
                if (card.source != null) ...[
                  const SizedBox(height: 2),
                  Text(
                    card.source!,
                    style: AppTextStyles.body(
                      fontSize: AppFontSize.sm,
                      color: AppColors.textSecondary,
                      fontStyle: FontStyle.italic,
                    ),
                  ),
                ],
                if (card.year != null) ...[
                  const SizedBox(height: 2),
                  Text(
                    card.year!,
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
    );
  }
}
