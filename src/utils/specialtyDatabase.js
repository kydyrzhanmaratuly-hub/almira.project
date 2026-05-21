// ============================================================
// Mamandyq Bağdar AI — Specialty & University Database
// Қазақстан мамандықтары мен университеттерінің деректер базасы
// ============================================================

// ─── CATEGORIES ─────────────────────────────────────────────
export const CATEGORIES = {
  science: {
    name_kz: 'Жаратылыстану ғылымдары',
    name_ru: 'Естественные науки',
    icon: '🔬'
  },
  it: {
    name_kz: 'IT және инженерия',
    name_ru: 'IT и инженерия',
    icon: '💻'
  },
  medicine: {
    name_kz: 'Медицина',
    name_ru: 'Медицина',
    icon: '🏥'
  },
  pedagogy: {
    name_kz: 'Педагогика',
    name_ru: 'Педагогика',
    icon: '📚'
  },
  law_economics: {
    name_kz: 'Құқық және экономика',
    name_ru: 'Право и экономика',
    icon: '⚖️'
  },
  arts: {
    name_kz: 'Өнер және гуманитария',
    name_ru: 'Искусство и гуманитарные науки',
    icon: '🎨'
  },
  agriculture: {
    name_kz: 'Ауыл шаруашылығы',
    name_ru: 'Сельское хозяйство',
    icon: '🌾'
  },
  construction: {
    name_kz: 'Құрылыс және архитектура',
    name_ru: 'Строительство и архитектура',
    icon: '🏗️'
  }
};

