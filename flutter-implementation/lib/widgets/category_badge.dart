import 'package:flutter/material.dart';
import '../constants/theme.dart';
import '../data/categories_data.dart';

class CategoryBadge extends StatefulWidget {
  final String categoryId;
  const CategoryBadge({super.key, required this.categoryId});

  @override
  State<CategoryBadge> createState() => _CategoryBadgeState();
}

class _CategoryBadgeState extends State<CategoryBadge>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _opacity;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      duration: const Duration(milliseconds: 600),
      vsync: this,
    );
    _opacity = Tween<double>(begin: 0, end: 1).animate(
      CurvedAnimation(parent: _controller, curve: Curves.easeIn),
    );
    Future.delayed(const Duration(milliseconds: 300), () {
      if (mounted) _controller.forward();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final category = categoryFor(widget.categoryId);
    if (category == null) return const SizedBox.shrink();

    return FadeTransition(
      opacity: _opacity,
      child: Container(
        padding: const EdgeInsets.symmetric(
          horizontal: AppSpacing.sm,
          vertical: 4,
        ),
        decoration: BoxDecoration(
          color: category.accent.withAlpha(37),
          border: Border.all(color: category.accent.withAlpha(96)),
          borderRadius: BorderRadius.circular(AppRadius.full),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(category.icon, size: 10, color: category.accent),
            const SizedBox(width: 4),
            Text(
              category.label.toUpperCase(),
              style: AppTextStyles.mono(
                fontSize: AppFontSize.xs,
                fontWeight: FontWeight.bold,
                color: category.accent,
                letterSpacing: 1.2,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
