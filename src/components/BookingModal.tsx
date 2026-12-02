import React, { useEffect, useState } from 'react';
import { X, Check, Send, Copy } from 'lucide-react';
import { PRICE_LIST, PriceItem, TAG_TEMPLATES } from '../data/barberData';

interface BookingModalProps {
  isOpen: boolean;
  initialServiceId: string | null;
  initialTemplate?: string;
  onClose: () => void;
}

const TELEGRAM_HANDLE = 'etrmrg';

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialServiceId,
  initialTemplate,
  onClose,
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || PRICE_LIST[0].id
  );
  const [selectedTemplate, setSelectedTemplate] = useState<string>(
    initialTemplate || TAG_TEMPLATES[0]
  );
  const [clientName, setClientName] = useState('');
  const [contact, setContact] = useState('');
  const [timeSlot, setTimeSlot] = useState('14:00');
  const [promoCode, setPromoCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [submittedBooking, setSubmittedBooking] = useState<{
    name: string;
    contact: string;
    service: PriceItem;
    time: string;
    template?: string;
    promo?: string;
  } | null>(null);

  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  useEffect(() => {
    if (initialTemplate) {
      setSelectedTemplate(initialTemplate);
    }
  }, [initialTemplate]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedService =
    PRICE_LIST.find((item) => item.id === selectedServiceId) || PRICE_LIST[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = clientName.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setError('Укажите имя или позывной (минимум 2 символа).');
      return;
    }

    if (trimmedContact.length < 3) {
      setError('Укажите Telegram или телефон для обратной связи.');
      return;
    }

    setError('');
    setCopied(false);
    setSubmittedBooking({
      name: trimmedName,
      contact: trimmedContact,
      service: selectedService,
      time: timeSlot,
      template:
        selectedService.id === 'spray-tag' ? selectedTemplate : undefined,
      promo: promoCode.trim() || undefined,
    });
  };

  const handleResetAndClose = () => {
    setSubmittedBooking(null);
    setClientName('');
    setContact('');
    setPromoCode('');
    setCopied(false);
    setError('');
    onClose();
  };

  const buildTelegramText = () => {
    if (!submittedBooking) return '';
    const lines = [
      'Заявка в барбершоп «Час Пик 2ПЛ»',
      `Клиент: ${submittedBooking.name}`,
      `Услуга: ${submittedBooking.service.name} (${submittedBooking.service.price})`,
    ];
    if (submittedBooking.template) {
      lines.push(`Шаблон тэга: ${submittedBooking.template}`);
    }
    lines.push(`Время: Сегодня, ${submittedBooking.time}`);
    lines.push(`Контакт: ${submittedBooking.contact}`);
    if (submittedBooking.promo) {
      lines.push(`Промокод: ${submittedBooking.promo}`);
    }
    return lines.join('\n');
  };

  const telegramText = buildTelegramText();
  const telegramUrl = `https://t.me/${TELEGRAM_HANDLE}?text=${encodeURIComponent(
    telegramText
  )}`;

  const handleCopyText = async () => {
    if (!telegramText) return;
    try {
      await navigator.clipboard.writeText(telegramText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-lg border-2 border-ink bg-paper text-ink p-6 md:p-8 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-ink/15 pb-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-khaki">
              Час Пик 2ПЛ · Заявка в ЛС @{TELEGRAM_HANDLE}
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-display text-2xl md:text-3xl font-bold tracking-tight text-ink"
            >
              {submittedBooking ? 'Отправьте заявку в Telegram' : 'Оформить визит'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Закрыть окно записи"
            className="flex h-11 w-11 items-center justify-center border border-ink/20 bg-paper text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submittedBooking ? (
          <div className="mt-6 space-y-5">
            <div className="border border-khaki bg-khaki/10 p-5">
              <div className="flex items-center gap-3 text-khaki">
                <Check className="h-5 w-5 shrink-0" />
                <span className="text-sm font-semibold">
                  Заявка готова. Нажмите кнопку ниже, чтобы отправить её в ЛС @{TELEGRAM_HANDLE}.
                </span>
              </div>
              <dl className="mt-4 space-y-2 border-t border-ink/10 pt-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/70">Клиент</dt>
                  <dd className="font-semibold text-ink">{submittedBooking.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/70">Услуга</dt>
                  <dd className="font-semibold text-ink">
                    {submittedBooking.service.name}
                  </dd>
                </div>
                {submittedBooking.template && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink/70">Шаблон тэга</dt>
                    <dd className="font-semibold text-ink">
                      {submittedBooking.template}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/70">Оплата на месте</dt>
                  <dd className="font-semibold text-khaki">
                    {submittedBooking.service.price}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink/70">Время</dt>
                  <dd className="font-semibold tabular-nums text-ink">
                    Сегодня, {submittedBooking.time}
                  </dd>
                </div>
                {submittedBooking.promo && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink/70">Промокод</dt>
                    <dd className="font-semibold text-ink">
                      {submittedBooking.promo}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="space-y-3">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full min-h-[48px] items-center justify-center gap-2 bg-khaki px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
              >
                <Send className="h-4 w-4" />
                <span>Отправить в ЛС @{TELEGRAM_HANDLE}</span>
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-ink px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copied ? 'Текст скопирован' : 'Скопировать заявку'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="min-h-[44px] border border-ink/30 px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                >
                  Закрыть
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="service-select"
                className="block text-xs font-semibold tracking-wide text-ink/80"
              >
                Выберите услугу
              </label>
              <select
                id="service-select"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="mt-2 w-full min-h-[44px] border border-ink bg-paper px-3 py-2.5 text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
              >
                {PRICE_LIST.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} — {item.price}
                  </option>
                ))}
              </select>
            </div>

            {selectedService.id === 'spray-tag' && (
              <div>
                <label
                  htmlFor="tag-template-select"
                  className="block text-xs font-semibold tracking-wide text-ink/80"
                >
                  Шаблон для тэга барбера
                </label>
                <select
                  id="tag-template-select"
                  value={selectedTemplate}
                  onChange={(e) => setSelectedTemplate(e.target.value)}
                  className="mt-2 w-full min-h-[44px] border border-ink bg-paper px-3 py-2.5 text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                >
                  {TAG_TEMPLATES.map((tpl) => (
                    <option key={tpl} value={tpl}>
                      {tpl}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="client-name"
                  className="block text-xs font-semibold tracking-wide text-ink/80"
                >
                  Имя или позывной
                </label>
                <input
                  id="client-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Например, Денис"
                  className="mt-2 w-full min-h-[44px] border border-ink bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                />
              </div>

              <div>
                <label
                  htmlFor="time-slot"
                  className="block text-xs font-semibold tracking-wide text-ink/80"
                >
                  Удобное время
                </label>
                <select
                  id="time-slot"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="mt-2 w-full min-h-[44px] border border-ink bg-paper px-3 py-2.5 text-sm tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                >
                  <option value="11:30">11:30 (Перемена)</option>
                  <option value="14:00">14:00 (Час пик)</option>
                  <option value="16:20">16:20 (После пар)</option>
                  <option value="18:00">18:00 (Вечерний заход)</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="client-contact"
                className="block text-xs font-semibold tracking-wide text-ink/80"
              >
                Ваш Telegram или телефон
              </label>
              <input
                id="client-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="@username или +7 (999) 000-00-00"
                className="mt-2 w-full min-h-[44px] border border-ink bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
              />
            </div>

            <div>
              <label
                htmlFor="promo-code"
                className="block text-xs font-semibold tracking-wide text-ink/80"
              >
                Промокод (если есть)
              </label>
              <input
                id="promo-code"
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Чаисик в Радость, Чифир в сладость"
                className="mt-2 w-full min-h-[44px] border border-ink bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
              />
            </div>

            <div className="flex items-center justify-between border-t border-ink/15 pt-4 text-sm">
              <span className="text-ink/70">Заявка уйдёт в ЛС:</span>
              <span className="font-display text-lg font-bold text-khaki">
                @{TELEGRAM_HANDLE} · {selectedService.price}
              </span>
            </div>

            {error && (
              <p className="border border-ink bg-ink px-3 py-2 text-xs font-medium text-paper">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 bg-khaki px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
            >
              <Send className="h-4 w-4" />
              <span>Отправить заявку в @{TELEGRAM_HANDLE}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