// ─── SPECIALTIES ────────────────────────────────────────────
export const SPECIALTIES = [
  // ═══════════════ SCIENCE (Жаратылыстану) ═══════════════
  {
    id: '6B060100',
    name_kz: 'Математика',
    name_ru: 'Математика',
    category: 'science',
    subjects: ['Математика', 'Физика'],
    grantScore: 75,
    paidScore: 50,
    avgSalary: 350000,
    demand: 'medium',
    description_kz: 'Математикалық модельдеу, талдау және ғылыми зерттеулер саласы.',
    description_ru: 'Область математического моделирования, анализа и научных исследований.'
  },
  {
    id: '6B060200',
    name_kz: 'Физика',
    name_ru: 'Физика',
    category: 'science',
    subjects: ['Физика', 'Математика'],
    grantScore: 72,
    paidScore: 50,
    avgSalary: 320000,
    demand: 'medium',
    description_kz: 'Табиғат заңдылықтарын, энергияны және материяны зерттеу.',
    description_ru: 'Изучение законов природы, энергии и материи.'
  },
  {
    id: '6B060300',
    name_kz: 'Химия',
    name_ru: 'Химия',
    category: 'science',
    subjects: ['Химия', 'Биология'],
    grantScore: 70,
    paidScore: 50,
    avgSalary: 300000,
    demand: 'medium',
    description_kz: 'Заттардың құрамын, құрылымын және қасиеттерін зерттеу.',
    description_ru: 'Изучение состава, структуры и свойств веществ.'
  },
  {
    id: '6B060400',
    name_kz: 'Биология',
    name_ru: 'Биология',
    category: 'science',
    subjects: ['Биология', 'Химия'],
    grantScore: 72,
    paidScore: 50,
    avgSalary: 280000,
    demand: 'medium',
    description_kz: 'Тірі организмдерді, экожүйелерді және биотехнологияны зерттеу.',
    description_ru: 'Изучение живых организмов, экосистем и биотехнологий.'
  },
  {
    id: '6B060500',
    name_kz: 'География',
    name_ru: 'География',
    category: 'science',
    subjects: ['География', 'Математика'],
    grantScore: 65,
    paidScore: 50,
    avgSalary: 260000,
    demand: 'low',
    description_kz: 'Жер бетін, табиғи ресурстарды және қоршаған ортаны зерттеу.',
    description_ru: 'Изучение поверхности Земли, природных ресурсов и окружающей среды.'
  },
  {
    id: '6B060600',
    name_kz: 'Экология',
    name_ru: 'Экология',
    category: 'science',
    subjects: ['Биология', 'Химия'],
    grantScore: 68,
    paidScore: 50,
    avgSalary: 300000,
    demand: 'high',
    description_kz: 'Қоршаған ортаны қорғау және экологиялық мәселелерді шешу.',
    description_ru: 'Охрана окружающей среды и решение экологических проблем.'
  },

  // ═══════════════ IT AND ENGINEERING (IT және инженерия) ═══════════════
  {
    id: '6B060700',
    name_kz: 'Информатика',
    name_ru: 'Информатика',
    category: 'it',
    subjects: ['Математика', 'Физика'],
    grantScore: 85,
    paidScore: 55,
    avgSalary: 500000,
    demand: 'high',
    description_kz: 'Ақпараттық технологиялар, деректер базасы және компьютерлік жүйелер.',
    description_ru: 'Информационные технологии, базы данных и компьютерные системы.'
  },
  {
    id: '6B060701',
    name_kz: 'Есептеу техникасы және бағдарламалық қамтамасыз ету',
    name_ru: 'Вычислительная техника и программное обеспечение',
    category: 'it',
    subjects: ['Математика', 'Физика'],
    grantScore: 88,
    paidScore: 55,
    avgSalary: 550000,
    demand: 'high',
    description_kz: 'Бағдарламалық жасақтама жасау, жүйелерді әзірлеу.',
    description_ru: 'Разработка программного обеспечения и систем.'
  },
  {
    id: '6B060702',
    name_kz: 'Computer Science',
    name_ru: 'Computer Science',
    category: 'it',
    subjects: ['Математика', 'Физика'],
    grantScore: 90,
    paidScore: 60,
    avgSalary: 600000,
    demand: 'high',
    description_kz: 'Алгоритмдер, жасанды интеллект, деректер ғылымы және бағдарламалау.',
    description_ru: 'Алгоритмы, искусственный интеллект, наука о данных и программирование.'
  },
  {
    id: '6B060703',
    name_kz: 'Ақпараттық қауіпсіздік',
    name_ru: 'Информационная безопасность',
    category: 'it',
    subjects: ['Математика', 'Физика'],
    grantScore: 86,
    paidScore: 55,
    avgSalary: 580000,
    demand: 'high',
    description_kz: 'Кибершабуылдардан қорғау, деректер қауіпсіздігін қамтамасыз ету.',
    description_ru: 'Защита от кибератак, обеспечение безопасности данных.'
  },
  {
    id: '6B071100',
    name_kz: 'Автоматтандыру және басқару',
    name_ru: 'Автоматизация и управление',
    category: 'it',
    subjects: ['Математика', 'Физика'],
    grantScore: 78,
    paidScore: 50,
    avgSalary: 450000,
    demand: 'high',
    description_kz: 'Автоматтандырылған жүйелер, робототехника және басқару.',
    description_ru: 'Автоматизированные системы, робототехника и управление.'
  },
  {
    id: '6B071200',
    name_kz: 'Робототехника және мехатроника',
    name_ru: 'Робототехника и мехатроника',
    category: 'it',
    subjects: ['Физика', 'Математика'],
    grantScore: 82,
    paidScore: 55,
    avgSalary: 480000,
    demand: 'high',
    description_kz: 'Роботтарды жобалау, құрастыру және бағдарламалау.',
    description_ru: 'Проектирование, сборка и программирование роботов.'
  },
  {
    id: '6B071300',
    name_kz: 'Телекоммуникация',
    name_ru: 'Телекоммуникации',
    category: 'it',
    subjects: ['Физика', 'Математика'],
    grantScore: 76,
    paidScore: 50,
    avgSalary: 420000,
    demand: 'medium',
    description_kz: 'Байланыс желілері, деректер тасымалдау және телекоммуникация жүйелері.',
    description_ru: 'Сети связи, передача данных и телекоммуникационные системы.'
  },
  {
    id: '6B071400',
    name_kz: 'Электр энергетикасы',
    name_ru: 'Электроэнергетика',
    category: 'it',
    subjects: ['Физика', 'Математика'],
    grantScore: 70,
    paidScore: 50,
    avgSalary: 400000,
    demand: 'high',
    description_kz: 'Электр энергиясын өндіру, тасымалдау және бөлу жүйелері.',
    description_ru: 'Системы генерации, передачи и распределения электроэнергии.'
  },
  {
    id: '6B071500',
    name_kz: 'Мұнай-газ ісі',
    name_ru: 'Нефтегазовое дело',
    category: 'it',
    subjects: ['Физика', 'Математика'],
    grantScore: 82,
    paidScore: 55,
    avgSalary: 650000,
    demand: 'high',
    description_kz: 'Мұнай мен газды барлау, өндіру және өңдеу технологиялары.',
    description_ru: 'Технологии разведки, добычи и переработки нефти и газа.'
  },
  {
    id: '6B071600',
    name_kz: 'Тау-кен ісі',
    name_ru: 'Горное дело',
    category: 'it',
    subjects: ['Физика', 'Математика'],
    grantScore: 68,
    paidScore: 50,
    avgSalary: 500000,
    demand: 'medium',
    description_kz: 'Пайдалы қазбаларды барлау, өндіру және қайта өңдеу.',
    description_ru: 'Разведка, добыча и переработка полезных ископаемых.'
  },
  {
    id: '6B071700',
    name_kz: 'Металлургия',
    name_ru: 'Металлургия',
    category: 'it',
    subjects: ['Физика', 'Химия'],
    grantScore: 65,
    paidScore: 50,
    avgSalary: 450000,
    demand: 'medium',
    description_kz: 'Металдарды өндіру, өңдеу және қорытпалар жасау.',
    description_ru: 'Производство, обработка металлов и создание сплавов.'
  },

  // ═══════════════ MEDICINE (Медицина) ═══════════════
  {
    id: '6B080100',
    name_kz: 'Жалпы медицина',
    name_ru: 'Общая медицина',
    category: 'medicine',
    subjects: ['Биология', 'Химия'],
    grantScore: 118,
    paidScore: 70,
    avgSalary: 450000,
    demand: 'high',
    description_kz: 'Аурулардың алдын алу, диагностика және емдеу.',
    description_ru: 'Профилактика, диагностика и лечение заболеваний.'
  },
  {
    id: '6B080200',
    name_kz: 'Стоматология',
    name_ru: 'Стоматология',
    category: 'medicine',
    subjects: ['Биология', 'Химия'],
    grantScore: 120,
    paidScore: 75,
    avgSalary: 550000,
    demand: 'high',
    description_kz: 'Ауыз қуысы аурулары мен тіс протездеу.',
    description_ru: 'Заболевания полости рта и протезирование зубов.'
  },
  {
    id: '6B080300',
    name_kz: 'Фармация',
    name_ru: 'Фармация',
    category: 'medicine',
    subjects: ['Химия', 'Биология'],
    grantScore: 110,
    paidScore: 65,
    avgSalary: 400000,
    demand: 'high',
    description_kz: 'Дәрілік заттарды жасау, өндіру және қолдану.',
    description_ru: 'Создание, производство и применение лекарственных средств.'
  },
  {
    id: '6B080400',
    name_kz: 'Мейірбике ісі',
    name_ru: 'Сестринское дело',
    category: 'medicine',
    subjects: ['Биология', 'Химия'],
    grantScore: 85,
    paidScore: 55,
    avgSalary: 280000,
    demand: 'high',
    description_kz: 'Науқастарға күтім жасау және денсаулық сақтау.',
    description_ru: 'Уход за пациентами и охрана здоровья.'
  },
  {
    id: '6B080500',
    name_kz: 'Қоғамдық денсаулық сақтау',
    name_ru: 'Общественное здравоохранение',
    category: 'medicine',
    subjects: ['Биология', 'Химия'],
    grantScore: 95,
    paidScore: 60,
    avgSalary: 380000,
    demand: 'high',
    description_kz: 'Халық денсаулығын сақтау, эпидемиология, санитарлық-гигиеналық бақылау.',
    description_ru: 'Охрана здоровья населения, эпидемиология, санитарно-гигиенический контроль.'
  },
  {
    id: '6B080600',
    name_kz: 'Педиатрия',
    name_ru: 'Педиатрия',
    category: 'medicine',
    subjects: ['Биология', 'Химия'],
    grantScore: 115,
    paidScore: 70,
    avgSalary: 420000,
    demand: 'high',
    description_kz: 'Балалар аурулары мен балаларды емдеу.',
    description_ru: 'Детские заболевания и лечение детей.'
  },

  // ═══════════════ PEDAGOGY (Педагогика) ═══════════════
  {
    id: '6B010100',
    name_kz: 'Мектепке дейінгі оқыту және тәрбиелеу',
    name_ru: 'Дошкольное обучение и воспитание',
    category: 'pedagogy',
    subjects: ['Биология', 'География'],
    grantScore: 60,
    paidScore: 50,
    avgSalary: 220000,
    demand: 'high',
    description_kz: 'Мектепке дейінгі балаларды оқыту мен тәрбиелеу.',
    description_ru: 'Обучение и воспитание детей дошкольного возраста.'
  },
  {
    id: '6B010200',
    name_kz: 'Бастауыш білім беру',
    name_ru: 'Начальное образование',
    category: 'pedagogy',
    subjects: ['Математика', 'География'],
    grantScore: 62,
    paidScore: 50,
    avgSalary: 240000,
    demand: 'high',
    description_kz: 'Бастауыш сынып оқушыларын оқыту.',
    description_ru: 'Обучение учащихся начальных классов.'
  },
  {
    id: '6B010300',
    name_kz: 'Математика мұғалімі',
    name_ru: 'Педагогика: учитель математики',
    category: 'pedagogy',
    subjects: ['Математика', 'Физика'],
    grantScore: 65,
    paidScore: 50,
    avgSalary: 280000,
    demand: 'high',
    description_kz: 'Мектепте математика пәнін оқыту.',
    description_ru: 'Преподавание математики в школе.'
  },
  {
    id: '6B010400',
    name_kz: 'Физика мұғалімі',
    name_ru: 'Педагогика: учитель физики',
    category: 'pedagogy',
    subjects: ['Физика', 'Математика'],
    grantScore: 63,
    paidScore: 50,
    avgSalary: 270000,
    demand: 'high',
    description_kz: 'Мектепте физика пәнін оқыту.',
    description_ru: 'Преподавание физики в школе.'
  },
  {
    id: '6B010500',
    name_kz: 'Информатика мұғалімі',
    name_ru: 'Педагогика: учитель информатики',
    category: 'pedagogy',
    subjects: ['Математика', 'Физика'],
    grantScore: 66,
    paidScore: 50,
    avgSalary: 280000,
    demand: 'high',
    description_kz: 'Мектепте информатика пәнін оқыту.',
    description_ru: 'Преподавание информатики в школе.'
  },
  {
    id: '6B010600',
    name_kz: 'Тарих мұғалімі',
    name_ru: 'Педагогика: учитель истории',
    category: 'pedagogy',
    subjects: ['Тарих', 'География'],
    grantScore: 62,
    paidScore: 50,
    avgSalary: 250000,
    demand: 'medium',
    description_kz: 'Мектепте тарих пәнін оқыту.',
    description_ru: 'Преподавание истории в школе.'
  },
  {
    id: '6B010700',
    name_kz: 'Қазақ тілі мен әдебиеті мұғалімі',
    name_ru: 'Педагогика: учитель казахского языка и литературы',
    category: 'pedagogy',
    subjects: ['Қазақ тілі', 'Қазақ әдебиеті'],
    grantScore: 62,
    paidScore: 50,
    avgSalary: 260000,
    demand: 'high',
    description_kz: 'Мектепте қазақ тілі мен әдебиеті пәнін оқыту.',
    description_ru: 'Преподавание казахского языка и литературы в школе.'
  },
  {
    id: '6B010800',
    name_kz: 'Ағылшын тілі мұғалімі',
    name_ru: 'Педагогика: учитель английского языка',
    category: 'pedagogy',
    subjects: ['Ағылшын тілі', 'Тарих'],
    grantScore: 68,
    paidScore: 50,
    avgSalary: 300000,
    demand: 'high',
    description_kz: 'Мектепте ағылшын тілін оқыту.',
    description_ru: 'Преподавание английского языка в школе.'
  },
  {
    id: '6B010900',
    name_kz: 'Биология мұғалімі',
    name_ru: 'Педагогика: учитель биологии',
    category: 'pedagogy',
    subjects: ['Биология', 'Химия'],
    grantScore: 63,
    paidScore: 50,
    avgSalary: 260000,
    demand: 'medium',
    description_kz: 'Мектепте биология пәнін оқыту.',
    description_ru: 'Преподавание биологии в школе.'
  },
  {
    id: '6B011000',
    name_kz: 'Дене шынықтыру және спорт',
    name_ru: 'Физическая культура и спорт',
    category: 'pedagogy',
    subjects: ['Биология', 'География'],
    grantScore: 60,
    paidScore: 50,
    avgSalary: 250000,
    demand: 'medium',
    description_kz: 'Дене тәрбиесі мұғалімі, спорт жаттықтырушы.',
    description_ru: 'Учитель физической культуры, спортивный тренер.'
  },

  // ═══════════════ LAW & ECONOMICS (Құқық және экономика) ═══════════════
  {
    id: '6B040100',
    name_kz: 'Юриспруденция',
    name_ru: 'Юриспруденция',
    category: 'law_economics',
    subjects: ['Тарих', 'География'],
    grantScore: 100,
    paidScore: 55,
    avgSalary: 400000,
    demand: 'medium',
    description_kz: 'Құқықтық жүйе, заңнама, адвокаттық, прокурорлық қызмет.',
    description_ru: 'Правовая система, законодательство, адвокатская и прокурорская деятельность.'
  },
  {
    id: '6B040200',
    name_kz: 'Халықаралық құқық',
    name_ru: 'Международное право',
    category: 'law_economics',
    subjects: ['Тарих', 'Ағылшын тілі'],
    grantScore: 105,
    paidScore: 60,
    avgSalary: 500000,
    demand: 'medium',
    description_kz: 'Халықаралық қатынастар құқығы, дипломатия.',
    description_ru: 'Право международных отношений, дипломатия.'
  },
  {
    id: '6B050100',
    name_kz: 'Экономика',
    name_ru: 'Экономика',
    category: 'law_economics',
    subjects: ['Математика', 'География'],
    grantScore: 80,
    paidScore: 50,
    avgSalary: 380000,
    demand: 'medium',
    description_kz: 'Экономикалық талдау, макро- және микроэкономика.',
    description_ru: 'Экономический анализ, макро- и микроэкономика.'
  },
  {
    id: '6B050200',
    name_kz: 'Қаржы',
    name_ru: 'Финансы',
    category: 'law_economics',
    subjects: ['Математика', 'География'],
    grantScore: 85,
    paidScore: 55,
    avgSalary: 450000,
    demand: 'high',
    description_kz: 'Банк ісі, қаржы нарықтары, инвестициялар.',
    description_ru: 'Банковское дело, финансовые рынки, инвестиции.'
  },
  {
    id: '6B050300',
    name_kz: 'Есеп және аудит',
    name_ru: 'Учёт и аудит',
    category: 'law_economics',
    subjects: ['Математика', 'География'],
    grantScore: 78,
    paidScore: 50,
    avgSalary: 380000,
    demand: 'high',
    description_kz: 'Бухгалтерлік есеп, аудит, салықтық жоспарлау.',
    description_ru: 'Бухгалтерский учёт, аудит, налоговое планирование.'
  },
  {
    id: '6B050400',
    name_kz: 'Менеджмент',
    name_ru: 'Менеджмент',
    category: 'law_economics',
    subjects: ['Математика', 'География'],
    grantScore: 75,
    paidScore: 50,
    avgSalary: 400000,
    demand: 'medium',
    description_kz: 'Ұйымдарды басқару, стратегиялық жоспарлау.',
    description_ru: 'Управление организациями, стратегическое планирование.'
  },
  {
    id: '6B050500',
    name_kz: 'Маркетинг',
    name_ru: 'Маркетинг',
    category: 'law_economics',
    subjects: ['Математика', 'География'],
    grantScore: 76,
    paidScore: 50,
    avgSalary: 420000,
    demand: 'high',
    description_kz: 'Нарықты зерттеу, жарнама, digital маркетинг.',
    description_ru: 'Исследование рынка, реклама, digital маркетинг.'
  },
  {
    id: '6B050600',
    name_kz: 'Мемлекеттік және жергілікті басқару',
    name_ru: 'Государственное и местное управление',
    category: 'law_economics',
    subjects: ['Тарих', 'География'],
    grantScore: 82,
    paidScore: 50,
    avgSalary: 350000,
    demand: 'medium',
    description_kz: 'Мемлекеттік қызмет, басқару жүйесі.',
    description_ru: 'Государственная служба, система управления.'
  },
  {
    id: '6B050700',
    name_kz: 'Кеден ісі',
    name_ru: 'Таможенное дело',
    category: 'law_economics',
    subjects: ['Математика', 'География'],
    grantScore: 80,
    paidScore: 50,
    avgSalary: 370000,
    demand: 'medium',
    description_kz: 'Кеден бақылауы, сыртқы сауда операциялары.',
    description_ru: 'Таможенный контроль, внешнеторговые операции.'
  },

  // ═══════════════ ARTS & HUMANITIES (Өнер және гуманитария) ═══════════════
  {
    id: '6B020100',
    name_kz: 'Дизайн',
    name_ru: 'Дизайн',
    category: 'arts',
    subjects: ['Шығармашылық емтихан', 'Тарих'],
    grantScore: 70,
    paidScore: 50,
    avgSalary: 380000,
    demand: 'high',
    description_kz: 'Графикалық, веб, интерьер және өнеркәсіптік дизайн.',
    description_ru: 'Графический, веб, интерьерный и промышленный дизайн.'
  },
  {
    id: '6B020200',
    name_kz: 'Журналистика',
    name_ru: 'Журналистика',
    category: 'arts',
    subjects: ['Шығармашылық емтихан', 'Тарих'],
    grantScore: 75,
    paidScore: 50,
    avgSalary: 300000,
    demand: 'medium',
    description_kz: 'БАҚ, мультимедиа журналистика, баспа ісі.',
    description_ru: 'СМИ, мультимедийная журналистика, издательское дело.'
  },
  {
    id: '6B020300',
    name_kz: 'Аударма ісі',
    name_ru: 'Переводческое дело',
    category: 'arts',
    subjects: ['Ағылшын тілі', 'Тарих'],
    grantScore: 78,
    paidScore: 50,
    avgSalary: 350000,
    demand: 'medium',
    description_kz: 'Ауызша және жазбаша аударма, конференц-аударма.',
    description_ru: 'Устный и письменный перевод, конференц-перевод.'
  },
  {
    id: '6B020400',
    name_kz: 'Психология',
    name_ru: 'Психология',
    category: 'arts',
    subjects: ['Биология', 'География'],
    grantScore: 80,
    paidScore: 50,
    avgSalary: 320000,
    demand: 'high',
    description_kz: 'Адам психологиясын зерттеу, психологиялық кеңес беру.',
    description_ru: 'Изучение психологии человека, психологическое консультирование.'
  },
  {
    id: '6B020500',
    name_kz: 'Филология',
    name_ru: 'Филология',
    category: 'arts',
    subjects: ['Қазақ тілі', 'Қазақ әдебиеті'],
    grantScore: 65,
    paidScore: 50,
    avgSalary: 260000,
    demand: 'low',
    description_kz: 'Тіл ғылымы, әдебиеттану, мәтінтану.',
    description_ru: 'Языкознание, литературоведение, текстология.'
  },
  {
    id: '6B020600',
    name_kz: 'Халықаралық қатынастар',
    name_ru: 'Международные отношения',
    category: 'arts',
    subjects: ['Тарих', 'Ағылшын тілі'],
    grantScore: 95,
    paidScore: 55,
    avgSalary: 450000,
    demand: 'medium',
    description_kz: 'Дипломатия, халықаралық саясат, сыртқы саясат.',
    description_ru: 'Дипломатия, международная политика, внешняя политика.'
  },
  {
    id: '6B020700',
    name_kz: 'Туризм',
    name_ru: 'Туризм',
    category: 'arts',
    subjects: ['География', 'Ағылшын тілі'],
    grantScore: 65,
    paidScore: 50,
    avgSalary: 300000,
    demand: 'medium',
    description_kz: 'Туристік қызмет, қонақ үй бизнесі, экотуризм.',
    description_ru: 'Туристическая деятельность, гостиничный бизнес, экотуризм.'
  },
  {
    id: '6B020800',
    name_kz: 'Социология',
    name_ru: 'Социология',
    category: 'arts',
    subjects: ['Тарих', 'Математика'],
    grantScore: 68,
    paidScore: 50,
    avgSalary: 300000,
    demand: 'low',
    description_kz: 'Қоғамдық процестерді зерттеу, сауалнамалар, деректер талдау.',
    description_ru: 'Исследование социальных процессов, опросы, анализ данных.'
  },
  {
    id: '6B020900',
    name_kz: 'Мәдениеттану',
    name_ru: 'Культурология',
    category: 'arts',
    subjects: ['Тарих', 'География'],
    grantScore: 63,
    paidScore: 50,
    avgSalary: 250000,
    demand: 'low',
    description_kz: 'Мәдениет тарихы, мәдени мұра, өнертану.',
    description_ru: 'История культуры, культурное наследие, искусствоведение.'
  },
  {
    id: '6B021000',
    name_kz: 'Саясаттану',
    name_ru: 'Политология',
    category: 'arts',
    subjects: ['Тарих', 'География'],
    grantScore: 72,
    paidScore: 50,
    avgSalary: 320000,
    demand: 'low',
    description_kz: 'Саяси жүйелер, мемлекеттік саясат, сайлау жүйесі.',
    description_ru: 'Политические системы, государственная политика, избирательная система.'
  },

  // ═══════════════ AGRICULTURE (Ауыл шаруашылығы) ═══════════════
  {
    id: '6B090100',
    name_kz: 'Агрономия',
    name_ru: 'Агрономия',
    category: 'agriculture',
    subjects: ['Биология', 'Химия'],
    grantScore: 60,
    paidScore: 50,
    avgSalary: 280000,
    demand: 'high',
    description_kz: 'Өсімдік шаруашылығы, топырақтану, егінші тәжірибесі.',
    description_ru: 'Растениеводство, почвоведение, агротехнология.'
  },
  {
    id: '6B090200',
    name_kz: 'Ветеринария',
    name_ru: 'Ветеринария',
    category: 'agriculture',
    subjects: ['Биология', 'Химия'],
    grantScore: 75,
    paidScore: 50,
    avgSalary: 320000,
    demand: 'high',
    description_kz: 'Жануарлар ауруларын емдеу, ветеринарлық санитария.',
    description_ru: 'Лечение животных, ветеринарная санитария.'
  },
  {
    id: '6B090300',
    name_kz: 'Тамақ өнімдерінің технологиясы',
    name_ru: 'Технология продовольственных продуктов',
    category: 'agriculture',
    subjects: ['Химия', 'Биология'],
    grantScore: 62,
    paidScore: 50,
    avgSalary: 300000,
    demand: 'medium',
    description_kz: 'Азық-түлік өнімдерін өндіру технологиясы, сапа бақылауы.',
    description_ru: 'Технология производства продовольственных продуктов, контроль качества.'
  },
  {
    id: '6B090400',
    name_kz: 'Жер бетін реттеу және кадастр',
    name_ru: 'Землеустройство и кадастр',
    category: 'agriculture',
    subjects: ['География', 'Математика'],
    grantScore: 60,
    paidScore: 50,
    avgSalary: 300000,
    demand: 'medium',
    description_kz: 'Жерді бағалау, жер кадастры, картография.',
    description_ru: 'Оценка земель, земельный кадастр, картография.'
  },

  // ═══════════════ CONSTRUCTION & ARCHITECTURE (Құрылыс және архитектура) ═══════════════
  {
    id: '6B072100',
    name_kz: 'Құрылыс',
    name_ru: 'Строительство',
    category: 'construction',
    subjects: ['Физика', 'Математика'],
    grantScore: 70,
    paidScore: 50,
    avgSalary: 400000,
    demand: 'high',
    description_kz: 'Ғимараттар мен құрылыстарды жобалау, тұрғызу.',
    description_ru: 'Проектирование и возведение зданий и сооружений.'
  },
  {
    id: '6B072200',
    name_kz: 'Архитектура',
    name_ru: 'Архитектура',
    category: 'construction',
    subjects: ['Шығармашылық емтихан', 'Математика'],
    grantScore: 78,
    paidScore: 55,
    avgSalary: 420000,
    demand: 'medium',
    description_kz: 'Сәулет өнері, ғимараттар мен қалаларды жобалау.',
    description_ru: 'Архитектурное искусство, проектирование зданий и городов.'
  },
  {
    id: '6B072300',
    name_kz: 'Көлік құрылысы',
    name_ru: 'Транспортное строительство',
    category: 'construction',
    subjects: ['Физика', 'Математика'],
    grantScore: 65,
    paidScore: 50,
    avgSalary: 380000,
    demand: 'medium',
    description_kz: 'Жолдар, көпірлер, тоннельдер және көлік инфрақұрылымын жобалау.',
    description_ru: 'Проектирование дорог, мостов, тоннелей и транспортной инфраструктуры.'
  },
  {
    id: '6B072400',
    name_kz: 'Сәулет-жоспарлау',
    name_ru: 'Градостроительство и планировка',
    category: 'construction',
    subjects: ['Шығармашылық емтихан', 'Математика'],
    grantScore: 72,
    paidScore: 50,
    avgSalary: 380000,
    demand: 'medium',
    description_kz: 'Қала құрылысы, аумақтық жоспарлау, ландшафт дизайны.',
    description_ru: 'Градостроительство, территориальное планирование, ландшафтный дизайн.'
  },
  {
    id: '6B072500',
    name_kz: 'Жылу энергетикасы',
    name_ru: 'Теплоэнергетика',
    category: 'construction',
    subjects: ['Физика', 'Математика'],
    grantScore: 65,
    paidScore: 50,
    avgSalary: 400000,
    demand: 'high',
    description_kz: 'Жылу энергиясын өндіру және тасымалдау жүйелері.',
    description_ru: 'Системы генерации и транспортировки тепловой энергии.'
  }
];

