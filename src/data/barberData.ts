export interface ClientPhoto {
  id: string;
  src: string;
  title: string;
  haircutName: string;
  stage: string;
  caption: string;
  isFeatured?: boolean;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  src: string;
  department: string;
  note: string;
  tier: 'lead' | 'crew';
  isMonochrome?: boolean;
  imagePosition?: string;
}

export interface PriceItem {
  id: string;
  index: string;
  name: string;
  price: string;
  duration: string;
  description: string;
  videoSrc?: string;
}

export const BEST_CLIENT_PHOTOS: ClientPhoto[] = [
  {
    id: '100ddd-final',
    src: '/assets/aistudio/IMG_20261202_104158_731_56d2e56f.jpg',
    title: 'Причёска «100ддд» — Финал',
    haircutName: '100ддд',
    stage: 'Итоговый результат',
    caption: 'Выбритая классика с фирменным контрольным хохолком на макушке. Лучший клиент сезона.',
    isFeatured: true,
  },
  {
    id: 'chair-profile',
    src: '/assets/aistudio/IMG_20261202_104149_524_477eccf8.jpg',
    title: 'Этап 01 — Посадка на стул',
    haircutName: '100ддд',
    stage: 'Профиль клиента',
    caption: 'Уверенная улыбка на стуле перед основным проходом машинки.',
  },
  {
    id: 'chair-side',
    src: '/assets/aistudio/IMG_20261202_104155_719_4877ec89.jpg',
    title: 'Этап 02 — Творческий поиск',
    haircutName: '100ддд',
    stage: 'Боковой срез',
    caption: 'Выведение асимметричной геометрии под строгим контролем старших товарищей.',
  },
  {
    id: 'chair-back',
    src: '/assets/aistudio/IMG_20261202_104151_440_76122634.jpg',
    title: 'Этап 03 — Вид с затылка',
    haircutName: '100ддд',
    stage: 'Контур и баланс',
    caption: 'Фирменный каскад перед финальным переходом в полный «100ддд».',
  },
];

export const STAFF_MEMBERS: StaffMember[] = [
  {
    id: 'owner',
    name: 'Владелец «Час Пик 2ПЛ»',
    role: 'Владелец',
    department: 'Стратегия · Корточки · Главный по папахе',
    src: '/assets/aistudio/IMG_20261202_110958_169_33649099.jpg',
    note: 'Основатель барбершопа. Лично контролирует высоту корточек, качество пиццы и дух минимализма.',
    tier: 'lead',
    imagePosition: 'object-[50%_28%]',
  },
  {
    id: 'head-barber',
    name: 'Старший барбер',
    role: 'Барбер',
    department: 'Титул за получение титула имеется',
    src: '/assets/aistudio/IMG_20261202_110853_025_fcb5eb38.jpg',
    note: 'Обладатель редкой регалии: «Титул за получение титула имеется». Ставит чёткий контур и не задаёт лишних вопросов.',
    tier: 'lead',
    imagePosition: 'object-[50%_72%]',
  },
  {
    id: 'brad-pitt',
    name: 'Брэд Питт',
    role: 'Помощник барбера / Фотограф',
    department: 'Свет · Ракурс · Подача машинки',
    src: '/assets/aistudio/images__28__ad7fa161.jpeg',
    note: 'Отвечает за голливудские кадры «До и После» в рамку почёта и подаёт салфетки от души.',
    tier: 'crew',
    imagePosition: 'object-center',
  },
  {
    id: 'mop-crew',
    name: 'Двойной экипаж чистоты',
    role: 'Персонал зала',
    department: 'Швабра · Совок · Дисциплина',
    src: '/assets/aistudio/20261202_103750_fc031c40.jpg',
    note: 'Работают синхронно: пока барбер снимает лишнее, экипаж моментально убирает следы шедевра.',
    tier: 'crew',
    imagePosition: 'object-center',
  },
  {
    id: 'security',
    name: 'Старший по залу',
    role: 'Охрана',
    department: 'Безопасность · Фейс-контроль · Порядок',
    src: '/assets/aistudio/IMG_20261202_104230_623_0a07d241.jpg',
    note: 'Следит, чтобы за стрижку «100ддд» вовремя занесли пиццу, а ветчина и кирики были по ГОСТу.',
    tier: 'crew',
    isMonochrome: true,
    imagePosition: 'object-center',
  },
  {
    id: 'security-assistant',
    name: 'Помощник охране',
    role: 'Помощник охране',
    department: 'Охрана тыла · Куртка · Перекус',
    src: '/assets/aistudio/IMG_20261202_131955_938_ea95a5ff.jpg',
    note: 'Незнающий побед, держит куртку старшего охранника.',
    tier: 'crew',
    imagePosition: 'object-[50%_20%]',
  },
];

