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
  level: 'A1' | 'A2' | 'B1';
  durationSec: number;
  steps: LessonStep[];
}

export const LESSONS: Lesson[] = [
  {
    id: 'coffee-berlin',
    title: 'Кофе в Берлине',
    level: 'A1',
    durationSec: 120,
    steps: [
      {
        id: 'coffee-1',
        speaker: 'Бариста',
        promptRu: 'Привет! Что тебе приготовить сегодня? Хочешь обычный латте или с овсяным молоком?',
        targetPhrase: 'Could I get an oat latte to go, please?',
        options: [
          'Could I get an oat latte to go, please?',
          'Give me oat latte fast now.',
          'I am coffee with milk, thanks.'
        ],
        correctOption: 'Could I get an oat latte to go, please?',
        tipRu: '“Could I get ... to go, please?” — самый естественный и вежливый способ заказать кофе с собой.'
      },
      {
        id: 'coffee-2',
        speaker: 'Бариста',
        promptRu: 'Конечно! Сделаю на овсяном. Будешь платить картой или наличными?',
        targetPhrase: 'By card, please. Is contactless okay?',
        options: [
          'Yes, money paper is fine.',
          'By card, please. Is contactless okay?',
          'Card me now, thank you.'
        ],
        correctOption: 'By card, please. Is contactless okay?',
        tipRu: 'Предлог “by card” используют для оплаты картой, а “contactless” — про бесконтактную оплату.'
      },
      {
        id: 'coffee-3',
        speaker: 'Бариста',
        promptRu: 'Готово, вот твой латте! Хорошего дня!',
        targetPhrase: 'Thanks so much! Have a great day too.',
        options: [
          'Thanks so much! Have a great day too.',
          'Okay, bye bye forever.',
          'You take coffee, goodbye.'
        ],
        correctOption: 'Thanks so much! Have a great day too.',
        tipRu: 'Короткое “Have a great day too” звучит тепло и завершает диалог на дружелюбной ноте.'
      }
    ]
  },
  {
    id: 'hotel-luggage',
    title: 'Отель и чемоданы',
    level: 'A2',
    durationSec: 180,
    steps: [
      {
        id: 'hotel-1',
        speaker: 'Администратор',
        promptRu: 'Добро пожаловать! Заселение только в 15:00, но я могу помочь тебе с багажом.',
        targetPhrase: 'Could I leave my bags here until check-in?',
        options: [
          'Can my suitcase sleep here?',
          'Could I leave my bags here until check-in?',
          'Hold bags for me until later time.'
        ],
        correctOption: 'Could I leave my bags here until check-in?',
        tipRu: 'Для чемоданов и сумок в живой речи чаще говорят “my bags” или “my luggage”.'
      },
      {
        id: 'hotel-2',
        speaker: 'Администратор',
        promptRu: 'Конечно, оставляй у стойки. Подсказать, во сколько освободится твой номер?',
        targetPhrase: 'Would an early check-in be possible today?',
        options: [
          'Would an early check-in be possible today?',
          'Give room early because I tired.',
          'Is my bed ready now or no?'
        ],
        correctOption: 'Would an early check-in be possible today?',
        tipRu: 'Конструкция “Would ... be possible?” звучит мягко и уважительно на ресепшене.'
      },
      {
        id: 'hotel-3',
        speaker: 'Администратор',
        promptRu: 'Да, комната будет готова к часу дня. Вот талон на багаж!',
        targetPhrase: 'That works great for me, thank you!',
        options: [
          'I am agreeing with your hour.',
          'Yes, okay, one hour.',
          'That works great for me, thank you!'
        ],
        correctOption: 'That works great for me, thank you!',
        tipRu: '“That works great for me” — универсальная фраза, чтобы сказать «мне это отлично подходит».'
      }
    ]
  }
];