// ─── UNIVERSITIES ───────────────────────────────────────────
export const UNIVERSITIES = [
  {
    id: 'kaznu',
    name_kz: 'Әл-Фараби атындағы Қазақ ұлттық университеті',
    name_ru: 'Казахский национальный университет им. аль-Фараби',
    city_kz: 'Алматы',
    city_ru: 'Алматы',
    type: 'national',
    website: 'https://kaznu.kz',
    specialtyIds: [
      '6B060100','6B060200','6B060300','6B060400','6B060500','6B060600',
      '6B060700','6B060702','6B060703','6B071300',
      '6B080100','6B080300',
      '6B010300','6B010600','6B010700','6B010800',
      '6B040100','6B040200','6B050100','6B050200','6B050400',
      '6B020200','6B020300','6B020400','6B020500','6B020600','6B020800','6B021000'
    ],
    ranking: 1
  },
  {
    id: 'enu',
    name_kz: 'Л.Н. Гумилёв атындағы Еуразия ұлттық университеті',
    name_ru: 'Евразийский национальный университет им. Л.Н. Гумилёва',
    city_kz: 'Астана',
    city_ru: 'Астана',
    type: 'national',
    website: 'https://enu.kz',
    specialtyIds: [
      '6B060100','6B060200','6B060300','6B060400','6B060600',
      '6B060700','6B060701','6B060702','6B071100','6B071300','6B071400',
      '6B010200','6B010300','6B010600','6B010700','6B010800',
      '6B040100','6B040200','6B050100','6B050200','6B050300','6B050400','6B050600',
      '6B020200','6B020300','6B020400','6B020600','6B021000',
      '6B072100','6B072200'
    ],
    ranking: 2
  },
  {
    id: 'nu',
    name_kz: 'Назарбаев Университеті',
    name_ru: 'Назарбаев Университет',
    city_kz: 'Астана',
    city_ru: 'Астана',
    type: 'national',
    website: 'https://nu.edu.kz',
    specialtyIds: [
      '6B060100','6B060200','6B060300','6B060400',
      '6B060700','6B060702','6B060703','6B071100','6B071200',
      '6B080100',
      '6B050100','6B050200','6B050400',
      '6B020400','6B020600'
    ],
    ranking: 3
  },
  {
    id: 'satbayev',
    name_kz: 'Satbayev University',
    name_ru: 'Satbayev University (КазНИТУ)',
    city_kz: 'Алматы',
    city_ru: 'Алматы',
    type: 'national',
    website: 'https://satbayev.university',
    specialtyIds: [
      '6B060700','6B060701','6B060702','6B060703',
      '6B071100','6B071200','6B071300','6B071400','6B071500','6B071600','6B071700',
      '6B072100','6B072200','6B072300','6B072500'
    ],
    ranking: 4
  },
  {
    id: 'kaznmu',
    name_kz: 'С.Д. Асфендияров атындағы ҚазҰМУ',
    name_ru: 'КазНМУ им. С.Д. Асфендиярова',
    city_kz: 'Алматы',
    city_ru: 'Алматы',
    type: 'national',
    website: 'https://kaznmu.kz',
    specialtyIds: [
      '6B080100','6B080200','6B080300','6B080400','6B080500','6B080600'
    ],
    ranking: 5
  },
  {
    id: 'kaznpu',
    name_kz: 'Абай атындағы ҚазҰПУ',
    name_ru: 'КазНПУ им. Абая',
    city_kz: 'Алматы',
    city_ru: 'Алматы',
    type: 'national',
    website: 'https://kaznpu.kz',
    specialtyIds: [
      '6B010100','6B010200','6B010300','6B010400','6B010500','6B010600','6B010700','6B010800','6B010900','6B011000',
      '6B020400','6B020500',
      '6B060100','6B060200','6B060300','6B060400'
    ],
    ranking: 6
  },
  {
    id: 'kbtu',
    name_kz: 'Қазақ-Британ техникалық университеті',
    name_ru: 'Казахстанско-Британский технический университет',
    city_kz: 'Алматы',
    city_ru: 'Алматы',
    type: 'private',
    website: 'https://kbtu.kz',
    specialtyIds: [
      '6B060700','6B060701','6B060702','6B060703',
      '6B071100','6B071500',
      '6B050100','6B050200'
    ],
    ranking: 7
  },
  {
    id: 'kimep',
    name_kz: 'КИМЭП Университеті',
    name_ru: 'Университет КИМЭП',
    city_kz: 'Алматы',
    city_ru: 'Алматы',
    type: 'private',
    website: 'https://kimep.kz',
    specialtyIds: [
      '6B040100','6B040200',
      '6B050100','6B050200','6B050300','6B050400','6B050500',
      '6B020200','6B020600'
    ],
    ranking: 8
  },
  {
    id: 'sdu',
    name_kz: 'Сүлейман Демирел Университеті',
    name_ru: 'Университет Сулеймана Демиреля',
    city_kz: 'Алматы',
    city_ru: 'Алматы',
    type: 'private',
    website: 'https://sdu.edu.kz',
    specialtyIds: [
      '6B060700','6B060702',
      '6B040100','6B050100','6B050200','6B050400',
      '6B010200','6B010800',
      '6B020200','6B020400'
    ],
    ranking: 9
  },
  {
    id: 'narxoz',
    name_kz: 'Нархоз Университеті',
    name_ru: 'Университет Нархоз',
    city_kz: 'Алматы',
    city_ru: 'Алматы',
    type: 'private',
    website: 'https://narxoz.kz',
    specialtyIds: [
      '6B050100','6B050200','6B050300','6B050400','6B050500','6B050700',
      '6B040100',
      '6B060700'
    ],
    ranking: 10
  },
  {
    id: 'muit',
    name_kz: 'Халықаралық ақпараттық технологиялар университеті',
    name_ru: 'Международный университет информационных технологий (МУИТ)',
    city_kz: 'Алматы',
    city_ru: 'Алматы',
    type: 'private',
    website: 'https://iitu.edu.kz',
    specialtyIds: [
      '6B060700','6B060701','6B060702','6B060703',
      '6B071100','6B071200','6B071300',
      '6B020100'
    ],
    ranking: 11
  },
  {
    id: 'aitu',
    name_kz: 'Astana IT University',
    name_ru: 'Astana IT University',
    city_kz: 'Астана',
    city_ru: 'Астана',
    type: 'private',
    website: 'https://astanait.edu.kz',
    specialtyIds: [
      '6B060700','6B060701','6B060702','6B060703',
      '6B071100','6B071200',
      '6B020100'
    ],
    ranking: 12
  },
  {
    id: 'iitu',
    name_kz: 'International IT University',
    name_ru: 'International IT University',
    city_kz: 'Алматы',
    city_ru: 'Алматы',
    type: 'private',
    website: 'https://iitu.edu.kz',
    specialtyIds: [
      '6B060700','6B060701','6B060702','6B060703',
      '6B071100','6B071200','6B071300'
    ],
    ranking: 13
  },
  {
    id: 'kazatu',
    name_kz: 'С. Сейфуллин атындағы Қазақ агротехникалық зерттеу университеті',
    name_ru: 'Казахский агротехнический исследовательский университет им. С. Сейфуллина',
    city_kz: 'Астана',
    city_ru: 'Астана',
    type: 'national',
    website: 'https://kazatu.edu.kz',
    specialtyIds: [
      '6B090100','6B090200','6B090300','6B090400',
      '6B071400','6B060600',
      '6B072100'
    ],
    ranking: 14
  },
  {
    id: 'karu',
    name_kz: 'Е.А. Бөкетов атындағы Қарағанды университеті',
    name_ru: 'Карагандинский университет им. Е.А. Букетова',
    city_kz: 'Қарағанды',
    city_ru: 'Караганда',
    type: 'state',
    website: 'https://buketov.edu.kz',
    specialtyIds: [
      '6B060100','6B060200','6B060300','6B060400',
      '6B060700','6B060701',
      '6B010200','6B010300','6B010400','6B010600','6B010700','6B010800',
      '6B040100','6B050100','6B050200',
      '6B020200','6B020300','6B020400'
    ],
    ranking: 15
  },
  {
    id: 'amu',
    name_kz: 'Қожа Ахмет Ясауи атындағы Халықаралық қазақ-түрік университеті',
    name_ru: 'Международный казахско-турецкий университет им. Ходжи Ахмеда Ясави',
    city_kz: 'Түркістан',
    city_ru: 'Туркестан',
    type: 'national',
    website: 'https://ayu.edu.kz',
    specialtyIds: [
      '6B010200','6B010300','6B010600','6B010700',
      '6B040100','6B050100',
      '6B060100','6B060200','6B060400',
      '6B020500','6B020700',
      '6B080100','6B080300',
      '6B072100'
    ],
    ranking: 16
  },
  {
    id: 'ukgu',
    name_kz: 'М. Әуезов атындағы Оңтүстік Қазақстан университеті',
    name_ru: 'Южно-Казахстанский университет им. М. Ауэзова',
    city_kz: 'Шымкент',
    city_ru: 'Шымкент',
    type: 'state',
    website: 'https://auezov.edu.kz',
    specialtyIds: [
      '6B060100','6B060200','6B060300','6B060400',
      '6B060700','6B060701',
      '6B071400','6B071500',
      '6B010200','6B010300','6B010400','6B010700',
      '6B040100','6B050100',
      '6B072100','6B072300',
      '6B090100'
    ],
    ranking: 17
  },
  {
    id: 'vkgu',
    name_kz: 'С. Аманжолов атындағы Шығыс Қазақстан университеті',
    name_ru: 'Восточно-Казахстанский университет им. С. Аманжолова',
    city_kz: 'Өскемен',
    city_ru: 'Усть-Каменогорск',
    type: 'state',
    website: 'https://vku.edu.kz',
    specialtyIds: [
      '6B060100','6B060200','6B060400',
      '6B010200','6B010300','6B010400','6B010600','6B010700','6B010800','6B010900',
      '6B040100','6B050100',
      '6B020200','6B020400',
      '6B072100'
    ],
    ranking: 18
  },
  {
    id: 'zkgu',
    name_kz: 'М. Өтемісов атындағы Батыс Қазақстан университеті',
    name_ru: 'Западно-Казахстанский университет им. М. Утемисова',
    city_kz: 'Орал',
    city_ru: 'Уральск',
    type: 'state',
    website: 'https://wku.edu.kz',
    specialtyIds: [
      '6B060100','6B060200','6B060400',
      '6B010200','6B010300','6B010600','6B010700','6B010800',
      '6B040100','6B050100',
      '6B020200','6B020400',
      '6B071500'
    ],
    ranking: 19
  },
  {
    id: 'agu',
    name_kz: 'Қ. Жұбанов атындағы Ақтөбе өңірлік университеті',
    name_ru: 'Актюбинский региональный университет им. К. Жубанова',
    city_kz: 'Ақтөбе',
    city_ru: 'Актобе',
    type: 'state',
    website: 'https://arsu.kz',
    specialtyIds: [
      '6B060100','6B060200','6B060400',
      '6B010200','6B010300','6B010600','6B010700',
      '6B040100','6B050100',
      '6B020200',
      '6B071500'
    ],
    ranking: 20
  },
  {
    id: 'jezu',
    name_kz: 'O. Байқоңыров атындағы Жезқазған университеті',
    name_ru: 'Жезказганский университет им. О. Байконурова',
    city_kz: 'Жезқазған',
    city_ru: 'Жезказган',
    type: 'state',
    website: 'https://zhgu.edu.kz',
    specialtyIds: [
      '6B060100','6B060200',
      '6B010200','6B010300','6B010700',
      '6B071600','6B071700',
      '6B040100','6B050100'
    ],
    ranking: 21
  },
  {
    id: 'kstu',
    name_kz: 'Қарағанды техникалық университеті',
    name_ru: 'Карагандинский технический университет',
    city_kz: 'Қарағанды',
    city_ru: 'Караганда',
    type: 'state',
    website: 'https://kstu.kz',
    specialtyIds: [
      '6B060700','6B060701',
      '6B071100','6B071400','6B071500','6B071600','6B071700',
      '6B072100','6B072300','6B072500'
    ],
    ranking: 22
  },
  {
    id: 'amu_med',
    name_kz: 'Астана медицина университеті',
    name_ru: 'Медицинский университет Астана',
    city_kz: 'Астана',
    city_ru: 'Астана',
    type: 'state',
    website: 'https://amu.edu.kz',
    specialtyIds: [
      '6B080100','6B080200','6B080300','6B080400','6B080500','6B080600'
    ],
    ranking: 23
  },
  {
    id: 'skma',
    name_kz: 'Оңтүстік Қазақстан медицина академиясы',
    name_ru: 'Южно-Казахстанская медицинская академия',
    city_kz: 'Шымкент',
    city_ru: 'Шымкент',
    type: 'state',
    website: 'https://skma.edu.kz',
    specialtyIds: [
      '6B080100','6B080200','6B080300','6B080400','6B080500','6B080600'
    ],
    ranking: 24
  },
  {
    id: 'almau',
    name_kz: 'Алматы менеджмент университеті (AlmaU)',
    name_ru: 'Алматы Менеджмент Университет (AlmaU)',
    city_kz: 'Алматы',
    city_ru: 'Алматы',
    type: 'private',
    website: 'https://almau.edu.kz',
    specialtyIds: [
      '6B050100','6B050200','6B050300','6B050400','6B050500',
      '6B040100',
      '6B060700'
    ],
    ranking: 25
  },
  {
    id: 'kazgasa',
    name_kz: 'Қазақ бас сәулет-құрылыс академиясы',
    name_ru: 'Казахская головная архитектурно-строительная академия (КазГАСА)',
    city_kz: 'Алматы',
    city_ru: 'Алматы',
    type: 'state',
    website: 'https://kazgasa.kz',
    specialtyIds: [
      '6B072100','6B072200','6B072300','6B072400','6B072500',
      '6B020100'
    ],
    ranking: 26
  },
  {
    id: 'kokshetau',
    name_kz: 'Ш. Уәлиханов атындағы Көкшетау университеті',
    name_ru: 'Кокшетауский университет им. Ш. Уалиханова',
    city_kz: 'Көкшетау',
    city_ru: 'Кокшетау',
    type: 'state',
    website: 'https://ku.edu.kz',
    specialtyIds: [
      '6B060100','6B060200','6B060400',
      '6B010200','6B010300','6B010700','6B010800',
      '6B040100','6B050100',
      '6B090100','6B090200'
    ],
    ranking: 27
  },
  {
    id: 'kostanay',
    name_kz: 'А. Байтұрсынұлы атындағы Қостанай өңірлік университеті',
    name_ru: 'Костанайский региональный университет им. А. Байтурсынулы',
    city_kz: 'Қостанай',
    city_ru: 'Костанай',
    type: 'state',
    website: 'https://kru.edu.kz',
    specialtyIds: [
      '6B060100','6B060200','6B060400',
      '6B010200','6B010300','6B010700',
      '6B040100','6B050100',
      '6B090100','6B090200'
    ],
    ranking: 28
  },
  {
    id: 'semey_med',
    name_kz: 'Семей медицина университеті',
    name_ru: 'Медицинский университет Семей',
    city_kz: 'Семей',
    city_ru: 'Семей',
    type: 'state',
    website: 'https://semeymeduniversity.kz',
    specialtyIds: [
      '6B080100','6B080200','6B080300','6B080400','6B080500','6B080600'
    ],
    ranking: 29
  },
  {
    id: 'pavlodar',
    name_kz: 'Торайғыров университеті',
    name_ru: 'Торайгыров университет',
    city_kz: 'Павлодар',
    city_ru: 'Павлодар',
    type: 'state',
    website: 'https://tou.edu.kz',
    specialtyIds: [
      '6B060100','6B060200','6B060400',
      '6B060700','6B060701',
      '6B010200','6B010300','6B010700','6B010800',
      '6B040100','6B050100',
      '6B071400','6B071600',
      '6B072100'
    ],
    ranking: 30
  }
];

