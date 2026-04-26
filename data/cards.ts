import { CategoryId, CardType } from './categories';

export interface Card {
  id: string;
  type: CardType;
  category: CategoryId;
  title?: string;
  content: string;
  author?: string;
  source?: string;
  year?: string;
  tags?: string[];
  // Book excerpt specific
  bookTitle?: string;
  excerpt?: string;
  // Fact specific
  headline?: string;
  statistic?: string;
  explanation?: string;
  // Poem specific
  stanzas?: string[];
  poetryTitle?: string;
  // Lesson specific
  takeaway?: string;
  points?: string[];
  // Philosophy specific
  concept?: string;
  reflection?: string;
  thinker?: string;
}

export const CARDS: Card[] = [
  // ─── QUOTES ───────────────────────────────────────────────────────────
  {
    id: 'q-001',
    type: 'QUOTE',
    category: 'quote',
    content: 'You have power over your mind, not outside events. Realize this, and you will find strength.',
    author: 'Marcus Aurelius',
    source: 'Meditations',
    year: '161–180 AD',
    tags: ['stoicism', 'mindset', 'control'],
  },
  {
    id: 'q-002',
    type: 'QUOTE',
    category: 'quote',
    content: 'Seek wealth, not money or status. Wealth is having assets that earn while you sleep. Money is how we transfer time and wealth. Status is your place in the social hierarchy.',
    author: 'Naval Ravikant',
    source: 'How to Get Rich (without getting lucky)',
    year: '2018',
    tags: ['wealth', 'finance', 'mindset'],
  },
  {
    id: 'q-003',
    type: 'QUOTE',
    category: 'quote',
    content: 'Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.',
    author: 'Rumi',
    source: 'The Masnavi',
    year: '13th century',
    tags: ['wisdom', 'growth', 'self-improvement'],
  },
  {
    id: 'q-004',
    type: 'QUOTE',
    category: 'motivation',
    content: 'Do not go where the path may lead, go instead where there is no path and leave a trail.',
    author: 'Ralph Waldo Emerson',
    source: 'Essays: Second Series',
    year: '1844',
    tags: ['courage', 'innovation', 'leadership'],
  },
  {
    id: 'q-005',
    type: 'QUOTE',
    category: 'motivation',
    content: 'It is not the mountain we conquer but ourselves.',
    author: 'Edmund Hillary',
    tags: ['determination', 'inner strength', 'achievement'],
  },

  // ─── PHILOSOPHY ───────────────────────────────────────────────────────
  {
    id: 'ph-001',
    type: 'PHILOSOPHY',
    category: 'philosophy',
    concept: 'The Dichotomy of Control',
    thinker: 'Epictetus',
    content: 'Some things are in our control and others are not. In our control are opinion, pursuit, desire, aversion — in a word, whatever are our own actions. Not in our control are body, property, reputation, command — whatever are not our own actions.',
    reflection: 'What in your life are you spending energy on that you cannot control? What would shift if you redirected that energy inward?',
    source: 'Enchiridion',
    year: '125 AD',
    tags: ['stoicism', 'control', 'peace'],
  },
  {
    id: 'ph-002',
    type: 'PHILOSOPHY',
    category: 'philosophy',
    concept: 'Memento Mori',
    thinker: 'Marcus Aurelius',
    content: 'Think of yourself as dead. You have lived your life. Now take what\'s left and live it properly. Remembering that you will die is the best way to avoid the trap of thinking you have something to lose.',
    reflection: 'If you knew this was your last year, what would you stop tolerating? What would you finally begin?',
    source: 'Meditations, Book 7',
    year: '170 AD',
    tags: ['mortality', 'urgency', 'stoicism'],
  },
  {
    id: 'ph-003',
    type: 'PHILOSOPHY',
    category: 'philosophy',
    concept: 'Ikigai — Your Reason for Being',
    thinker: 'Japanese Philosophy',
    content: 'Ikigai (生き甲斐) sits at the intersection of four circles: What you love, What you are good at, What the world needs, and What you can be paid for. Where all four overlap — that is your ikigai. Most people live in only one or two circles and wonder why they feel empty.',
    reflection: 'Which of the four circles feels most alive in you right now? Which one needs the most attention?',
    source: 'Okinawan Life Philosophy',
    tags: ['purpose', 'meaning', 'work', 'joy'],
  },
  {
    id: 'ph-004',
    type: 'PHILOSOPHY',
    category: 'philosophy',
    concept: 'The Allegory of the Cave',
    thinker: 'Plato',
    content: 'Imagine prisoners chained in a cave, seeing only shadows on the wall — they believe the shadows are reality. When one prisoner escapes and sees the sun, he is blinded at first, then awed. Returning to tell the others, they refuse to believe him.',
    reflection: 'What shadows are you mistaking for reality? What might the "sun" outside your current worldview look like?',
    source: 'The Republic, Book VII',
    year: '380 BC',
    tags: ['perception', 'truth', 'enlightenment'],
  },

  // ─── FINANCE ──────────────────────────────────────────────────────────
  {
    id: 'fi-001',
    type: 'FACT',
    category: 'finance',
    headline: 'The Eighth Wonder of the World',
    statistic: '$1,000 → $117,390',
    content: 'Albert Einstein reportedly called compound interest the eighth wonder of the world. If you invest $1,000 at age 25 with a 10% annual return, by age 65 you have $117,390 — without adding another dollar. Start at 35 instead, and you end up with only $45,259. The cost of waiting 10 years: $72,131.',
    explanation: 'Time is the multiplier. The best financial decision isn\'t which stock to pick — it\'s starting earlier.',
    source: 'Compound Interest Mathematics',
    tags: ['investing', 'compound interest', 'time value'],
  },
  {
    id: 'fi-002',
    type: 'BOOK_EXCERPT',
    category: 'finance',
    bookTitle: 'The Richest Man in Babylon',
    author: 'George S. Clason',
    title: 'Pay Yourself First',
    content: 'A part of all you earn is yours to keep. It should be not less than a tenth no matter how little you earn. It can be as much more as you can afford. Pay yourself first.',
    excerpt: 'Arkad\'s first cure for a lean purse was simple: "I found the road to wealth when I decided that a part of all I earn is mine to keep."',
    source: 'The Richest Man in Babylon, 1926',
    tags: ['savings', 'wealth', 'habit'],
  },
  {
    id: 'fi-003',
    type: 'FACT',
    category: 'finance',
    headline: 'Index Funds Beat 90% of Pros',
    statistic: '90%',
    content: 'Over any 20-year period, passive index funds outperform approximately 90% of actively managed funds. The reason: fees. A 1% annual fee sounds small, but over 30 years it consumes roughly 25% of your final portfolio value.',
    explanation: 'Warren Buffett won a 10-year, $1M bet against hedge funds using a simple S&P 500 index fund. The index won by a landslide.',
    source: 'S&P SPIVA Report, Buffett\'s 2017 Letter',
    tags: ['investing', 'index funds', 'passive investing'],
  },
  {
    id: 'fi-004',
    type: 'LESSON',
    category: 'finance',
    title: 'The Four Laws of Financial Freedom',
    content: 'Building wealth is not about income — it\'s about the gap between what you earn and what you spend, intelligently invested over time.',
    points: [
      'Earn more than you need (develop valuable skills)',
      'Spend less than you earn (widen the gap)',
      'Invest the difference consistently (compound it)',
      'Protect what you build (insurance, diversification)',
    ],
    takeaway: 'Financial freedom is a math problem, not a luck problem. Change the variables you control.',
    tags: ['wealth building', 'personal finance'],
  },

  // ─── TECHNOLOGY ───────────────────────────────────────────────────────
  {
    id: 'te-001',
    type: 'FACT',
    category: 'technology',
    headline: 'How the Internet Actually Works',
    statistic: '~4.9 billion',
    content: 'When you visit a website, your request is broken into thousands of small "packets," each finding its own optimal path across routers worldwide — potentially different routes for different packets — then reassembled in order at your screen. This is called packet switching, invented in the 1960s by Paul Baran.',
    explanation: 'The internet has no single center. It\'s a resilient web designed to survive nuclear attacks by routing around damage.',
    source: 'TCP/IP Protocol Suite, 1974',
    tags: ['internet', 'networking', 'history'],
  },
  {
    id: 'te-002',
    type: 'PHILOSOPHY',
    category: 'technology',
    concept: 'First Principles Thinking',
    thinker: 'Elon Musk / Aristotle',
    content: 'First principles thinking means boiling things down to the fundamental truths — then reasoning up from there. Elon Musk applied this to SpaceX: "What is a rocket made of? Aerospace-grade aluminum, titanium, copper, carbon fiber. Why is it so expensive? Because everyone says so. What if we bought the raw materials and built it ourselves?"',
    reflection: 'What do you accept as "just the way things are" that might actually be a convention you could rebuild from scratch?',
    source: 'Elon Musk interview, TED 2013',
    tags: ['thinking', 'innovation', 'problem solving'],
  },
  {
    id: 'te-003',
    type: 'FACT',
    category: 'technology',
    headline: 'Moore\'s Law and Its Limits',
    statistic: '2× every 2 years',
    content: 'Gordon Moore observed in 1965 that the number of transistors on a chip doubles approximately every two years, driving exponential improvements in computing power. A smartphone today has more computing power than all of NASA had in 1969. But Moore\'s Law is slowing — we\'re approaching atomic limits.',
    explanation: 'The next frontier isn\'t squeezing more silicon — it\'s quantum computing, neuromorphic chips, and new architectures.',
    source: 'Gordon Moore, Electronics Magazine, 1965',
    tags: ['computing', 'exponential growth', 'semiconductors'],
  },

  // ─── POETRY ───────────────────────────────────────────────────────────
  {
    id: 'po-001',
    type: 'POEM',
    category: 'poetry',
    poetryTitle: 'If—',
    author: 'Rudyard Kipling',
    stanzas: [
      'If you can keep your head when all about you\n   Are losing theirs and blaming it on you,\nIf you can trust yourself when all men doubt you,\n   But make allowance for their doubting too;',
      'If you can dream—and not make dreams your master;\n   If you can think—and not make thoughts your aim;\nIf you can meet with Triumph and Disaster\n   And treat those two impostors just the same;',
    ],
    content: 'One of the most beloved poems in the English language — a father\'s letter to his son on what it means to be truly human.',
    source: 'Rewards and Fairies, 1910',
    tags: ['resilience', 'character', 'manhood', 'wisdom'],
  },
  {
    id: 'po-002',
    type: 'POEM',
    category: 'poetry',
    poetryTitle: 'The Summer Day',
    author: 'Mary Oliver',
    stanzas: [
      'Tell me, what is it you plan to do\nwith your one wild and precious life?',
      'I don\'t know exactly what a prayer is.\nI do know how to pay attention, how to fall down\ninto the grass, how to kneel down in the grass,\nhow to be idle and blessed, how to stroll through the fields.',
    ],
    content: 'Mary Oliver asks the question that haunts every life. Not with guilt, but with wonder.',
    source: 'House of Light, 1990',
    tags: ['purpose', 'attention', 'life', 'wonder'],
  },
  {
    id: 'po-003',
    type: 'POEM',
    category: 'poetry',
    poetryTitle: 'Still I Rise',
    author: 'Maya Angelou',
    stanzas: [
      'You may write me down in history\nWith your bitter, twisted lies,\nYou may trod me in the very dirt\nBut still, like dust, I\'ll rise.',
      'Out of the huts of history\'s shame\nI rise\nUp from a past that\'s rooted in pain\nI rise\nI\'m a black ocean, leaping and wide,\nWelling and swelling I bear in the tide.',
    ],
    content: 'A declaration of indestructible dignity. Three words that changed how a generation understood resilience.',
    source: 'And Still I Rise, 1978',
    tags: ['resilience', 'dignity', 'triumph', 'identity'],
  },

  // ─── LIFE LESSONS ─────────────────────────────────────────────────────
  {
    id: 'le-001',
    type: 'LESSON',
    category: 'lesson',
    title: 'The 1% Better Rule',
    content: 'If you get 1% better at something every day for a year, you end up 37 times better than when you started. If you get 1% worse every day, you decline to nearly zero. Habits are the compound interest of self-improvement.',
    points: [
      'Small improvements feel insignificant in the moment',
      'But they accumulate into extraordinary results over time',
      'The goal isn\'t massive overnight change — it\'s a system',
      'Identity shapes habits: become the person, not just the outcome',
    ],
    takeaway: 'Don\'t ask "What do I want to achieve?" Ask "Who do I want to become?" Then vote for that person with every small choice.',
    author: 'James Clear',
    source: 'Atomic Habits, 2018',
    tags: ['habits', 'growth', 'systems', 'improvement'],
  },
  {
    id: 'le-002',
    type: 'LESSON',
    category: 'lesson',
    title: 'The Regret Minimization Framework',
    content: 'When Jeff Bezos was deciding whether to leave a lucrative Wall Street job to start Amazon, he asked: "In my 80s, looking back on my life, will I regret not trying this?" The answer was obvious. He called it the regret minimization framework.',
    points: [
      'Project yourself to age 80, looking back',
      'Ask: will I regret NOT doing this?',
      'Regrets of inaction sting longer than regrets of action',
      'Failures are recoverable; unlived possibilities are not',
    ],
    takeaway: 'The biggest risk isn\'t failing — it\'s never finding out what you were capable of.',
    author: 'Jeff Bezos',
    source: 'Amazon shareholder letters, various',
    tags: ['decision making', 'risk', 'regret', 'courage'],
  },
  {
    id: 'le-003',
    type: 'LESSON',
    category: 'lesson',
    title: 'The 5-Year Test',
    content: 'When facing a difficult decision, ask yourself: will this matter in 5 years? Most urgent things are not important. Most important things are not urgent. The tyranny of the urgent is what keeps people from ever doing what matters most.',
    points: [
      'Urgent ≠ Important (Eisenhower Matrix)',
      'Most crises dissolve with a week\'s perspective',
      'Your calendar reveals your true priorities',
      'Protect deep work time like appointments you cannot cancel',
    ],
    takeaway: 'If it won\'t matter in 5 years, don\'t give it more than 5 minutes of stress today.',
    tags: ['decision making', 'priorities', 'time management'],
  },

  // ─── SCIENCE ──────────────────────────────────────────────────────────
  {
    id: 'sc-001',
    type: 'FACT',
    category: 'science',
    headline: 'You Are Made of Stars',
    statistic: '~7,000,000,000,000,000,000,000,000,000 atoms',
    content: 'Every atom in your body heavier than helium was forged inside a star that exploded before our solar system was born. The iron in your blood, the calcium in your bones, the oxygen you breathe — all of it was manufactured in stellar furnaces billions of years ago.',
    explanation: '"We are a way for the cosmos to know itself." — Carl Sagan. You are not in the universe. You are the universe, looking at itself.',
    source: 'Astrophysics / Carl Sagan, Cosmos, 1980',
    tags: ['astronomy', 'existence', 'wonder', 'cosmos'],
  },

  // ─── MOTIVATION ───────────────────────────────────────────────────────
  {
    id: 'mo-001',
    type: 'QUOTE',
    category: 'motivation',
    content: 'The impediment to action advances action. What stands in the way becomes the way.',
    author: 'Marcus Aurelius',
    source: 'Meditations',
    tags: ['obstacles', 'stoicism', 'resilience'],
  },
  {
    id: 'mo-002',
    type: 'LESSON',
    category: 'motivation',
    title: 'The Two Lists',
    content: 'Warren Buffett\'s 5/25 rule: Write down your top 25 goals. Circle your top 5. The remaining 20? Avoid them at all costs — they are your biggest distractions, because they\'re compelling enough to pursue but not important enough to matter.',
    points: [
      'Everything on your list feels important',
      'But attention is finite — allocation determines outcomes',
      'Good opportunities are the enemy of great ones',
      'Say no to almost everything',
    ],
    takeaway: 'What\'s on your "avoid at all costs" list? That\'s where most people spend their lives.',
    author: 'Warren Buffett',
    tags: ['focus', 'goals', 'priorities', 'success'],
  },

  // ─── PSYCHOLOGY ───────────────────────────────────────────────────────
  {
    id: 'ps-001',
    type: 'FACT',
    category: 'psychology',
    headline: 'The Spotlight Effect',
    statistic: '~50% overestimation',
    content: 'People consistently overestimate how much others notice them. In studies, participants wearing an embarrassing shirt believed ~50% of people would notice it. The actual number was around 25%. We are the center of our own universe — but not anyone else\'s.',
    explanation: 'Most people are too busy worrying about their own spotlight to focus on yours. Freedom comes from truly internalizing this.',
    source: 'Gilovich et al., Journal of Personality and Social Psychology, 2000',
    tags: ['social psychology', 'self-consciousness', 'anxiety'],
  },
  {
    id: 'ps-002',
    type: 'PHILOSOPHY',
    category: 'psychology',
    concept: 'The Hedonic Treadmill',
    thinker: 'Brickman & Campbell',
    content: 'Lottery winners and accident victims who become paraplegic both return to approximately the same baseline happiness within two years. We adapt to our circumstances — good or bad — faster than we think. The raise, the house, the relationship: none will make you as happy as you imagine, for as long as you imagine.',
    reflection: 'If you\'re postponing happiness until a future milestone, what would it mean to find it in what you already have?',
    source: 'Hedonic Relativism and Planning the Good Society, 1971',
    tags: ['happiness', 'adaptation', 'expectations', 'presence'],
  },

  // ─── BOOK EXCERPT ─────────────────────────────────────────────────────
  {
    id: 'bk-001',
    type: 'BOOK_EXCERPT',
    category: 'lesson',
    bookTitle: 'Man\'s Search for Meaning',
    author: 'Viktor Frankl',
    title: 'The Last Human Freedom',
    content: 'Everything can be taken from a man but one thing: the last of the human freedoms — to choose one\'s attitude in any given set of circumstances, to choose one\'s own way.',
    excerpt: 'Between stimulus and response there is a space. In that space is our power to choose our response. In our response lies our growth and our freedom.',
    source: 'Man\'s Search for Meaning, 1946',
    tags: ['freedom', 'resilience', 'meaning', 'choice'],
  },
  {
    id: 'bk-002',
    type: 'BOOK_EXCERPT',
    category: 'philosophy',
    bookTitle: 'The Alchemist',
    author: 'Paulo Coelho',
    title: 'The Language of the World',
    content: 'When you want something, all the universe conspires in helping you to achieve it. This is the Soul of the World — the force that everything on earth is transformed by the same hand.',
    excerpt: '"There is one great truth on this planet: whoever you are, or whatever it is that you do, when you really want something, it\'s because that desire originated in the soul of the universe."',
    source: 'The Alchemist, 1988',
    tags: ['destiny', 'desire', 'universe', 'journey'],
  },
];

export function getCardsByCategory(categoryId: CategoryId): Card[] {
  return CARDS.filter((c) => c.category === categoryId);
}

export function getCardsByInterests(interests: CategoryId[]): Card[] {
  if (interests.length === 0) return CARDS;
  return CARDS.filter((c) => interests.includes(c.category));
}

export function shuffleCards(cards: Card[]): Card[] {
  const arr = [...cards];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
