import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16 md:py-24">
        <div className="flex max-w-2xl flex-col items-center text-center">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Mecanismos de Controle
          </p>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight text-on-background sm:text-5xl md:text-6xl">
            Cardio-Quest:
            <span className="mt-2 block text-primary">
              O Mistério do Coração
            </span>
          </h1>
          <p className="mt-8 max-w-xl font-body text-base leading-relaxed text-on-surface-variant md:text-lg">
            Prepare-se para uma jornada fascinante pelo sistema circulatório.
            Explore a fisiologia cardiovascular, desvende os mecanismos de
            controle da pressão arterial e torne-se um mestre do coração humano
            através de desafios gamificados e interativos.
          </p>
          <Link
            href="/game"
            className="mt-12 inline-flex items-center gap-3 rounded-full bg-primary px-10 py-4 font-body text-lg font-semibold text-on-primary shadow-lifted transition-all hover:-translate-y-0.5 hover:bg-primary-container active:translate-y-0 active:shadow-none"
          >
            Iniciar Jogo
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
              aria-hidden
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </Link>
      </div>
    </main>
  );
}
