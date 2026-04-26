import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _kStorageKey = 'mindscroll_user';

class UserStore extends ChangeNotifier {
  List<String> _interests = [];
  bool _hasCompletedOnboarding = false;
  bool _darkMode = true;
  List<String> _bookmarks = [];
  List<String> _readHistory = [];
  int _dailyGoal = 10;
  int _dailyRead = 0;
  String _lastReadDate = '';
  int _streakDays = 0;
  int _totalRead = 0;

  // Getters
  List<String> get interests => _interests;
  bool get hasCompletedOnboarding => _hasCompletedOnboarding;
  bool get darkMode => _darkMode;
  List<String> get bookmarks => _bookmarks;
  List<String> get readHistory => _readHistory;
  int get dailyGoal => _dailyGoal;
  int get dailyRead => _dailyRead;
  String get lastReadDate => _lastReadDate;
  int get streakDays => _streakDays;
  int get totalRead => _totalRead;

  String _today() => DateTime.now().toIso8601String().split('T')[0];

  String _yesterday() {
    final d = DateTime.now().subtract(const Duration(days: 1));
    return d.toIso8601String().split('T')[0];
  }

  void setInterests(List<String> interests) {
    _interests = interests;
    notifyListeners();
    _persist();
  }

  void completeOnboarding() {
    _hasCompletedOnboarding = true;
    notifyListeners();
    _persist();
  }

  void toggleBookmark(String cardId) {
    if (_bookmarks.contains(cardId)) {
      _bookmarks = _bookmarks.where((id) => id != cardId).toList();
    } else {
      _bookmarks = [..._bookmarks, cardId];
    }
    notifyListeners();
    _persist();
  }

  void markRead(String cardId) {
    if (_readHistory.contains(cardId)) return;

    final today = _today();
    final yesterday = _yesterday();

    int newStreak = _streakDays;
    int newDailyRead = _dailyRead;

    if (_lastReadDate == today) {
      newDailyRead = _dailyRead + 1;
    } else if (_lastReadDate == yesterday) {
      newDailyRead = 1;
      newStreak = _streakDays + 1;
    } else {
      newDailyRead = 1;
      newStreak = _lastReadDate.isEmpty ? 1 : 1;
    }

    _readHistory = [..._readHistory, cardId];
    _dailyRead = newDailyRead;
    _lastReadDate = today;
    _streakDays = newStreak;
    _totalRead = _totalRead + 1;
    notifyListeners();
    _persist();
  }

  void setDailyGoal(int goal) {
    _dailyGoal = goal;
    notifyListeners();
    _persist();
  }

  void setDarkMode(bool enabled) {
    _darkMode = enabled;
    notifyListeners();
    _persist();
  }

  Future<void> hydrate() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final raw = prefs.getString(_kStorageKey);
      if (raw != null) {
        final data = jsonDecode(raw) as Map<String, dynamic>;
        _interests = List<String>.from(data['interests'] ?? []);
        _hasCompletedOnboarding = data['hasCompletedOnboarding'] ?? false;
        _darkMode = data['darkMode'] ?? true;
        _bookmarks = List<String>.from(data['bookmarks'] ?? []);
        _readHistory = List<String>.from(data['readHistory'] ?? []);
        _dailyGoal = data['dailyGoal'] ?? 10;
        _dailyRead = data['dailyRead'] ?? 0;
        _lastReadDate = data['lastReadDate'] ?? '';
        _streakDays = data['streakDays'] ?? 0;
        _totalRead = data['totalRead'] ?? 0;
        notifyListeners();
      }
    } catch (_) {}
  }

  Future<void> _persist() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString(
        _kStorageKey,
        jsonEncode({
          'interests': _interests,
          'hasCompletedOnboarding': _hasCompletedOnboarding,
          'darkMode': _darkMode,
          'bookmarks': _bookmarks,
          'readHistory': _readHistory,
          'dailyGoal': _dailyGoal,
          'dailyRead': _dailyRead,
          'lastReadDate': _lastReadDate,
          'streakDays': _streakDays,
          'totalRead': _totalRead,
        }),
      );
    } catch (_) {}
  }
}
