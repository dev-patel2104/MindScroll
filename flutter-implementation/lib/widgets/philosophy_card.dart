import 'package:flutter/material.dart';
import '../constants/theme.dart';
import '../data/categories_data.dart';
import '../models/card_model.dart';
import 'category_badge.dart';

class PhilosophyCard extends StatelessWidget {
  final CardModel card;
  const PhilosophyCard({super.key, required this.card});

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
            // Header row
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                CategoryBadge(categoryId: card.category),
                // Portrait placeholder
                Container(
                  width: 52,
                  height: 52,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    border: Border.all(color: accent.withAlpha(96)),
                    color: Colors.white.withOpacity(0.04),
                  ),
                  child: Icon(Icons.person, size: 28, color: accent.withAlpha(128)),
                ),
              ],
            ),
            const SizedBox(height: AppSpacing.lg),

            // Concept title
            if (card.concept != null)
              Text(
                card.concept!,
                style: AppTextStyles.display(
                  fontSize: AppFontSize.xl3,
                  fontWeight: FontWeight.bold,
                  color: accent,
                  height: 1.2,
                ),
              ),
            if (card.thinker != null) ...[
              const SizedBox(height: AppSpacing.xs),
              Text(
                '— ${card.thinker}',
                style: AppTextStyles.mono(
                  fontSize: AppFontSize.sm,
                  color: AppColors.textSecondary,
                  letterSpacing: 0.5,
                ),
              ),
            ],
            const SizedBox(height: AppSpacing.lg),

            // Content
            Text(
              card.content,
              style: AppTextStyles.body(
                fontSize: AppFontSize.md,
                color: AppColors.textAccent,
                height: 1.7,
              ),
            ),

            // Reflection prompt
            if (card.reflection != null) ...[
              const SizedBox(height: AppSpacing.lg),
              Container(
                padding: const EdgeInsets.only(left: AppSpacing.md),
                decoration: BoxDecoration(
                  border: Border(left: BorderSide(color: accent, width: 2)),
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
    );
  }
}
