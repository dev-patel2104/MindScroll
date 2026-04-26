import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../constants/theme.dart';
import '../data/categories_data.dart';
import '../store/user_store.dart';
import '../store/feed_store.dart';
import '../widgets/progress_ring.dart';

const List<int> _dailyGoalOptions = [5, 10, 15, 20, 30];

class ProfileScreen extends StatefulWidget {
  const ProfileScreen({super.key});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  bool _showGoalPicker = false;

  @override
  Widget build(BuildContext context) {
    final userStore = context.watch<UserStore>();
    final feedStore = context.read<FeedStore>();

    final dailyRead = userStore.dailyRead;
    final dailyGoal = userStore.dailyGoal;
    final streakDays = userStore.streakDays;
    final totalRead = userStore.totalRead;
    final bookmarks = userStore.bookmarks;
    final interests = userStore.interests;
    final progress = dailyGoal > 0 ? (dailyRead / dailyGoal).clamp(0.0, 1.0) : 0.0;
    final goalReached = dailyRead >= dailyGoal;

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: ListView(
          padding: EdgeInsets.zero,
          children: [
            // Header
            Padding(
              padding: const EdgeInsets.fromLTRB(
                AppSpacing.xl,
                AppSpacing.xl,
                AppSpacing.xl,
                AppSpacing.md,
              ),
              child: Text(
                'You',
                style: AppTextStyles.display(
                  fontSize: AppFontSize.xl2,
                  color: AppColors.textPrimary,
                  fontWeight: FontWeight.bold,
                ),
              ),
            ),

            // Stats row
            Padding(
              padding: const EdgeInsets.fromLTRB(
                AppSpacing.xl,
                0,
                AppSpacing.xl,
                AppSpacing.lg,
              ),
              child: Row(
                children: [
                  Expanded(
                    child: _StatCard(
                      label: 'Total Read',
                      value: '$totalRead',
                      icon: Icons.menu_book,
                    ),
                  ),
                  const SizedBox(width: AppSpacing.sm),
                  Expanded(
                    child: _StatCard(
                      label: 'Day Streak',
                      value: '$streakDays🔥',
                      icon: Icons.local_fire_department,
                    ),
                  ),
                  const SizedBox(width: AppSpacing.sm),
                  Expanded(
                    child: _StatCard(
                      label: 'Saved',
                      value: '${bookmarks.length}',
                      icon: Icons.bookmark,
                    ),
                  ),
                ],
              ),
            ),

            // Daily Goal section
            _Section(
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      'Daily Goal',
                      style: AppTextStyles.mono(
                        fontSize: AppFontSize.base,
                        color: AppColors.textPrimary,
                        fontWeight: FontWeight.bold,
                        letterSpacing: 0.5,
                      ),
                    ),
                    GestureDetector(
                      onTap: () =>
                          setState(() => _showGoalPicker = !_showGoalPicker),
                      child: Text(
                        'Edit',
                        style: AppTextStyles.mono(
                          fontSize: AppFontSize.sm,
                          color: AppColors.textSecondary,
                          letterSpacing: 0.3,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: AppSpacing.md),
                Row(
                  children: [
                    ProgressRing(
                      progress: progress,
                      size: 90,
                      color: goalReached
                          ? AppColors.accentFor('finance')
                          : AppColors.accentFor('motivation'),
                      label: '$dailyRead',
                      sublabel: '/ $dailyGoal',
                    ),
                    const SizedBox(width: AppSpacing.xl),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            goalReached
                                ? '✓ Goal reached today!'
                                : '${dailyGoal - dailyRead} more to hit your goal',
                            style: AppTextStyles.body(
                              fontSize: AppFontSize.base,
                              color: AppColors.textPrimary,
                              height: 1.4,
                            ),
                          ),
                          const SizedBox(height: AppSpacing.xs),
                          Text(
                            '${(progress * 100).round()}% complete',
                            style: AppTextStyles.mono(
                              fontSize: AppFontSize.xs,
                              color: AppColors.textMuted,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                if (_showGoalPicker) ...[
                  const SizedBox(height: AppSpacing.md),
                  Wrap(
                    spacing: AppSpacing.sm,
                    children: _dailyGoalOptions.map((g) {
                      final isActive = dailyGoal == g;
                      return GestureDetector(
                        onTap: () {
                          userStore.setDailyGoal(g);
                          setState(() => _showGoalPicker = false);
                        },
                        child: AnimatedContainer(
                          duration: const Duration(milliseconds: 150),
                          padding: const EdgeInsets.symmetric(
                            horizontal: AppSpacing.md,
                            vertical: AppSpacing.sm,
                          ),
                          decoration: BoxDecoration(
                            color: isActive
                                ? AppColors.textMuted.withOpacity(0.19)
                                : Colors.transparent,
                            border: Border.all(
                              color: isActive
                                  ? AppColors.textSecondary
                                  : AppColors.border,
                            ),
                            borderRadius: BorderRadius.circular(AppRadius.sm),
                          ),
                          child: Text(
                            '$g',
                            style: AppTextStyles.mono(
                              fontSize: AppFontSize.base,
                              color: isActive
                                  ? AppColors.textPrimary
                                  : AppColors.textMuted,
                            ),
                          ),
                        ),
                      );
                    }).toList(),
                  ),
                ],
              ],
            ),

            // Topics section
            _Section(
              children: [
                Text(
                  'Topics',
                  style: AppTextStyles.mono(
                    fontSize: AppFontSize.base,
                    color: AppColors.textPrimary,
                    fontWeight: FontWeight.bold,
                    letterSpacing: 0.5,
                  ),
                ),
                const SizedBox(height: AppSpacing.xs),
                Text(
                  'Toggle topics to personalise your feed',
                  style: AppTextStyles.body(
                    fontSize: AppFontSize.sm,
                    color: AppColors.textMuted,
                  ),
                ),
                const SizedBox(height: AppSpacing.md),
                Wrap(
                  spacing: AppSpacing.sm,
                  runSpacing: AppSpacing.sm,
                  children: onboardingTopics.map((topic) {
                    final id = topic['id']!;
                    final isActive = interests.contains(id);
                    final cat = categoryFor(id);
                    final accent = cat?.accent ?? AppColors.textMuted;

                    return GestureDetector(
                      onTap: () {
                        final next = interests.contains(id)
                            ? interests.where((i) => i != id).toList()
                            : [...interests, id];
                        userStore.setInterests(next);
                        feedStore.initFeed(next);
                      },
                      child: AnimatedContainer(
                        duration: const Duration(milliseconds: 150),
                        padding: const EdgeInsets.symmetric(
                          horizontal: AppSpacing.sm,
                          vertical: 6,
                        ),
                        decoration: BoxDecoration(
                          color: isActive
                              ? accent.withOpacity(0.08)
                              : Colors.transparent,
                          border: Border.all(
                            color: isActive ? accent : AppColors.border,
                          ),
                          borderRadius: BorderRadius.circular(AppRadius.full),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Text(
                              topic['emoji']!,
                              style: const TextStyle(fontSize: 14),
                            ),
                            const SizedBox(width: 4),
                            Text(
                              topic['label']!,
                              style: AppTextStyles.mono(
                                fontSize: AppFontSize.xs,
                                color:
                                    isActive ? accent : AppColors.textMuted,
                                letterSpacing: 0.3,
                              ),
                            ),
                          ],
                        ),
                      ),
                    );
                  }).toList(),
                ),
              ],
            ),

            // Settings section
            _Section(
              children: [
                Text(
                  'Settings',
                  style: AppTextStyles.mono(
                    fontSize: AppFontSize.base,
                    color: AppColors.textPrimary,
                    fontWeight: FontWeight.bold,
                    letterSpacing: 0.5,
                  ),
                ),
                const SizedBox(height: AppSpacing.md),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Row(
                      children: [
                        const Icon(
                          Icons.dark_mode,
                          size: 18,
                          color: AppColors.textSecondary,
                        ),
                        const SizedBox(width: AppSpacing.sm),
                        Text(
                          'Dark Mode',
                          style: AppTextStyles.body(
                            fontSize: AppFontSize.base,
                            color: AppColors.textSecondary,
                          ),
                        ),
                      ],
                    ),
                    Switch(
                      value: userStore.darkMode,
                      onChanged: userStore.setDarkMode,
                      activeColor: AppColors.textPrimary,
                      inactiveTrackColor: AppColors.border,
                      thumbColor: WidgetStateProperty.all(AppColors.textPrimary),
                    ),
                  ],
                ),
              ],
            ),

            // About section
            _Section(
              children: [
                Text(
                  'MindScroll v1.0',
                  style: AppTextStyles.mono(
                    fontSize: AppFontSize.sm,
                    color: AppColors.textMuted,
                    letterSpacing: 0.5,
                  ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: AppSpacing.xs),
                Text(
                  'Replace doomscrolling with knowledge.',
                  style: AppTextStyles.body(
                    fontSize: AppFontSize.sm,
                    color: AppColors.textMuted,
                    fontStyle: FontStyle.italic,
                  ),
                  textAlign: TextAlign.center,
                ),
              ],
            ),

            const SizedBox(height: AppSpacing.xxl),
          ],
        ),
      ),
    );
  }
}

class _StatCard extends StatelessWidget {
  final String label;
  final String value;
  final IconData icon;

  const _StatCard({
    required this.label,
    required this.value,
    required this.icon,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(AppSpacing.md),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(AppRadius.md),
        border: Border.all(color: AppColors.border),
      ),
      child: Column(
        children: [
          Icon(icon, size: 18, color: AppColors.textSecondary),
          const SizedBox(height: 4),
          Text(
            value,
            style: AppTextStyles.mono(
              fontSize: AppFontSize.xl,
              color: AppColors.textPrimary,
              fontWeight: FontWeight.bold,
            ),
          ),
          Text(
            label,
            style: AppTextStyles.body(
              fontSize: AppFontSize.xs,
              color: AppColors.textMuted,
            ),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }
}

class _Section extends StatelessWidget {
  final List<Widget> children;
  const _Section({required this.children});

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(
        AppSpacing.xl,
        0,
        AppSpacing.xl,
        AppSpacing.xl,
      ),
      padding: const EdgeInsets.all(AppSpacing.lg),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(AppRadius.lg),
        border: Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: children,
      ),
    );
  }
}
