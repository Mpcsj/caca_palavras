"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { WordGrid } from "./WordGrid";
import { generateGrid, GridData } from "./wordSearch";
import { GAME_WORDS } from "./words";

type Found = { word: string; cells: [number, number][] };

const GRID_SIZE = 14;

function formatTime(secs: number): string {
  const m = Math.floor(secs / 60).toString().padStart(2, "0");
  const s = Math.floor(secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function GamePage() {
  const router = useRouter();
  const [grid, setGrid] = useState<GridData | null>(null);
  const [found, setFound] = useState<Found[]>([]);
  const [seconds, setSeconds] = useState(0);
  const [hintWord, setHintWord] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const startedAt = useRef<number>(Date.now());

  useEffect(() => {
    const seed = Math.floor(Math.random() * 100000) + 1;
    setGrid(generateGrid(GAME_WORDS.map((w) => w.search), GRID_SIZE, seed));
    startedAt.current = Date.now();
  }, []);

  const completed = !!grid && found.length === GAME_WORDS.length;

  useEffect(() => {
    if (completed) return;
    const id = setInterval(() => {
      setSeconds(Math.floor((Date.now() - startedAt.current) / 1000));
    }, 500);
    return () => clearInterval(id);
  }, [completed]);

  useEffect(() => {
    if (completed) {
      const total = Math.floor((Date.now() - startedAt.current) / 1000);
      const params = new URLSearchParams({
        time: String(total),
        words: String(GAME_WORDS.length),
      });
      const t = setTimeout(() => router.push(`/complete?${params}`), 800);
      return () => clearTimeout(t);
    }
  }, [completed, router]);

  const handleFound = (word: string, cells: [number, number][]) => {
    setFound((prev) => [...prev, { word, cells }]);
    setHintWord(word);
    const display = GAME_WORDS.find((w) => w.search === word)?.display ?? word;
    setToast(display);
  };

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  const tipForCurrent = useMemo(() => {
    const lastFound = found[found.length - 1]?.word;
    const target = hintWord ?? lastFound;
    const w = GAME_WORDS.find((g) => g.search === target);
    if (w) return { display: w.display, tip: w.tip };
    return {
      display: "Pressão arterial",
      tip: "A pressão arterial é regulada por mecanismos neurais e hormonais. Procure por 'Rim' e 'Hormônios'.",
    };
  }, [found, hintWord]);

  const requestHint = () => {
    const next = GAME_WORDS.find(
      (w) => !found.some((f) => f.word === w.search),
    );
    if (next) setHintWord(next.search);
  };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 md:px-8 md:py-12">
        <FoundToast word={toast} onClose={() => setToast(null)} />
        <header className="text-center">
          <h1 className="font-display text-3xl font-extrabold text-primary md:text-4xl">
            <span className="heartbeat mr-3 text-primary">♥</span>
            CAÇA-PALAVRAS
            <span className="heartbeat ml-3 text-primary">♥</span>
          </h1>
          <p className="mt-2 font-body text-sm font-semibold uppercase tracking-[0.18em] text-on-surface-variant md:text-base">
            Mecanismos do Controle da Pressão Arterial
          </p>
          <p className="mx-auto mt-4 max-w-xl font-body text-sm text-on-surface-variant md:text-base">
            Encontre os principais termos relacionados à fisiologia
            cardiovascular e ao controle da pressão arterial.
          </p>
        </header>

        <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(220px,1fr)_minmax(0,3fr)_minmax(220px,1fr)]">
          <aside className="flex flex-col gap-4">
            <StatCard
              icon={<ClockIcon />}
              label="Tempo"
              value={formatTime(seconds)}
            />
            <StatCard
              icon={<BulletIcon />}
              label="Palavras"
              value={`${found.length}/${GAME_WORDS.length}`}
            />
            <DicaCard
              title={tipForCurrent.display}
              text={tipForCurrent.tip}
            />
          </aside>

          <div className="rounded-xl border border-on-background/10 bg-surface-container-lowest p-4 shadow-lifted md:p-6">
            {grid ? (
              <WordGrid
                grid={grid}
                searchWords={GAME_WORDS.map((w) => w.search)}
                foundWords={found}
                onFound={handleFound}
              />
            ) : (
              <div
                className="grid gap-[2px]"
                style={{
                  gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
                }}
                aria-hidden
              >
                {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-md bg-surface-container"
                  />
                ))}
              </div>
            )}
          </div>

          <aside className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-xl border border-on-background/10 bg-surface-container-lowest shadow-lifted">
              <div className="bg-primary px-5 py-3">
                <h2 className="font-display text-base font-bold uppercase tracking-wider text-on-primary">
                  Palavras
                </h2>
              </div>
              <ul className="flex flex-col px-5 py-4">
                {GAME_WORDS.map((w) => {
                  const isFound = found.some((f) => f.word === w.search);
                  return (
                    <li
                      key={w.search}
                      className={`flex items-center gap-2 py-1.5 font-body text-sm md:text-base ${
                        isFound
                          ? "text-tertiary line-through decoration-2 decoration-tertiary/70"
                          : "text-on-surface"
                      }`}
                    >
                      <span
                        className={`inline-block ${
                          isFound ? "text-tertiary" : "text-primary"
                        }`}
                        aria-hidden
                      >
                        ♥
                      </span>
                      <span className="font-semibold">{w.display}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            {/* <button
              type="button"
              onClick={requestHint}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-body text-sm font-semibold text-on-primary shadow-lifted transition-all hover:-translate-y-0.5 hover:bg-primary-container disabled:opacity-50"
              disabled={completed}
            >
              <span aria-hidden>♥</span>
              Precisa de Ajuda?
            </button> */}
          </aside>
        </section>

        <section className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          <FeatureChip
            color="bg-primary/10 text-primary"
            icon={<DropletIcon />}
            label="Vasos Sanguíneos"
          />
          <FeatureChip
            color="bg-tertiary-fixed text-tertiary"
            icon={<CycleIcon />}
            label="Circulação"
          />
          <FeatureChip
            color="bg-primary/10 text-primary"
            icon={<HeartIcon />}
            label="Bombeamento"
          />
          <FeatureChip
            color="bg-tertiary-fixed text-tertiary"
            icon={<O2Icon />}
            label="Oxigênio"
          />
        </section>

        <div className="mt-8 text-center font-body text-sm text-on-surface-variant">
          <Link
            href="/"
            className="underline-offset-4 hover:text-on-surface hover:underline"
          >
            Voltar à página inicial
          </Link>
        </div>
    </main>
  );
}

function FoundToast({
  word,
  onClose,
}: {
  word: string | null;
  onClose: () => void;
}) {
  return (
    <div
      aria-live="polite"
      role="status"
      className={`pointer-events-none fixed left-1/2 top-6 z-50 -translate-x-1/2 transition-all duration-300 ${
        word ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
      }`}
    >
      {word && (
        <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-tertiary/30 bg-surface-container-lowest px-5 py-3 shadow-lifted">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-tertiary text-on-tertiary">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden
            >
              <path d="M5 12l4 4L19 7" />
            </svg>
          </span>
          <div className="flex flex-col">
            <span className="font-body text-xs font-semibold uppercase tracking-wider text-tertiary">
              Palavra encontrada
            </span>
            <span className="font-display text-base font-bold text-on-surface">
              {word}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="ml-2 grid h-7 w-7 place-items-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-4 w-4"
              aria-hidden
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-on-background/10 bg-surface-container-lowest px-4 py-3 shadow-lifted">
      <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary">
        {icon}
      </span>
      <div className="flex flex-col">
        <span className="font-body text-xs uppercase tracking-wider text-on-surface-variant">
          {label}
        </span>
        <span className="font-display text-lg font-bold text-on-surface">
          {value}
        </span>
      </div>
    </div>
  );
}

function DicaCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-on-background/10 bg-surface-container-low shadow-lifted">
      <div className="bg-tertiary-container px-4 py-2">
        <p className="font-display text-sm font-bold uppercase tracking-wider text-on-tertiary">
          Dica Médica
        </p>
      </div>
      <div className="flex flex-col gap-3 px-4 py-3">
        <p className="font-body text-sm leading-relaxed text-on-surface">
          <span className="font-semibold text-primary">{title}: </span>
          {text}
        </p>
        <div className="grid place-items-center pb-1">
          <HeartArt />
        </div>
      </div>
    </div>
  );
}

function FeatureChip({
  color,
  icon,
  label,
}: {
  color: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <span className={`grid h-12 w-12 place-items-center rounded-full ${color}`}>
        {icon}
      </span>
      <span className="font-body text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
        {label}
      </span>
    </div>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function BulletIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
      <path d="M12 21s-7-4.5-9.3-9.3C1 7.4 4.6 4 8.2 5.5 10 6.3 11 7.7 12 9c1-1.3 2-2.7 3.8-3.5C19.4 4 23 7.4 21.3 11.7 19 16.5 12 21 12 21z" />
    </svg>
  );
}

function DropletIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden>
      <path d="M12 3s7 7.5 7 12a7 7 0 1 1-14 0c0-4.5 7-12 7-12z" />
    </svg>
  );
}

function CycleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-6 w-6" aria-hidden>
      <path d="M4 12a8 8 0 0 1 14-5" />
      <path d="M20 4v4h-4" />
      <path d="M20 12a8 8 0 0 1-14 5" />
      <path d="M4 20v-4h4" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden>
      <path d="M12 21s-7-4.5-9.3-9.3C1 7.4 4.6 4 8.2 5.5 10 6.3 11 7.7 12 9c1-1.3 2-2.7 3.8-3.5C19.4 4 23 7.4 21.3 11.7 19 16.5 12 21 12 21z" />
    </svg>
  );
}

function O2Icon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-6 w-6" aria-hidden>
      <circle cx="9" cy="12" r="5" />
      <path d="M16 9h3M16 15h3M17.5 9v6" />
    </svg>
  );
}

function HeartArt() {
  return (
    <svg viewBox="0 0 120 90" className="h-20 w-28" aria-hidden>
      <defs>
        <radialGradient id="heartGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ff7b73" />
          <stop offset="60%" stopColor="#d32f2f" />
          <stop offset="100%" stopColor="#7a0a10" />
        </radialGradient>
      </defs>
      <path
        d="M60 78 C 22 56, 14 32, 30 20 C 42 11, 54 18, 60 28 C 66 18, 78 11, 90 20 C 106 32, 98 56, 60 78 Z"
        fill="url(#heartGrad)"
        stroke="#5a0710"
        strokeWidth="1.5"
      />
      <path
        d="M40 28 C 50 24, 58 30, 60 36"
        fill="none"
        stroke="#fff"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}
