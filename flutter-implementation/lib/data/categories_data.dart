import 'package:flutter/material.dart';
import '../models/category_model.dart';
import '../constants/theme.dart';

final Map<String, CategoryModel> categories = {
  'philosophy': const CategoryModel(
    id: 'philosophy',
    label: 'Philosophy',
    icon: Icons.all_inclusive,
    gradient: [Color(0xFF1A1040), Color(0xFF0D1B4B)],
    accent: Color(0xFF6B7FD4),
    description: 'Timeless wisdom and deep reflection',
  ),
  'finance': const CategoryModel(
    id: 'finance',
    label: 'Finance',
    icon: Icons.trending_up,
    gradient: [Color(0xFF0D2818), Color(0xFF0A1F2E)],
    accent: Color(0xFF4CAF7A),
    description: 'Build wealth, understand money',
  ),
  'poetry': const CategoryModel(
    id: 'poetry',
    label: 'Poetry',
    icon: Icons.auto_stories,
    gradient: [Color(0xFF2D0A1F), Color(0xFF1F0A1A)],
    accent: Color(0xFFD47FA0),
    description: 'Words that move the soul',
  ),
  'technology': const CategoryModel(
    id: 'technology',
    label: 'Technology',
    icon: Icons.memory,
    gradient: [Color(0xFF0A1628), Color(0xFF0D1F3C)],
    accent: Color(0xFF4A9EFF),
    description: 'How our world is built',
  ),
  'motivation': const CategoryModel(
    id: 'motivation',
    label: 'Motivation',
    icon: Icons.flash_on,
    gradient: [Color(0xFF2D1400), Color(0xFF1F0A00)],
    accent: Color(0xFFFF8C42),
    description: 'Fuel for your ambitions',
  ),
  'lesson': const CategoryModel(
    id: 'lesson',
    label: 'Life Lessons',
    icon: Icons.explore,
    gradient: [Color(0xFF1A1A1A), Color(0xFF2A2520)],
    accent: Color(0xFFC4B5A0),
    description: 'Earned wisdom from lived experience',
  ),
  'quote': const CategoryModel(
    id: 'quote',
    label: 'Quotes',
    icon: Icons.format_quote,
    gradient: [Color(0xFF1A1015), Color(0xFF0D0D1A)],
    accent: Color(0xFFB8A0D4),
    description: 'Words worth remembering',
  ),
  'science': const CategoryModel(
    id: 'science',
    label: 'Science',
    icon: Icons.science,
    gradient: [Color(0xFF0A1A1F), Color(0xFF0D2028)],
    accent: Color(0xFF4AC4D4),
    description: 'Curiosity meets discovery',
  ),
  'history': const CategoryModel(
    id: 'history',
    label: 'History',
    icon: Icons.history,
    gradient: [Color(0xFF1F1400), Color(0xFF2A1A00)],
    accent: Color(0xFFD4A04A),
    description: 'Lessons from those who came before',
  ),
  'psychology': const CategoryModel(
    id: 'psychology',
    label: 'Psychology',
    icon: Icons.psychology,
    gradient: [Color(0xFF1A0A2D), Color(0xFF2D0A28)],
    accent: Color(0xFFC44AD4),
    description: 'Understanding the human mind',
  ),
  'leadership': const CategoryModel(
    id: 'leadership',
    label: 'Leadership',
    icon: Icons.people,
    gradient: [Color(0xFF0A1F0A), Color(0xFF1A2D0A)],
    accent: Color(0xFF7AD44A),
    description: 'Leading with purpose and clarity',
  ),
};

CategoryModel? categoryFor(String id) => categories[id];

const List<Map<String, String>> onboardingTopics = [
  {'id': 'philosophy', 'emoji': '🔮', 'label': 'Philosophy'},
  {'id': 'technology', 'emoji': '💡', 'label': 'Technology'},
  {'id': 'finance', 'emoji': '📈', 'label': 'Finance'},
  {'id': 'poetry', 'emoji': '🌹', 'label': 'Poetry'},
  {'id': 'history', 'emoji': '🏛️', 'label': 'History'},
  {'id': 'science', 'emoji': '🔬', 'label': 'Science'},
  {'id': 'motivation', 'emoji': '⚡', 'label': 'Motivation'},
  {'id': 'lesson', 'emoji': '🧭', 'label': 'Life Lessons'},
  {'id': 'leadership', 'emoji': '🦁', 'label': 'Leadership'},
  {'id': 'psychology', 'emoji': '🧠', 'label': 'Psychology'},
  {'id': 'quote', 'emoji': '💬', 'label': 'Quotes'},
];
