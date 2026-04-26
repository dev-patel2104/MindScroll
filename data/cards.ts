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
    concept: 'Ikigai: Your Reason for Being',
    thinker: 'Japanese Philosophy',
    content: 'Ikigai (生き甲斐) describes the sweet spot where four things overlap: what you love, what you are good at, what the world needs, and what you can be paid for. The Japanese believe that finding this overlap is the reason you get out of bed in the morning. Most people spend their lives inside only one or two of these circles and quietly wonder why something feels off.',
    reflection: 'Which of the four circles feels most alive in you right now? Which one have you been ignoring?',
    source: 'Okinawan Life Philosophy',
    tags: ['purpose', 'meaning', 'work', 'joy'],
  },
  {
    id: 'ph-004',
    type: 'PHILOSOPHY',
    category: 'philosophy',
    concept: 'The Allegory of the Cave',
    thinker: 'Plato',
    content: 'Picture prisoners who have spent their whole lives chained in a cave, watching shadows flicker across a wall. To them, those shadows are reality. When one prisoner breaks free and stumbles into sunlight, the brightness nearly blinds him. He sees the world as it actually is. He goes back to tell the others. They do not believe him.',
    reflection: 'What shadows are you mistaking for reality? What might the world look like if you stepped outside your current frame of reference?',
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
    content: 'Albert Einstein reportedly called compound interest the eighth wonder of the world. Put $1,000 away at 25 with a 10% annual return and leave it alone. By 65 that single investment grows to $117,390. Wait until 35 to start and the same money becomes $45,259. Ten years of waiting costs you $72,131.',
    explanation: 'The best financial decision you can make has nothing to do with picking the right stock. It is starting today rather than waiting for a better time.',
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
    content: 'Building wealth has less to do with your income than most people think. What actually matters is the gap between what you earn and what you spend, and what you do with that gap over time.',
    points: [
      'Earn more than you need by developing genuinely valuable skills',
      'Spend less than you earn and widen that gap intentionally',
      'Invest the difference consistently and let it compound',
      'Protect what you build through insurance and diversification',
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
    content: 'Every time you visit a website, your request gets split into thousands of tiny pieces called packets. Each one finds its own route across global routers, sometimes taking completely different paths, and they are all reassembled in order by the time they reach your screen. This technique, called packet switching, was invented in the 1960s by Paul Baran.',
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
    content: 'First principles thinking is about stripping a problem down to what you actually know to be true, then building your answer from there rather than borrowing someone else\'s assumptions. Musk applied this when building SpaceX: "What is a rocket made of? Aerospace-grade aluminum, titanium, copper, carbon fiber. Why is it so expensive? Because everyone says so. What if we bought the raw materials and built it ourselves?"',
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
    content: 'In 1965, Gordon Moore noticed that the number of transistors you could fit on a chip was doubling roughly every two years. That single observation predicted decades of exponential computing growth. Your smartphone today carries more processing power than all of NASA did in 1969. But we are getting close to the physical limits of silicon, and the doubling is starting to slow down.',
    explanation: 'The next era of computing will not come from fitting more onto silicon. It will come from rethinking the architecture entirely: quantum computing, neuromorphic chips, and approaches we are still figuring out.',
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
    content: 'Kipling wrote this as a letter to his son, but it reads like advice from the best version of yourself. Few poems have packed this much into so little.',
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
    content: 'Angelou wrote this as a direct address to every force that ever tried to diminish her. It became an anthem for anyone who has ever been told they do not belong.',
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
      'The goal is a system, not a single dramatic leap',
      'Identity shapes habits: become the person first, not just the outcome',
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
    takeaway: 'The real risk is not failure. It is getting to the end without ever finding out what you were capable of.',
    author: 'Jeff Bezos',
    source: 'Amazon shareholder letters, various',
    tags: ['decision making', 'risk', 'regret', 'courage'],
  },
  {
    id: 'le-003',
    type: 'LESSON',
    category: 'lesson',
    title: 'The 5-Year Test',
    content: 'Most of what feels urgent right now will not matter in five years. And most of what actually matters never feels urgent at all. That gap is where people\'s best years quietly disappear.',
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
    content: 'Every atom in your body heavier than helium was forged inside a dying star. The iron in your blood, the calcium in your bones, the oxygen in your lungs: all of it was made in stellar explosions that happened long before our solar system existed.',
    explanation: 'Carl Sagan put it simply: "We are a way for the cosmos to know itself." You are not a passenger in the universe. You are made of it.',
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
    content: 'Warren Buffett supposedly gave this advice to his pilot: write down your top 25 goals, then circle your top 5. Now treat the other 20 as your avoid-at-all-costs list. Not because they are bad goals, but because they are compelling enough to distract you without being important enough to change your life.',
    points: [
      'Everything on your list feels important',
      'But attention is finite and where you put it is everything',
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
    content: 'People vastly overestimate how much others notice them. In one study, participants had to wear an embarrassing t-shirt into a room, then guess how many people noticed. Their guess was around half the room. Reality: about a quarter. Everyone is too busy worrying about their own impression to spend much time on yours.',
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
    content: 'A landmark study tracked lottery winners and people who had recently become paraplegic. Within two years, both groups returned to roughly the same happiness level they had before. We adapt to our circumstances far faster than we expect. The raise, the house, the relationship you are waiting for: none of them will feel the way you think, or for as long as you think.',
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
    content: 'When you want something, all the universe conspires in helping you to achieve it. Coelho called this the Soul of the World: the idea that a shared desire runs through all living things and bends toward those who pursue it with conviction.',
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
