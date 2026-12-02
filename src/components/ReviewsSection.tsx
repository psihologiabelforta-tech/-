import React, { useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import { MessageSquare, Star, Trash2 } from 'lucide-react';
import {
  db,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import { PRICE_LIST } from '../data/barberData';

export interface ReviewRecord {
  id: string;
  authorName: string;
  haircut: string;
  rating: number;
  comment: string;
  createdAt?: Timestamp | null;
}

interface ReviewsSectionProps {
  isAdmin: boolean;
}

function formatDate(ts?: Timestamp | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Только что';
  try {
    return ts.toDate().toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return 'Недавно';
  }
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ isAdmin }) => {
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [authorName, setAuthorName] = useState('');
  const [haircut, setHaircut] = useState(PRICE_LIST[0].name);
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const path = 'reviews';
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: ReviewRecord[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            authorName: String(data.authorName || ''),
            haircut: String(data.haircut || ''),
            rating: Number(data.rating || 5),
            comment: String(data.comment || ''),
            createdAt: (data.createdAt as Timestamp | undefined) ?? null,
          };
        });
        setReviews(items);
        setLoading(false);
        setLoadError('');
      },
      (error) => {
        setLoading(false);
        setLoadError('Не удалось загрузить отзывы.');
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSuccessMsg('');

    const cleanName = authorName.trim().slice(0, 50);
    const cleanHaircut = haircut.trim().slice(0, 60);
    const cleanComment = comment.trim().slice(0, 400);

    if (cleanName.length < 2) {
      setFormError('Укажите имя или позывной (от 2 символов).');
      return;
    }
    if (cleanComment.length < 3) {
      setFormError('Напишите отзыв (минимум 3 символа).');
      return;
    }

    setSubmitting(true);
    const path = 'reviews';
    try {
      const newRef = doc(collection(db, path));
      await setDoc(newRef, {
        authorName: cleanName,
        haircut: cleanHaircut,
        rating: Math.min(5, Math.max(1, Math.round(rating))),
        comment: cleanComment,
        createdAt: serverTimestamp(),
      });
      setAuthorName('');
      setComment('');
      setRating(5);
      setSuccessMsg('Отзыв опубликован для всех посетителей.');
    } catch (error) {
      setFormError('Ошибка при сохранении отзыва.');
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (reviewId: string) => {
    const path = `reviews/${reviewId}`;
    try {
      await deleteDoc(doc(db, 'reviews', reviewId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1)
      : '5.0';

  return (
    <section
      id="reviews"
      className="border-b border-paper/15 bg-ink text-paper"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-paper/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-khaki">
              Книга отзывов · Живая лента
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-paper md:text-5xl [text-wrap:balance]">
              Отзывы клиентов
            </h2>
          </div>
          <div className="flex items-center gap-6 text-sm text-paper/80 tabular-nums">
            <span>Средняя оценка: {averageRating} / 5</span>
            <span aria-hidden="true">·</span>
            <span>Всего отзывов: {reviews.length}</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Review Submission Form */}
          <div className="border-2 border-paper/25 bg-paper p-6 text-ink lg:col-span-5">
            <div className="flex items-center justify-between border-b border-ink/15 pb-4">
              <div>
                <p className="text-xs font-semibold tracking-wide text-khaki">
                  Доступно каждому
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                  Оставить отзыв
                </h3>
              </div>
              <MessageSquare className="h-5 w-5 text-khaki" />
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="review-author"
                  className="block text-xs font-semibold text-ink/80"
                >
                  Ваше имя или позывной
                </label>
                <input
                  id="review-author"
                  type="text"
                  maxLength={50}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Например, Курсант 2ПЛ"
                  className="mt-1.5 w-full min-h-[44px] border border-ink bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                />
              </div>

              <div>
                <label
                  htmlFor="review-haircut"
                  className="block text-xs font-semibold text-ink/80"
                >
                  Какая была причёска / услуга
                </label>
                <select
                  id="review-haircut"
                  value={haircut}
                  onChange={(e) => setHaircut(e.target.value)}
                  className="mt-1.5 w-full min-h-[44px] border border-ink bg-paper px-3 py-2 text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                >
                  {PRICE_LIST.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-semibold text-ink/80">
                  Оценка стрижки
                </span>
                <div className="mt-1.5 grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((value) => {
                    const active = rating === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        className={`min-h-[40px] border text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki ${
                          active
                            ? 'border-khaki bg-khaki text-paper'
                            : 'border-ink/30 bg-paper text-ink hover:border-ink'
                        }`}
                      >
                        {value}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-comment"
                  className="block text-xs font-semibold text-ink/80"
                >
                  Комментарий (до 400 символов)
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  maxLength={400}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Как прошло кресло, охрана и салфетка?"
                  className="mt-1.5 w-full border border-ink bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                />
              </div>

              {formError && (
                <p className="border border-ink bg-ink px-3 py-2 text-xs font-medium text-paper">
                  {formError}
                </p>
              )}
              {successMsg && (
                <p className="border border-khaki bg-khaki/10 px-3 py-2 text-xs font-semibold text-khaki">
                  {successMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[44px] bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-khaki disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
              >
                {submitting ? 'Отправка...' : 'Опубликовать отзыв'}
              </button>
            </form>
          </div>

          {/* Public Reviews Feed */}
          <div className="space-y-4 lg:col-span-7">
            {loading && (
              <div className="border border-paper/20 p-8 text-center text-sm text-paper/70">
                Загрузка отзывов...
              </div>
            )}

            {!loading && loadError && (
              <div className="border border-khaki bg-khaki/20 p-6 text-sm text-paper">
                {loadError}
              </div>
            )}

            {!loading && !loadError && reviews.length === 0 && (
              <div className="border border-paper/20 p-8 text-sm text-paper/75">
                Пока отзывов нет — будьте первым, кто оценит «100ддд» или
                «Полудо» и оставит запись в книге барбершопа.
              </div>
            )}

            {reviews.map((review) => (
              <article
                key={review.id}
                className="border border-paper/20 bg-paper/5 p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-paper/10 pb-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-paper">
                      {review.authorName}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-paper/65">
                      <span>Услуга: {review.haircut}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {formatDate(review.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div
                      aria-label={`Оценка ${review.rating} из 5`}
                      className="flex items-center gap-1 text-khaki"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < review.rating
                              ? 'fill-khaki text-khaki'
                              : 'text-paper/25'
                          }`}
                        />
                      ))}
                    </div>

                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => handleDelete(review.id)}
                        aria-label="Удалить отзыв"
                        className="flex h-9 w-9 items-center justify-center border border-paper/25 text-paper/75 transition-colors hover:border-paper hover:text-paper"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-paper/90">
                  {review.comment}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
