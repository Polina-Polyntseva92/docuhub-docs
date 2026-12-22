export const GLOSSARY = {
  hypertrophy: 'Гипертрофия — увеличение объёма мышечных волокон в ответ на регулярную силовую нагрузку и восстановление.',
  progression: 'Прогрессия нагрузок — плавное увеличение рабочего веса, повторений или подходов для постоянной адаптации мышц.',
  rpe: 'RPE (Rate of Perceived Exertion) — субъективная шкала тяжести подхода от 1 до 10, где 10 означает отказ.',
  warmup: 'Суставная и разминочная подготовка перед рабочими весами для снижения риска травм и улучшения нейромышечной связи.',
  isolation: 'Изолирующее упражнение — движение, в котором работает преимущественно один сустав и одна целевая мышечная группа.',
  compound: 'Базовое (многосуставное) упражнение — движение, задействующее сразу несколько суставов и крупных мышечных групп.',
};

const WORKOUT_SCHEME_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://w3.org" width="800" height="340" viewBox="0 0 800 340">
  <rect width="800" height="340" rx="12" fill="#f8fafc"/>
  <rect x="40" y="40" width="200" height="80" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="140" y="75" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1e3a8a" text-anchor="middle">1. Разминка (10 мин)</text>
  <text x="140" y="98" font-family="sans-serif" font-size="12" fill="#1e40af" text-anchor="middle">Кардио + суставная мобилизация</text>

  <rect x="300" y="40" width="200" height="80" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
  <text x="400" y="75" font-family="sans-serif" font-size="15" font-weight="bold" fill="#312e81" text-anchor="middle">2. База (25–30 мин)</text>
  <text x="400" y="98" font-family="sans-serif" font-size="12" fill="#3730a3" text-anchor="middle">Многосуставные движения, RPE 8</text>

  <rect x="560" y="40" width="200" height="80" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="660" y="75" font-family="sans-serif" font-size="15" font-weight="bold" fill="#14532d" text-anchor="middle">3. Изоляция (15 мин)</text>
  <text x="660" y="98" font-family="sans-serif" font-size="12" fill="#166534" text-anchor="middle">Акцент на целевые мышцы</text>

  <line x1="240" y1="80" x2="300" y2="80" stroke="#64748b" stroke-width="2"/>
  <line x1="500" y1="80" x2="560" y2="80" stroke="#64748b" stroke-width="2"/>

  <rect x="140" y="190" width="520" height="100" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
  <text x="400" y="225" font-family="sans-serif" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">Восстановление и прогрессия</text>
  <text x="400" y="252" font-family="sans-serif" font-size="13" fill="#475569" text-anchor="middle">Сон 7–9 часов, норма белка и плавная прибавка весов каждые 1–2 недели</text>
</svg>
`)}`;

