import React from 'react';
import { Card } from '../data/cards';
import PhilosophyCard from './PhilosophyCard';
import QuoteCard from './QuoteCard';
import FactCard from './FactCard';
import PoemCard from './PoemCard';
import LessonCard from './LessonCard';
import BookExcerptCard from './BookExcerptCard';

interface Props {
  card: Card;
}

export default function CardRenderer({ card }: Props) {
  switch (card.type) {
    case 'PHILOSOPHY':
      return <PhilosophyCard card={card} />;
    case 'QUOTE':
      return <QuoteCard card={card} />;
    case 'FACT':
      return <FactCard card={card} />;
    case 'POEM':
      return <PoemCard card={card} />;
    case 'LESSON':
      return <LessonCard card={card} />;
    case 'BOOK_EXCERPT':
      return <BookExcerptCard card={card} />;
  }
}
