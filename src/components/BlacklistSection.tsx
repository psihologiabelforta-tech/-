import React, { useEffect, useRef, useState } from 'react';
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
  updateDoc,
} from 'firebase/firestore';
import { Ban, Check, Trash2, UserPlus, X } from 'lucide-react';
import { BLACKLIST_ENTRIES } from '../data/barberData';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { FramedImage } from './FramedImage';

interface TomatoProjectile {
  id: number;
  x: number;
  y: number;
  startX: number;
  rot: number;
}

export interface BlacklistProposalRecord {
  id: string;
  candidateName: string;
  reason: string;
  proposedBy: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt?: Timestamp | null;
}

interface BlacklistSectionProps {
  isAdmin: boolean;
}

const STATUS_LABELS: Record<BlacklistProposalRecord['status'], string> = {
  pending: 'На проверке охраны',
  approved: 'Одобрено в ЧС',
  rejected: 'Отклонено',
};

export const BlacklistSection: React.FC<BlacklistSectionProps> = ({
  isAdmin,
}) => {
  const [tomatoes, setTomatoes] = useState<TomatoProjectile[]>([]);
  const [thrownCount, setThrownCount] = useState<number>(0);
  const nextIdRef = useRef(1);
  const timeoutsRef = useRef<number[]>([]);

  const [proposals, setProposals] = useState<BlacklistProposalRecord[]>([]);
  const [loadingProposals, setLoadingProposals] = useState(true);

  const [candidateName, setCandidateName] = useState('');
  const [reason, setReason] = useState('');
  const [proposedBy, setProposedBy] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  useEffect(() => {
    const path = 'blacklistProposals';
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: BlacklistProposalRecord[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const status = data.status;
          return {
            id: docSnap.id,
            candidateName: String(data.candidateName || ''),
            reason: String(data.reason || ''),
            proposedBy: String(data.proposedBy || ''),
            status:
              status === 'approved' || status === 'rejected'
                ? status
                : 'pending',
            createdAt: (data.createdAt as Timestamp | undefined) ?? null,
          };
        });
        setProposals(items);
        setLoadingProposals(false);
      },
      (error) => {
        setLoadingProposals(false);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleThrowTomato = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = nextIdRef.current++;
    const startX = Math.round((Math.random() - 0.5) * 140);
    const rot = Math.round(
      (Math.random() > 0.5 ? 1 : -1) * (110 + Math.random() * 140)
    );

    setTomatoes((prev) => [...prev.slice(-24), { id, x, y, startX, rot }]);
    setThrownCount((prev) => prev + 1);

    const timerId = window.setTimeout(() => {
      setTomatoes((prev) => prev.filter((item) => item.id !== id));
    }, 1300);
    timeoutsRef.current.push(timerId);
  };

  const handleProposalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSuccessMsg('');

    const cleanCandidate = candidateName.trim().slice(0, 60);
    const cleanReason = reason.trim().slice(0, 300);
    const cleanProposer = proposedBy.trim().slice(0, 50);

    if (cleanCandidate.length < 2) {
      setFormError('Укажите имя или ник кандидата (от 2 символов).');
      return;
    }
    if (cleanReason.length < 3) {
      setFormError('Укажите причину внесения в ЧС (от 3 символов).');
      return;
    }
    if (cleanProposer.length < 2) {
      setFormError('Укажите, от кого заявка (от 2 символов).');
      return;
    }

    setSubmitting(true);
    const path = 'blacklistProposals';
    try {
      const newRef = doc(collection(db, path));
      await setDoc(newRef, {
        candidateName: cleanCandidate,
        reason: cleanReason,
        proposedBy: cleanProposer,
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      setCandidateName('');
      setReason('');
      setProposedBy('');
      setSuccessMsg('Заявка в ЧС отправлена охране и видна в списке ниже.');
    } catch (error) {
      setFormError('Ошибка при отправке предложения.');
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setSubmitting(false);
    }
  };

  const handleModerate = async (
    proposalId: string,
    status: 'approved' | 'rejected'
  ) => {
    const path = `blacklistProposals/${proposalId}`;
    try {
      await updateDoc(doc(db, 'blacklistProposals', proposalId), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const handleDeleteProposal = async (proposalId: string) => {
    const path = `blacklistProposals/${proposalId}`;
    try {
      await deleteDoc(doc(db, 'blacklistProposals', proposalId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  return (
    <section
      id="blacklist"
      onPointerDown={handleThrowTomato}
      className="relative overflow-hidden border-b border-ink/15 bg-paper text-ink select-none cursor-crosshair"
    >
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
          <div className="max-w-md space-y-1.5 text-sm leading-relaxed text-ink/75">
            <p>
              Лица, которым временно или навсегда закрыт доступ к креслу.
              Нажмите в любом месте раздела — кинуть помидор в нарушителя.
            </p>
            <p className="text-xs font-semibold tabular-nums text-khaki">
              Брошено помидоров: {thrownCount}
            </p>
          </div>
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
                  <span className="text-ink/70">{entry.status}</span>
                  <span className="text-khaki whitespace-nowrap shrink-0">
                    Статус · Бан 2ПЛ
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Community Blacklist Proposals */}
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="mt-14 border-t border-ink/15 pt-12 cursor-auto select-text"
        >
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Nomination Form */}
            <div className="border-2 border-ink bg-paper p-6 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-ink/15 pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-khaki">
                    Народный контроль
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                    Предложить в чёрный список
                  </h3>
                </div>
                <UserPlus className="h-5 w-5 text-khaki" />
              </div>

              <form
                onSubmit={handleProposalSubmit}
                className="mt-5 space-y-4"
                noValidate
              >
                <div>
                  <label
                    htmlFor="proposal-candidate"
                    className="block text-xs font-semibold text-ink/80"
                  >
                    Кого закинуть в ЧС
                  </label>
                  <input
                    id="proposal-candidate"
                    type="text"
                    maxLength={60}
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="Имя, фамилия или ник"
                    className="mt-1.5 w-full min-h-[44px] border border-ink bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                  />
                </div>

                <div>
                  <label
                    htmlFor="proposal-reason"
                    className="block text-xs font-semibold text-ink/80"
                  >
                    За что (причина)
                  </label>
                  <textarea
                    id="proposal-reason"
                    rows={3}
                    maxLength={300}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Например: зашёл без сменки и не занёс кирики"
                    className="mt-1.5 w-full border border-ink bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                  />
                </div>

                <div>
                  <label
                    htmlFor="proposal-author"
                    className="block text-xs font-semibold text-ink/80"
                  >
                    От кого предложение
                  </label>
                  <input
                    id="proposal-author"
                    type="text"
                    maxLength={50}
                    value={proposedBy}
                    onChange={(e) => setProposedBy(e.target.value)}
                    placeholder="Ваш позывной"
                    className="mt-1.5 w-full min-h-[44px] border border-ink bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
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
                  className="w-full min-h-[44px] bg-khaki px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                >
                  {submitting ? 'Отправка...' : 'Отправить кандидата охране'}
                </button>
              </form>
            </div>

            {/* Live Proposals Feed */}
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-ink/15 pb-3">
                <h3 className="font-display text-2xl font-bold text-ink">
                  Предложения посетителей
                </h3>
                <span className="text-xs font-semibold tabular-nums text-ink/60">
                  Заявок: {proposals.length}
                </span>
              </div>

              {loadingProposals && (
                <div className="border border-ink/20 p-6 text-sm text-ink/65">
                  Загрузка предложений...
                </div>
              )}

              {!loadingProposals && proposals.length === 0 && (
                <div className="border border-ink/20 p-6 text-sm text-ink/70">
                  Пока никто не предложил новых кандидатов в чёрный список.
                </div>
              )}

              {proposals.map((proposal) => (
                <div
                  key={proposal.id}
                  className="border border-ink bg-paper p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="font-display text-xl font-bold text-ink">
                        {proposal.candidateName}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-ink/85">
                        {proposal.reason}
                      </p>
                      <p className="mt-2 text-xs text-ink/60">
                        Предложил: {proposal.proposedBy} ·{' '}
                        <span className="font-semibold text-khaki">
                          {STATUS_LABELS[proposal.status]}
                        </span>
                      </p>
                    </div>

                    {isAdmin && (
                      <div className="flex items-center gap-2 shrink-0">
                        {proposal.status === 'pending' && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                handleModerate(proposal.id, 'approved')
                              }
                              aria-label="Одобрить в ЧС"
                              className="flex h-9 w-9 items-center justify-center border border-khaki text-khaki transition-colors hover:bg-khaki hover:text-paper"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleModerate(proposal.id, 'rejected')
                              }
                              aria-label="Отклонить"
                              className="flex h-9 w-9 items-center justify-center border border-ink/30 text-ink transition-colors hover:bg-ink hover:text-paper"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteProposal(proposal.id)}
                          aria-label="Удалить предложение"
                          className="flex h-9 w-9 items-center justify-center border border-ink/30 text-ink transition-colors hover:bg-ink hover:text-paper"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Flying Tomato Projectiles & Splat Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        {tomatoes.map((tomato) => (
          <React.Fragment key={tomato.id}>
            <div
              style={
                {
                  left: `${tomato.x}px`,
                  top: `${tomato.y}px`,
                  '--start-x': `${tomato.startX}px`,
                  '--rot': `${tomato.rot}deg`,
                } as React.CSSProperties
              }
              className="animate-tomato-fly absolute h-12 w-12"
            >
              <svg viewBox="0 0 48 48" className="h-full w-full drop-shadow-sm">
                <circle
                  cx="24"
                  cy="27"
                  r="16"
                  fill="#C93B2B"
                  stroke="#0D0D0D"
                  strokeWidth="2.5"
                />
                <ellipse
                  cx="18"
                  cy="22"
                  rx="4"
                  ry="2.2"
                  transform="rotate(-25 18 22)"
                  fill="#FFFFFF"
                  fillOpacity="0.45"
                />
                <path
                  d="M24 11 C21 7, 15 9, 13 13 C18 12, 21 13, 24 15 C27 13, 30 12, 35 13 C33 9, 27 7, 24 11 Z"
                  fill="#5C613E"
                  stroke="#0D0D0D"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div
              style={{
                left: `${tomato.x}px`,
                top: `${tomato.y}px`,
              }}
              className="animate-tomato-splat absolute h-20 w-20"
            >
              <svg viewBox="0 0 80 80" className="h-full w-full">
                <path
                  d="M40 16 C45 22, 56 15, 58 24 C66 25, 69 36, 59 41 C66 49, 56 59, 48 54 C44 65, 33 65, 30 54 C20 59, 13 48, 21 41 C11 35, 16 23, 25 25 C25 16, 35 20, 40 16 Z"
                  fill="#C93B2B"
                  stroke="#0D0D0D"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <circle
                  cx="14"
                  cy="18"
                  r="3.5"
                  fill="#C93B2B"
                  stroke="#0D0D0D"
                  strokeWidth="1.5"
                />
                <circle
                  cx="65"
                  cy="60"
                  r="3"
                  fill="#C93B2B"
                  stroke="#0D0D0D"
                  strokeWidth="1.5"
                />
                <circle cx="66" cy="19" r="2.5" fill="#C93B2B" />
                <circle
                  cx="34"
                  cy="36"
                  r="2.2"
                  fill="#FFFFFF"
                  fillOpacity="0.7"
                />
                <circle
                  cx="46"
                  cy="42"
                  r="2.2"
                  fill="#FFFFFF"
                  fillOpacity="0.7"
                />
                <path
                  d="M40 31 L36 25 M40 31 L45 26 M40 31 L40 23"
                  stroke="#5C613E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};
