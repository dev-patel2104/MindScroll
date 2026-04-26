import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../constants/theme.dart';
import '../data/categories_data.dart';
import '../store/user_store.dart';
import '../store/feed_store.dart';

const int _minSelections = 3;

class OnboardingScreen extends StatefulWidget {
  const OnboardingScreen({super.key});

  @override
  State<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends State<OnboardingScreen>
    with SingleTickerProviderStateMixin {
  int _step = 0;
  final Set<String> _selected = {};
  late AnimationController _fadeController;
  late Animation<double> _fadeAnim;

  @override
  void initState() {
    super.initState();
    _fadeController = AnimationController(
      duration: const Duration(milliseconds: 300),
      vsync: this,
    );
    _fadeAnim = Tween<double>(begin: 1, end: 1).animate(_fadeController);
    _fadeController.value = 1.0;
  }

  @override
  void dispose() {
    _fadeController.dispose();
    super.dispose();
  }

  void _fadeTransition(int toStep) {
    _fadeController.animateTo(0, duration: const Duration(milliseconds: 200));
    Future.delayed(const Duration(milliseconds: 220), () {
      if (mounted) setState(() => _step = toStep);
      _fadeController.animateTo(1, duration: const Duration(milliseconds: 300));
    });
  }

  void _toggleTopic(String id) {
    setState(() {
      _selected.contains(id) ? _selected.remove(id) : _selected.add(id);
    });
  }

  void _handleFinish() {
    final userStore = context.read<UserStore>();
    final feedStore = context.read<FeedStore>();
    final interests = _selected.toList();
    userStore.setInterests(interests);
    userStore.completeOnboarding();
    feedStore.initFeed(interests);
  }

  bool get _canContinue => _selected.length >= _minSelections;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [Color(0xFF0D0D1A), Color(0xFF0D0D0D)],
          ),
        ),
        child: SafeArea(
          child: AnimatedBuilder(
            animation: _fadeController,
            builder: (_, child) => Opacity(
              opacity: _fadeController.value,
              child: child,
            ),
            child: _buildStep(),
          ),
        ),
      ),
    );
  }

  Widget _buildStep() {
    switch (_step) {
      case 0:
        return _WelcomeStep(onNext: () => _fadeTransition(1));
      case 1:
        return _PickerStep(
          selected: _selected,
          onToggle: _toggleTopic,
          canContinue: _canContinue,
          onNext: () => _fadeTransition(2),
        );
      case 2:
        return _DoneStep(
          selectedCount: _selected.length,
          onFinish: _handleFinish,
        );
      default:
        return const SizedBox.shrink();
    }
  }
}

class _WelcomeStep extends StatelessWidget {
  final VoidCallback onNext;
  const _WelcomeStep({required this.onNext});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(
        horizontal: AppSpacing.xl,
        vertical: AppSpacing.xxl,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const SizedBox(height: AppSpacing.xxl),
          // Logo area
          Column(
            children: [
              Text(
                'M',
                style: AppTextStyles.display(
                  fontSize: 72,
                  color: AppColors.textPrimary,
                  fontWeight: FontWeight.bold,
                  height: 1,
                ),
              ),
              const SizedBox(height: AppSpacing.sm),
              Text(
                'MindScroll',
                style: AppTextStyles.display(
                  fontSize: AppFontSize.xl2,
                  color: AppColors.textPrimary,
                  fontWeight: FontWeight.bold,
                  letterSpacing: 2,
                ),
              ),
              const SizedBox(height: AppSpacing.sm),
              Text(
                'Replace doomscrolling with wisdom',
                style: AppTextStyles.body(
                  fontSize: AppFontSize.base,
                  color: AppColors.textSecondary,
                ),
              ),
            ],
          ),
          const SizedBox(height: AppSpacing.xxxl),

          // Features
          ...[
            ('📚', 'Curated knowledge cards'),
            ('🔖', 'Save what resonates'),
            ('📈', 'Track your reading streak'),
            ('🎯', 'Personalised to your interests'),
          ].map(
            (f) => Padding(
              padding: const EdgeInsets.only(bottom: AppSpacing.md),
              child: Row(
                children: [
                  SizedBox(
                    width: 32,
                    child: Text(f.$1, style: const TextStyle(fontSize: 22)),
                  ),
                  const SizedBox(width: AppSpacing.md),
                  Text(
                    f.$2,
                    style: AppTextStyles.body(
                      fontSize: AppFontSize.md,
                      color: AppColors.textSecondary,
                    ),
                  ),
                ],
              ),
            ),
          ),

          const Spacer(),
          _PrimaryButton(label: 'Get Started', onTap: onNext),
        ],
      ),
    );
  }
}

class _PickerStep extends StatelessWidget {
  final Set<String> selected;
  final void Function(String) onToggle;
  final bool canContinue;
  final VoidCallback onNext;

