class CardModel {
  final String id;
  final String type; // 'QUOTE' | 'PHILOSOPHY' | 'FACT' | 'POEM' | 'LESSON' | 'BOOK_EXCERPT'
  final String category;
  final String? title;
  final String content;
  final String? author;
  final String? source;
  final String? year;
  final List<String>? tags;

  // Book excerpt
  final String? bookTitle;
  final String? excerpt;

  // Fact
  final String? headline;
  final String? statistic;
  final String? explanation;

  // Poem
  final List<String>? stanzas;
  final String? poetryTitle;

  // Lesson
  final String? takeaway;
  final List<String>? points;

  // Philosophy
  final String? concept;
  final String? reflection;
  final String? thinker;

  const CardModel({
    required this.id,
    required this.type,
    required this.category,
    this.title,
    required this.content,
    this.author,
    this.source,
    this.year,
    this.tags,
    this.bookTitle,
    this.excerpt,
    this.headline,
    this.statistic,
    this.explanation,
    this.stanzas,
    this.poetryTitle,
    this.takeaway,
    this.points,
    this.concept,
    this.reflection,
    this.thinker,
  });
}
