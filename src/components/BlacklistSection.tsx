import React, { useEffect, useRef, useState } from 'react';
import { Ban } from 'lucide-react';
import { BLACKLIST_ENTRIES } from '../data/barberData';
import { FramedImage } from './FramedImage';

interface TomatoProjectile {
  id: number;
  x: number;
  y: number;
  startX: number;
  rot: number;
}

export const BlacklistSection: React.FC = () => {
  const [tomatoes, setTomatoes] = useState<TomatoProjectile[]>([]);
  const [thrownCount, setThrownCount] = useState<number>(0);
  const nextIdRef = useRef(1);
  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  const handleThrowTomato = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = nextIdRef.current++;
    const startX = Math.round((Math.random() - 0.5) * 140);
    const rot = Math.round((Math.random() > 0.5 ? 1 : -1) * (110 + Math.random() * 140));

    setTomatoes((prev) => [...prev.slice(-24), { id, x, y, startX, rot }]);
    setThrownCount((prev) => prev + 1);

    const timerId = window.setTimeout(() => {
      setTomatoes((prev) => prev.filter((item) => item.id !== id));
    }, 1300);
    timeoutsRef.current.push(timerId);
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
      </div>

      {/* Flying Tomato Projectiles & Splat Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        {tomatoes.map((tomato) => (
          <React.Fragment key={tomato.id}>
            {/* Flying whole tomato */}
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
                <circle cx="24" cy="27" r="16" fill="#C93B2B" stroke="#0D0D0D" strokeWidth="2.5" />
                <ellipse cx="18" cy="22" rx="4" ry="2.2" transform="rotate(-25 18 22)" fill="#FFFFFF" fillOpacity="0.45" />
                <path
                  d="M24 11 C21 7, 15 9, 13 13 C18 12, 21 13, 24 15 C27 13, 30 12, 35 13 C33 9, 27 7, 24 11 Z"
                  fill="#5C613E"
                  stroke="#0D0D0D"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Splat mark on impact */}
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
                <circle cx="14" cy="18" r="3.5" fill="#C93B2B" stroke="#0D0D0D" strokeWidth="1.5" />
                <circle cx="65" cy="60" r="3" fill="#C93B2B" stroke="#0D0D0D" strokeWidth="1.5" />
                <circle cx="66" cy="19" r="2.5" fill="#C93B2B" />
                <circle cx="34" cy="36" r="2.2" fill="#FFFFFF" fillOpacity="0.7" />
                <circle cx="46" cy="42" r="2.2" fill="#FFFFFF" fillOpacity="0.7" />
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
