import { Subject, AnalysisCriteria } from './types';

export const SUBJECTS: Subject[] = [
  {
    id: 1,
    name: 'Математика',
    price: 150,
    image: 'https://picsum.photos/400/300?random=1',
    rating: 5,
    description: 'Цариця наук. Розвиває логіку, критичне мислення та вміння рахувати гроші.',
    category: 'Science',
    reviews: [
      { id: 1, user: 'Олена П.', rating: 5, comment: 'Тепер я розумію, як працюють відсотки по кредитах!' },
      { id: 2, user: 'Максим', rating: 4, comment: 'Складно, але корисно.' }
    ]
  },
  {
    id: 2,
    name: 'Історія України',
    price: 120,
    image: 'https://picsum.photos/400/300?random=2',
    rating: 5,
    description: 'Фундамент національної свідомості. Знати минуле — будувати майбутнє.',
    category: 'Humanities',
    reviews: [
      { id: 3, user: 'Андрій', rating: 5, comment: 'Неймовірно цікаві факти про козаків.' }
    ]
  },
  {
    id: 3,
    name: 'Англійська мова',
    price: 200,
    image: 'https://picsum.photos/400/300?random=3',
    rating: 4.8,
    description: 'Ключ до світу. Подорожі, кар’єра та Netflix в оригіналі.',
    category: 'Languages',
    reviews: [
      { id: 4, user: 'Kate', rating: 5, comment: 'Very good subject!' }
    ]
  },
  {
    id: 4,
    name: 'Біологія',
    price: 130,
    image: 'https://picsum.photos/400/300?random=4',
    rating: 4.5,
    description: 'Наука про життя. Від клітини до екосистем.',
    category: 'Science',
    reviews: [
      { id: 5, user: 'Богдан', rating: 4, comment: 'Багато термінів, але цікаво про ДНК.' }
    ]
  },
  {
    id: 5,
    name: 'Інформатика',
    price: 250,
    image: 'https://picsum.photos/400/300?random=5',
    rating: 5,
    description: 'Мова майбутнього. Програмування, штучний інтелект та кібербезпека.',
    category: 'Science',
    reviews: [
      { id: 6, user: 'hacker_123', rating: 5, comment: 'Топ за свої гроші.' }
    ]
  },
  {
    id: 6,
    name: 'Українська література',
    price: 100,
    image: 'https://picsum.photos/400/300?random=6',
    rating: 4.2,
    description: 'Душа народу. Глибинні сенси та вічні образи.',
    category: 'Humanities',
    reviews: [
      { id: 7, user: 'Софія', rating: 5, comment: 'Читала б і читала.' }
    ]
  },
  {
    id: 7,
    name: 'Фізика',
    price: 160,
    image: 'https://picsum.photos/400/300?random=7',
    rating: 4.0,
    description: 'Закони Всесвіту. Як працює світ навколо нас.',
    category: 'Science',
    reviews: [
      { id: 8, user: 'Ньютон', rating: 5, comment: 'Яблуко впало, все зрозумів.' }
    ]
  },
  {
    id: 8,
    name: 'Хімія',
    price: 145,
    image: 'https://picsum.photos/400/300?random=8',
    rating: 4.6,
    description: 'Магія перетворень. Реакції, елементи та вибухові експерименти.',
    category: 'Science',
    reviews: []
  }
];

export const ANALYSIS_DATA: AnalysisCriteria[] = [
  { criteria: "Зручність інтерфейсу", score: "3/5", comment: "React вимагає знання коду, це не просто 'перетягнути блок'." },
  { criteria: "Можливості дизайну", score: "5/5", comment: "Tailwind дозволяє зробити абсолютно будь-який дизайн без обмежень шаблонів." },
  { criteria: "Гнучкість налаштувань", score: "5/5", comment: "Повний контроль над кожним пікселем та функцією." },
  { criteria: "Функціональність", score: "5/5", comment: "Можна додати ШІ, кошик, анімації — все, що завгодно." },
  { criteria: "Адаптивність", score: "4/5", comment: "Потрібно налаштовувати вручну для мобільних пристроїв." },
  { criteria: "Швидкість роботи", score: "5/5", comment: "Сайт завантажується миттєво як SPA (Single Page Application)." },
  { criteria: "Зручність спільної роботи", score: "4/5", comment: "Через GitHub працювати зручно, але треба знати Git." }
];