export const ARTICLES = [
  {
    id: 'training-basics',
    category: 'Основы тренировок',
    title: 'Принципы построения силовой тренировки',
    updatedAt: '20 декабря 2026',
    readTime: '4 мин чтения',
    summary: 'Как правильно структурировать занятие в зале: от разминки до прогрессии нагрузок.',
    blocks: [
      {
        type: 'paragraph',
        segments: [
          'Грамотная тренировка строится вокруг ',
          { term: 'progression', label: 'прогрессии нагрузок' },
          ' и контроля техники. Чтобы стимулировать ',
          { term: 'hypertrophy', label: 'мышечную гипертрофию' },
          ' без перетренированности, важно соблюдать баланс между объёмом и восстановлением.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        id: 'session-structure',
        text: 'Структура одного занятия',
      },
      {
        type: 'paragraph',
        segments: [
          'Любую тренировку следует начинать с ',
          { term: 'warmup', label: 'разминки' },
          ', затем переходить к энергозатратным движениям и завершать работу локальными упражнениями.',
        ],
      },
      {
        type: 'image',
        src: WORKOUT_SCHEME_SVG,
        alt: 'Схема структуры силовой тренировки',
        caption: 'Нажмите на схему, чтобы открыть полноэкранный просмотр с зумом.',
      },
      {
        type: 'heading',
        level: 2,
        id: 'weekly-template',
        text: 'Пример шаблона программы (Upper / Lower)',
      },
      {
        type: 'code',
        language: 'text',
        code: 'День 1 (Верх): Жим гантелей 3x10 | Тяга верхнего блока 3x12 | Жим Арнольда 3x12\nДень 2 (Низ): Приседания 4x8 | Румынская тяга 3x10 | Отведение бедра (кламшелл) 3x15\nОтдых между базовыми подходами: 2–3 минуты (RPE 7–8)',
      },
      {
        type: 'callout',
        variant: 'info',
        text: 'Записывайте рабочие веса и повторения после каждой тренировки, чтобы отслеживать динамику.',
      },
    ],
  },
  {
    id: 'upper-body-guide',
    category: 'Техника упражнений',
    title: 'Разбор упражнений на верх тела: плечи и спина',
    updatedAt: '21 декабря 2026',
    readTime: '5 мин чтения',
    summary: 'Биомеханика жима Арнольда, работа дельтовидных мышц и сведение/разведение рук в тренажёре.',
    blocks: [
      {
        type: 'paragraph',
        segments: [
          'Для гармоничного развития плечевого пояса сочетают ',
          { term: 'compound', label: 'базовые жимы' },
          ' и ',
          { term: 'isolation', label: 'изолирующие движения' },
          ' под разными углами.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        id: 'arnold-press',
        text: 'Жим Арнольда стоя',
      },
      {
        type: 'paragraph',
        segments: [
          'В отличие от классического жима, вращение кистей включает в работу передний и средний пучки дельтовидных мышц по всей амплитуде, а также активно задействует трицепс и мышцы кора для стабилизации корпуса.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        id: 'pec-deck-fly',
        text: 'Тренажёр «Бабочка» и «Обратная бабочка»',
      },
      {
        type: 'table',
        headers: ['Вариант тренажёра', 'Целевые мышцы', 'Ключевой акцент техники'],
        rows: [
          ['Бабочка (сведение рук)', 'Большая грудная, передняя дельта', 'Локти слегка согнуты, лопатки сведены и опущены'],
          ['Обратная бабочка (разведение)', 'Задняя дельта, ромбовидные мышцы', 'Движение за счёт отведения локтей назад без рывков'],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        text: 'В обратной бабочке не берите избыточный вес: при перегрузке работу забирают трапеции вместо задних дельт.',
      },
    ],
  },
  {
    id: 'lower-body-glutes',
    category: 'Техника упражнений',
    title: 'Активация ягодичных мышц и стабилизация таза',
    updatedAt: '22 декабря 2026',
    readTime: '4 мин чтения',
    summary: 'Техника упражнения «Кламшелл» (ракушка) и подбор интенсивности по шкале RPE.',
    blocks: [
      {
        type: 'paragraph',
        segments: [
          'Слабость средней ягодичной мышцы часто приводит к завалу коленей внутрь при приседаниях. Регулярное выполнение ',
          { term: 'isolation', label: 'изолирующих упражнений' },
          ' решает эту проблему.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        id: 'clamshell-technique',
        text: 'Упражнение «Кламшелл» (Ракушка)',
      },
      {
        type: 'paragraph',
        segments: [
          'Выполняется лёжа на боку с согнутыми в коленях ногами. При отведении верхнего бедра таз должен оставаться строго неподвижным, без завала корпуса назад.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        id: 'intensity-control',
        text: 'Контроль нагрузки по шкале RPE',
      },
      {
        type: 'paragraph',
        segments: [
          'В стабилизирующих упражнениях оптимально работать на уровне ',
          { term: 'rpe', label: 'RPE 7–8' },
          ', сохраняя плавный темп и паузу 1 секунду в верхней точке амплитуды.',
        ],
      },
      {
        type: 'code',
        language: 'text',
        code: 'Темп выполнения: 2 сек подъём — 1 сек пауза наверху — 2 сек опускание\nОбъём: 3 подхода по 15–20 повторений на каждую сторону',
      },
    ],
  },
];
