import 'package:flutter/material.dart';
import '../constants/theme.dart';
import '../data/categories_data.dart';
import '../models/card_model.dart';
import 'category_badge.dart';

class FactCard extends StatelessWidget {
  final CardModel card;
  const FactCard({super.key, required this.card});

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
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(
          horizontal: AppSpacing.xl,
          vertical: AppSpacing.xxxl,
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            CategoryBadge(categoryId: card.category),
            const SizedBox(height: AppSpacing.lg),

            // Statistic
            if (card.statistic != null) ...[
              Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: AppSpacing.md,
                  vertical: AppSpacing.sm,
                ),
                decoration: BoxDecoration(
                  border: Border.all(color: accent.withAlpha(64)),
                  borderRadius: BorderRadius.circular(AppRadius.md),
                ),
                child: Text(
                  card.statistic!,
                  style: AppTextStyles.mono(
                    fontSize: AppFontSize.xl3,
                    fontWeight: FontWeight.w800,
                    color: accent,
                    letterSpacing: -1,
                  ),
                ),
              ),
              const SizedBox(height: AppSpacing.lg),
            ],

            // Headline
            Text(
              card.headline ?? card.title ?? '',
              style: AppTextStyles.display(
                fontSize: AppFontSize.xl2,
                fontWeight: FontWeight.bold,
                color: AppColors.textPrimary,
                height: 1.25,
              ),
            ),
            const SizedBox(height: AppSpacing.lg),

            // Body
            Text(
              card.content,
              style: AppTextStyles.body(
                fontSize: AppFontSize.md,
                color: AppColors.textAccent,
                height: 1.7,
              ),
            ),

            // Explanation callout
            if (card.explanation != null) ...[
              const SizedBox(height: AppSpacing.lg),
              Container(
                padding: const EdgeInsets.all(AppSpacing.md),
                decoration: BoxDecoration(
                  color: accent.withAlpha(18),
                  borderRadius: BorderRadius.circular(AppRadius.md),
                ),
                child: Text(
                  card.explanation!,
                  style: AppTextStyles.body(
                    fontSize: AppFontSize.base,
                    color: AppColors.textAccent,
                    fontStyle: FontStyle.italic,
                    height: 1.6,
                  ),
                ),
              ),
            ],

            // Source
            if (card.source != null) ...[
              const SizedBox(height: AppSpacing.lg),
              Row(
                children: [
                  Container(
                    width: 6,
                    height: 6,
                    decoration: BoxDecoration(
                      color: accent,
                      shape: BoxShape.circle,
                    ),
                  ),
                  const SizedBox(width: AppSpacing.sm),
                  Expanded(
                    child: Text(
                      card.source!,
                      style: AppTextStyles.mono(
                        fontSize: AppFontSize.xs,
                        color: AppColors.textMuted,
                      ),
                    ),
                  ),
                ],
              ),
            ],
          ],
        ),
      ),
    );
  }
}