export const PRICE_LIST: PriceItem[] = [
  {
    id: '100ddd',
    index: '01',
    name: '100ддд',
    price: '1 пицца',
    duration: '15 мин',
    description: 'Фирменная стрижка лучшего клиента. Чистый затылок, строгий ноль и минимализм без лишних вопросов.',
  },
  {
    id: 'mamat-kunemka',
    index: '02',
    name: 'Мамат кунемка',
    price: '2 ветчины',
    duration: '25 мин',
    description: 'Плотная мужская укладка с выверенной окантовкой и характером.',
  },
  {
    id: 'poludo',
    index: '03',
    name: 'Полудо',
    price: 'кирики',
    duration: '20 мин',
    description: 'Чёткая ювелирная работа машинкой для тех, кто ценит скорость, смех и порядок. Есть видео процесса.',
    videoSrc: '/assets/aistudio/VID_20261202_110611_125.mp4_ab5279cf.mov',
  },
  {
    id: 'salfetka',
    index: '04',
    name: 'Салфетка',
    price: 'от души',
    duration: '5 мин',
    description: 'Финальный штрих после кресла: смахнуть лишнее и выйти с гордо поднятой головой.',
  },
  {
    id: 'spray-tag',
    index: '05',
    name: 'Покраска баллончиком + тэг барбера',
    price: '1 баллончик',
    duration: '15 мин',
    description: 'Нанесение цвета баллончиком и фирменный тэг барбера на затылке или виске (можно по шаблонам).',
  },
];

export const TAG_TEMPLATES: string[] = [
  '2ПЛ',
  '100ддд',
  'Час Пик',
  'Якорь',
  'Фристайл от руки',
];

export interface BlacklistEntry {
  id: string;
  name: string;
  reason: string;
  src: string;
  caseNumber: string;
  status: string;
  imagePosition?: string;
}

export const BLACKLIST_ENTRIES: BlacklistEntry[] = [
  {
    id: 'skitova',
    name: 'skitova',
    reason: 'За дахуя бесполезный говор',
    src: '/assets/aistudio/IMG_20261201_093911_876_bd26d75d.jpg',
    caseNumber: 'Дело №01',
    status: 'Вход на стул закрыт',
  },
  {
    id: 'ronaldo',
    name: 'Криштиану Роналду',
    reason: 'За неоплату причёски',
    src: '/src/assets/images/ronaldo_blacklist_portrait_1796204518759.jpg',
    caseNumber: 'Дело №02',
    status: 'Долг: 1 пицца или кирики',
  },
  {
    id: 'no-hood',
    name: 'Нарушитель режима',
    reason: 'За то, что снял капюшон',
    src: '/assets/aistudio/IMG_20261202_124355_707_10a64949.jpg',
    caseNumber: 'Дело №03',
    status: 'Капюшон должен быть на месте',
  },
  {
    id: 'tamaev',
    name: 'Асхаб Тамаев',
    reason: 'За то, что шея больше, чем у барбера',
    src: '/assets/aistudio/68fc8b89853e1d0f3f8442b84973e49e_b2786f2f.jpg',
    caseNumber: 'Дело №04',
    status: 'Нарушение габаритов зала',
    imagePosition: 'object-[50%_10%]',
  },
  {
    id: 'litvin',
    name: 'Михаил Литвин',
    reason: 'За то, что гранатовый Лит Энерджи — хуита',
    src: '/assets/aistudio/fd470fca21b11b3c6b90c4135afd5d38_ea53b003.jpg',
    caseNumber: 'Дело №05',
    status: 'Вход с банкой запрещён',
    imagePosition: 'object-center',
  },
  {
    id: 'jack-russell',
    name: 'Джек-рассел-терьер',
    reason: 'За то, что пёс сука',
    src: '/src/assets/images/jack_russell_blacklist_portrait_1796205109556.jpg',
    caseNumber: 'Дело №06',
    status: 'Намордник или на выход',
  },
];


