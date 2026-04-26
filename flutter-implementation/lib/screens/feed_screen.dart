import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../constants/theme.dart';
import '../store/feed_store.dart';
import '../store/user_store.dart';
import '../widgets/card_renderer.dart';

class FeedScreen extends StatefulWidget {
  const FeedScreen({super.key});

  @override
  State<FeedScreen> createState() => _FeedScreenState();
}

class _FeedScreenState extends State<FeedScreen> {
  late PageController _pageController;

  @override
  void initState() {
    super.initState();
    _pageController = PageController();
  }

  @override
  void dispose() {
    _pageController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final feedStore = context.watch<FeedStore>();
    final userStore = context.read<UserStore>();
    final cards = feedStore.cards;

    if (feedStore.isLoading) {
      return const Scaffold(
        backgroundColor: AppColors.background,
        body: Center(
          child: CircularProgressIndicator(color: AppColors.textSecondary),
        ),
      );
    }

    if (cards.isEmpty) {
      return Scaffold(
        backgroundColor: AppColors.background,
        body: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                'No cards yet',
                style: AppTextStyles.display(
                  fontSize: AppFontSize.xl,
                  color: AppColors.textPrimary,
                ),
              ),
              const SizedBox(height: AppSpacing.sm),
              Text(
                'Update your interests in Profile',
                style: AppTextStyles.body(
                  fontSize: AppFontSize.base,
                  color: AppColors.textMuted,
                ),
              ),
            ],
          ),
        ),
      );
    }

    return Scaffold(
      backgroundColor: AppColors.background,
      body: Stack(
        children: [
          PageView.builder(
            controller: _pageController,
            scrollDirection: Axis.vertical,
            itemCount: cards.length,
            onPageChanged: (index) {
              feedStore.setCurrentIndex(index);
              userStore.markRead(cards[index].id);
            },
            itemBuilder: (context, index) {
              return AnimatedBuilder(
                animation: _pageController,
                builder: (context, child) {
                  double page = 0;
                  if (_pageController.hasClients &&
                      _pageController.position.haveDimensions) {
                    page = _pageController.page ?? index.toDouble();
                  } else {
                    page = index.toDouble();
                  }

                  final diff = index - page;
                  final opacity = (1 - diff.abs() * 0.6).clamp(0.4, 1.0);
                  final translateY = diff * 30.0;

                  return Transform.translate(
                    offset: Offset(0, translateY),
                    child: Opacity(opacity: opacity, child: child),
                  );
                },
                child: CardRenderer(
                  card: cards[index],
                  isFirst: index == 0,
                ),
              );
            },
          ),

          // Card counter + shuffle button
          Positioned(
            top: MediaQuery.of(context).padding.top + 12,
            right: 16,
            child: Row(
              children: [
                GestureDetector(
                  onTap: () {
                    feedStore.shuffleFeed();
                    _pageController.jumpToPage(0);
                  },
                  child: const Icon(
                    Icons.shuffle,
                    size: 14,
                    color: AppColors.textMuted,
                  ),
                ),
                const SizedBox(width: 6),
                Text(
                  '${feedStore.currentIndex + 1} / ${cards.length}',
                  style: AppTextStyles.mono(
                    fontSize: 11,
                    color: AppColors.textMuted,
                    letterSpacing: 0.5,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