// ─── HELPER FUNCTIONS ───────────────────────────────────────

/**
 * Балл бойынша гранттық шекті балына сәйкес келетін мамандықтарды табу
 * Find specialties where the user's score meets or exceeds the grant threshold.
 * Optionally filter by a specific UNT subject.
 */
export const findSpecialtiesByScore = (score, subjectName = null) => {
  return SPECIALTIES.filter(s => {
    const scoreOk = score >= s.grantScore;
    const subjectOk = subjectName
      ? s.subjects.some(subj => subj.toLowerCase().includes(subjectName.toLowerCase()))
      : true;
    return scoreOk && subjectOk;
  }).sort((a, b) => b.grantScore - a.grantScore);
};

/**
 * Санат бойынша мамандықтарды табу
 * Find specialties in a given category.
 */
export const findSpecialtiesByCategory = (categoryKey) => {
  return SPECIALTIES.filter(s => s.category === categoryKey);
};

/**
 * Мамандыққа сәйкес университеттерді табу
 * Find universities that offer a given specialty.
 */
export const findUniversitiesForSpecialty = (specialtyId) => {
  return UNIVERSITIES.filter(u => u.specialtyIds.includes(specialtyId))
    .sort((a, b) => a.ranking - b.ranking);
};

/**
 * Мамандықтарды іздеу (қазақ және орыс тілдерінде)
 * Search specialties by name in both Kazakh and Russian.
 */
export const searchSpecialties = (query) => {
  if (!query || query.trim().length === 0) return [];
  const q = query.toLowerCase().trim();
  return SPECIALTIES.filter(s =>
    s.name_kz.toLowerCase().includes(q) ||
    s.name_ru.toLowerCase().includes(q) ||
    s.id.toLowerCase().includes(q) ||
    s.description_kz.toLowerCase().includes(q) ||
    s.description_ru.toLowerCase().includes(q)
  );
};

/**
 * ID бойынша мамандықты алу
 * Get a single specialty by its code/ID.
 */
export const getSpecialtyById = (id) => {
  return SPECIALTIES.find(s => s.id === id) || null;
};

/**
 * ID бойынша университетті алу
 * Get a single university by its ID.
 */
export const getUniversityById = (id) => {
  return UNIVERSITIES.find(u => u.id === id) || null;
};
