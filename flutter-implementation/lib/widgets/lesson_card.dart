import 'package:flutter/material.dart';
import '../constants/theme.dart';
import '../data/categories_data.dart';
import '../models/card_model.dart';
import 'category_badge.dart';

class LessonCard extends StatelessWidget {
  final CardModel card;
  const LessonCard({super.key, required this.card});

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

            // Title
            if (card.title != null) ...[
              Text(
                card.title!,
                style: AppTextStyles.display(
                  fontSize: AppFontSize.xl2,
                  fontWeight: FontWeight.bold,
                  color: AppColors.textPrimary,
                  height: 1.2,
                ),
              ),
              const SizedBox(height: AppSpacing.md),
            ],

            // Content
            Text(
              card.content,
              style: AppTextStyles.body(
                fontSize: AppFontSize.md,
                color: AppColors.textAccent,
                height: 1.6,
              ),
            ),

            // Points
            if (card.points != null && card.points!.isNotEmpty) ...[
              const SizedBox(height: AppSpacing.md),
              ...card.points!.asMap().entries.map(
                (entry) => Padding(
                  padding: const EdgeInsets.only(bottom: AppSpacing.sm),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Container(
                        width: 22,
                        height: 22,
                        margin: const EdgeInsets.only(top: 2),
                        decoration: BoxDecoration(
                          color: accent,
                          shape: BoxShape.circle,
                        ),
                        child: Center(
                          child: Text(
                            '${entry.key + 1}',
                            style: AppTextStyles.mono(
                              fontSize: AppFontSize.xs,
                              fontWeight: FontWeight.bold,
                              color: AppColors.black,
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: AppSpacing.sm),
                      Expanded(
                        child: Text(
                          entry.value,
                          style: AppTextStyles.body(
                            fontSize: AppFontSize.base,
                            color: AppColors.textSecondary,
                            height: 1.5,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],

            // Takeaway
            if (card.takeaway != null) ...[
              const SizedBox(height: AppSpacing.md),
              Container(
                padding: const EdgeInsets.all(AppSpacing.md),
                decoration: BoxDecoration(
                  border: Border.all(color: accent.withAlpha(80)),
                  borderRadius: BorderRadius.circular(AppRadius.md),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Icon(Icons.explore, size: 14, color: accent),
                        const SizedBox(width: 4),
                        Text(
                          'TAKEAWAY',
                          style: AppTextStyles.mono(
                            fontSize: AppFontSize.xs,
                            fontWeight: FontWeight.bold,
                            color: accent,
                            letterSpacing: 1.5,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: AppSpacing.xs),
                    Text(
                      card.takeaway!,
                      style: AppTextStyles.body(
                        fontSize: AppFontSize.base,
                        color: AppColors.textAccent,
                        fontStyle: FontStyle.italic,
                        height: 1.5,
                      ),
                    ),
                  ],
                ),
              ),
            ],

            // Attribution
            if (card.author != null || card.source != null) ...[
              const SizedBox(height: AppSpacing.md),
              Text(
                [
                  if (card.author != null) '— ${card.author}',
                  if (card.source != null) card.source,
                ].join(', '),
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