  const _PickerStep({
    required this.selected,
    required this.onToggle,
    required this.canContinue,
    required this.onNext,
  });

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(
            AppSpacing.xl,
            AppSpacing.xxl,
            AppSpacing.xl,
            160,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'What do you want to learn?',
                style: AppTextStyles.display(
                  fontSize: AppFontSize.xl2,
                  color: AppColors.textPrimary,
                  fontWeight: FontWeight.bold,
                ),
              ),
              const SizedBox(height: AppSpacing.sm),
              Text(
                'Pick at least $_minSelections topics · Your feed will be tailored to these',
                style: AppTextStyles.body(
                  fontSize: AppFontSize.base,
                  color: AppColors.textSecondary,
                  height: 1.5,
                ),
              ),
              const SizedBox(height: AppSpacing.xl),
              Expanded(
                child: SingleChildScrollView(
                  child: LayoutBuilder(
                    builder: (context, constraints) {
                      final cardSize =
                          (constraints.maxWidth - AppSpacing.sm * 2) / 3;
                      return Wrap(
                        spacing: AppSpacing.sm,
                        runSpacing: AppSpacing.sm,
                        children: onboardingTopics.map((topic) {
                          final isSelected = selected.contains(topic['id']);
                          return _TopicCard(
                            topic: topic,
                            isSelected: isSelected,
                            size: cardSize,
                            onTap: () => onToggle(topic['id']!),
                          );
                        }).toList(),
                      );
                    },
                  ),
                ),
              ),
            ],
          ),
        ),
        // Bottom bar
        Positioned(
          bottom: 0,
          left: 0,
          right: 0,
          child: Container(
            padding: const EdgeInsets.fromLTRB(
              AppSpacing.xl,
              AppSpacing.md,
              AppSpacing.xl,
              AppSpacing.xl,
            ),
            color: AppColors.background.withOpacity(0.95),
            child: Column(
              children: [
                Text(
                  selected.length >= _minSelections
                      ? '${selected.length} selected ✓'
                      : '${selected.length} selected (need ${_minSelections - selected.length} more)',
                  style: AppTextStyles.mono(
                    fontSize: AppFontSize.sm,
                    color: AppColors.textMuted,
                  ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: AppSpacing.sm),
                _PrimaryButton(
                  label: 'Continue →',
                  onTap: canContinue ? onNext : null,
                  enabled: canContinue,
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}

class _TopicCard extends StatelessWidget {
  final Map<String, String> topic;
  final bool isSelected;
  final double size;
  final VoidCallback onTap;

  const _TopicCard({
    required this.topic,
    required this.isSelected,
    required this.size,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 150),
        width: size,
        height: size,
        decoration: BoxDecoration(
          color: isSelected
              ? Colors.white.withOpacity(0.08)
              : AppColors.surface,
          border: Border.all(
            color: isSelected ? AppColors.textSecondary : AppColors.border,
          ),
          borderRadius: BorderRadius.circular(AppRadius.md),
        ),
        child: Stack(
          alignment: Alignment.center,
          children: [
            Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text(
                  topic['emoji'] ?? '',
                  style: const TextStyle(fontSize: 28),
                ),
                const SizedBox(height: AppSpacing.xs),
                Text(
                  topic['label'] ?? '',
                  style: AppTextStyles.mono(
                    fontSize: AppFontSize.xs,
                    color: isSelected
                        ? AppColors.textPrimary
                        : AppColors.textMuted,
                    letterSpacing: 0.5,
                  ),
                  textAlign: TextAlign.center,
                ),
              ],
            ),
            if (isSelected)
              Positioned(
                top: 8,
                right: 8,
                child: Container(
                  width: 8,
                  height: 8,
                  decoration: const BoxDecoration(
                    color: AppColors.textPrimary,
                    shape: BoxShape.circle,
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

class _DoneStep extends StatelessWidget {
  final int selectedCount;
  final VoidCallback onFinish;
  const _DoneStep({required this.selectedCount, required this.onFinish});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: AppSpacing.xl),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const Text('🎉', style: TextStyle(fontSize: 64), textAlign: TextAlign.center),
          const SizedBox(height: AppSpacing.lg),
          Text(
            "You're all set!",
            style: AppTextStyles.display(
              fontSize: AppFontSize.xl2,
              color: AppColors.textPrimary,
              fontWeight: FontWeight.bold,
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: AppSpacing.md),
          RichText(
            textAlign: TextAlign.center,
            text: TextSpan(
              style: AppTextStyles.body(
                fontSize: AppFontSize.md,
                color: AppColors.textSecondary,
                height: 1.6,
              ),
              children: [
                const TextSpan(text: 'Your feed is ready with '),
                TextSpan(
                  text: '$selectedCount topics',
                  style: const TextStyle(
                    color: AppColors.textPrimary,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const TextSpan(text: '. Swipe up to explore knowledge.'),
              ],
            ),
          ),
          const SizedBox(height: AppSpacing.xl),
          _PrimaryButton(label: 'Start Reading', onTap: onFinish),
        ],
      ),
    );
  }
}

class _PrimaryButton extends StatelessWidget {
  final String label;
  final VoidCallback? onTap;
  final bool enabled;

  const _PrimaryButton({
    required this.label,
    required this.onTap,
    this.enabled = true,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedOpacity(
        opacity: enabled ? 1.0 : 0.35,
        duration: const Duration(milliseconds: 200),
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: AppSpacing.md),
          decoration: BoxDecoration(
            color: AppColors.textPrimary,
            borderRadius: BorderRadius.circular(AppRadius.md),
          ),
          alignment: Alignment.center,
          child: Text(
            label,
            style: AppTextStyles.mono(
              fontSize: AppFontSize.base,
              fontWeight: FontWeight.bold,
              color: AppColors.black,
              letterSpacing: 0.5,
            ),
          ),
        ),
      ),
    );
  }
}
