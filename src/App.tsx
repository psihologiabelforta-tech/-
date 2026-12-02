import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck, Scissors, Sparkles, Play, Crown, Camera, Ban } from 'lucide-react';
import {
  BEST_CLIENT_PHOTOS,
  BLACKLIST_ENTRIES,
  PRICE_LIST,
  STAFF_MEMBERS,
  StaffMember,
  TAG_TEMPLATES,
} from './data/barberData';
import { FramedImage } from './components/FramedImage';
import { BookingModal } from './components/BookingModal';

function renderStaffIcon(member: StaffMember) {
  if (member.id === 'owner') return <Crown className="h-4 w-4 text-khaki" />;
  if (member.id === 'brad-pitt') return <Camera className="h-4 w-4 text-khaki" />;
  if (member.isMonochrome) return <ShieldCheck className="h-4 w-4 text-khaki" />;
  return <Scissors className="h-4 w-4 text-khaki" />;
}

export default function App() {
  const [activeClientPhotoId, setActiveClientPhotoId] = useState<string>(
    BEST_CLIENT_PHOTOS[0].id
  );
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null
  );
  const [selectedTagTemplate, setSelectedTagTemplate] = useState<string>(
    TAG_TEMPLATES[0]
  );
  const [isPoludoVideoOpen, setIsPoludoVideoOpen] = useState(true);

  const activeClientPhoto =
    BEST_CLIENT_PHOTOS.find((photo) => photo.id === activeClientPhotoId) ||
    BEST_CLIENT_PHOTOS[0];

  const leadStaff = STAFF_MEMBERS.filter((m) => m.tier === 'lead');
  const crewStaff = STAFF_MEMBERS.filter((m) => m.tier === 'crew');
  const poludoItem = PRICE_LIST.find((p) => p.id === 'poludo');

  const openBooking = (serviceId: string | null = null) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleOpenPoludoVideo = () => {
    setIsPoludoVideoOpen(true);
    const el = document.getElementById('poludo-video-frame');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-khaki selection:text-paper">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-4 md:px-8">
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-khaki"
          >
            ЧАС ПИК 2ПЛ
          </a>

          <nav
            aria-label="Основная навигация"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-ink/75"
          >
            <a
              href="#best-client"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline underline-offset-4"
            >
              Лучший клиент
            </a>
            <a
              href="#staff"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline underline-offset-4"
            >
              Персонал
            </a>
            <a
              href="#price"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline underline-offset-4"
            >
              Прайс
            </a>
            <a
              href="#blacklist"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline underline-offset-4"
            >
              Чёрный список
            </a>
            <a
              href="#contacts"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-ink hover:underline underline-offset-4"
            >
              Контакты
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openBooking(PRICE_LIST[0].id)}
              className="min-h-[40px] bg-khaki px-5 py-2 text-xs font-semibold tracking-wide text-paper whitespace-nowrap shrink-0 transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
            >
              Записаться
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero / Welcome Section (White 40% + Black + Khaki 20%) */}
        <section className="border-b border-ink/15 bg-paper">
          <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-8 md:py-20">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* Left Welcome Column */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-khaki">
                    Барбершоп «Час Пик 2ПЛ» · Минимализм и дисциплина
                  </p>
                  <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.5rem,4.5vw,4.25rem)] font-bold leading-[1.03] tracking-tight text-ink [text-wrap:balance]">
                    Рады видеть вас в барбершопе «Час Пик 2ПЛ»
                  </h1>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75">
                    Строгий минимализм без неона и лишнего пафоса. Только три
                    цвета — чёрный, белый и хаки — и легендарная стрижка
                    «100ддд», после которой вас узнают на любом построении.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openBooking(PRICE_LIST[0].id)}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-ink px-7 py-3 text-sm font-semibold text-paper whitespace-nowrap shrink-0 transition-colors hover:bg-khaki focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                  >
                    <span>Занять стул</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#price"
                    className="inline-flex min-h-[44px] items-center border border-ink px-6 py-3 text-sm font-semibold text-ink whitespace-nowrap shrink-0 transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                  >
                    Смотреть прайс
                  </a>
                </div>
              </div>

              {/* Right Architectural Accent Card (Khaki + Framed Preview) */}
              <div className="flex flex-col justify-between border border-ink bg-khaki p-6 text-paper lg:col-span-5">
                <div className="flex items-center justify-between border-b border-paper/25 pb-3 text-xs font-medium">
                  <span>Хит сезона</span>
                  <span className="tabular-nums">01 · 100ддд</span>
                </div>

                <div className="my-5 border-4 border-paper bg-ink p-1.5">
                  <FramedImage
                    src={BEST_CLIENT_PHOTOS[0].src}
                    alt="Лучший клиент барбершопа Час Пик 2ПЛ с причёской 100ддд"
                    className="aspect-[4/3] w-full"
                    imgClassName="object-center"
                  />
                </div>

                <div className="flex items-end justify-between gap-4 border-t border-paper/25 pt-4">
                  <div>
                    <p className="text-xs text-paper/80">Причёска дня</p>
                    <p className="font-display text-2xl font-bold tracking-tight text-paper">
                      100ддд
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-paper/80">Стоимость</p>
                    <p className="font-display text-xl font-semibold text-paper">
                      1 пицца
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-column Strip below hero split */}
            <div className="mt-10 grid grid-cols-1 border border-ink bg-ink text-paper sm:grid-cols-2 lg:grid-cols-4">
              <div className="border-b border-paper/15 p-5 sm:border-r lg:border-b-0">
                <p className="text-xs font-medium text-paper/65">01 · Владелец</p>
                <p className="mt-1 font-display text-xl font-semibold">
                  Контроль на корточках
                </p>
              </div>
              <div className="border-b border-paper/15 p-5 lg:border-b-0 lg:border-r">
                <p className="text-xs font-medium text-paper/65">02 · Топ-стрижка</p>
                <p className="mt-1 font-display text-xl font-semibold">
                  Причёска «100ддд»
                </p>
              </div>
              <div className="border-b border-paper/15 p-5 sm:border-b-0 sm:border-r">
                <p className="text-xs font-medium text-paper/65">03 · Фотограф</p>
                <p className="mt-1 font-display text-xl font-semibold">
                  Сам Брэд Питт
                </p>
              </div>
              <div className="bg-khaki p-5 text-paper">
                <p className="text-xs font-medium text-paper/80">04 · Безопасность</p>
                <p className="mt-1 font-display text-xl font-semibold">
                  Личная Охрана в зале
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Best Client in a Frame ("Лучший клиент прям в рамку" + "100ддд") */}
        <section
          id="best-client"
          className="border-b border-paper/15 bg-ink text-paper"
        >
          <div className="mx-auto max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
            <div className="flex flex-col justify-between gap-4 border-b border-paper/15 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wide text-khaki">
                  Доска почёта · Стул №1
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-paper md:text-5xl [text-wrap:balance]">
                  Лучший клиент — причёска «{activeClientPhoto.haircutName}»
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-paper/75">
                Полный фотоотчёт героя со стула: от первых сомнений до чистого
                выбритого идеала «100ддд». Помещено в почётную рамку барбершопа.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
              {/* Literal Exhibition Frame ("прям в рамку") */}
              <div className="lg:col-span-7">
                <div className="border-4 border-khaki bg-paper p-4 md:p-6">
                  <div className="border-2 border-ink bg-ink p-1.5">
                    <FramedImage
                      src={activeClientPhoto.src}
                      alt={activeClientPhoto.title}
                      className="aspect-[4/5] w-full"
                      imgClassName="object-center"
                    />
                  </div>
                  <div className="mt-4 flex flex-col justify-between gap-2 border-t border-ink/15 pt-4 text-ink sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-khaki">
                        Лучший клиент · {activeClientPhoto.stage}
                      </p>
                      <h3 className="mt-0.5 font-display text-2xl font-bold text-ink">
                        Причёска: {activeClientPhoto.haircutName}
                      </h3>
                    </div>
                    <span className="font-display text-sm font-semibold tabular-nums text-ink/70">
                      Рамка почёта №01
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-ink/75">
                    {activeClientPhoto.caption}
                  </p>
                </div>
              </div>

              {/* All Chair Photos Selector Grid */}
              <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-paper">
                    Все фото со стула (выберите ракурс в рамку)
                  </h3>
                  <p className="mt-1 text-sm text-paper/70">
                    Нажмите на любой кадр, чтобы поставить его в главную рамку.
                    Бритый финал «100ддд» — выбор редакции.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {BEST_CLIENT_PHOTOS.map((photo, index) => {
                    const isActive = photo.id === activeClientPhoto.id;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setActiveClientPhotoId(photo.id)}
                        className={`group text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki ${
                          isActive
                            ? 'border-2 border-khaki bg-khaki/25 p-2'
                            : 'border border-paper/25 bg-ink p-2 hover:border-paper'
                        }`}
                      >
                        <div className="border border-paper/20 bg-paper p-1">
                          <FramedImage
                            src={photo.src}
                            alt={photo.title}
                            className="aspect-square w-full"
                          />
                        </div>
                        <div className="mt-2.5">
                          <div className="flex items-center justify-between text-xs text-paper/70 tabular-nums">
                            <span>0{index + 1}</span>
                            <span>{photo.isFeatured ? 'Лучшее' : 'Стул'}</span>
                          </div>
                          <p className="mt-0.5 font-display text-sm font-semibold text-paper truncate">
                            {photo.title}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="border border-paper/20 bg-paper/5 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-paper/65">
                        Хотите такой же результат?
                      </p>
                      <p className="mt-0.5 font-display text-xl font-bold text-paper">
                        Стрижка «100ддд» — 1 пицца
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openBooking('100ddd')}
                      className="min-h-[44px] bg-khaki px-5 py-2.5 text-xs font-semibold text-paper whitespace-nowrap shrink-0 transition-colors hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                    >
                      Заказать 100ддд
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Staff ("Персонал": Владелец, Барбер с титулом, Помощник/Фотограф Брэд Питт, Швабра, Охрана) */}
        <section id="staff" className="border-b border-ink/15 bg-paper text-ink">
          <div className="mx-auto max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
            <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wide text-khaki">
                  Команда 2ПЛ
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink md:text-5xl [text-wrap:balance]">
                  Руководство, Персонал и Охрана
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink/75">
                Владелец на корточках, титулованный барбер, голливудский
                помощник-фотограф, бригада чистоты со шваброй и суровая охрана.
              </p>
            </div>

            {/* Lead Row: Владелец + Барбер */}
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {leadStaff.map((member, index) => (
                <article
                  key={member.id}
                  className="flex flex-col border border-ink bg-paper"
                >
                  <div className="flex items-center justify-between border-b border-ink bg-ink px-5 py-3 text-paper">
                    <span className="font-display text-sm font-semibold tracking-wide">
                      0{index + 1} · {member.role}
                    </span>
                    {renderStaffIcon(member)}
                  </div>

                  <div className="border-b border-ink bg-paper p-4">
                    <div className="border border-ink">
                      <FramedImage
                        src={member.src}
                        alt={`${member.role}: ${member.name}`}
                        className="aspect-[4/5] w-full"
                        imgClassName={member.imagePosition || 'object-center'}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-semibold text-khaki">
                        {member.department}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                        {member.role}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink/75">
                        {member.note}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4">
                      <span className="text-xs font-semibold text-ink/60">
                        {member.id === 'head-barber'
                          ? 'Титул: имеется'
                          : 'Основатель 2ПЛ'}
                      </span>
                      <button
                        type="button"
                        onClick={() => openBooking(PRICE_LIST[0].id)}
                        className="min-h-[40px] border border-ink px-4 py-2 text-xs font-semibold text-ink whitespace-nowrap shrink-0 transition-colors hover:bg-khaki hover:border-khaki hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                      >
                        Записаться к смене
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Crew Row: Помощник/Фотограф Брэд Питт + Персонал со шваброй + Охрана */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {crewStaff.map((member, index) => (
                <article
                  key={member.id}
                  className="flex flex-col border border-ink bg-paper"
                >
                  <div className="flex items-center justify-between border-b border-ink bg-khaki px-5 py-3 text-paper">
                    <span className="font-display text-sm font-semibold tracking-wide">
                      0{index + 3} · {member.role}
                    </span>
                    <span className="text-paper">{renderStaffIcon(member)}</span>
                  </div>

                  <div className="border-b border-ink bg-paper p-3">
                    <div className="border border-ink">
                      <FramedImage
                        src={member.src}
                        alt={`${member.role}: ${member.name}`}
                        className="aspect-[4/5] w-full"
                        imgClassName={`${member.imagePosition || 'object-center'} ${
                          member.isMonochrome ? 'grayscale contrast-125' : ''
                        }`}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-medium text-khaki">
                        {member.department}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-ink">
                        {member.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
                        {member.note}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-ink/15 pt-4">
                      <span className="text-xs font-semibold text-ink/60">
                        {member.isMonochrome
                          ? 'Пост №1 · Ч/Б режим'
                          : member.id === 'brad-pitt'
                            ? 'Голливудский свет'
                            : 'Смена со шваброй'}
                      </span>
                      <button
                        type="button"
                        onClick={() => openBooking(PRICE_LIST[0].id)}
                        className="min-h-[40px] border border-ink px-3.5 py-2 text-xs font-semibold text-ink whitespace-nowrap shrink-0 transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                      >
                        Записаться
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Price List & Hairstyles Video ("Полудо" video + Exact prices) */}
        <section id="price" className="border-b border-ink/15 bg-khaki text-paper">
          <div className="mx-auto max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-4">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-paper/80">
                    Прозрачный бартер
                  </p>
                  <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-paper md:text-5xl [text-wrap:balance]">
                    Прайс-лист и причёски
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-paper/85">
                    Никаких скрытых доплат за мытьё головы и стайлинг. Приносите
                    расчёт с собой или договаривайтесь на месте.
                  </p>
                </div>

                <div className="mt-8 border border-paper/30 bg-ink p-5 text-paper">
                  <div className="flex items-center gap-2 text-xs font-semibold text-paper/75">
                    <Sparkles className="h-4 w-4 text-khaki" />
                    <span>Бонус от заведения</span>
                  </div>
                  <p className="mt-2 font-display text-xl font-bold">
                    Салфетка — от души
                  </p>
                  <p className="mt-1 text-xs text-paper/70">
                    Выдаётся каждому клиенту после завершения причёски.
                  </p>
                </div>
              </div>

              <div className="border border-ink bg-paper text-ink lg:col-span-8">
                <div className="flex items-center justify-between border-b border-ink bg-ink px-6 py-3.5 text-xs font-semibold tracking-wide text-paper">
                  <span>Услуга</span>
                  <span>Стоимость</span>
                </div>

                <div className="divide-y divide-ink/15">
                  {PRICE_LIST.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-ink/[0.03] sm:flex-row sm:items-center"
                    >
                      <div className="max-w-md">
                        <div className="flex items-baseline gap-3">
                          <span className="font-display text-sm font-semibold tabular-nums text-khaki">
                            {item.index}
                          </span>
                          <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                            {item.name}
                          </h3>
                          <span className="text-xs text-ink/55 tabular-nums">
                            · {item.duration}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-ink/70">
                          {item.description}
                        </p>
                        {item.videoSrc && (
                          <button
                            type="button"
                            onClick={handleOpenPoludoVideo}
                            className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 border border-khaki bg-khaki/10 px-3 py-1.5 text-xs font-semibold text-khaki whitespace-nowrap shrink-0 transition-colors hover:bg-khaki hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                          >
                            <Play className="h-3.5 w-3.5" />
                            <span>Смотреть видео «{item.name}»</span>
                          </button>
                        )}
                        {item.id === 'spray-tag' && (
                          <div className="mt-3">
                            <p className="text-xs font-semibold text-ink/60 mb-1.5">
                              Шаблон тэга:
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {TAG_TEMPLATES.map((tpl) => {
                                const isActive = selectedTagTemplate === tpl;
                                return (
                                  <button
                                    key={tpl}
                                    type="button"
                                    onClick={() => setSelectedTagTemplate(tpl)}
                                    className={`min-h-[32px] border px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki ${
                                      isActive
                                        ? 'border-khaki bg-khaki text-paper'
                                        : 'border-ink/25 bg-paper text-ink hover:border-ink'
                                    }`}
                                  >
                                    {tpl}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-5 sm:justify-end shrink-0">
                        <span className="font-display text-2xl font-bold text-ink whitespace-nowrap">
                          {item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => openBooking(item.id)}
                          className="min-h-[40px] bg-ink px-4 py-2 text-xs font-semibold text-paper whitespace-nowrap shrink-0 transition-colors hover:bg-khaki focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                        >
                          Выбрать
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Embedded Framed Video for "Полудо" */}
            {poludoItem?.videoSrc && (
              <div
                id="poludo-video-frame"
                className="mt-12 border-2 border-ink bg-ink p-6 text-paper md:p-8"
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <p className="text-xs font-semibold tracking-wide text-khaki">
                      Видеоархив причёсок · Позиция 03
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-paper md:text-4xl [text-wrap:balance]">
                      Причёска «Полудо» вживую
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-paper/75">
                      Ювелирная работа машинкой прямо на месте. Посмотрите, как
                      создаётся легендарная форма стоимостью всего «кирики».
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-paper/15 pt-5">
                      <button
                        type="button"
                        onClick={() => openBooking('poludo')}
                        className="min-h-[44px] bg-khaki px-6 py-3 text-xs font-semibold text-paper whitespace-nowrap shrink-0 transition-colors hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                      >
                        Записаться на «Полудо»
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsPoludoVideoOpen((prev) => !prev)}
                        className="min-h-[44px] border border-paper/30 px-5 py-3 text-xs font-semibold text-paper whitespace-nowrap shrink-0 transition-colors hover:border-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                      >
                        {isPoludoVideoOpen ? 'Свернуть плеер' : 'Открыть плеер'}
                      </button>
                    </div>
                  </div>

                  {isPoludoVideoOpen && (
                    <div className="lg:col-span-7">
                      <div className="mx-auto max-w-md border-4 border-khaki bg-paper p-2">
                        <div className="border border-ink bg-ink">
                          <video
                            src={poludoItem.videoSrc}
                            controls
                            playsInline
                            preload="metadata"
                            className="aspect-[9/16] max-h-[460px] w-full bg-ink object-contain"
                          >
                            Ваш браузер не поддерживает воспроизведение видео.
                          </video>
                        </div>
                        <div className="flex items-center justify-between px-2 pt-2 text-xs font-semibold text-ink">
                          <span>Причёска: Полудо</span>
                          <span className="text-khaki">Цена: кирики</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Section 5: Blacklist ("Чёрный список": skitova & Криштиану Роналду) */}
        <section id="blacklist" className="border-b border-ink/15 bg-paper text-ink">
          <div className="mx-auto max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
            <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wide text-khaki">
                  Служба безопасности 2ПЛ · Стоп-лист
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink md:text-5xl [text-wrap:balance]">
                  Чёрный список
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink/75">
                Лица, которым временно или навсегда закрыт доступ к креслу.
                Охрана помнит каждого в лицо и со спины.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {BLACKLIST_ENTRIES.map((entry) => (
                <article
                  key={entry.id}
                  className="flex flex-col border-2 border-ink bg-paper"
                >
                  <div className="flex items-center justify-between border-b border-ink bg-ink px-5 py-3 text-paper">
                    <span className="font-display text-sm font-semibold tracking-wide tabular-nums">
                      {entry.caseNumber} · {entry.name}
                    </span>
                    <Ban className="h-4 w-4 text-khaki" />
                  </div>

                  <div className="border-b border-ink bg-paper p-3">
                    <div className="border-2 border-ink bg-ink p-1">
                      <FramedImage
                        src={entry.src}
                        alt={`Чёрный список: ${entry.name} — ${entry.reason}`}
                        className="aspect-square w-full"
                        imgClassName={`${entry.imagePosition || 'object-center'} grayscale contrast-125`}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-khaki">
                        Причина внесения
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                        {entry.name}
                      </h3>
                      <p className="mt-2 text-base font-semibold text-ink">
                        {entry.reason}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4 text-xs font-semibold">
                      <span className="text-ink/70">
                        {entry.status}
                      </span>
                      <span className="text-khaki whitespace-nowrap shrink-0">
                        Статус · Бан 2ПЛ
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Minimalist Footer */}
      <footer id="contacts" className="bg-ink text-paper">
        <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-8 md:py-16">
          <div className="grid grid-cols-1 gap-8 border-b border-paper/15 pb-10 md:grid-cols-3">
            <div>
              <p className="font-display text-2xl font-bold tracking-tight text-paper">
                ЧАС ПИК 2ПЛ
              </p>
              <p className="mt-2 max-w-xs text-sm text-paper/65">
                Минималистичный барбершоп в трёх цветах: чёрный, белый и хаки.
              </p>
            </div>

            <div className="space-y-1.5 text-sm">
              <p className="text-xs font-semibold tracking-wide text-khaki">
                Локация и приём заявок
              </p>
              <p className="text-paper">Корпус 2ПЛ, учебный кабинет со стулом</p>
              <p className="tabular-nums text-paper/70">
                Ежедневно · 09:30 – 18:00
              </p>
              <p className="pt-1">
                <a
                  href="https://t.me/etrmrg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-khaki underline underline-offset-4 hover:text-paper"
                >
                  Telegram для заявок: @etrmrg
                </a>
              </p>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 md:items-end">
              <button
                type="button"
                onClick={() => openBooking(PRICE_LIST[0].id)}
                className="min-h-[44px] bg-khaki px-6 py-3 text-sm font-semibold text-paper whitespace-nowrap shrink-0 transition-colors hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
              >
                Записаться через @etrmrg
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-paper/55 sm:flex-row sm:items-center">
            <p>© 2026 Барбершоп «Час Пик 2ПЛ». Все права под охраной.</p>
            <div className="flex items-center gap-6">
              <a href="#best-client" className="hover:text-paper">
                Лучший клиент
              </a>
              <a href="#staff" className="hover:text-paper">
                Персонал
              </a>
              <a href="#price" className="hover:text-paper">
                Прайс
              </a>
              <a href="#blacklist" className="hover:text-paper">
                Чёрный список
              </a>
            </div>
          </div>
        </div>
      </footer>

      <BookingModal
        isOpen={isBookingOpen}
        initialServiceId={selectedServiceId}
        initialTemplate={selectedTagTemplate}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}
