import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:share_plus/share_plus.dart';
import '../constants/theme.dart';
import '../data/categories_data.dart';
import '../models/card_model.dart';
import '../store/user_store.dart';
import '../store/feed_store.dart';

class ActionSidebar extends StatefulWidget {
  final CardModel card;
  const ActionSidebar({super.key, required this.card});

  @override
  State<ActionSidebar> createState() => _ActionSidebarState();
}

class _ActionSidebarState extends State<ActionSidebar>
    with SingleTickerProviderStateMixin {
  late AnimationController _heartController;
  late Animation<double> _heartScale;

  @override
  void initState() {
    super.initState();
    _heartController = AnimationController(
      duration: const Duration(milliseconds: 400),
      vsync: this,
    );
    _heartScale = TweenSequence<double>([
      TweenSequenceItem(
        tween: Tween(begin: 1.0, end: 1.5)
            .chain(CurveTween(curve: Curves.easeOut)),
        weight: 50,
      ),
      TweenSequenceItem(
        tween: Tween(begin: 1.5, end: 1.0)
            .chain(CurveTween(curve: Curves.elasticOut)),
        weight: 50,
      ),
    ]).animate(_heartController);
  }

  @override
  void dispose() {
    _heartController.dispose();
    super.dispose();
  }

  void _handleBookmark(UserStore userStore) {
    userStore.toggleBookmark(widget.card.id);
    _heartController.forward(from: 0.0);
  }

  Future<void> _handleShare() async {
    try {
      final text = widget.card.content.length > 200
          ? '${widget.card.content.substring(0, 200)}...'
          : widget.card.content;
      final author = widget.card.author ?? widget.card.thinker;
      await Share.share(
        '"$text"\n\n${author != null ? '— $author' : ''}\n\nShared from MindScroll',
        subject: 'MindScroll — Knowledge Card',
      );
    } catch (_) {}
  }

  void _handleFilter(BuildContext context, FeedStore feedStore) {
    final category = categoryFor(widget.card.category);
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: AppColors.surface,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(AppRadius.lg),
          side: const BorderSide(color: AppColors.border),
        ),
        title: Text(
          'Hide Category?',
          style: AppTextStyles.display(
            fontSize: AppFontSize.lg,
            color: AppColors.textPrimary,
            fontWeight: FontWeight.bold,
          ),
        ),
        content: Text(
          'Hide all "${category?.label ?? widget.card.category}" cards for this session?',
          style: AppTextStyles.body(
            fontSize: AppFontSize.base,
            color: AppColors.textSecondary,
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: Text(
              'Cancel',
              style: AppTextStyles.mono(color: AppColors.textMuted),
            ),
          ),
          TextButton(
            onPressed: () {
              Navigator.pop(ctx);
              feedStore.hideCategory(widget.card.category);
            },
            child: Text(
              'Hide',
              style: AppTextStyles.mono(color: Colors.redAccent),
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final userStore = context.watch<UserStore>();
    final feedStore = context.read<FeedStore>();
    final isBookmarked = userStore.bookmarks.contains(widget.card.id);
    final accent = AppColors.accentFor(widget.card.category);

    return Positioned(
      right: 16,
      bottom: 120,
      child: Column(
        children: [
          // Bookmark / Heart
          _SidebarButton(
            onTap: () => _handleBookmark(userStore),
            child: AnimatedBuilder(
              animation: _heartScale,
              builder: (_, child) => Transform.scale(
                scale: _heartScale.value,
                child: child,
              ),
              child: Icon(
                isBookmarked ? Icons.favorite : Icons.favorite_border,
                size: 28,
                color: isBookmarked
                    ? const Color(0xFFFF4D6D)
                    : AppColors.textSecondary,
              ),
            ),
          ),
          const SizedBox(height: AppSpacing.lg),

          // Share
          _SidebarButton(
            onTap: _handleShare,
            child: const Icon(
              Icons.share_outlined,
              size: 26,
              color: AppColors.textSecondary,
            ),
          ),
          const SizedBox(height: AppSpacing.lg),

          // Category filter
          _SidebarButton(
            onTap: () => _handleFilter(context, feedStore),
            child: const Icon(
              Icons.filter_list,
              size: 24,
              color: AppColors.textSecondary,
            ),
          ),
        ],
      ),
    );
  }
}

class _SidebarButton extends StatelessWidget {
  final VoidCallback onTap;
  final Widget child;
  const _SidebarButton({required this.onTap, required this.child});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 48,
        height: 48,
        decoration: BoxDecoration(
          color: Colors.black.withOpacity(0.45),
          shape: BoxShape.circle,
          border: Border.all(color: Colors.white.withOpacity(0.08)),
        ),
        child: Center(child: child),
      ),
    );
  }
}
