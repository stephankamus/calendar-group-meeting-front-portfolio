import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-8 sm:px-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(244,114,24,0.2),_transparent_60%)]" />

      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md items-center">
        <section className="w-full rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)] backdrop-blur sm:p-7">
          <div className="space-y-4 text-center">
            <span className="inline-flex rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">
              Erro 404
            </span>

            <h1 className="font-display text-4xl font-semibold leading-tight text-stone-950 sm:text-5xl">
              Essa página não foi encontrada.
            </h1>

            <p className="text-sm leading-6 text-stone-600 sm:text-base">
              O link pode estar incompleto ou a página foi movida. Volte para o início e continue organizando seu encontro.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:mt-7">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-[1.2rem] bg-stone-950 px-5 text-sm font-semibold !text-white shadow-[0_16px_32px_rgba(28,25,23,0.22)] transition hover:-translate-y-0.5 hover:bg-stone-800"
            >
              Voltar para o início
            </Link>

            <Link
              href="/create"
              className="inline-flex min-h-12 items-center justify-center rounded-[1.2rem] border border-orange-200 bg-orange-50 px-5 text-sm font-semibold !text-orange-800 shadow-sm transition hover:bg-orange-100"
            >
              Criar novo evento
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
