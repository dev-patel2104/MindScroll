import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppColors {
  static const Color background = Color(0xFF0D0D0D);
  static const Color surface = Color(0xFF1A1A1A);
  static const Color surfaceElevated = Color(0xFF242424);
  static const Color border = Color(0xFF2A2A2A);

  static const Color textPrimary = Color(0xFFF5F5F0);
  static const Color textSecondary = Color(0xFFA8A8A0);
  static const Color textMuted = Color(0xFF6B6B65);
  static const Color textAccent = Color(0xFFE8E0D0);

  static const Color white = Color(0xFFFFFFFF);
  static const Color black = Color(0xFF000000);

  static const Map<String, List<Color>> gradients = {
    'philosophy': [Color(0xFF1A1040), Color(0xFF0D1B4B)],
    'finance': [Color(0xFF0D2818), Color(0xFF0A1F2E)],
    'poetry': [Color(0xFF2D0A1F), Color(0xFF1F0A1A)],
    'technology': [Color(0xFF0A1628), Color(0xFF0D1F3C)],
    'motivation': [Color(0xFF2D1400), Color(0xFF1F0A00)],
    'lesson': [Color(0xFF1A1A1A), Color(0xFF2A2520)],
    'quote': [Color(0xFF1A1015), Color(0xFF0D0D1A)],
    'science': [Color(0xFF0A1A1F), Color(0xFF0D2028)],
    'history': [Color(0xFF1F1400), Color(0xFF2A1A00)],
    'psychology': [Color(0xFF1A0A2D), Color(0xFF2D0A28)],
    'leadership': [Color(0xFF0A1F0A), Color(0xFF1A2D0A)],
  };

  static const Map<String, Color> accents = {
    'philosophy': Color(0xFF6B7FD4),
    'finance': Color(0xFF4CAF7A),
    'poetry': Color(0xFFD47FA0),
    'technology': Color(0xFF4A9EFF),
    'motivation': Color(0xFFFF8C42),
    'lesson': Color(0xFFC4B5A0),
    'quote': Color(0xFFB8A0D4),
    'science': Color(0xFF4AC4D4),
    'history': Color(0xFFD4A04A),
    'psychology': Color(0xFFC44AD4),
    'leadership': Color(0xFF7AD44A),
  };

  static List<Color> gradientFor(String category) =>
      gradients[category] ?? [const Color(0xFF1A1A1A), const Color(0xFF0D0D0D)];

  static Color accentFor(String category) =>
      accents[category] ?? const Color(0xFF888888);
}

class AppSpacing {
  static const double xs = 4;
  static const double sm = 8;
  static const double md = 16;
  static const double lg = 24;
  static const double xl = 32;
  static const double xxl = 48;
  static const double xxxl = 64;
}

class AppRadius {
  static const double sm = 6;
  static const double md = 12;
  static const double lg = 20;
  static const double full = 999;
}

class AppFontSize {
  static const double xs = 10;
  static const double sm = 12;
  static const double base = 14;
  static const double md = 16;
  static const double lg = 18;
  static const double xl = 22;
  static const double xl2 = 28;
  static const double xl3 = 36;
  static const double xl4 = 44;
}

class AppTextStyles {
  static TextStyle display({
    double? fontSize,
    FontWeight? fontWeight,
    Color? color,
    FontStyle? fontStyle,
    double? letterSpacing,
    double? height,
  }) =>
      GoogleFonts.playfairDisplay(
        fontSize: fontSize,
        fontWeight: fontWeight,
        color: color,
        fontStyle: fontStyle,
        letterSpacing: letterSpacing,
        height: height,
      );

  static TextStyle body({
    double? fontSize,
    FontWeight? fontWeight,
    Color? color,
    FontStyle? fontStyle,
    double? letterSpacing,
    double? height,
  }) =>
      GoogleFonts.dmSans(
        fontSize: fontSize,
        fontWeight: fontWeight,
        color: color,
        fontStyle: fontStyle,
        letterSpacing: letterSpacing,
        height: height,
      );

  static TextStyle mono({
    double? fontSize,
    FontWeight? fontWeight,
    Color? color,
    FontStyle? fontStyle,
    double? letterSpacing,
    double? height,
  }) =>
      GoogleFonts.spaceMono(
        fontSize: fontSize,
        fontWeight: fontWeight,
        color: color,
        fontStyle: fontStyle,
        letterSpacing: letterSpacing,
        height: height,
      );
}
