import 'package:flutter/material.dart';
import '../constants/theme.dart';
import '../models/card_model.dart';
import 'quote_card.dart';
import 'philosophy_card.dart';
import 'fact_card.dart';
import 'poem_card.dart';
import 'lesson_card.dart';
import 'book_excerpt_card.dart';
import 'action_sidebar.dart';

class CardRenderer extends StatelessWidget {
  final CardModel card;
  final bool isFirst;

  const CardRenderer({
    super.key,
    required this.card,
    this.isFirst = false,
  });

  Widget _buildCard() {
    switch (card.type) {
      case 'QUOTE':
        return QuoteCard(card: card);
      case 'PHILOSOPHY':
        return PhilosophyCard(card: card);
      case 'FACT':
        return FactCard(card: card);
      case 'POEM':
        return PoemCard(card: card);
      case 'LESSON':
        return LessonCard(card: card);
      case 'BOOK_EXCERPT':
        return BookExcerptCard(card: card);
      default:
        return QuoteCard(card: card);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Stack(
      fit: StackFit.expand,
      children: [
        _buildCard(),
        if (isFirst)
          Positioned(
            bottom: 36,
            left: 0,
            right: 0,
            child: Center(
              child: Text(
                'Swipe up to explore',
                style: AppTextStyles.mono(
                  fontSize: 11,
                  color: AppColors.textMuted,
                  letterSpacing: 1,
                ),
              ),
            ),
          ),
        ActionSidebar(card: card),
      ],
    );
  }
}
