import 'package:flutter/foundation.dart';
import '../models/card_model.dart';
import '../data/cards_data.dart';

class FeedStore extends ChangeNotifier {
  List<CardModel> _cards = [];
  int _currentIndex = 0;
  List<String> _hiddenCategories = [];
  bool _isLoading = false;

  List<CardModel> get cards => _cards;
  int get currentIndex => _currentIndex;
  List<String> get hiddenCategories => _hiddenCategories;
  bool get isLoading => _isLoading;

  void initFeed(List<String> interests) {
    _isLoading = true;
    notifyListeners();

    var filtered = getCardsByInterests(interests);
    filtered = filtered.where((c) => !_hiddenCategories.contains(c.category)).toList();
    _cards = shuffleCards(filtered);
    _currentIndex = 0;
    _isLoading = false;
    notifyListeners();
  }

  void setCurrentIndex(int index) {
    _currentIndex = index;
    notifyListeners();
  }

  void hideCategory(String categoryId) {
    _hiddenCategories = [..._hiddenCategories, categoryId];
    _cards = _cards.where((c) => c.category != categoryId).toList();
    notifyListeners();
  }

  void shuffleFeed() {
    _cards = shuffleCards(_cards);
    _currentIndex = 0;
    notifyListeners();
  }

  void resetHidden() {
    _hiddenCategories = [];
    notifyListeners();
  }
}
