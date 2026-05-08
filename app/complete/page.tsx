"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function formatTime(secs: number): string {
  const m = Math.floor(secs / 60).toString().padStart(2, "0");
  const s = Math.floor(secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function CompletionView() {
  const params = useSearchParams();
  const time = Number(params.get("time") ?? "0");
  const words = Number(params.get("words") ?? "10");
  const score = Math.max(500, Math.round(words * 250 - time * 2));

  return (
    <main className="relative mx-auto w-full max-w-5xl flex-1 px-6 py-12 md:py-16">
      <span
        aria-hidden
        className="pointer-events-none absolute left-6 top-6 text-7xl text-primary/15"
      >
        ♥
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute right-10 bottom-12 text-5xl text-primary/10"
      >
        ♥
      </span>

      <div className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-tertiary-fixed px-4 py-1.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-tertiary">
          <span aria-hidden>★</span>
          Missão Cumprida
        </span>
        <h1 className="mt-6 font-display text-3xl font-extrabold leading-tight text-on-background md:text-4xl">
          Parabéns!
          <br />
          <span className="text-primary">
            Você dominou o sistema cardiovascular!
          </span>
        </h1>
        <p className="mt-4 max-w-xl font-body text-sm text-on-surface-variant md:text-base">
          Excelente trabalho, doutor(a)! Você identificou todos os mecanismos
          de controle da pressão arterial com precisão cirúrgica.
        </p>
      </div>

      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-[2fr_1fr]">
        <div className="flex flex-col items-center gap-4 rounded-xl border border-on-background/10 bg-surface-container-lowest p-6 shadow-lifted">
          <div className="grid h-44 w-44 place-items-center rounded-lg bg-surface-container">
            <BigHeart />
          </div>
          <p className="font-body text-base font-semibold text-on-surface">
            Coração Bombeando Vida
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <StatBlock
            label="Tempo Total"
            value={formatTime(time)}
            icon={<ClockIcon />}
          />
          <StatBlock
            label="Pontuação"
            value={score.toLocaleString("pt-BR")}
            icon={<TrophyIcon />}
            tone="primary"
          />
        </div>
      </section>

      <section className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Badge>
          <BulletIcon className="h-4 w-4" />
          {words} Palavras Encontradas
        </Badge>
        <Badge>
          <SparkIcon className="h-4 w-4" />
          Bônus de Rapidez
        </Badge>
        <Badge>
          <BookIcon className="h-4 w-4" />
          Expert em Fisiologia
        </Badge>
      </section>

      <section className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href="/game"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-body text-base font-semibold text-on-primary shadow-lifted transition-all hover:-translate-y-0.5 hover:bg-primary-container"
        >
          <RestartIcon className="h-4 w-4" />
          Jogar Novamente
        </Link>
      </section>
    </main>
  );
}

export default function CompletePage() {
  return (
    <Suspense
      fallback={
        <main className="flex flex-1 items-center justify-center text-on-surface-variant">
          Carregando…
        </main>
      }
    >
      <CompletionView />
    </Suspense>
  );
}

function StatBlock({
  label,
  value,
  icon,
  tone = "neutral",
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  tone?: "neutral" | "primary";
}) {
  const styles =
    tone === "primary"
      ? "bg-primary/10 border-primary/20"
      : "bg-surface-container-lowest border-on-background/10";
  return (
    <div
      className={`flex flex-col items-center gap-2 rounded-xl border ${styles} px-6 py-5 text-center shadow-lifted`}
    >
      <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary">
        {icon}
      </span>
      <p className="font-body text-xs uppercase tracking-wider text-on-surface-variant">
        {label}
      </p>
      <p className="font-display text-2xl font-extrabold text-on-surface">
        {value}
      </p>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-surface-container px-4 py-1.5 font-body text-sm font-medium text-on-surface">
      <span className="text-primary">{children}</span>
    </span>
  );
}

function BigHeart() {
  return (
    <svg viewBox="0 0 200 160" className="h-32 w-32" aria-hidden>
      <defs>
        <radialGradient id="bigHeart" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ff8a82" />
          <stop offset="55%" stopColor="#d32f2f" />
          <stop offset="100%" stopColor="#5e0810" />
        </radialGradient>
      </defs>
      <path
        d="M100 140 C 32 100, 18 56, 44 36 C 64 21, 84 32, 100 50 C 116 32, 136 21, 156 36 C 182 56, 168 100, 100 140 Z"
        fill="url(#bigHeart)"
        stroke="#3f0508"
        strokeWidth="2"
      />
      <path
        d="M70 50 Q 80 42, 92 54"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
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

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5" aria-hidden>
      <path d="M7 4h10v4a5 5 0 0 1-10 0V4z" />
      <path d="M5 6H3v2a3 3 0 0 0 3 3M19 6h2v2a3 3 0 0 1-3 3" />
      <path d="M9 20h6M12 14v6" />
    </svg>
  );
}

function BulletIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 21s-7-4.5-9.3-9.3C1 7.4 4.6 4 8.2 5.5 10 6.3 11 7.7 12 9c1-1.3 2-2.7 3.8-3.5C19.4 4 23 7.4 21.3 11.7 19 16.5 12 21 12 21z" />
    </svg>
  );
}

function SparkIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
    </svg>
  );
}

function BookIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden>
      <path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4V4z" />
      <path d="M4 4v12" />
    </svg>
  );
}

function RestartIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
    </svg>
  );
}

function ShareIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8 11l8-4M8 13l8 4" />
    </svg>
  );
}
