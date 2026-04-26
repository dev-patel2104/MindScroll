import 'package:flutter/material.dart';
import '../constants/theme.dart';
import '../data/categories_data.dart';
import '../models/card_model.dart';
import 'category_badge.dart';

class BookExcerptCard extends StatelessWidget {
  final CardModel card;
  const BookExcerptCard({super.key, required this.card});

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
            // Book header
            CategoryBadge(categoryId: card.category),
            const SizedBox(height: AppSpacing.md),
            Container(
              padding: const EdgeInsets.only(
                left: AppSpacing.md,
                top: AppSpacing.sm,
                bottom: AppSpacing.sm,
              ),
              decoration: BoxDecoration(
                color: accent.withAlpha(48),
                border: Border(left: BorderSide(color: accent, width: 3)),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    card.bookTitle ?? '',
                    style: AppTextStyles.display(
                      fontSize: AppFontSize.xl,
                      fontWeight: FontWeight.bold,
                      fontStyle: FontStyle.italic,
                      color: accent,
                      height: 1.3,
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                  const SizedBox(height: AppSpacing.xs),
                  Text(
                    card.author ?? '',
                    style: AppTextStyles.mono(
                      fontSize: AppFontSize.sm,
                      color: AppColors.textSecondary,
                      letterSpacing: 0.3,
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: AppSpacing.lg),

            // Section title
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
              const SizedBox(height: AppSpacing.lg),
            ],

            // Main content
            Text(
              card.content,
              style: AppTextStyles.body(
                fontSize: AppFontSize.md,
                color: AppColors.textAccent,
                height: 1.7,
              ),
            ),

            // Highlighted excerpt
            if (card.excerpt != null) ...[
              const SizedBox(height: AppSpacing.lg),
              Container(
                padding: const EdgeInsets.only(
                  left: AppSpacing.md,
                  top: AppSpacing.xs,
                  bottom: AppSpacing.xs,
                ),
                decoration: BoxDecoration(
                  border: Border(left: BorderSide(color: accent, width: 2)),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      '\u201C',
                      style: AppTextStyles.display(
                        fontSize: 48,
                        color: accent.withAlpha(204),
                        height: 0.8,
                      ),
                    ),
                    Text(
                      card.excerpt!.replaceAll(RegExp(r'^"|"$'), ''),
                      style: AppTextStyles.display(
                        fontSize: AppFontSize.base,
                        color: AppColors.textSecondary,
                        fontStyle: FontStyle.italic,
                        height: 1.7,
                      ),
                    ),
                  ],
                ),
              ),
            ],

            // CTA
            const SizedBox(height: AppSpacing.lg),
            Container(
              padding: const EdgeInsets.symmetric(
                horizontal: AppSpacing.md,
                vertical: AppSpacing.sm,
              ),
              decoration: BoxDecoration(
                border: Border.all(color: accent.withAlpha(96)),
                borderRadius: BorderRadius.circular(AppRadius.sm),
              ),
              child: Text(
                'READ THE BOOK →',
                style: AppTextStyles.mono(
                  fontSize: AppFontSize.xs,
                  fontWeight: FontWeight.bold,
                  color: accent,
                  letterSpacing: 1.5,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
