import 'package:flutter/material.dart';

class CategoryModel {
  final String id;
  final String label;
  final IconData icon;
  final List<Color> gradient;
  final Color accent;
  final String description;

  const CategoryModel({
    required this.id,
    required this.label,
    required this.icon,
    required this.gradient,
    required this.accent,
    required this.description,
  });
}
