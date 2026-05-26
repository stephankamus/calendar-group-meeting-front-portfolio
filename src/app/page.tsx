import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-8 sm:px-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(244,114,24,0.18),_transparent_60%)]" />
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-between">
        <section className="space-y-6 pt-10">
          <span className="inline-flex rounded-full border border-white/70 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-stone-500 shadow-sm backdrop-blur">
            Organize seu encontro
          </span>
          <div className="space-y-4">
            <h1 className="font-display text-5xl font-semibold leading-none text-stone-950">
              Combine a melhor data em menos de 30 segundos.
            </h1>
            <p className="max-w-sm text-base leading-7 text-stone-600">
              Crie um link, compartilhe no grupo e veja na hora quais datas funcionam para mais pessoas.
            </p>
          </div>
        </section>

        <section className="space-y-4 pb-8">
          <div className="rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-[0_20px_70px_rgba(15,23,42,0.08)] backdrop-blur">
            <div className="grid grid-cols-3 gap-3 text-center text-xs font-semibold text-stone-500">
              <div className="rounded-2xl bg-amber-50 p-3">
                <div className="text-lg text-stone-950">1</div>
                Crie
              </div>
              <div className="rounded-2xl bg-emerald-50 p-3">
                <div className="text-lg text-stone-950">2</div>
                Compartilhe
              </div>
              <div className="rounded-2xl bg-sky-50 p-3">
                <div className="text-lg text-stone-950">3</div>
                Decidam
              </div>
            </div>
          </div>

          <Link
            href="/create"
            className="inline-flex w-full items-center justify-center rounded-[1.4rem] bg-stone-950 px-6 py-4 text-base font-semibold !text-white shadow-[0_16px_32px_rgba(28,25,23,0.24)] transition hover:-translate-y-0.5 hover:bg-stone-800"
          >
            Criar evento
          </Link>
        </section>
      </div>
    </main>
  );
}
