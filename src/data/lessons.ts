export interface LessonStep {
  id: string;
  speaker: string;
  promptRu: string;
  targetPhrase: string;
  options: string[];
  correctOption: string;
  tipRu: string;
}

export interface Lesson {
  id: string;
  title: string;
  category: string;
  durationSec: number;
  level: string;
  steps: LessonStep[];
}

export const LESSONS: Lesson[] = [
  {
    id: 'coffee-berlin-01',
    title: 'Кофе в Берлине',
    category: 'Путешествия и быт',
    durationSec: 120,
    level: 'A2–B1',
    steps: [
      {
        id: 'coffee-order',
        speaker: 'Бариста',
        promptRu: 'Попросите средний овсяный латте с собой и уточните, чтобы его приготовили не слишком горячим.',
        targetPhrase: 'I’d love a medium oat latte to go, please — not too hot.',
        options: [
          'I’d love a medium oat latte to go, please — not too hot.',
          'Give me middle latte with oats and no hot.',
          'I am wanting one medium oat latte for walking.'
        ],
        correctOption: 'I’d love a medium oat latte to go, please — not too hot.',
        tipRu: 'Начните с “I’d love”, назовите размер и напиток, затем добавьте “to go”. Так просьба звучит естественно и дружелюбно.'
      },
      {
        id: 'coffee-payment',
        speaker: 'Бариста',
        promptRu: 'Уточните, можно ли оплатить картой или телефоном в одно касание.',
        targetPhrase: 'Do you take tap-to-pay here?',
        options: [
          'Do you take tap-to-pay here?',
          'Can I pay with card maybe yes?',
          'Is payment card existing here?'
        ],
        correctOption: 'Do you take tap-to-pay here?',
        tipRu: 'Короткий вопрос “Do you take…?” обычно используют, когда уточняют, принимают ли здесь нужный способ оплаты.'
      }
    ]
  },
  {
    id: 'hotel-checkin-02',
    title: 'Ранний заезд в отель',
    category: 'Путешествия и быт',
    durationSec: 150,
    level: 'A2–B1',
    steps: [
      {
        id: 'hotel-luggage',
        speaker: 'Администратор',
        promptRu: 'Номер ещё убирают. Спросите, можно ли оставить чемоданы или заселиться пораньше.',
        targetPhrase: 'Could we leave our bags here until check-in, or is an early room available?',
        options: [
          'Could we leave our bags here until check-in, or is an early room available?',
          'We want put bags and take room now before time.',
          'Is possible leave luggage or give key early?'
        ],
        correctOption: 'Could we leave our bags here until check-in, or is an early room available?',
        tipRu: '“Could we…?” помогает вежливо спросить на ресепшене. Можно объединить просьбу о багаже и вопрос о раннем заселении.'
      }
    ]
  }
];
